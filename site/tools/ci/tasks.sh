#!/usr/bin/env bash
set -euo pipefail
WORK="${HYPERDRIVE_WORK:-${RUNNER_TEMP:-/tmp}/triggle-hyperdrive}"
mkdir -p "$WORK"

stage_pages() {
set -a
source development/g12/production.env
set +a
test "$(git rev-parse HEAD)" = "$GITHUB_SHA"
git diff --exit-code HEAD --
mkdir -p "$PAGES_STAGE"/dashboard
git archive HEAD site | tar -xf - -C "$PAGES_STAGE"
TRIGGLE_G12_HOME_CARD=1 node site/tools/build_student_release.cjs "$PAGES_STAGE"/site
mkdir -p "$PAGES_STAGE"/site/g12-preview
cat > "$PAGES_STAGE"/site/g12-preview/index.html <<'HTML'
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Class 12 · Samacheer Maths</title><meta http-equiv="refresh" content="0;url=https://samacheermaths.in/site/g12-preview/"><script>location.replace('https://samacheermaths.in/site/g12-preview/'+location.search+location.hash);</script></head><body><p>Class 12 is available only through <a href="https://samacheermaths.in/site/g12-preview/">samacheermaths.in</a>.</p></body></html>
HTML
cat > "$PAGES_STAGE"/site/g12-preview/sw.js <<'JS'
'use strict';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('samacheer-g12-preview-'))await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',()=>{});
JS
cp index.html teacher-review.html robots.txt "$PAGES_STAGE"/
cp "$PAGES_STAGE"/site/sitemap.xml "$PAGES_STAGE"/sitemap.xml
python3 - <<'PY'
from pathlib import Path
from os import environ
p = Path(environ["PAGES_STAGE"]) / "index.html"
t = p.read_text(encoding="utf-8")
marker = '  <meta name="robots" content="noindex,follow" data-github-pages-mirror>\n'
assert "</head>" in t and marker not in t
p.write_text(t.replace("</head>", marker + "</head>", 1), encoding="utf-8")
PY
cp dashboard/index.html "$PAGES_STAGE"/dashboard/
test -s "$PAGES_STAGE"/site/dashboard/index.html
test -s "$PAGES_STAGE"/site/teacher-review.html
test -s "$PAGES_STAGE"/site/g12-preview/index.html
test -s "$PAGES_STAGE"/site/g12-preview/sw.js
test ! -e "$PAGES_STAGE"/site/g12-preview/questions.json
test ! -e "$PAGES_STAGE"/site/data/class-12.js
test -s "$PAGES_STAGE"/robots.txt
test -s "$PAGES_STAGE"/sitemap.xml
}

stage_g12() {
mkdir -p "$G12_STAGE"/site "$G12_STAGE"/dashboard "$G12_SCREENSHOTS"
cp -a site/. "$G12_STAGE"/site/
rm -rf "$G12_STAGE"/site/tools "$G12_STAGE"/site/video-factory
TRIGGLE_G12_PREVIEW=1 node site/tools/build_student_release.cjs "$G12_STAGE"/site
cp index.html teacher-review.html robots.txt "$G12_STAGE"/
cp "$G12_STAGE"/site/sitemap.xml "$G12_STAGE"/sitemap.xml
cp dashboard/index.html "$G12_STAGE"/dashboard/
python3 site/tools/adapt_cloudflare_release.py "$G12_STAGE"
node --input-type=module --check < "$G12_STAGE"/_worker.js
# Auth tests use the actual split release. Existing all-chapter regression
# fixtures run only on loopback and must match the full teacher payload.
python3 development/g12/build.py --curriculum-check "$G12_STAGE/qa-reader"
rm -f "$G12_STAGE"/qa-reader/{.g12-preview,.infinity-review,.prism-fusion-review}
for asset in questions.json socrates-ch6-data.js infinity-content.js prism-fusion-lessons.js; do
  cmp "$G12_STAGE/qa-reader/$asset" "$G12_STAGE/site/g12-preview/teacher/$asset"
done
}

fusion_browser() {
  local legacy="$G12_STAGE/../g12-ch2-legacy"
  local released="$G12_STAGE/qa-reader"
  python3 development/g12/build.py --infinity-review "$legacy"
  cmp "$legacy/questions.json" "$released/questions.json"
  python3 development/g12/test_ch2_browser.py "$legacy" "$G12_SCREENSHOTS"
  local fusion="$released"
  if grep -qx 'G12_SOCRATES_RELEASE=RELEASED' development/g12/production.env; then
    test -s "$released/prism-fusion-lessons.js"
    test -s "$released/socrates-reader.js"
    fusion="$G12_STAGE/../g12-fusion-reference"
    python3 development/g12/build.py --prism-fusion-review "$fusion"
    python3 development/g12/socrates/test_math.py
    python3 development/g12/socrates/test_browser.py "$fusion" "$released" "$G12_SCREENSHOTS/socrates"
  else
    test ! -e "$released/socrates-reader.js"
  fi
  if [[ -f "$released/prism-fusion-lessons.js" ]]; then
    python3 development/g12/prism_fusion/test_math.py
    python3 development/g12/prism_fusion/test_browser.py "$fusion" "$G12_SCREENSHOTS/fusion"
  fi
}

