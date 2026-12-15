# Deliverable 3 — Dependency Coverage Matrix

Implemented in [`site/tools/ci/dependency-graph.cjs`](../../../site/tools/ci/dependency-graph.cjs) and [`site/tools/ci/inventory.cjs`](../../../site/tools/ci/inventory.cjs).

## 1. Design Principle: Conservative, Fail-Closed Dependency Intelligence

HYPERDRIVE V2.0 never guesses test independence from filenames or directory names alone. Every mapping below was verified against actual runtime imports (`site/index.html`, `development/g12/build.py`, `site/tools/build_student_release.cjs`, `site/tools/adapt_cloudflare_release.py`, `capacitor.config.json`) and test source inspections.

### Fail-Closed Escalation Rules (Mandatory Invariants)

Any of the following conditions **immediately and unconditionally** escalates the run to **`Fortress`** (full applicable regression inventory):

1. Unavailable, empty, or fallback Git diff (`fallback` set or `changes.length === 0`).
2. Oversized diff (`> 50` changed files in a single PR/push, `MAX_SCOPED_FILES = 50`).
3. Any deleted (`D`), renamed (`R`), copied (`C`), or file-mode-changed (`toMode !== '100644'` or `fromMode !== toMode`) entry—because deletions/renames/mode changes can break implicit references across tests or build scripts.
4. Any unmapped or unknown file path not explicitly matched by a proven dependency rule.
5. Any edit to CI/CD infrastructure (`.github/workflows/*`, `site/tools/ci/*`, `package.json`, `package-lock.json`, `site/tools/run_browser_shard.cjs`).
6. Any edit to security-sensitive files (`teacher-review/firestore.rules`, `teacher-review/firebase.json`, `development/g12/test_auth_security.mjs`, `site/teacher-review.html`, `site/assets/teacher-portal*`, `site/tools/test_teacher_security.cjs`).
7. Any edit to global curriculum metadata or release builders (`site/data/curriculum.js`, `site/data/curriculum.schema.json`, `site/tools/build_student_release.cjs`, `site/tools/student_service_worker.js`, `site/tools/adapt_cloudflare_release.py`, `development/g12/build.py`, `development/g12/production.env`, `site/tools/concept_mobile_qa.cjs`).
8. Any semantic edit to `site/service-worker.js` or `site/index.html` that fails the strict content-proof verifier (Section 3 below).
9. Any newly added test command in `registry.cjs` that is not explicitly audited in `inventory.cjs` (automatically assigned `domains: ['shared-all']`, `securityRelevant: true`, `mathRelevant: true`).

---

## 2. Complete Dependency Coverage Matrix (All 17 Section 5 Categories)

