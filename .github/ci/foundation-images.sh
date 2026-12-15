#!/usr/bin/env bash
set -euo pipefail

node_version="$(tr -d '[:space:]' < .nvmrc)"
for arch in amd64 arm64; do
  platform="linux/$arch"
  for service in app collector; do
    image="statusrook-foundation/$service:$arch"
    docker buildx build --platform "$platform" --target foundation --load \
      --tag "$image" --file "apps/$service/Dockerfile" .
    test "$(docker image inspect --format '{{.Os}}/{{.Architecture}}' "$image")" = "$platform"
    test "$(docker run --rm --network none --platform "$platform" "$image")" = "StatusRook $service foundation build"
    docker run --rm --network none --platform "$platform" --entrypoint node "$image" -e '
      const assert = require("node:assert/strict")
      assert.equal(process.versions.node, process.argv[1])
      assert.notEqual(process.getuid(), 0)
    ' "$node_version"
    printf '%s on %s passed with Node %s\n' "$service" "$platform" "$node_version"
  done
done
