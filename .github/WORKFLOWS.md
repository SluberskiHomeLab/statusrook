# Continuous integration and releases

All workflow definitions live in [workflows](workflows). Actions use full commit pins. Third-party CLI downloads are checked against fixed SHA-256 hashes. Recheck hashes, upstream source and runner compatibility together when updating pins.

## Active checks

|Entry point|What runs|
|---|---|
|[Application](workflows/ci.yml) on PRs, pushes to stg and main, or manual dispatch|Read-only dependency, workflow, secret, license, provider, API, Compose and release policy checks. Runs workspace lint, type checking and tests as packages add them.|
|[Security rescan](workflows/rescan.yml) weekly or manually|Check source and dependencies again. Once publishing is active, rescan both platform images for each channel. Never mutate a tag.|
|[Promote stable](workflows/stable.yml) manually from main|Verify signed successful main beta evidence, rescan and promote the tested pair. No build step.|

Use the GitHub check **Application checks** on pull requests to both branches. A solo maintainer can merge their own PR when checks and review conversations are clear. Keep stg current with main. Tagged releases are immutable. Maintain version history by releasing corrections under new versions.

The [repository controls](../docs/security/repository.md) describe public and private boundaries, forked PR permissions and the solo review record.

## Before publishing images

CI builds and runs the app and collector `foundation` targets on both supported architectures. They are local compilation checks. Publishing the service images requires both Dockerfiles to provide a `runtime` target and pass the integration gate. Setting PUBLISH_IMAGES prematurely fails the gate. Manual dispatch of Application checks never publishes.

1. Add both service `runtime` targets using the repository root as context. Populate both Compose files. Implement the root pnpm test scripts before enabling publication. The smoke and integration suites must consume APP_IMAGE and COLLECTOR_IMAGE, including digest references. Keep fixtures synthetic.
2. Both branches require `test:smoke` and `test:integration`. Main also requires `test:e2e`, `test:install`, `test:external-db`, `test:upgrade` and `test:rollback`. The release checks repeat on native amd64 and arm64 runners against pulled candidates. Job failures block channel publication.
3. Verify ownership and plan eligibility and create both public repositories. Follow the [Docker Hub publisher guide](../docs/operations/docker-hub.md) for credentials. Configure [GitHub environments](https://github.com/statusrook/statusrook/settings/environments) as follows. GitHub OIDC supplies keyless signing identity.

|Environment|Allowed branch|Purpose|
|---|---|---|
|docker-staging|stg|Candidate images, stg-SHA and stg|
|docker-beta|main|Candidate images, beta-SHA and beta|
|docker-stable|main|Manual promotion to vX.Y.Z and latest|

4. After exercising the tests, set the [repository variable](https://github.com/statusrook/statusrook/settings/variables/actions) PUBLISH_IMAGES to true. Merge into stg first. Confirm anonymous digest readback and both architectures. Then merge a PR to main. Keep the token out of PR, smoke and scan-only jobs.
5. Review the beta run including its exact digest pair, SBOMs, provenance, checks and signed evidence. Evidence expires after 30 days. Rerun **all** jobs together if rebuilding a failed candidate. An existing SHA tag cannot be replaced with different bytes. Use a new commit if necessary.

## Stable release

Only dispatch from the current main workflow. Provide a canonical numeric version such as `1.0.0` and a full lower-case 40-character beta commit SHA. Check the [release policy](../docs/operations/README.md) and confirm the catalog has at least 100 approved entries. The verifier checks ancestry, version ordering, the originating push run, signed record, per-platform manifests and current vulnerability results. The promotion job signs the source and asset manifest plus the data-only website export and publishes a GitHub Release with a pinned image pair. The project site reads the export over public GitHub endpoints. There is no outbound private-repository dispatch.

Registry writes across images are separate operations. Before retrying a failure inspect both version tags, the release draft, the recorded previous pointers and the candidate manifest. A failed mutable tag update attempts restoration only if the tag still references the attempted digest. A first publication has no previous pointer to restore. Never overwrite a conflicting tag. Resolve partial publication with the identical signed pair or a new version. Prefer the signed digest manifest over floating tags.

## Local checks

Install Node 24 and pnpm 10.28.0. From the root, use a Python 3.12 virtual environment for the CI dependencies.

```sh
pnpm install --frozen-lockfile
python -m pip install --require-hashes -r .github/ci/requirements.txt
reuse lint
python .github/ci/contracts.py
python .github/ci/test_contracts.py
python .github/ci/test_release.py
docker compose config --quiet
docker compose -f docker-compose-dev.yml config --quiet
```
