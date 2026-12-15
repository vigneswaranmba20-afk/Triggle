# Deliverable 4 — Redundancy Analysis (Section 10)

Every registered test in the 420-task inventory, every build/staging action inside `smart-ci.yml`, and every secondary PR workflow in `.github/workflows/` was audited and classified into the **five mandatory Section 10 categories**. Zero mathematical, bilingual, security, or accessibility assertions were deleted.

---

## 1. Classification Summary Across All 420 Registered Tests & Pipeline Stages

| Section 10 Category | Count / Scope | Engineering Action in HYPERDRIVE V2.0 |
| --- | --- | --- |
| **1. Unique and mandatory** | **5 always-fresh release/security gates** (`pages-staged`, `npm run test:security`, `validate_curriculum.cjs`, `check_site.cjs`, `test_project_status.cjs`) + **16 security-relevant** & **373 math-validation** unique suites (incl. Chromium/WebKit engine pairs, SymPy proofs, textbook fidelity, GURU, DiagramGuard, ECHO, Launchpad Android) | **100% preserved.** Never disabled, never weakened, never stripped of WebKit coverage. The 5 always-fresh gates execute fresh even during verified post-merge reuse. |
| **2. Complementary and mandatory** | **10 Chromium/WebKit dual-engine pairs** (`test_diagramguard_browser.cjs`, `test_curriculum_ui.cjs`, `test_dashboard_browser.cjs` / `test_dashboard_webkit.cjs`, `test_g9_ch1_sets_concepts_browser.cjs`, `test_g9_ch2_real_numbers_browser.cjs`, `test_g10_ch1_*`, `test_g10_ch5_*`, `test_g10_worked_examples_browser.cjs`, `test_student_release_browser.cjs`, G12 INFINITY WebKit) + **unit + browser paired chapter tests** (unit validates data/math structure in <1 s; browser validates rendered KaTeX, SVG, mobile 320/390/412 px, Tamil glyphs, touch targets, Back/Forward history) | **100% preserved.** Both engines and both layers catch distinct defect classes (WebKit SVG/KaTeX layout bugs vs Chromium DOM/SW bugs; unit schema/math bugs vs browser rendering bugs). |
| **3. Redundant but safe to consolidate** | **(a) 15× identical Grade 12 staging builds per run** (`stage_g12()` repeated across `g12-preview`, 2 student lanes, and 12 SOCRATES lanes); **(b) 12 single-shard SOCRATES runners** paying 12× cold 78 s Chromium+Python setup for 120–190 s shards; **(c) 25× cold Playwright/pip downloads** per run; **(d) Non-runtime `site/tools` & `site/video-factory` copied into `$G12_STAGE`** | **Consolidated cleanly in V2:** (a) Replaced 15× staging builds with 1 cryptographically signed `g12-stage` producer + verified unpack; (b) Packed 12 SOCRATES shards into **4 balanced 3-shard lanes** (cutting 8 runner boots & eliminating the 20-job concurrency queue cliff); (c) Added keyed `actions/cache@v4` while retaining live browser launch probes; (d) Pruned non-runtime directories from `$G12_STAGE`. **Zero test assertions removed.** |
| **4. Eligible for verified evidence reuse** | **415 of 420 registered test tasks** (all unit, Chromium/WebKit chapter & integration browser tests, G12 SymPy/student/SOCRATES tests, ECHO, TRACE, Launchpad Android) on post-merge `push` to `main` when Git `treeSha` + `toolchainFingerprint` + same-repo PR provenance match cryptographically | **Implemented via [`evidence-reuse.cjs`](../../../site/tools/ci/evidence-reuse.cjs).** Eliminates 202+ runner-minutes of duplicate post-merge execution while keeping the 5 always-fresh gates (`pages-staged`, `npm run test:security`, `validate_curriculum.cjs`, `check_site.cjs`, `test_project_status.cjs`), Pages publication, and Cloudflare live verification mandatory on every `main` push. |
| **5. Uncertain and therefore retained** | **Cross-chapter legacy regression tests** (`test_af09_batch3_fixes.cjs`, `test_g10_worked_examples_browser.cjs`, `test_why_step_g10*`, `test_curriculum_bulk_browser.cjs`, `test_paper_indigo_theme_browser.cjs`), **overlapping G9/G10 sweep tests** (`test_g9_tamil_working.cjs`, `test_chatgpt_math_*`), and **24 secondary `.github/workflows/*.yml` PR workflows** | **Retained verbatim.** Cross-chapter tests are explicitly mapped to *all* chapters they inspect (preventing false exclusions). Secondary workflows were left untouched in this PR to preserve full backward compatibility and avoid out-of-scope workflow churn; consolidation recommendations are listed in Section 4 below. |

---

## 2. Detailed Breakdown of Pipeline-Level Duplication Eliminated

### 2.1 Grade 12 Staging Duplication (`Redundant but safe to consolidate`)

