# Workspace build

Use Node **24.24.0** and pnpm **10.28.0**. The workspace uses TypeScript **5.9.3** and Node types **24.19.5**, pinned in the root manifest. Engine checks run during installation. pnpm rejects unsatisfied peers with automatic peer installation disabled. Declare any future peer requirements in their consumers and check the resulting lockfile.

The app repository owns one root `pnpm-lock.yaml` for `apps/*` and `packages/*`. Update it from the workspace root using the pinned pnpm version and commit changes with the manifests. The website manages its dependencies in its own repository.

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm -r --if-present run typecheck
```

The two build targets compile empty TypeScript entry points. Both final images run as the non-root `node` user on a pinned multi-platform Node Debian Bookworm slim base. CI builds and runs both targets on Linux amd64 and arm64. On your machine, enable both platforms in Docker Buildx, then reproduce the check.

```sh
bash .github/ci/foundation-images.sh
```

Each container prints its build marker and exits. The test checks its platform, Node version and user with networking disabled. PostgreSQL 17, native dependencies, auth and queue adapters are separate runtime acceptance work. See the [release workflow](../../.github/WORKFLOWS.md) for the service image requirements.
