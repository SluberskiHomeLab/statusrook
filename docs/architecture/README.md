# Technical architecture

> Design specification for a future release. Implementation is tracked in the [project milestones](https://github.com/statusrook/statusrook/milestones).

**Decision** — one installation, one organization, one app process and one collector process per host. Each is independently built. They share a versioned PostgreSQL contract. The browser talks only to the app. No central API, browser-to-vendor polling, broker, hosted identity requirement or mandatory email. The project operates no hosted monitoring service. Each installation owns its data and runs all features independently of the project website.

## Boundaries and sequencing

1. **Build.** Validate definitions and compile a deterministic, versioned manifest into the collector. Include only display metadata and capability flags in the website export. Embed the same source revision, schema compatibility range and catalog hash in release metadata. App includes static assets, docs for recovery, DB migration commands and notification worker. Collector image excludes app modules, app credentials and deployment tools.
2. **Boot.** One-shot migrator establishes privileges, tables and queue versions before either runtime starts. Collector imports catalog in a transaction, retires missing rows without deleting history, then reports readiness. App can serve setup, cached history and outage diagnostics even with collector offline. A missing initial catalog shows a retryable loading state. Reject incompatible schema versions.
3. **Select.** A monitor references a provider and optional dimensions. Many matches share one upstream fetch per source. Collector reconciles enabled sources every 15 seconds. Schedule from database time. A short transaction claims due sources with row locks and `SKIP LOCKED`, advances a lease generation and sets a 60-second expiry. Release DB before DNS/HTTP. Only the current generation may commit results. Bound the entire attempt to 20 seconds. Discard disabled or obsolete results after rechecking config. A crash frees work by expiry.
4. **Reduce.** Parse into typed observations, lock the provider row and write validators, state, revisions, open/closed time segments and immutable change events together. Failure updates fetch health separately. Idempotency lives in unique constraints. The collector has no route into the app and cannot choose recipients. Never hold a connection during a network request.
5. **React.** The app reads committed events, evaluates rules and creates delivery intents transactionally. A single app-side pg-boss queue transports opaque intent IDs. PostgreSQL rows remain authoritative if queue publication fails. See [notification design](notifications.md). Poll for missing receipts every 5 seconds. Optional `NOTIFY` carries a constant wake-up only. PostgreSQL makes notifications visible to listeners, so never send identifiers or secrets through that channel. [PostgreSQL NOTIFY](https://www.postgresql.org/docs/17/sql-notify.html)
6. **Display.** Serve a scoped snapshot and SSE invalidations, then refetch changed resources. Serialize assignment of event numbers through one locked counter row at the end of producer transactions. No sequence high-water mark skipping a late commit. Keep transactions short, lock provider before counter and never in reverse. If replay expires, send reset. Disable buffering and compression on the stream, heartbeat every 15 seconds and reconcile via REST every 60 seconds while disconnected.
7. **Stop.** Mark unready, stop claims, close streams with reconnect hints, finish bounded in-flight work, then close pools. Allow 35 seconds before forced shutdown. Restart with jitter. DB unavailable means no fresh claims, no alerts fabricated from memory and explicit read errors. Mark the last browser snapshot disconnected immediately.

## Capacity model and operating targets

Initial benchmark environment is Linux, 2 vCPU, 2 GiB RAM and 10 GiB free SSD. Targets require measurement. Budget 384 MiB app including password work, 384 MiB collector, 512 MiB PostgreSQL, remainder for OS, disk cache and spikes. Start with app pool 6, queue 3, collector 4, one optional listener, two maintenance connections and reserve at least 5 admin slots. Derive pool limits from the external server budget. No session-dependent listener through a transaction pooler.

At 250 enabled single-request sources every 300 seconds, expect 72,000 requests/day, 0.83/s mean. At 2 seconds mean latency this occupies 1.67 slots on average. Eight slots saturate near a 9.6-second mean. Charge every endpoint and retry against the budget. At 2,000 sources the same cadence would require 6.67 requests/s and about 14 slots at 2 seconds. Benchmark before raising concurrency, use per-origin fairness and slower intervals before horizontal scaling. Catalog size alone does not drive traffic.

Avoid logging or retaining every good poll. Even 200 bytes per poll would be 14.4 MB/day before indexes. Use one mutable heartbeat per source, hourly counters and change-only segments. For 250 sources × 24 × 90 = 540,000 hourly rows, allow ~162 MB at an assumed 300 bytes including indexes. Measure real sizes and bloat weekly. Alert locally at 80% volume use. Cap indexed dimensions per source, summarize older data and prune in small transactions. Never silently truncate incident history to hide capacity errors.

## Failure modes and decision gates

|Risk|Detection and response|Proof before reliance|
|---|---|---|
|A false recovery from a partial feed|Preserve open events and mark coverage partial. Only explicit updates resolve.|Truncated and reordered fixture sequence|
|One slow origin starves peers|Bound deadlines, origin slots, fair rotation, stale alarms independent of fetch loop|250-source load test including hanging origins|
|Compromised collector|Separate DB grants, bounded payloads, app rate caps and no shared secrets. False observations remain possible.|Cross-role negative tests and synthetic flood|
|Queue library expects DDL|Precreate queues as migrator. Disable runtime migration and schema creation. If restricted-role tests fail, use the existing intent table with expiring leases directly.|Crash and upgrade spike before adoption|
|Provider contract drift|Quarantine malformed responses and surface last valid state. Ship a signed catalog correction via image update.|Canary against explicitly permitted feeds only|
|VPS or DB failure removes the whole monitor|Document single-host scope, encrypted restore and optional external checks controlled by operator.|Restore drill with delivery paused|
|Release channels advance unevenly|Use a signed manifest naming both digests. Pin the pair in Compose.|Partial promotion and retry drill|

Record changes to these decisions as short dated notes in `docs/architecture/` with context, alternatives, outcome and a reversal condition.
