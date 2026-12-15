import assert from 'node:assert/strict'
import pg from 'pg'

export function pool(user) {
  assert.equal(process.platform, 'linux')
  assert.equal(process.arch, { amd64: 'x64', arm64: 'arm64' }[process.env.FEASIBILITY_ARCH])
  return new pg.Pool({
    host: 'postgres',
    database: 'feasibility',
    user,
    password: 'disposable-fixture',
    connectionTimeoutMillis: 5_000,
    statement_timeout: 10_000,
  })
}

export async function checkDatabase(connection) {
  const { rows: [server] } = await connection.query(
    "SELECT current_user, current_setting('server_version') AS version",
  )
  assert.match(server.version, /^17\./)
  console.log(`PostgreSQL ${server.version}, Node ${process.versions.node}, ${process.arch}`)
}
