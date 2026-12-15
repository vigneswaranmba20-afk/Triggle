# PROJECT HYPERDRIVE V2.0 — Intelligent Dependency-Aware CI/CD Optimisation

**Repository:** `vigneswaranmba20-afk/Triggle`  
**Production:** `https://samacheermaths.in`  
**Branch:** `hyperdrive/v2-intelligent-execution`  
**Verified Base Commit (AURORA V1.0 PR #682):** `10070e7ec1ed5e1bb649167b7fc7f75054ec1bbc`  
**Default Execution Mode:** **`shadow`** (`HYPERDRIVE_V2_MODE || 'shadow'`) — existing full-inventory quality gate remains authoritative until independent ChatGPT review approves enabling `enforce` mode.

---

## Executive Summary

HYPERDRIVE V2.0 transforms `smart-ci.yml` from a coarse 29-job full-regression pipeline into a fail-closed, dependency-aware, evidence-verified execution engine without disabling a single test, removing WebKit coverage, weakening mathematical/bilingual assertions, touching student-facing curriculum, or relaxing branch/release protections.

### Key Measured & Architectural Improvements

1. **Immediate Shadow-Mode Wins (Active Even Before `enforce` Activation):**
   - **Fixed hidden V1 history-ingestion bug (`site/tools/ci/schedule.cjs`):** V1 rejected every `history.json` containing more than `maxLanes + 6 = 16` lanes—silently discarding *every* 27-lane history artifact since SOCRATES shards were introduced and falling back to stale 2025 timings (creating a 406 s browser lane imbalance). V2 accepts up to `maxLanes + 24` lanes and recalibrates [`turbo-baseline.json`](../../../site/tools/ci/turbo-baseline.json) from verified runs `49448613881` and `49444551890`. Result: all 10 browser lanes balance within **4.1 s** (`674.5 s – 678.6 s`).
   - **Eliminated the 20m 44s `g12-preview-student-2` long-pole bottleneck:** Replaced 2 hard-coded G12 student lanes (`800 s` / `1,244 s`) and 12 single-shard SOCRATES lanes (15 total G12 runners) with **3 LPT-balanced student lanes** (`708.2 s – 715.7 s`, 7.5 s spread) and **4 balanced SOCRATES lanes** (3 shards each, `493.8 s – 501.3 s`). Total full-run jobs drop from **29 → 23** (peak concurrency drops from 27 → 19, eliminating GitHub Actions' 20-runner Free/Pro concurrency queue cliff that caused up to **308 s** queue wait per job in AURORA).
   - **Replaced 15× repeated Grade 12 staging builds with 1 cryptographically verified `g12-stage` producer:** [`g12-stage-manifest.py`](../../../site/tools/ci/g12-stage-manifest.py) builds the Grade 12 stage once, prunes non-runtime `site/tools` and `site/video-factory` (~1,326 runtime files, 42.1 MB compressed), scans for secrets and leaked private teacher data, binds every file SHA-256 to `{sha, runId, attempt, planHash, sourceFingerprint}`, and verifies integrity before every consuming lane unpacks it (with fail-closed local fallback if absent).
   - **Added keyed Playwright & pip caching** (`.github/workflows/smart-ci.yml`) while preserving full `turbo-provision.sh`, native dependency simulation, and live Chromium/WebKit launch probes.
   - **Full-suite (`Fortress`) projected impact:** Wall-clock critical path drops from **21.6–26.7 min (measured V1)** to **12.8–13.5 min (projected V2)**, and G12 staging builds drop **15 → 1** (**-93.3%**).

2. **Enforce-Mode Dependency Intelligence (`HYPERDRIVE_V2_MODE=enforce`, Gated on Independent Approval):**
   - **Complete 420/420 test inventory** ([`inventory.cjs`](../../../site/tools/ci/inventory.cjs)): Every registered test (including newly registered `node tools/test_launchpad_android.cjs`) carries audited purpose, duration, environment, direct/transitive dependencies, grade/chapter coverage, shared/security/math flags, and reuse eligibility. Any future unaudited test fails closed into `shared-all`.
   - **Conservative fail-closed dependency graph** ([`dependency-graph.cjs`](../../../site/tools/ci/dependency-graph.cjs)): Maps files to `Express`, `Precision`, `Integration`, `Fortress`, or `Release`, capturing real cross-grade dependencies (e.g., `development/g12/build.py` copying `site/assets/socrates-study.js`, `site/revision/*`, KaTeX/Tamil fonts, and exam papers into Grade 12). Every omitted task carries a machine-readable exclusion reason.
   - **Projected enforce-mode reductions (warm cache):**
     - Isolated Grade 9 Sets redesign (`S03a`, `Precision`): **103 tasks (-75.3%)**, **10 jobs**, **0 G12 builds**, **39.3 runner-min (-80.8%)**, **7.1 min wall**.
     - Isolated Grade 9 Real Numbers redesign (`S04`, `Precision`): **86 tasks (-79.4%)**, **10 jobs**, **0 G12 builds**, **44.1 runner-min (-78.5%)**, **7.9 min wall**.
     - Isolated Grade 10 Ch 2 update (`S05`, `Precision`): **101 tasks (-75.8%)**, **9 jobs**, **0 G12 builds**, **26.2 runner-min (-87.2%)**, **5.7 min wall**.
     - Isolated Grade 12 Ch 6 math fix (`S06`, `Precision`): **44 tasks (-89.4%)**, **13 jobs**, **1 G12 build**, **47.5 runner-min (-76.8%)**, **9.2 min wall**.
     - Actual PR #682 18-file diff (`S03b`, touched shared harness `concept_mobile_qa.cjs` + G12-copied `socrates-study.js`): **Honestly escalates to `Fortress`** (418 tasks, 23 jobs, 12.8 min wall) — proving zero risk-downgrading.
   - **Cryptographic pre-merge → post-merge evidence reuse** ([`evidence-reuse.cjs`](../../../site/tools/ci/evidence-reuse.cjs)): When a `push` to `main` has the exact same Git tree SHA (`treeSha`) and `toolchainFingerprint` as a trusted, non-fork, ≤24 h same-repo `smart-ci.yml` PR run with 100% passing lane evidence, `main` reuses verified test results while **always executing fresh** `pages-staged`, `npm run test:security`, `validate_curriculum.cjs`, `check_site.cjs`, and `test_project_status.cjs` (dropping post-merge `main` CI from **207.2 → 4.9 runner-min**, **-97.6%**).

---

## Deliverable Index (Section 18)

| # | Required Deliverable | Location |
| ---: | --- | --- |
| 1 | Architecture Audit | [`01-architecture-audit.md`](./01-architecture-audit.md) |
| 2 | Complete Test Inventory (420/420 audited) | [`02-test-inventory.md`](./02-test-inventory.md) & [`test-inventory.json`](./test-inventory.json) |
| 3 | Dependency Coverage Matrix | [`03-dependency-coverage-matrix.md`](./03-dependency-coverage-matrix.md) |
| 4 | Redundancy Analysis | [`04-redundancy-analysis.md`](./04-redundancy-analysis.md) |
| 5 | Optimised Scheduler Implementation | [`site/tools/ci/hyperdrive.cjs`](../../../site/tools/ci/hyperdrive.cjs), [`inventory.cjs`](../../../site/tools/ci/inventory.cjs), [`dependency-graph.cjs`](../../../site/tools/ci/dependency-graph.cjs), [`evidence-reuse.cjs`](../../../site/tools/ci/evidence-reuse.cjs), [`g12-stage-manifest.py`](../../../site/tools/ci/g12-stage-manifest.py), [`schedule.cjs`](../../../site/tools/ci/schedule.cjs), [`registry.cjs`](../../../site/tools/ci/registry.cjs), [`github-history.cjs`](../../../site/tools/ci/github-history.cjs), [`tasks.sh`](../../../site/tools/ci/tasks.sh), [`turbo-baseline.json`](../../../site/tools/ci/turbo-baseline.json), [`.github/workflows/smart-ci.yml`](../../../.github/workflows/smart-ci.yml) |
| 6 | Evidence Verification Design | [`05-evidence-verification-design.md`](./05-evidence-verification-design.md) |
| 7 | Security & Threat-Model Review | [`06-security-threat-model.md`](./06-security-threat-model.md) |
| 8 | Automated Scheduler Tests (41/41 pass) | [`site/tools/ci/hyperdrive.test.cjs`](../../../site/tools/ci/hyperdrive.test.cjs), [`site/tools/ci/hyperdrive-v2.test.cjs`](../../../site/tools/ci/hyperdrive-v2.test.cjs), [`site/tools/ci/turbo-technology.test.cjs`](../../../site/tools/ci/turbo-technology.test.cjs) |
| 9 | Failure-Injection Results (20/20 pass) | [`07-failure-injection-results.md`](./07-failure-injection-results.md) |
| 10 | Before-and-After Benchmark Report | [`08-benchmark-report.md`](./08-benchmark-report.md), [`benchmark-results.json`](./benchmark-results.json), [`site/tools/ci/benchmark-v2.cjs`](../../../site/tools/ci/benchmark-v2.cjs) |
| 11 | Rollback & Operations Instructions | [`09-rollback-and-operations.md`](./09-rollback-and-operations.md) |
| 12 | Remaining Limitations | [`10-remaining-limitations.md`](./10-remaining-limitations.md) |
| 13 | Dedicated GitHub Pull Request | Branch `hyperdrive/v2-intelligent-execution` → `main` (unmerged; awaiting independent ChatGPT review) |

---

## Independent Reviewer Reproduction Guide (Section 19)

An independent reviewer can verify every dependency decision, exclusion proof, security invariant, and benchmark without deploying or mutating GitHub state:

```bash
# 1. Verify all 41 scheduler, V2 dependency, evidence-reuse, and failure-injection tests (FI-01..FI-20)
node --test site/tools/ci/hyperdrive.test.cjs site/tools/ci/hyperdrive-v2.test.cjs site/tools/ci/turbo-technology.test.cjs

# 2. Verify all 420 tests are audited with zero unaudited fallbacks
node -e '
const {inventory} = require("./site/tools/ci/inventory.cjs");
console.log({total: inventory.length, audited: inventory.filter(t => t.audited).length, unaudited: inventory.filter(t => !t.audited).length});
'

# 3. Inspect exact inclusion/exclusion proof for any hypothetical file change
node -e '
const {classifyV2} = require("./site/tools/ci/dependency-graph.cjs");
const sel = classifyV2([{status: "M", fromMode: "100644", toMode: "100644", paths: ["site/data/real-numbers/exercises.js"]}]);
console.log({tier: sel.tier, domains: sel.domains, selected: sel.ids.length, excluded: sel.exclusions.length, sampleExclusions: sel.exclusions.slice(0, 3)});
'

# 4. Reproduce the 14-scenario before/after benchmark and inspect benchmark-results.json
node site/tools/ci/benchmark-v2.cjs

# 5. Generate a local shadow/audit plan and inspect the balanced 21-lane schedule + shared G12 stage
node site/tools/ci/hyperdrive.cjs plan /tmp/hdv2-review-plan.json web
node -e 'const p=require("/tmp/hdv2-review-plan.json"); console.log({version: p.version, v2Mode: p.v2Mode, strategy: p.strategy, g12SharedStage: p.g12SharedStage, lanes: p.lanes.map(l => ({id: l.id, tasks: l.tasks.length, est: l.estimatedSeconds}))});'

# 6. Verify static validation, curriculum integrity, project status, SpeedGuard, Launchpad Android, and risk policy
npm run validate
node site/tools/test_project_status.cjs
node site/tools/test_speedguard.cjs
node tools/test_launchpad_android.cjs
node site/tools/ci/risk-policy.cjs --self-test
```

---

## Activation Gate

The [15 December independent validation](./11-independent-validation.md) records
reproduced selection and evidence gaps, their regression fixes, and the distinction
between policy replays and hosted execution. Use the current scenario artifacts and
the candidate's required quality gate; the original benchmark counts are projections.

1. **PR Review:** Independent ChatGPT review inspects this PR, its FORTRESS CI run on `hyperdrive/v2-intelligent-execution`, and the 12 documentation deliverables.
2. **Merge in Shadow Mode (Phase A):** Once approved and merged, `smart-ci.yml` runs in **`shadow` mode** by default (`HYPERDRIVE_V2_MODE` unset). Every PR and `main` push executes the full authoritative inventory while recording `shadowComparison` and `shadowMissedFailures` in `plan.json` and step summaries.
3. **Shadow Soak Verification (Phase B):** Observe representative PRs across docs, G9/G10 chapter edits, G12 math edits, CSS/JS edits, and merges with **zero** `shadowMissedFailures`.
4. **Explicit Activation (Phase C):** Only after independent sign-off, set repository variable `HYPERDRIVE_V2_MODE=enforce`. Instant kill-switch: set `HYPERDRIVE_FORCE_FULL=true` (or delete `HYPERDRIVE_V2_MODE` to return to `shadow`).
