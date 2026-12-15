#!/usr/bin/env bash
set -euo pipefail
mode="$1"
case "$mode" in
 shell) engines=(chromium); flags=(--only-shell);;
 webkit) engines=(chromium webkit); flags=(--only-shell);;
 full) engines=(chromium); flags=();;
 *) echo "Unknown browser setup mode: $mode" >&2; exit 1;;
esac
started=$(date +%s)
# One shared wall-clock budget prevents an installer or a probe from consuming
# the entire CI job. Timeout failures never count as successful provisioning.
deadline=$((SECONDS+480))
timeout_bin="$(command -v timeout)"
node_bin="$(command -v node)"
# Preserve setup-node/setup-python's selected executables across sudo's PATH.
[[ "$timeout_bin" == /* ]] || timeout_bin="$(pwd -P)/$timeout_bin"
[[ "$node_bin" == /* ]] || node_bin="$(pwd -P)/$node_bin"
source "$(dirname "${BASH_SOURCE[0]}")/turbo-timeout.sh"
if [[ "$mode" == full ]]; then
 python_bin="$(command -v python)"
 [[ "$python_bin" == /* ]] || python_bin="$(pwd -P)/$python_bin"
 cli=("$python_bin" -m playwright)
else
 cli=("$node_bin" "$(pwd -P)/node_modules/playwright/cli.js")
fi
probe=("$node_bin" site/tools/ci/turbo-provision.cjs probe "$mode")
if bounded 45 "$node_bin" site/tools/ci/turbo-provision.cjs check "$mode" &&
   bounded 180 "${cli[@]}" install "${flags[@]}" "${engines[@]}" &&
   bounded 60 "${probe[@]}"; then
 echo "TURBO browser setup: verified fast path in $(($(date +%s)-started))s ($mode)"
 exit 0
fi
echo "TURBO browser setup: full dependency installation fallback ($mode)"
# Playwright installs these runtime libraries from Ubuntu. A failing Microsoft
# feed on the disposable hosted runner must not block Ubuntu package metadata.
if [[ "${RUNNER_ENVIRONMENT:-}" == github-hosted ]]; then
 for source in /etc/apt/sources.list.d/microsoft-prod.list /etc/apt/sources.list.d/microsoft-prod.sources /etc/apt/sources.list.d/microsoft.list; do
  if [[ -f "$source" ]] &&
     grep -q 'https://packages.microsoft.com/ubuntu/' "$source" &&
     ! grep -E 'https?://' "$source" | grep -vq 'https://packages.microsoft.com/ubuntu/'; then
   bounded 15 --root mv "$source" "$source.triggle-disabled"
  fi
 done
fi
# Preserve the runner image's signed Ubuntu sources and ordered mirror list.
for attempt in 1 2; do
 echo "TURBO dependency installation attempt $attempt/2 ($mode)"
 if bounded 240 --root "${cli[@]}" install-deps "${engines[@]}" &&
    bounded 180 "${cli[@]}" install "${flags[@]}" "${engines[@]}" &&
    bounded 60 "${probe[@]}"; then
  echo "TURBO browser setup: verified fallback in $(($(date +%s)-started))s ($mode)"
  exit 0
 fi
 if ((attempt == 1)); then bounded 5 sleep 2; fi
done
echo "TURBO provisioning failed: browser installation or launch probe did not pass ($mode)" >&2
exit 1