| # | Section 5 Category | Representative Changed Paths | Activated V2 Domains | Minimum Tier | Mandatory Safety Gates Always Retained |
| ---: | --- | --- | --- | --- | --- |
| 1 | **Non-runtime documentation** | `docs/**`, `README.md`, `AGENTS.md`, `*.md` | `smoke`, `security` (adds `exam-papers` if `docs/exam-intelligence/**`) | `Express` | `validate_curriculum.cjs`, `check_site.cjs`, `test_project_status.cjs`, `test_speedguard.cjs`, `test_video_coming_soon.cjs`, `pages-staged`, `npm run test:security` |
| 2 | **Isolated standalone pages / labels** | `site/privacy.html`, `site/error.html` | `smoke`, `security`, `android`, `pages` (privacy/error are Android Play/WebView pages) | `Express` | Smoke + `test_launchpad_android.cjs` + `pages-staged` + `security` |
| 3 | **Grade 9 chapter-specific content & concepts** | `site/data/textbook-exercises/g9-ch{1..9}-*`, `site/data/real-numbers/*`, `site/assets/set-language-journey.js`, `site/assets/set-venn-figures.js`, `site/assets/real-numbers-journey.js`, `site/assets/g9-ch{1..9}-*`, `site/data/g9-ch{1..9}-*` | `smoke`, `security`, `pages`, `g9-ch{N}`, `g9-all` (adds `shared-diagrams` for DiagramGuard chapters `g9-ch2/5/6/7`) | `Precision` | Complete affected G9 chapter unit + Chromium + WebKit + mobile QA + bilingual sweeps + `g9-all` cross-chapter checks + `pages-staged` + `security` |
| 4 | **Grade 9 whole-grade data & clear-math** | `site/data/class-9.js`, `site/data/g9-clear-math.js`, `site/data/g9-independent-practice.js`, `site/assets/g9-socrates*` | `smoke`, `security`, `pages`, `g9-all`, `g9-ch1..g9-ch9`, `shared-math`, `shared-diagrams` | `Integration` | Every Grade 9 unit, Chromium & WebKit test + DiagramGuard + KaTeX + `pages-staged` + `security` |
| 5 | **Grade 10 chapter-specific content & solutions** | `site/data/textbook-exercises/g10-ch{1..8}-*`, `site/data/g10-ch{1..8}-*`, `site/assets/g10-ch{1..8}-*`, `site/assets/grade10-ch{1..8}/**` | `smoke`, `security`, `pages`, `g10-ch{N}`, `g10-all` (adds `shared-diagrams` for `g10-ch3/4/5/6/8`) | `Precision` | Complete affected G10 chapter unit + Chromium + WebKit + mobile + GURU checks + `g10-all` + `pages-staged` + `security` |
| 6 | **Grade 10 whole-grade data & SOCRATES** | `site/data/class-10.js`, `site/data/g10-independent-practice.js`, `site/assets/g10-socrates*` | `smoke`, `security`, `pages`, `g10-all`, `g10-ch1..g10-ch8`, `shared-math`, `shared-diagrams` | `Integration` | Every Grade 10 unit, Chromium & WebKit test + `pages-staged` + `security` |
| 7 | **Grade 12 chapter math / solutions** | `development/g12/edition2025/ch{1..12}*.json`, `development/g12/edition2025/chapter{1..12}*`, `development/g12/test_ch{1..12}*` | `smoke`, `security`, `pages`, `g12-ch{N}`, `g12-build`, `g12-auth`, `g12-socrates`, `cloudflare-release` | `Precision` | `g12-stage` build + affected chapter SymPy/Python + student browser + SOCRATES shards + G12 auth/security + Cloudflare release browser + `pages-staged` + `security` |
| 8 | **Grade 12 difficulty labels only** | `development/g12/edition2025/difficulty.json` (proven label-only diff) | Preserves V1 proven targeted scope + V2 `g12-build`, `g12-auth`, `g12-all`, `g12-socrates` | `Precision` | Full G12 INFINITY + WebKit + auth + `pages-staged` + `security` |
| 9 | **Grade 12 shared reader / auth / build** | `development/g12/build.py`, `development/g12/app/**`, `development/g12/production.env`, `site/assets/socrates-study.*`, `site/revision/**`, `site/assets/matrix-core.js`, `site/assets/matrix-concepts.*`, `site/assets/g12-question-header.*` | All G12 + shared domains → **escalates to `Fortress`** when `build.py` or cross-grade copied `socrates-study.js` is modified | `Integration` / `Fortress` | Full G12 + G9/G10 cross-grade coverage because `build.py` copies these files into Grade 12 |
| 10 | **Shared JavaScript navigation & history** | `site/assets/app.js`, `site/assets/discovery.js`, `site/assets/chapter-hub.js`, `site/assets/problem-difficulty.js` | `smoke`, `security`, `pages`, `shared-ui`, `shared-math`, `g9-all`, `g10-all`, `g9-ch1..9`, `g10-ch1..8`, `cloudflare-release` | `Integration` | All G9/G10 navigation, history, search, mobile, WebKit, bilingual, Cloudflare release + `pages-staged` + `security` |
| 11 | **Shared CSS & accessibility themes** | `site/assets/app.css`, `site/assets/paper-indigo.css`, `site/assets/bond-light.css`, `site/assets/zen-reader.css` | `smoke`, `security`, `pages`, `shared-ui`, `shared-diagrams`, `g9-all`, `g10-all`, `g12-build`, `g12-auth`, `cloudflare-release` | `Integration` | All theme, contrast, mobile touch-target, DiagramGuard, WebKit, and G12 shell tests + `pages-staged` + `security` |
| 12 | **Mathematical rendering & bilingual fonts** | `site/assets/math-notation.js`, `site/assets/vendor/katex/**`, `site/assets/vendor/noto-sans-tamil/**` | `shared-math`, `g9-all`, `g10-all`, all G12 domains (`vendor/katex` & `noto-sans-tamil` copied into G12 → `Fortress`) | `Integration` / `Fortress` | All KaTeX, Tamil rendering, GURU, and Grade 12 rendering tests (Chromium + WebKit) |
| 13 | **Interactive diagrams (DiagramGuard)** | `site/assets/diagramguard*`, `site/assets/diagrams.js`, `site/assets/concept-figures.js`, `site/assets/g10-ch4-diagramguard.js` | `smoke`, `security`, `pages`, `shared-diagrams`, `g9-ch2`, `g9-ch5`, `g9-ch6`, `g9-ch7`, `g10-ch3..6`, `g10-ch8` | `Integration` | Chromium + WebKit DiagramGuard + all diagram-chapter tests + `pages-staged` + `security` |
| 14 | **Service workers & offline caching** | `site/service-worker.js`, `site/tools/student_service_worker.js`, `site/manifest.webmanifest` | **CACHE-constant-only bump** (proven by `serviceWorkerCacheRevisionOnly`): `smoke`, `security`, `pages`, `offline`, `cloudflare-release` (`Precision`). **Any semantic edit**: `Fortress` | `Precision` (proven) / `Fortress` | Offline cache migration, SW unit/browser, `test_cloudflare_release_browser.cjs`, `pages-staged`, `security` |
| 15 | **Exam papers & ECHO** | `site/exam-papers/**`, `tools/echo/**`, `docs/exam-intelligence/**` | `smoke`, `security`, `pages`, `exam-papers`, `g12-exam`, `g12-build`, `g12-auth`, `cloudflare-release` | `Integration` | `tools/echo/generate.py --check`, `test_evidence.py`, `test_exam_papers.cjs`, `test_exam_papers_browser.cjs`, `test_echo_browser.cjs`, G12 exam tests, `pages-staged`, `security` |
| 16 | **Android application & curriculum sync** | `android/**`, `capacitor.config.json`, `site/assets/android-release-policy.js`, `site/assets/curriculum-sync.js`, `site/tools/build_curriculum_sync.cjs` | Pure Gradle/Capacitor/res: `smoke`, `security`, `pages`, `android` (`Express`). Web-bridge JS (`curriculum-sync.js`, `android-release-policy.js`): `smoke`, `security`, `pages`, `android`, `shared-ui`, `offline` (`Integration`) | `Express` / `Integration` | `node tools/test_launchpad_android.cjs` + smoke + `pages-staged` + `security` (plus web-bridge browser tests when JS bridge edited) |
| 17 | **Security, curriculum metadata, generated artifacts, CI/release infra** | `teacher-review/**`, `site/data/curriculum.js`, `site/data/project-status.json`, `.github/workflows/**`, `site/tools/ci/**`, `package*.json`, `site/tools/build_student_release.cjs` | Full inventory (`Fortress`) | `Fortress` | Complete 418+ task applicable regression inventory |

