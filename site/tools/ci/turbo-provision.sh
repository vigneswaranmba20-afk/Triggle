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
if [[ "$mode" == full ]]; then
 cli=(python -m playwright)
else
 cli=(node node_modules/playwright/cli.js)
fi
probe=(node site/tools/ci/turbo-provision.cjs probe "$mode")
if node site/tools/ci/turbo-provision.cjs check "$mode" &&
   "${cli[@]}" install "${flags[@]}" "${engines[@]}" &&
   "${probe[@]}"; then
 echo "TURBO browser setup: verified fast path in $(($(date +%s)-started))s ($mode)"
else
 echo "TURBO browser setup: full dependency installation fallback ($mode)"
 if [[ "$mode" == webkit ]]; then
  for source in /etc/apt/sources.list /etc/apt/sources.list.d/ubuntu.sources /etc/apt/apt-mirrors.txt; do
   [ -f "$source" ] || continue
   sudo sed -E -i 's#https?://([a-z0-9-]+\.ec2\.|azure\.)archive\.ubuntu\.com/ubuntu#https://archive.ubuntu.com/ubuntu#g' "$source"
  done
 fi
 "${cli[@]}" install --with-deps "${flags[@]}" "${engines[@]}"
 "${probe[@]}"
 echo "TURBO browser setup: verified fallback in $(($(date +%s)-started))s ($mode)"
fi
