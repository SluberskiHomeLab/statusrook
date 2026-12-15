# Planned GitHub Actions

See the [release design](../docs/operations/README.md). The first implementation tasks are D13 and F18. No publishing pipeline runs from the initial scaffold.

|Workflow|Trigger and responsibility|
|---|---|
|checks|Pull requests to stg and main, with read-only permissions and no secrets|
|staging|Push to stg, dual-architecture builds and staging tags|
|beta|Push to main, upgrade checks and signed beta evidence|
|stable|Manual promotion of verified digests, signed artifacts and release notes|
|rescan|Scheduled vulnerability review without tag changes|
