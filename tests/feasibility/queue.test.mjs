import assert from 'node:assert/strict'
import test from 'node:test'
import { PgBoss } from 'pg-boss'
import { checkDatabase, pool } from './database.mjs'

const queue = 'deliver-intent'
const schema = 'queue_probe'
const options = {
  schema,
  schedule: false,
  supervise: false,
  reindex: false,
  persistQueueStats: false,
  persistWarnings: false,
  registerInstance: false,
}

const dmlGrants = `
  GRANT USAGE ON SCHEMA queue_probe, delivery_probe TO queue_runtime;
  REVOKE EXECUTE ON ALL FUNCTIONS IN SCHEMA queue_probe FROM PUBLIC;
  GRANT EXECUTE ON FUNCTION queue_probe.job_now() TO queue_runtime;
  GRANT SELECT ON queue_probe.version TO queue_runtime;
  GRANT UPDATE (monitor_backoff_on) ON queue_probe.version TO queue_runtime;
  GRANT SELECT, UPDATE ON queue_probe.queue TO queue_runtime;
  GRANT SELECT, INSERT, UPDATE, DELETE ON queue_probe.job, queue_probe.job_common TO queue_runtime;
  GRANT SELECT, INSERT, UPDATE, DELETE ON queue_probe.job_dependency TO queue_runtime;
  GRANT SELECT, DELETE ON queue_probe.instance TO queue_runtime;
  GRANT UPDATE (id) ON queue_probe.instance TO queue_runtime;
  GRANT SELECT, UPDATE ON delivery_probe.intent TO queue_runtime;
`

async function takeLease(runtime, id) {
  const { rows: [intent] } = await runtime.query(`
    UPDATE delivery_probe.intent
    SET generation = generation + 1, leased_until = now() + interval '45 seconds',
        ambiguous = generation > 0
    WHERE id = $1 AND NOT completed AND (leased_until IS NULL OR leased_until <= now())
    RETURNING generation, ambiguous
  `, [id])
  return intent
}

const acknowledge = (runtime, id, generation) => runtime.query(`
  UPDATE delivery_probe.intent SET completed = true, leased_until = NULL
  WHERE id = $1 AND generation = $2 AND NOT completed AND leased_until > now()
`, [id, generation])

test('owner migrates pg-boss and restricted runtime recovers an interrupted intent', { timeout: 45_000 }, async (t) => {
  const owner = pool('migration_owner')
  const runtime = pool('queue_runtime')
  const collector = pool('collector_runtime')
  const errors = []
  const bosses = []
  function boss(connection, overrides = {}) {
    const instance = new PgBoss({
      ...options,
      ...overrides,
      db: { executeSql: (query, params) => connection.query(query, params) },
    })
    instance.on('error', (error) => errors.push(error))
    bosses.push(instance)
    return instance
  }
  t.after(async () => {
    for (const instance of bosses.reverse()) await instance.stop({ graceful: false })
    await Promise.all([owner.end(), runtime.end(), collector.end()])
  })
  await checkDatabase(owner)
  const migrator = boss(owner, { migrate: true })
  await migrator.start()
  await migrator.createQueue(queue, { retryLimit: 0, expireInSeconds: 15, partition: false })
  await migrator.stop()

  await owner.query(`
    CREATE TABLE delivery_probe.intent (
      id text PRIMARY KEY, generation int NOT NULL DEFAULT 0, leased_until timestamptz,
      ambiguous boolean NOT NULL DEFAULT false, completed boolean NOT NULL DEFAULT false
    );
    INSERT INTO delivery_probe.intent (id) VALUES ('fixture-intent');
    ${dmlGrants}
  `)
  const { rows: [privileges] } = await runtime.query(`
    SELECT current_user, pg_has_role('migration_owner', 'MEMBER') AS owner,
      has_database_privilege(current_database(), 'CREATE') AS create_schema,
      has_database_privilege(current_database(), 'TEMP') AS create_temp,
      has_schema_privilege('queue_probe', 'CREATE') AS create_table,
      has_schema_privilege('identity_probe', 'USAGE') AS read_auth,
      EXISTS (
        SELECT 1 FROM pg_proc
        WHERE pronamespace = 'queue_probe'::regnamespace AND proname = 'create_queue'
          AND has_function_privilege(oid, 'EXECUTE')
      ) AS create_queue
  `)
  assert.deepEqual(privileges, {
    current_user: 'queue_runtime', owner: false, create_schema: false, create_temp: false,
    create_table: false, read_auth: false, create_queue: false,
  })
  const { rows: [collectorAccess] } = await collector.query(`
    SELECT has_schema_privilege('queue_probe', 'USAGE') AS queue,
           has_schema_privilege('delivery_probe', 'USAGE') AS delivery
  `)
  assert.deepEqual(collectorAccess, { queue: false, delivery: false })

  const first = boss(runtime, { migrate: false })
  await first.start()
  const id = 'fixture-intent'
  const jobId = await first.send(queue, { id }, { singletonKey: id })
  const [job] = await first.fetch(queue)
  assert.equal(job.id, jobId)
  assert.deepEqual(await takeLease(runtime, job.data.id), { generation: 1, ambiguous: false })
  assert.equal(await takeLease(runtime, job.data.id), undefined)
  await first.stop({ graceful: false })

  // Move only the synthetic fixture's timestamps to model an elapsed interruption.
  await owner.query("UPDATE delivery_probe.intent SET leased_until = now() - interval '1 second'")
  await owner.query("UPDATE queue_probe.job SET started_on = now() - interval '1 minute' WHERE id = $1", [jobId])

  const restarted = boss(runtime, { migrate: false })
  await restarted.start()
  await restarted.supervise(queue)
  assert.equal((await restarted.getJobById(queue, jobId)).state, 'failed')
  const [due] = (await runtime.query(`
    SELECT id FROM delivery_probe.intent
    WHERE NOT completed AND (leased_until IS NULL OR leased_until <= now())
  `)).rows
  assert.equal(due.id, id)
  const replacementId = await restarted.send(queue, due, { singletonKey: due.id })
  const [replacement] = await restarted.fetch(queue)
  assert.equal(replacement.id, replacementId)
  const recovered = await takeLease(runtime, replacement.data.id)
  assert.deepEqual(recovered, { generation: 2, ambiguous: true })
  assert.equal((await acknowledge(runtime, id, 1)).rowCount, 0)
  assert.equal((await acknowledge(runtime, id, recovered.generation)).rowCount, 1)
  await restarted.complete(queue, replacementId)
  assert.equal((await restarted.getJobById(queue, replacementId)).state, 'completed')
  assert.equal(await takeLease(runtime, id), undefined)
  assert.deepEqual(errors, [])
})
