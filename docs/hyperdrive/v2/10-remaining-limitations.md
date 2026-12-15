# Deliverable 12 — Remaining Limitations & Honest Engineering Boundaries

HYPERDRIVE V2.0 prioritises release correctness over aggressive shortcuts. The following limitations are explicitly preserved or remain outside the scope of this PR:

1. **Warm-Cache Setup Timings Are Projected Until Measured on Live Hosted Runners:**
   - Cold-cache setup times and all 420 per-task durations in `turbo-baseline.json` are **measured** from verified AURORA production runs (`49444551890`, `49448613881`).
   - Warm-cache setup savings (`actions/cache@v4` for `~/.cache/ms-playwright` and `~/.cache/pip`) are **projected** until measured across consecutive runs on `ubuntu-24.04` runners. Even with zero cache hit (cold cache), V2 still achieves `-73.5%` to `-97.0%` runner-minute savings on `Express`/`Precision` PRs and cuts `Fortress` critical path from `21.6–26.7 min` down to `~13.5 min`.

2. **Shadow-Mode Soak Is Mandatory Before Production Activation:**
   - Merging this PR activates V2 in **`shadow` mode** only. Dependency narrowing (`Express`/`Precision`/`Integration`) and post-merge evidence reuse (`verified-reuse`) remain inactive until independent review approves setting `HYPERDRIVE_V2_MODE=enforce` after observing zero `shadowMissedFailures`.

3. **PRs Touching Cross-Grade Modules or Shared Harnesses Legitimately Escalate to `Fortress`:**
   - As proven by scenario `S03b` (actual PR #682's 18-file diff), if a chapter redesign PR also edits `site/assets/socrates-study.js` (copied into Grade 12 by `development/g12/build.py`), `site/tools/concept_mobile_qa.cjs` (shared QA harness), or `site/data/curriculum.js`, V2 **intentionally escalates to `Fortress`**.
   - **Operational takeaway for chapter authors:** Keeping shared harness/framework changes in a small preparatory PR and keeping chapter-specific content/journey edits isolated unlocks `Precision` (~75–89% fewer tasks, 0 G12 builds, ~6–8 min wall clock).

4. **File Deletions, Renames, Mode Changes, and Diffs > 50 Files Escalate to `Fortress`:**
   - `dependency-graph.cjs` (`MAX_SCOPED_FILES = 50`) fails closed on any deletion (`D`), rename (`R`), copy (`C`), executable mode change, or oversized diff to prevent broken implicit references from escaping detection.

5. **Post-Merge Evidence Reuse Applies Only on Exact Git Tree Identity:**
   - If another PR merges into `main` between a PR's green CI run and its merge (producing a new merged tree SHA), or if a merge resolves conflicts manually, `evaluateReuseCandidate` rejects reuse and runs fresh verification on `main`. This is an intentional correctness invariant (Section 7 / `FI-17` & `FI-18`), not a bug.
   - GitHub Actions' `GITHUB_TOKEN` must retain `pull-requests: read` and `actions: read` in `smart-ci.yml` so `discoverMergedPrRun` can verify merged-PR provenance and download `plan.json`/`history.json`.

6. **Secondary PR Workflows Outside `smart-ci.yml` Remain Untouched:**
   - The repository contains 24 secondary `.github/workflows/*.yml` files with path-filtered `pull_request`/`push` triggers (such as historical wave/visual QA and TRACE audio-review workflows). They were intentionally left unmodified in this PR to preserve full backward compatibility. Consolidating retired one-off workflows into `workflow_dispatch`-only is recommended as a separate owner-approved cleanup.

7. **Cross-Chapter Legacy Test Couplings Limit Further Narrowing:**
   - Certain Grade 9/10 browser suites (e.g. `test_curriculum_ui.cjs`, `test_g10_worked_examples_browser.cjs`, `test_why_step_g10*`, `test_diagramguard_browser.cjs`) inspect multiple chapters per process. V2 retains them whenever any chapter they cover is touched rather than splitting or deleting assertions.

8. **Local Environment Coverage vs. Hosted `ubuntu-24.04` Validation:**
   - In the isolated development VM, `sympy` (used by Grade 12 Python math verifiers) and Playwright browser binaries are not pre-installed locally; full Chromium/WebKit browser suites and Grade 12 SymPy suites are executed natively on GitHub Actions `ubuntu-24.04` runners during this PR's mandatory FORTRESS CI run.
