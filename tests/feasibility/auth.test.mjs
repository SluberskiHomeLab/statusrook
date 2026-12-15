import assert from 'node:assert/strict'
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { Algorithm, hash, verify } from '@node-rs/argon2'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { fromNodeHeaders } from 'better-auth/node'
import { sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/node-postgres'
import Fastify from 'fastify'
import * as schema from './auth-schema.mjs'
import { checkDatabase, pool } from './database.mjs'

const origin = 'https://statusrook.test'
const secret = randomBytes(32).toString('hex')
const password = 'Fictional bootstrap passéphrase for the integration test'
const digest = (token) => createHash('sha256').update(token).digest()
const hashPassword = (input) => hash(input, {
  algorithm: Algorithm.Argon2id, memoryCost: 19 * 1024, timeCost: 2, parallelism: 1,
})

function makeAuth(db) {
  return betterAuth({
    baseURL: origin,
    secret,
    database: drizzleAdapter(db, { provider: 'pg', schema, transaction: false }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      minPasswordLength: 15,
      maxPasswordLength: 128,
      password: {
        hash: hashPassword,
        verify: ({ hash: storedHash, password: input }) => verify(storedHash, input),
      },
    },
    advanced: {
      // Set the complete cookie name to avoid Better Auth prepending __Secure-.
      useSecureCookies: false,
      defaultCookieAttributes: { secure: true },
      cookies: { session_token: { name: '__Host-statusrook' } },
    },
  })
}

async function claim(db, token, email, beforeCommit = async () => {}) {
  const hash = await hashPassword(password)
  return db.transaction(async (tx) => {
    const { rows: [bootstrap] } = await tx.execute(sql`
      SELECT digest, consumed_at, expires_at <= clock_timestamp() AS expired
      FROM identity_probe.bootstrap WHERE singleton FOR UPDATE
    `)
    if (!bootstrap || bootstrap.consumed_at || bootstrap.expired ||
        !timingSafeEqual(bootstrap.digest, digest(token))) return null

    // Bind all adapter writes to the transaction holding the singleton lock.
    const { internalAdapter } = await makeAuth(tx).$context
    const user = await internalAdapter.createUser({ email, name: 'Pilot Admin', emailVerified: false })
    await internalAdapter.linkAccount({
      userId: user.id, accountId: user.id, providerId: 'credential', password: hash,
    })
    await tx.execute(sql`INSERT INTO identity_probe.membership VALUES (${user.id}, 'admin')`)
    await tx.execute(sql`UPDATE identity_probe.bootstrap SET consumed_at = clock_timestamp() WHERE singleton`)
    await beforeCommit()
    return user
  })
}

test('PG17 claim is atomic and Better Auth forwards separate cookies through Fastify', { timeout: 40_000 }, async (t) => {
  const owner = pool('migration_owner')
  const runtime = pool('auth_runtime')
  const db = drizzle(runtime)
  const auth = makeAuth(db)
  const server = Fastify({ logger: false })
  t.after(async () => {
    await server.close()
    await Promise.all([owner.end(), runtime.end()])
  })

  await checkDatabase(runtime)
  await owner.query(await readFile(new URL('./auth.sql', import.meta.url), 'utf8'))
  const token = randomBytes(32)
  await owner.query(
    "INSERT INTO identity_probe.bootstrap VALUES (true, $1, now() + interval '15 minutes')",
    [digest(token)],
  )
  server.route({
    method: ['GET', 'POST'],
    url: '/api/auth/*',
    async handler(request, reply) {
      const response = await auth.handler(new Request(new URL(request.url, origin), {
        method: request.method,
        headers: fromNodeHeaders(request.headers),
        body: request.body === undefined ? undefined : JSON.stringify(request.body),
      }))
      for (const [name, value] of response.headers) {
        if (name !== 'set-cookie') reply.header(name, value)
      }
      const cookies = response.headers.getSetCookie()
      if (cookies.length) reply.header('set-cookie', cookies)
      return reply.code(response.status).send(response.body ? await response.text() : undefined)
    },
  })
  const post = (route, payload) => server.inject({
    method: 'POST', url: '/api/auth/' + route, headers: { origin }, payload,
  })
  const signup = await post('sign-up/email', { email: 'public@example.test', password, name: 'Public' })
  assert.equal(signup.statusCode, 400)
  assert.equal(signup.json().code, 'EMAIL_PASSWORD_SIGN_UP_DISABLED')

  const firstEmail = 'first@example.test'
  await assert.rejects(claim(db, token, firstEmail, async () => {
    throw new Error('fixture rollback')
  }), /fixture rollback/)
  const { rows: [rolledBack] } = await runtime.query(`
    SELECT (SELECT count(*)::int FROM identity_probe."user") AS users,
           (SELECT count(*)::int FROM identity_probe.account) AS accounts,
           (SELECT count(*)::int FROM identity_probe.membership) AS admins,
           (SELECT consumed_at FROM identity_probe.bootstrap) AS consumed
  `)
  assert.deepEqual(rolledBack, { users: 0, accounts: 0, admins: 0, consumed: null })
  assert.equal(await claim(db, randomBytes(32), firstEmail), null)
  await owner.query("UPDATE identity_probe.bootstrap SET expires_at = now() - interval '1 second'")
  assert.equal(await claim(db, token, firstEmail), null)
  await owner.query("UPDATE identity_probe.bootstrap SET expires_at = now() + interval '15 minutes'")
  const contenders = await Promise.all([claim(db, token, firstEmail), claim(db, token, 'second@example.test')])
  const [winner] = contenders.filter(Boolean)
  assert.equal(contenders.filter(Boolean).length, 1)
  assert.equal(await claim(db, token, 'replay@example.test'), null)
  const { rows: [admin] } = await runtime.query(`
    SELECT membership.role, account.password
    FROM identity_probe.membership AS membership
    JOIN identity_probe.account AS account USING (user_id)
  `)
  assert.equal(admin.role, 'admin')
  assert.match(admin.password, /^\$argon2id\$v=19\$m=19456,t=2,p=1\$/)
  assert.equal(await verify(admin.password, password), true)
  assert.equal(await verify(admin.password, 'incorrect synthetic candidate'), false)

  const login = await post('sign-in/email', { email: winner.email, password, rememberMe: false })
  assert.equal(login.statusCode, 200)
  const cookies = login.headers['set-cookie']
  assert.ok(Array.isArray(cookies) && cookies.length >= 2)
  assert.ok(cookies.some((cookie) => cookie.startsWith('better-auth.dont_remember=')))
  const sessionCookie = cookies.find((cookie) => cookie.startsWith('__Host-statusrook='))
  assert.ok(sessionCookie, 'session cookie was returned separately')
  assert.match(sessionCookie, /; Secure(?:;|$)/)
  assert.match(sessionCookie, /; HttpOnly(?:;|$)/)
  assert.match(sessionCookie, /; Path=\/(?:;|$)/)
  assert.match(sessionCookie, /; SameSite=Lax(?:;|$)/i)
  assert.doesNotMatch(sessionCookie, /; Domain=/i)
  const result = await server.inject({
    method: 'GET', url: '/api/auth/get-session', headers: { cookie: sessionCookie.split(';')[0] },
  })
  assert.equal(result.statusCode, 200)
  assert.equal(result.json().user.id, winner.id)
})
