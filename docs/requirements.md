# Product requirements

> Design specification for a future release. Implementation is tracked in the [project milestones](https://github.com/statusrook/statusrook/milestones).

An operator diagnosing an outage often has to check several vendors, separate regional incidents from global ones and remember which feeds have gone silent. StatusRook should answer **what changed, who reported it, which of our dependencies could be affected and how current is the evidence?** It reports vendor statements. It cannot establish end-user availability.

## Scope and users

- **Owner** — I can install on my server, recover access without email, control users and integrations, and back up everything needed to restore.
- **Operator** — I can watch the regions and services we use, route meaningful changes to approved destinations and investigate missing alerts.
- **Viewer** — I can determine whether a problem is confirmed, planned or simply unverified and open the original report.
- **Contributor** — I can add a supported feed with YAML, evidence and synthetic tests, without setting up a SaaS account.

Pilot means a private deployment with ten accepted providers. The application repository and published staging, beta and stable images are public throughout the pilot. Keep pilot data, credentials and access private. Stable requires every pilot and stable row below and 100–250 accepted providers. StatusRook is exclusively self-hosted. The project has no hosted service, sales, paid plans, license server or feature gates on its roadmap. Future self-hosted work may include synthetic probes, authenticated cloud-account feeds, mobile apps, escalation schedules, localization and automatic catalog updates. None is needed to use the self-hosted release.

## Requirements and acceptance

|ID · phase|Workflow and observable result|
|---|---|
|R01 · pilot|Run the documented Compose setup, obtain a one-use local token, create the first administrator, confirm base URL, timezone and optional SMTP, choose a monitor, see a first result. Resume incomplete steps after restart. A concurrent second claim fails.|
|R02 · pilot|Local login, logout, admin-created users, deactivation and three roles. Show effective permissions. Deny changes immediately after revocation and protect the last local admin. Password setup works without sending email.|
|R03 · pilot|Catalog searches name, aliases and ID case-insensitively. Combine category, region, capability and monitored filters, persist shareable query state and offer clear filters on zero results. Show official link, available granularity, cadence and limitations before enabling.|
|R04 · pilot|Select all or named components and regions. Preview the matching scopes. Reject impossible pairs. Warn on unknown scope or retired dimensions. Two monitors for one provider share the same fetch. Disabling the last stops polling.|
|R05 · pilot|Dashboard groups active impact, planned work, data issues and healthy monitors. Show vendor severity, scope, last validated time, age and next attempt. Stale impact always carries “last reported”. Empty state leads to catalog. Show loss of connectivity without turning a green cached row into current evidence.|
|R06 · pilot|Timeline displays source, upstream timestamp, first seen, sorted updates, severity changes, dimensions and resolution. Show late corrections without changing the original observation time. Link safely to vendor. No duplicate cards on replay.|
|R07 · pilot|Separate planned, active, postponed, cancelled and completed maintenance. Show local timezone and UTC, overlap with disruptions and missing end time. Elapsed schedule alone never proves recovery.|
|R08 · pilot|Create, preview, test, pause and edit rules for monitors, kinds, severity and transitions. Include SMTP and signed webhooks. A synthetic test is labeled, recorded and isolated from real history. A failed send is visible and retryable.|
|R09 · pilot|Show collector build, heartbeat, overdue work, failed sources, latest valid check, next retry and delivery queue age. Distinguish upstream failures from a stopped collector and a broken browser stream.|
|R10 · pilot|Settings for instance name, display timezone, retention defaults, polling bounds and notification channels. Lock environment-controlled values with explanatory text. Reject unsafe overrides server-side. Audit changes without secrets.|
|R11 · stable|Incident and maintenance reports for 24 hours, 7/30/90 days and custom UTC ranges up to 366 days. Filter by monitor, scope and provider. Show counts, impacted minutes, maintenance, unknown time and coverage. CSV export matches the screen with explicit timezone, formula-safe text and provenance.|
|R12 · stable|Add Slack, Discord and Microsoft Teams Workflows with test messages, channel-specific errors, rate limit handling and credential rotation. Delivery history filters by channel, time, event and outcome with redacted attempts and audited replay.|
|R13 · stable|Optional generic OIDC with explicit subject mapping, denied unprovisioned accounts, safe logout and tested local break-glass login. Show actionable issuer failure while preserving local access.|
|R14 · stable|Documented versioned REST resources, read-only scoped API tokens, cursor pagination, limits, errors and authenticated SSE. Pilot UI already uses the corresponding session endpoints. A user can retrieve incidents from a script without browser cookies.|
|R15 · stable|All adapter families in [provider specification](providers/adapters.md) have synthetic conformance tests. Ship 100–250 independently reviewed integrations. Admin can mount validated custom public definitions locally. No arbitrary scripting or runtime URL entry.|
|R16 · stable|Public source and both images available without sign-in. Reproducible dual-architecture releases, working clean install, external PostgreSQL path, verified backup/restore, rollback and owner recovery. No mandatory connection to StatusRook services.|

## Interaction and reporting rules

Navigation order is Overview, Providers, Incidents, Maintenance, Reports, Notifications, Health, Settings. Hide unauthorized controls while enforcing permissions independently. On small screens stack impacted services first. Pair text and icons with color, support keyboard focus and reduced motion, use semantic tables and polite announcements for changed totals. Avoid reordering focused rows. Default to system theme and a readable compact density. Provide loading, empty, error, stale and retry paths for every data view. Show confirmation and scope before removing a monitor or destination.

**Time math.** Use half-open UTC windows [from,to), clip observed intervals to periods actually monitored and intersect with known coverage. Count distinct incident IDs overlapping the window and separately count newly opened events. Union simultaneous affected intervals per monitor before summing minutes. Count degraded or worse as impacted. Show maintenance as its own overlapping series. Time without fresh, conclusive evidence is unknown. A feed listing incidents alone can establish impact, never an all-clear from silence. No SLA percentage. Preserve source-reported dates separately from observation-based metrics. Example for one 60-minute window with 10 unknown minutes and fresh impacts at minutes 5–20 and 15–25 fully outside the gap gives 50 known minutes, 83.3% coverage and 20 impacted minutes. Missing history before enablement is outside the denominator.

## Validation without telemetry

Use volunteer observations and local synthetic tests. Target four of five first-time testers reaching a live monitor in ≤10 minutes after prerequisites, four of five identifying stale versus outage within 30 seconds, zero false resolutions across the failure corpus, and zero unintended outbound calls with no monitors or integrations enabled. Target p95 dashboard API under 500 ms at 250 sources and 10 concurrent readers, committed change to UI under 5 seconds p95 and first delivery attempt under 30 seconds p95 with a healthy queue. Measure detection separately from vendor publication delays. Reassess after pilot and before each stable release.