---

## 3. Content-Proven Narrowing Rules (Zero Heuristic Shortcuts)

Two high-frequency files are touched during routine chapter releases and would otherwise force unnecessary `Fortress` escalations unless proven safe by exact diff inspection:

1. **`site/service-worker.js` — CACHE Revision-Only Proof (`serviceWorkerCacheRevisionOnly`):**
   - Compares full before/after Git blobs (`beforeText`, `afterText`) after normalizing **only** the single `const CACHE = '<revision>';` declaration line.
   - Any other change—including fetch handlers, cache matching, navigation fallback, activation cleanup, or `PRECACHE_ASSETS` entries—**fails the proof and escalates to `Fortress`**.
2. **`site/index.html` — Query-Parameter `?v=` Bust-Only Proof (`indexCacheQueryOnly`):**
   - Compares full before/after Git blobs after normalizing **only** the query string (`?...`) on existing local `./...` `<script src>` / `<link href>` attributes.
   - Any added/removed script, DOM/text change, meta tag edit, or CSP edit **fails the proof and escalates to `Fortress`**.

---

## 4. Machine-Readable Exclusion Audit Format

Every plan generated by [`hyperdrive.cjs`](../../../site/tools/ci/hyperdrive.cjs) records `v2Selection` (and `shadowComparison` in shadow mode) with machine-readable per-task exclusions from `classifyV2`:

```json
{
  "tier": "Precision",
  "domains": ["g9-all", "g9-ch2", "pages", "security", "shared-diagrams", "smoke"],
  "ids": ["...86 selected task IDs..."],
  "exclusions": [
    {
      "id": "python development/g12/test_ch6_math.py",
      "category": "dependency-disjoint",
      "reason": "Disjoint from active V2 domains [g9-all, g9-ch2, pages, security, shared-diagrams, smoke]; task covers [g12-ch6] (grades: 12).",
      "taskDomains": ["g12-ch6"]
    }
  ]
}
```

At the `Triggle quality gate`, [`hyperdrive.cjs verify`](../../../site/tools/ci/hyperdrive.cjs) independently re-runs Git diff inspection (`verifyTargetedDiff`) to confirm the candidate commit's actual diff still matches the plan's V2 `tier`, `domains`, and `ids` before accepting any narrowed execution.