| Metric | V1 (Measured Runs `49444551890` & `49448613881`) | V2 (`g12-stage` Producer + Verified Artifact) | Reduction |
| --- | ---: | ---: | ---: |
| `stage_g12()` executions per CI run | 15 | **1** | **-93.3%** |
| `stage_g12()` executions per PR → Merge cycle | 30 | **1** (with verified post-merge reuse) / **2** (shadow) | **-96.7%** / **-93.3%** |
| Non-runtime files copied into `$G12_STAGE/site/` | 450+ (`site/tools/`, `site/video-factory/`) | **0** (pruned before packing; 1,326 runtime files only) | **-100%** |
| Integrity verification | None between lanes | SHA-256 of every file + `sha`/`runId`/`attempt`/`planHash`/`sourceFingerprint` + secret/teacher-data scan | Stronger than V1 |

### 2.2 SOCRATES Over-Sharding (`Redundant but safe to consolidate`)

In V1, running 12 separate 1-task SOCRATES lanes (`g12-preview-socrates-1..12`) spent:
- `12 × ~78 s = 936 s` (**15.6 runner-minutes**) purely on Chromium + Python + Playwright installation.
- Plus **up to 308 s queue wait** per lane because launching 27 jobs simultaneously breached GitHub Actions' 20-runner concurrency ceiling.
- Yet each shard's actual test execution was only `108 s – 193 s` (`~2.4 min`).

In V2, packing the exact same 12 SOCRATES shard commands into **4 LPT-balanced lanes** (3 shards each, `493.8 s – 501.3 s` total per lane):
- Executes **all 12 identical SOCRATES shard commands** with identical assertions and isolated browser contexts.
- Saves **8 full runner boots** (~10.4 runner-minutes cold, ~4.5 runner-minutes warm).
- Drops total peak concurrent jobs in a full FORTRESS run from **27 → 19**, eliminating runner-pool queue congestion.
- Finishes ~210 s *earlier* than the balanced G12 student lanes (`708–716 s`), so SOCRATES never lies on the critical path.

### 2.3 Pre-Merge vs. Post-Merge Re-Execution (`Eligible for verified evidence reuse`)

On PR #682 (`49444551890`) → `main` (`49448613881`), both runs executed identical code (`treeSha: 836eedbc021491d60d8f26e907c56bbd3245d2b4`):
- **415 of 417 tasks** executed identically twice within 25 minutes, consuming **202+ redundant runner-minutes** on `main` and delaying Cloudflare production deployment by ~23 minutes.
- Under V2's cryptographic reuse gate (active once `enforce` mode is approved), `main` verifies exact `treeSha` + `toolchainFingerprint` + PR provenance, skips only the 415 cryptographically verified tasks, and runs the 5 mandatory release/security tasks fresh (`~4.9 runner-min`, `~3.0 min` wall clock), preserving full GitHub Pages manifest signing and Cloudflare live verification.

---

## 3. Why Zero Individual Test Scripts Were Deleted

An audit of `package.json` and `site/tools/ci/registry.cjs` examined apparent overlaps such as:
- `test_g9_ch1_sets_concepts_browser.cjs` vs `test_g9_ch1_sets_concepts_browser.cjs --webkit` → **Complementary and mandatory** (Chromium vs WebKit engine coverage; Section 9 explicitly forbids removing WebKit).
- `test_g9_ch2_real_numbers.cjs` (0.1 s unit) vs `test_g9_ch2_real_numbers_browser.cjs` (browser) → **Complementary and mandatory** (fast mathematical/data invariant checks vs live KaTeX/SVG/mobile DOM checks).
- `test_g10_worked_examples_browser.cjs` vs `test_g9_ch1_*` → **Uncertain and therefore retained** (source audit showed `test_g10_worked_examples_browser.cjs` validates cross-chapter exercise-direct behavior on `g9-ch1` too; deleting or unmapping it would create a silent blind spot).
- `test_student_release_browser.cjs` (`pages-staged`) vs `test_cloudflare_release_browser.cjs` (`g12-preview`) → **Unique and mandatory** (Pages release strips Class 12 behind redirect, whereas Cloudflare release serves authenticated Class 12 + `_worker.js`).

Therefore, **0 of 420 tests were deleted or weakened**, and **1 previously unregistered security/Android suite** (`node tools/test_launchpad_android.cjs`) was **added** to close an audit gap.

---

## 4. Secondary Workflows Outside `smart-ci.yml` (Retained — Future Governance Recommendation)

Inspection of `.github/workflows/` identified 24 secondary workflows with `pull_request` or `push` triggers (such as `g9-neon-visual-qa.yml`, `g12-preview-entry.yml`, `curriculum-sync-verify.yml`, `turbo-benchmark.yml`, and historical TRACE review workflows).

- Most are path-filtered and do not run on unrelated PRs, and none are required by Ruleset `27342603`.
- However, workflows like `cloudflare-direct.yml` (PR preview validation when Cloudflare files change), `android-build.yml`, and `curriculum-sync-verify.yml` run independently alongside `smart-ci.yml`.
- Classification: **Uncertain and therefore retained** in HYPERDRIVE V2.0 so no auxiliary verification channel is disturbed without owner sign-off. After V2.0 completes shadow soak, historical one-off PR workflows (e.g. `aud14-03-live.yml`, `audit-wave1-live.yml`, `g9-ex64-q2q3-live.yml`) can be reviewed separately for conversion to `workflow_dispatch`-only.
