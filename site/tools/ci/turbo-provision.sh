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
bounded() {
 local limit="$1" remaining=$((deadline-SECONDS))
 shift
 if ((remaining <= 0)); then
  echo "TURBO provisioning budget exhausted" >&2
  return 124
 fi
 if ((limit > remaining)); then limit=$remaining; fi
 timeout --kill-after=10s "${limit}s" "$@"
}
if [[ "$mode" == full ]]; then
 cli=(python -m playwright)
else
 cli=(node node_modules/playwright/cli.js)
fi
probe=(node site/tools/ci/turbo-provision.cjs probe "$mode")
if bounded 45 node site/tools/ci/turbo-provision.cjs check "$mode" &&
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
   bounded 15 sudo mv "$source" "$source.triggle-disabled"
  fi
 done
fi
if [[ "$mode" == webkit ]]; then
 for source in /etc/apt/sources.list /etc/apt/sources.list.d/ubuntu.sources /etc/apt/apt-mirrors.txt; do
  [ -f "$source" ] || continue
  bounded 15 sudo sed -E -i 's#https?://([a-z0-9-]+\.ec2\.|azure\.)archive\.ubuntu\.com/ubuntu#https://archive.ubuntu.com/ubuntu#g' "$source"
 done
fi
for attempt in 1 2; do
 echo "TURBO dependency installation attempt $attempt/2 ($mode)"
 if bounded 240 "${cli[@]}" install --with-deps "${flags[@]}" "${engines[@]}" &&
    bounded 60 "${probe[@]}"; then
  echo "TURBO browser setup: verified fallback in $(($(date +%s)-started))s ($mode)"
  exit 0
 fi
 if ((attempt == 1)); then bounded 5 sleep 2; fi
done
echo "TURBO provisioning failed: browser installation or launch probe did not pass ($mode)" >&2
exit 1
