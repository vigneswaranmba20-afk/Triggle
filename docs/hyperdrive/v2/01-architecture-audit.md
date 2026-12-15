# Deliverable 1 — HYPERDRIVE V2.0 Architecture Audit

## 1. Mandatory Release Precondition Verification (AURORA V1.0)

Before implementing any HYPERDRIVE V2.0 changes, the AURORA V1.0 production release precondition was independently verified against live GitHub API records:

| Verification Item | Observed Record | Status |
| --- | --- | --- |
| PR #682 (`AURORA V1.0 — Grade 9 Sets`) | Merged at `2026-12-15T02:39:48Z` into `main`; head SHA `b2e735fb...`, merge commit SHA `10070e7ec1ed5e1bb649167b7fc7f75054ec1bbc` | Verified |
| Pre-merge PR CI (`smart-ci.yml`) | Run [`49444551890`](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49444551890) — `success` | Verified |
| Post-merge `main` CI (`smart-ci.yml`) | Run [`49448613881`](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49448613881) — `success` (GitHub Pages published) | Verified |
| Cloudflare Direct Deployment & Live Verification | Run [`49452306446`](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49452306446) — `success` (all 18/18 steps passed) | Verified |
| Engineering Retrospective | [`PR #682#issuecomment-7721225581`](https://github.com/vigneswaranmba20-afk/Triggle/pull/682#issuecomment-7721225581) read in full | Verified |
| Branch Protection Ruleset | Ruleset `27342603` (`Triggle Quality Protection`), required check: `Triggle quality gate`, merge methods: `merge`, `squash`, `rebase` | Verified |
| Isolated V2.0 Branch | `hyperdrive/v2-intelligent-execution` branched directly from `10070e7ec1ed5e1bb649167b7fc7f75054ec1bbc` | Verified |

---

## 2. Independent Verification of Preliminary AURORA Findings (Section 3)

Artifacts `hyperdrive-plan` (`plan.json`) and `hyperdrive-history` (`history.json`) were downloaded from both AURORA PR run `49444551890` and post-merge `main` run `49448613881`. Every preliminary finding in Section 3 is **independently confirmed**, alongside two deeper structural discoveries:

| Metric | Prompt Observation (Section 3) | Measured PR #682 (`49444551890`) | Measured Post-Merge `main` (`49448613881`) |
| --- | --- | ---: | ---: |
| Registered test commands | 419 | **419** | **419** |
| Executed test commands | 417 | **417** (`trace-render` + `g12-staged` not scheduled as separate tasks; `pages-staged` runs in `browser-0`) | **417** |
| Total active workflow jobs | 29 (incl. `plan` & `quality`) | **29** (27 lane jobs + `plan` + `quality`) | **30** (+ `publish`) |
| Browser regression lanes | 10 | **10** (3 WebKit + 7 Chromium) | **10** (3 WebKit + 7 Chromium) |
| Grade 12 preview lanes | 15 | **15** (1 math/security + 2 student + 12 SOCRATES) | **15** (1 math/security + 2 student + 12 SOCRATES) |
| Wall-clock (plan end → quality end) | ~21m 38s | **21m 36s** (`1,296 s`: `02:12:00Z → 02:33:36Z`) | **26m 39s** (`1,599 s`) |
| Total billable runner minutes | Not specified | **204.75 min** | **207.18 min** |
| — Setup time across all lanes | Not specified | **34.44 min** (16.8% of total) | **35.90 min** (17.3% of total) |
| — Test execution time across all lanes | Not specified | **167.47 min** (81.8% of total) | **168.08 min** (81.1% of total) |
| — Queue wait time across all lanes | Not specified | **33.73 min** (max single-job queue: **308 s**) | **26.52 min** (max single-job queue: **236 s**) |
| Git Tree SHA | Same code | `836eedbc021491d60d8f26e907c56bbd3245d2b4` | `836eedbc021491d60d8f26e907c56bbd3245d2b4` (**byte-identical!**) |

### Critical Empirical Nuance on PR #682's FORTRESS Trigger

Section 3 notes that PR #682 triggered FORTRESS. Inspecting the exact 18 files modified in PR #682 reveals **two distinct root causes**:

1. **V1 lacked chapter-level execution paths entirely:** Even if PR #682 had modified *only* `site/assets/set-language-journey.js`, V1 only permitted narrowed execution for `development/g12/edition2025/difficulty.json` (and textbook math-layout proofs); every other change fell through to `Fortress`.
2. **PR #682 itself also modified shared cross-grade infrastructure:** Among its 18 files, PR #682 edited `site/tools/concept_mobile_qa.cjs` (shared mobile QA harness used across Grades 9 & 10), `site/assets/socrates-study.js` (**directly copied into the Grade 12 student reader by `development/g12/build.py`**), and `site/assets/zen-reader.css` (global reader stylesheet). Therefore, **even under a precise dependency graph**, PR #682's exact 18-file commit *legitimately* requires cross-grade validation (`Fortress`), whereas a clean chapter-isolated redesign (such as Grade 9 Sets or Grade 9 Real Numbers without modifying `socrates-study.js` or shared harnesses) safely narrows to `Precision` (~86–103 tasks, 10 jobs, 0 G12 builds).

---

## 3. Five Root-Cause Performance Defects Discovered in HYPERDRIVE V1

### Defect A — Silent 27-Lane History Ingestion Bug (`site/tools/ci/schedule.cjs:32`)

In V1, `schedule.cjs` validated downloaded `history.json` files with:
```js
if (metrics.lanes.length > maxLanes + 6) return null; // maxLanes = 10 -> cap = 16!
```
When Grade 12 SOCRATES shards expanded total lanes to **27**, `27 > 16` caused V1 to **silently reject every single `history.json`** published on `main`. Consequently:
- Every browser scheduling decision fell back to hardcoded 2025 timings in `turbo-baseline.json` (missing 7 newer browser tests).
- On run `49448613881`, WebKit lanes finished in **456 s – 528 s** while Chromium lanes ran **613 s – 862 s**—a **406-second** imbalance across the 10 browser runners.

**V2 Fix:** Raised sanity cap to `maxLanes + 24`, added `g12Samples()` extraction, and recalibrated `turbo-baseline.json` from runs `49448613881` & `49444551890`. All 10 browser lanes now balance within **4.1 s** (`674.5 s – 678.6 s`).

### Defect B — Severe Grade 12 Student-Lane Imbalance (The Real 20m 44s Critical Path)

Measured per-lane breakdown from post-merge `main` run `49448613881`:

| Lane | Setup Class | Tasks | Setup | Test Exec | Job Duration | Queue Wait |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `g12-preview-student-2` | `chromium-python` | 11 | 86 s | **1,153.1 s** | **1,244 s (20m 44s)** | 225 s |
| `browser-6` | `chromium` | 12 | 62 s | 789.2 s | 862 s (14m 22s) | 2 s |
| `browser-4` | `chromium` | 12 | 64 s | 784.5 s | 856 s (14m 16s) | 3 s |
| `browser-8` | `chromium` | 12 | 71 s | 773.8 s | 851 s (14m 11s) | 2 s |
| `browser-5` | `chromium` | 11 | 72 s | 724.7 s | 805 s (13m 25s) | 61 s |
| `g12-preview-student` | `chromium-python` | 8 | 77 s | 715.4 s | 800 s (13m 20s) | 3 s |
| `browser-0/1/2` | `webkit` | 6–9 | 114–135 s | 334–389 s | 456–528 s | 2 s |
| `g12-preview` | `chromium-python` | 88 | 68 s | 346.3 s | 423 s (7m 03s) | 83 s |
| `g12-preview-socrates-1..12` (×12) | `chromium-python` | 1 each | 60–91 s | 119–193 s | 210–275 s each | **up to 236 s** |
| `core` | `tooling` | 192 | 37 s | 94.7 s | 138 s (2m 18s) | 2 s |
| `security` | `tooling` | 1 | 39 s | 11.4 s | 57 s | 2 s |

V1 used a hardcoded `studentSeconds` table that underestimated heavy chapters (`ch4`, `ch5`, `ch9`, `ch10`) by **3.5×–4×**, packing 11 heavy chapters into `g12-preview-student-2` (`1,153.1 s` test time alone + `225 s` queue wait = `24.5 min` from trigger).

**V2 Fix:** Dynamic LPT packing (`scheduleG12Lanes`) using real calibrated per-test timings across **3 balanced student lanes** (`708.2 s – 715.7 s`, 7.5 s spread) and **4 balanced SOCRATES lanes** (3 shards per lane, `493.8 s – 501.3 s`).

### Defect C — 15× Duplicated Grade 12 Staging Builds & Non-Runtime Bloat

Every one of V1's 15 Grade 12 lanes independently executed `stage_g12()` (`development/g12/build.py` + copying the entire `site/` directory—including 450+ scripts in `site/tools/` and `site/video-factory/`). That ran 15 identical builds per CI run (30 identical builds across PR + post-merge `main`), wasting both CPU time and disk I/O.

**V2 Fix:** Dedicated `g12-stage` producer job builds once (~13.8 s), prunes non-runtime `site/tools` and `site/video-factory`, produces a cryptographically signed manifest + tar.gz (1,326 runtime files, 42.1 MB), scans for secrets and private teacher data, and distributes it to the 8 consuming G12 lanes (~3.0 s verified unpack per lane).

### Defect D — 27-Job Burst Exceeding GitHub Actions Concurrency Limits

Launching 27 parallel lane jobs immediately after `plan` exceeded GitHub Actions' 20-concurrent-job runner pool, stranding 7–9 jobs in queue for **140 s – 308 s** each (totaling **33.73 runner-minutes** of dead wait on PR #682 and **26.52 min** on `main`, and adding `225 s` directly onto the critical path of `g12-preview-student-2`).

**V2 Fix:** Consolidating 12 single-shard SOCRATES lanes into 4 balanced 3-shard lanes and keeping 3 balanced student lanes reduces peak concurrent lane jobs in a full FORTRESS run from **27 → 19**—fitting cleanly **under** the 20-runner concurrency ceiling, eliminating self-inflicted queue stalls.

### Defect E — 100% Redundant Post-Merge Re-Execution on Identical Git Tree

PR #682 (`49444551890`) and post-merge `main` (`49448613881`) tested the **exact same Git tree SHA** (`836eedbc021491d60d8f26e907c56bbd3245d2b4`), yet `main` spent another **207.18 runner-minutes** and **26m 39s** re-running all 417 identical commands before Pages and Cloudflare could deploy.

**V2 Fix:** Cryptographic pre-merge → post-merge evidence reuse ([`evidence-reuse.cjs`](../../../site/tools/ci/evidence-reuse.cjs)) verifies identical `treeSha`, identical `toolchainFingerprint`, same-repo non-fork PR merge provenance, trusted workflow path, ≤24 h freshness, and complete passing evidence—reusing verified tests while **always executing fresh** `pages-staged`, `npm run test:security`, `validate_curriculum.cjs`, `check_site.cjs`, and `test_project_status.cjs`.

---

## 4. Complete CI/CD & Repository Architecture Map

### 4.1 Core Release Pipeline (Preserved Intact)

```
PR / Push to main
   │
   ▼
[.github/workflows/smart-ci.yml] ("Triggle risk-based quality")
   ├── plan             (computes V2 dependency graph, shadow/enforce plan, reuse verification)
   ├── core             (unit, curriculum, ECHO, TRACE, Launchpad Android checks)
   ├── g12-stage        (NEW V2: builds + hashes + secret-scans immutable G12 stage once)
   ├── full-browser     (dynamic 1..10 Chromium + WebKit shards; browser-0 builds pages-release)
   ├── security         (Firestore emulator security rules with Java 21)
   ├── g12-preview      (dynamic 1..8 G12 math, 3 student, 4 SOCRATES lanes consuming g12-stage)
   ├── android-audit    (manual workflow_dispatch audit=android only)
   ├── quality          ("Triggle quality gate" — REQUIRED BY RULESET 27342603)
   └── publish          (main push only: delegates to deploy.yml -> GitHub Pages)
                              │
                              ▼ (workflow_run on completed Pages publish)
                    [.github/workflows/cloudflare-direct.yml]
                    (builds authenticated G12 + Cloudflare Worker, deploys to Cloudflare Pages,
                     runs live verification against samacheermaths.in)
```

### 4.2 Secondary Workflows Audited (45 Total Workflow Files in `.github/workflows/`)

- **Authoritative & Release Workflows (4):** `smart-ci.yml`, `deploy.yml`, `cloudflare-direct.yml`, `android-build.yml`.
- **Path-Filtered Feature / Verification Workflows (24 with `pull_request`/`push` triggers):** e.g. `curriculum-sync-verify.yml` (Android sync manifest verification), `g12-preview-entry.yml`, `g9-neon-visual-qa.yml`, `neon-m03-live-production-qa.yml`, `turbo-benchmark.yml`, and TRACE media/audio review workflows. None are required by Ruleset `27342603` and none were deleted or broken by HYPERDRIVE V2.0; recommendations for future consolidation are documented in Deliverable 4 (`04-redundancy-analysis.md`).
- **Manual / Historical Audit Workflows (17 `workflow_dispatch`-only):** e.g. `validate.yml`, `test.yml`, `browser-shards.yml`, `live-g9-concepts-smoke.yml`, `live-g10-recovery-smoke.yml`. Zero automatic PR/push overhead.

### 4.3 Critical Non-Obvious Repository Dependencies Discovered by Inspection

1. **Grade 12 Build Copies Live Files from `site/` (`development/g12/build.py`):**
   - `site/assets/socrates-study.js`, `site/assets/socrates-study.css`
   - `site/revision/*`
   - `site/assets/matrix-core.js`, `site/assets/matrix-concepts.js`, `site/assets/matrix-concepts.css`
   - `site/assets/g12-question-header.js`, `site/assets/g12-question-header.css`
   - `site/assets/vendor/katex/*`, `site/assets/vendor/noto-sans-tamil/*`
   - `site/exam-papers/*`
   - `site/icons/icon-192-v2.png`, `site/icons/icon-512-v2.png`, `site/icons/favicon.ico`
   - `site/tools/fresh_client.js`, `site/tools/fresh_worker.js`
   - `site/assets/app.css` (shared styling tokens referenced during integration verification)
2. **Cross-Chapter Test Couplings Verified in Test Source Code:**
   - `site/tools/test_g10_worked_examples_browser.cjs` explicitly opens and tests `g9-ch1` (`Set Language`) alongside Grade 10!
   - `site/tools/test_why_step_g10_browser.cjs` and `site/tools/test_why_step_g10_unit.cjs` explicitly verify `g9-ch2` isolation!
   - `site/tools/test_af09_batch3_fixes.cjs` verifies `g9-ch9` alongside Grade 10!
   - `site/tools/test_cloudflare_release_browser.cjs` verifies Grade 9, Grade 10, Grade 12, and service-worker cache migration end-to-end!
3. **Android Unregistered Unit Test Gap (Fixed in V2):**
   - `tools/test_launchpad_android.cjs` (12 assertions verifying Android SDK 36, 16 KB page alignment, zero `AD_ID`, no committed keystores, Ed25519 sync manifest integrity) existed in the repository and in `android-build.yml`, but was **not registered** in `site/tools/ci/registry.cjs`. V2 adds it as task #420 under `core` (`domains: ['android']`) so Android-related edits in `smart-ci.yml` always execute it.
4. **Browser Provisioning & Caching (`site/tools/ci/turbo-provision.sh`):**
   - V1 downloaded ~350–500 MB of Playwright Chromium/WebKit binaries and Python wheels (`sympy`, `playwright`, `pytest`, etc.) cold on **every single one of the 25 browser/G12 jobs** (34–36 runner-minutes of setup per run).
   - V2 adds keyed `actions/cache@v4` for `~/.cache/ms-playwright` (keyed by OS + `ubuntu2404` + engine class + `package-lock.json` hash) and `~/.cache/pip` (keyed by OS + `ubuntu2404` + pinned `py312-sympy1.14.0-pw1.56.0`), while **still running** `turbo-provision.sh`, native dependency simulation, `check-playwright.cjs`, and browser launch probes so cache hits never bypass runtime verification.