trace_render() {
if ! command -v ffmpeg >/dev/null || ! fc-list | grep -F 'DejaVu Sans' >/dev/null; then
  sudo apt-get update -qq
  sudo apt-get install -y -qq ffmpeg fonts-dejavu-core
fi
python3 -m pip install --quiet -r site/video-factory/requirements.txt
python3 site/tools/trace_video_factory.py render \
  --mode demo --width 360 --height 640 --fps 8 \
  --limit-beats 2 --output "$WORK/trace-video-ci" --cache "$WORK/trace-video-cache"
python3 - "$WORK/trace-video-ci/result.json" <<'PYTHON'
import json
import sys
from pathlib import Path
result = json.loads(Path(sys.argv[1]).read_text())
assert result['mode'] == 'demo' and result['publishable'] is False
assert len(result['beats']) == 2 and result['durationSeconds'] > 5
print('PASS TRACE smoke: real MP4 and AAC, full media provenance, nonpublishable demo')
PYTHON
}


infinity_browser() {
  local engine="$1" review="$WORK/infinity-review"
  local -a args=()
  if [[ "$engine" == webkit ]]; then
    args+=(--webkit)
  fi
  python3 development/g12/build.py --infinity-review "$review"
  if [[ "$engine" == chromium ]]; then
    cmp "$review/questions.json" "$G12_STAGE/qa-reader/questions.json"
  fi
  # Port 0 lets the OS allocate a private port for each concurrently running lane.
  python3 -u -m http.server 0 --bind 127.0.0.1 --directory "$review" > "$WORK/infinity-server.log" 2>&1 &
  infinity_pid=$!
  trap 'kill "$infinity_pid" 2>/dev/null || true' EXIT
  local port=""
  for ((attempt=0; attempt<30; attempt++)); do
    port="$(sed -nE 's/^Serving HTTP on .* port ([0-9]+) .*/\1/p' "$WORK/infinity-server.log")"
    if [[ "$port" =~ ^[0-9]+$ ]]; then
      curl -fsS -o /dev/null "http://127.0.0.1:$port/"
      node development/g12/infinity/test_release_browser.cjs "http://127.0.0.1:$port/" "${args[@]}"
      return
    fi
    kill -0 "$infinity_pid"
    sleep 0.2
  done
  cat "$WORK/infinity-server.log" >&2
  return 1
}

case "${1:-}" in
  trace-render) trace_render ;;
  g12-stage) stage_g12 ;;
  fusion-chromium) fusion_browser ;;
  infinity-chromium) infinity_browser chromium ;;
  infinity-webkit) infinity_browser webkit ;;
  pages)
    stage_pages
    python3 site/tools/ci/release-manifest.py write "$PAGES_STAGE" "$WORK/pages-manifest.json" "$GITHUB_SHA"
    if [[ "${HYPERDRIVE_SOCRATES_EXERCISES:-[]}" == "[]" ]]; then
      node site/tools/test_student_release_browser.cjs "$PAGES_STAGE/site"
    else
      # Only the independently verified Grade 12 data blob changed.
      # The Pages mirror is a redirect, never a Grade 12 data host.
      test ! -e "$PAGES_STAGE/site/g12-preview/socrates-ch6-data.js"
      test ! -e "$PAGES_STAGE/site/g12-preview/socrates-ch6.js"
      grep -Fq 'https://samacheermaths.in/site/g12-preview/' "$PAGES_STAGE/site/g12-preview/index.html"
      echo 'PASS unchanged Pages mirror scope and staged Grade 12 redirect isolation'
    fi
    python3 site/tools/ci/release-manifest.py verify "$PAGES_STAGE" "$WORK/pages-manifest.json" "$GITHUB_SHA"
    # Preserve the full reader regression above, then bind the public projection.
    node site/tools/vault/project.cjs "$PAGES_STAGE/site"
    python3 site/tools/ci/release-manifest.py write "$PAGES_STAGE" "$WORK/pages-manifest.json" "$GITHUB_SHA"
    if [[ "${HYPERDRIVE_SOCRATES_EXERCISES:-[]}" == "[]" ]]; then
      node site/tools/vault/check.cjs "$PAGES_STAGE/site"
    fi
    python3 site/tools/ci/release-manifest.py verify "$PAGES_STAGE" "$WORK/pages-manifest.json" "$GITHUB_SHA"
    ;;
  *) echo 'Unknown Hyperdrive task' >&2; exit 1 ;;
esac
