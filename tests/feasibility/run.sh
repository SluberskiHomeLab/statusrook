#!/usr/bin/env bash
set -euo pipefail

export FEASIBILITY_ARCH="${1:?Usage: bash tests/feasibility/run.sh amd64|arm64}"
case "$FEASIBILITY_ARCH" in
  amd64|arm64) ;;
  *) echo "Unsupported architecture: $FEASIBILITY_ARCH" >&2; exit 2 ;;
esac
project="statusrook-probe-$FEASIBILITY_ARCH-$$"
compose=(docker compose --project-name "$project" --file tests/feasibility/compose.yml)
cleanup() {
  "${compose[@]}" down --volumes
}
trap cleanup EXIT
"${compose[@]}" build probes
"${compose[@]}" up --abort-on-container-exit --exit-code-from probes
