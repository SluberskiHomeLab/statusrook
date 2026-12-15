#!/usr/bin/env bash
set -euo pipefail
# Pinned Linux binaries for hosted runners. Verify before execution.
bin="$(mktemp -d)"
install_tool() {
  local url="$1" digest="$2" name="$3"
  curl --fail --silent --show-error --location --retry 3 "$url" -o "$bin/tool.tgz"
  echo "$digest  $bin/tool.tgz" | sha256sum --check
  tar -C "$bin" -xzf "$bin/tool.tgz" "$name"
}
install_tool https://github.com/aquasecurity/trivy/releases/download/v0.77.0/trivy_0.77.0_Linux-64bit.tar.gz \
  c9504e6ff8184b91e8e7266c84ad8538f76347f1e5488e07cb083855883cd9a6 trivy
echo "$bin" >> "$GITHUB_PATH"
if [[ ${1:-} == check ]]; then
  install_tool https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz \
    8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8 actionlint
  "$bin/actionlint" -shellcheck="" -pyflakes=""
  "$bin/trivy" fs --scanners secret --skip-dirs node_modules --exit-code 1 --no-progress .
fi
