#!/usr/bin/env bash
# The caller owns one shared deadline; each timeout reserves its KILL grace
# inside that deadline, including the privileged dependency installer.
bounded() {
 local limit="$1" remaining=$((deadline-SECONDS)) grace=10
 shift
 if ((remaining <= 1)); then
  echo "TURBO provisioning budget exhausted" >&2
  return 124
 fi
 if ((grace >= remaining)); then grace=$((remaining-1)); fi
 if ((limit > remaining-grace)); then limit=$((remaining-grace)); fi
 if [[ "${1:-}" == --root ]]; then
  shift
  # timeout must have the same privileges as apt/dpkg. Keep its direct child
  # alive after TERM or INT: otherwise an exiting CLI can cancel timeout's KILL
  # timer while a descendant still holds the package-manager lock.
  sudo -n -- "$timeout_bin" --kill-after="${grace}s" "${limit}s" /bin/bash -c '
   trap "while :; do sleep 1; done" TERM INT
   "$@" &
   wait "$!"
  ' -- "$@"
 else
  "$timeout_bin" --kill-after="${grace}s" "${limit}s" "$@"
 fi
}
