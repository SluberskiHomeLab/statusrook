# PostgreSQL adapter feasibility

Run from the repository root with Docker Compose and Buildx. The named test project creates its own PostgreSQL 17 database on an internal network with no published ports. The runner removes the project and database after each run. The application images and existing database volumes are outside this fixture.

```sh
bash tests/feasibility/run.sh amd64
bash tests/feasibility/run.sh arm64
```

The pinned PostgreSQL image resolves to 17.12. The probes use Node 24.24.0 with the frozen pnpm lockfile. Run on the host architecture or enable emulation for the other architecture. Each probe reports the executed Node architecture. GitHub Actions runs both from the required Application checks job.

|Probe|Locked adapters and dependencies|Acceptance evidence|
|---|---|---|
|Auth|Better Auth and its Drizzle adapter 1.7.30, Drizzle 0.45.4, Fastify 5.12.10, pg 8.23.1, @node-rs/argon2 2.2.2|Rejected public sign-up. Bad and expired claim tokens leave the claim available. Injected rollback undoes user, credential, admin and consumption together. Two concurrent claims produce one admin. The owner can sign in and read the session through Fastify. Two distinct Set-Cookie values arrive and the session gets its required attributes. The native binary also verifies and rejects synthetic passwords on each CPU.|
|Queue|pg-boss 12.42.1, pg 8.23.1, @opentelemetry/api 1.9.0|Migration and queue creation run as the non-superuser owner. Two separate queue instances start as the restricted role. A leased job is interrupted, expired and reconciled from the durable intent. A stale generation cannot acknowledge the replacement. The runtime runs maintenance without DDL and the collector role has no queue or intent schema access.|

Durability tests use a synthetic intent and a controlled timestamp change to represent elapsed lease time. The probes operate without notification transports, credentials to external systems or production data. See the [auth boundary](../../docs/security/identity.md#feasibility-evidence) and [queue boundary](../../docs/architecture/notifications.md#queue-feasibility).
