# PROJECT FRESH V1.0

## Before implementation

Main 441c26a84baae78c9de9cbc0408eeb42029aaf77 includes Signature #670,
Quick Revision #671 and canonical routing #672. Quality 49098375200 and
Cloudflare 49100230944 succeeded. Live workers matched the local adapted
build (SHA-256 06f1d38c… and d2df3d14…). The source worker is for authoring.
The web build generates a different worker, then Pages ships a Grade 12
redirect. Cloudflare adapts that verified archive, replaces the redirect
with the independent reader and binds its access worker. The manifest
launches ./ under /site/ on the primary and index.html under /Triggle/site/
on the GitHub mirror. Root links to the student app outside worker scope.

On loopback Chromium at 390 × 844, cold /site/revision/?grade=9&lang=en&chapter=1#set
loaded from the network. After registering #672 and warming that page,
triggle-lightspeed-499d0b8164ac0f2c contained the canonical document,
flow.js, revision.js, revision.css and g9-ch1.json. Changed the server
HTML with a sentinel. Home, ?class=10&chapter=g10-ch1&lang=ta, that bookmark
and its index.html alias all came from the worker, zero HTML requests,
zero sentinels. The alias retained its query and fragment. The earlier
defect was replay of a followed redirect to a manual-redirect navigation.
The #672 canonical redirect fix alone cannot refresh cache-first HTML.
Revision has no independent update listener. Grade 12 (06bc5eb9ec0f2c7e)
revalidates the reader but can switch controllers mid-lesson.

Primary GETs before changes returned DYNAMIC max-age=0 must-revalidate
for /, /site/ and revision/, 308 with preserved query for revision/index.html,
EXPIRED public max-age=14400 must-revalidate for service-worker.js and
revision/revision.js, and private no-store for the senior reader and worker.
This exposes stable names to HTTP caching. It does not prove a custom CDN rule.

## Recovery plan

Keep separate scopes, existing versioned cache families and canonical aliases.
Check deployment identity, stage and verify dependencies before takeover.
Keep the previous release on failure. Defer unsafe interactions. Preserve
URL state, triggle-language, triggle.learned.v119, revision-v1:* session
ratings, g12-preview-language, g12-open-*, MCQ state and curriculum sync
IndexedDB. Leave the Grade 12 lock worker authoritative. For rollback,
revert the faulty change on main via the same checked PR and verified
Pages → Cloudflare pipeline, then compare live identities, assets and
controlled/offline visits again. No site-data reset or blanket purge.

## Implemented contracts

The Pages stage publishes /site/release.json with its checked GITHUB_SHA,
target, scoped version and shell/worker SHA-256. Local ad hoc builds use
null for an unknown commit. The adapter verifies the incoming binding and
recomputes the Cloudflare identity including its Grade 12 worker. The release
record identifies the build. The authority for individual files is the
hash catalogue embedded in each worker. A record alone cannot approve a
candidate. The Android bundle does not publish this record.

| Resource | Online and offline behavior |
| --- | --- |
| Stable HTML and worker | Revalidate. Bound controlled HTML reads to four seconds, verify direct URL, MIME and SHA-256, retain verified fallback. Preserve 4xx and locked responses. |
| Release record | No-store, checked on junior install outside CacheStorage. Independent senior bundle uses its own embedded catalogue. |
| Hashed student JS, CSS and JSON | One year immutable only after confirming the hash in the filename. Versioned CacheStorage and lazy chapters. |
| Revision and vendor files | Revalidate on first fill and carry forward by checked release. Keep canonical directory URLs and browser redirects for aliases. |
| Grade 12 | Existing no-store access policy. Batch-stage the reader, reusing verified identical bodies. Private mode retains its zero-data worker. |
| Sync, media, downloads | Existing independent sync validation. No global cache rules for streams, ranges, PDFs, login or cross-origin traffic. |

Cloudflare API inspection found browser TTL 14400, no Page Rules and no
cache ruleset entrypoint. No zone-wide change or purge. Worker checks use
stable URLs and bypass the HTTP script cache. After an update, all scoped
windows must agree before early activation. Nonresponsive clients defer
except for recognized old builds at the bare home URL. First install or
closing all clients uses the browser lifecycle. An older revision tab
without a listener may need to exit. Hidden tabs, quota limits, offline
devices and browser update scheduling can delay takeover. First-time
offline access and recovery after browser storage eviction cannot be guaranteed.

## Validation ledger

- Rebuilt d00543c and upgraded in Chromium. Tamil, learned progress and
  Grade 10 chapter 6 survived offline. Rejected interrupted installation,
  shell mismatch, invalid metadata and HTML-as-JS. Returned 401/403/404
  and fell back on 503. Preserved an MCQ selection, revision rating and
  diagram dialog across tabs. Three upgrades and reload-loop guard passed.
- Reproduced a followed-redirect ERR_FAILED and verified recovery in one
  document reload. Grade 9/10 bilingual revision aliases, Grade 12
  deferred migration, unrelated sentinel and offline Detailed Mode passed.
- Two local CPU-throttled SpeedGuard attempts exceeded the question-work
  budget. Keep the unchanged hosted performance gate mandatory.
- The hosted risk planner expands npm test and npm run test:browser into
  repository shards. Release evidence, exact post-merge identities and
  live verification belong in the linked PR ledger, since the merge SHA
  does not exist when the artifact inputs are committed. No physical phone.

For Atelier, rebase on this release, preserve both scopes, the hash catalogue,
canonical URLs, memory keys and consent checks. Include new dependencies in
each build and mark in-progress recall or unsaved notebook edits busy.
The current mapping is 29 chapters, three directories, 218 topics and 245
ideas. No Atelier redesign or curriculum edits are included.
