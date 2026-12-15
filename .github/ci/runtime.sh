#!/usr/bin/env bash
set -euo pipefail
# A missing implementation must never produce an apparently tested image.
runtime=0
for service in app collector; do
  if grep -Eiq '^[[:space:]]*FROM[[:space:]]' "apps/$service/Dockerfile"; then
    runtime=$((runtime+1))
  fi
done
if (( runtime == 0 )); then
  echo "Scaffold validated. There are no runnable service Dockerfiles." >> "$GITHUB_STEP_SUMMARY"
  if [[ ${PUBLISH_IMAGES:-} == true ]]; then
    echo "::error::Publishing requested without runnable services"
    exit 1
  fi
  echo "runtime=false" >> "$GITHUB_OUTPUT"
  exit 0
fi
if (( runtime != 2 )); then
  echo "::error::Both app and collector must be buildable together"
  exit 1
fi
for service in app collector; do
  docker buildx build --load --tag "statusrook/$service:check" --file "apps/$service/Dockerfile" .
done
export APP_IMAGE=statusrook/app:check COLLECTOR_IMAGE=statusrook/collector:check
pnpm run test:integration
pnpm run test:smoke
if [[ $GITHUB_REF == refs/heads/main || ${GITHUB_BASE_REF:-} == main ]]; then
  for suite in e2e install external-db upgrade rollback; do
    pnpm run "test:$suite"
  done
fi
echo "runtime=true" >> "$GITHUB_OUTPUT"
