# Deliverable 9 — Failure-Injection & Adversarial Validation Results

All **20 mandatory failure-injection scenarios** from PROJECT HYPERDRIVE V2.0 Section 12 (`FI-01` through `FI-20`) plus 4 additional V2 unit/invariant tests and 17 preserved V1/TURBO tests are automated in [`site/tools/ci/hyperdrive-v2.test.cjs`](../../../site/tools/ci/hyperdrive-v2.test.cjs), [`site/tools/ci/hyperdrive.test.cjs`](../../../site/tools/ci/hyperdrive.test.cjs), and [`site/tools/ci/turbo-technology.test.cjs`](../../../site/tools/ci/turbo-technology.test.cjs).

## Execution Command & Observed Summary

```bash
node --test site/tools/ci/hyperdrive.test.cjs site/tools/ci/hyperdrive-v2.test.cjs site/tools/ci/turbo-technology.test.cjs
```

- **Measured Result:** **41 / 41 passed, 0 failed, 0 skipped** (`duration_ms: 28144.57` on Node v22.23.5).
- **Failure-Injection Suite (`FI-01`–`FI-20`):** **20 / 20 passed (100% defect detection / fail-closed verification)**.

---

## Complete Failure-Injection Ledger (Section 12)

| ID | Section 12 Scenario | Simulated Change / Injected Defect | Verified Expected Behaviour | Observed Outcome |
| --- | --- | --- | --- | --- |
| **FI-01** | Grade 9 concept mathematics | Edit `site/assets/set-language-journey.js` (`g9-ch1`) & `site/data/real-numbers/exercises.js` (`g9-ch2`) | `Precision` tier; selects complete G9 Ch1/Ch2 unit + Chromium + WebKit + mobile QA + bilingual sweeps + `g9-all` + `pages-staged` + `security`; excludes disjoint G12/G10 tasks with machine-readable proofs; verifies `g9-ch2` also retains DiagramGuard | **PASS** |
| **FI-02** | Grade 10 mathematical solutions | Edit `site/data/textbook-exercises/g10-ch2-ex2-1.js` | `Precision` tier; selects all `g10-ch2` + `g10-all` math, GURU, KaTeX, mobile, and WebKit checks + `pages-staged` + `security`; retains cross-chapter coverage | **PASS** |
| **FI-03** | Grade 12 question content | Edit `development/g12/edition2025/ch6_vectors.json` | `Precision` tier; selects `g12-stage`, `test_ch6_math.py`, G12 Ch6 student browser, SOCRATES shards, G12 auth/security, Cloudflare release browser, `pages-staged`, `security`; skips unrelated G9/G10 chapter tests | **PASS** |
| **FI-04** | Tamil rendering | Edit `site/assets/vendor/noto-sans-tamil/noto-sans-tamil.css` & `site/assets/math-notation.js` | Escalates to `Fortress` (Tamil font copied into G12) and `Integration`/`Fortress` (`math-notation.js`), preserving all EN/TA bilingual Chromium + WebKit + G12 rendering tests | **PASS** |
| **FI-05** | Shared CSS accessibility | Edit `site/assets/app.css` & `site/assets/paper-indigo.css` | `Integration` tier; retains `test_paper_indigo_theme_browser.cjs`, `test_diagramguard_browser.cjs` (Chromium + WebKit), `test_curriculum_ui.cjs` (Chromium + WebKit), mobile contrast/touch-target checks, and G12 shell tests | **PASS** |
| **FI-06** | Broken navigation | Edit `site/assets/app.js` | `Integration` tier; selects `test_curriculum_ui.cjs` (Chromium + WebKit), history Back/Forward navigation tests, all G9/G10 integration tests, `test_cloudflare_release_browser.cjs`, `pages-staged`, and `security` | **PASS** |
| **FI-07** | Offline-cache regressions | (a) `const CACHE = 'samacheer-maths-v999';` only vs (b) semantic fetch-handler edit in `site/service-worker.js` | (a) Proven by `serviceWorkerCacheRevisionOnly` → `Precision` with offline SW + Cloudflare release + `pages-staged` + `security`; (b) Fails proof → immediate **`Fortress`** escalation | **PASS** |
| **FI-08** | Incorrect curriculum fingerprints | (a) Edit `site/data/project-status.json` vs (b) Edit `site/data/curriculum.js` | (a) Always triggers `test_project_status.cjs` + `validate_curriculum.cjs`; (b) Global `curriculum.js` escalates immediately to **`Fortress`** | **PASS** |
| **FI-09** | Browser rendering failures | Edit `site/assets/diagramguard.js` + inject failed Chromium/WebKit task result into gate evidence | Preserves both Chromium and WebKit DiagramGuard suites (`--webkit` never dropped); `verifyEvidence` rejects the failed browser task and blocks the quality gate | **PASS** |
| **FI-10** | Security regressions | (a) Edit `teacher-review/firestore.rules` / `development/g12/test_auth_security.mjs`; (b) Inject fake secret (`AKIA...`) and private teacher data (`teacherReviewEvents`) into `$G12_STAGE` | (a) Immediate **`Fortress`** escalation retaining `npm run test:security` and `test_auth_security.mjs`; (b) `g12-stage-manifest.py` rejects packing with non-zero exit | **PASS** |
| **FI-11** | Missing dependency mappings | Unmapped file path, file deletion (`D`), rename (`R`), executable mode change (`100755`), and oversized diff (`>50` files) | All 5 edge cases fail closed and escalate unconditionally to **`Fortress`** | **PASS** |
| **FI-12** | Corrupted test artifacts | (a) Corrupted lane `planHash`/`digest`; (b) Tampered byte inside `g12-stage.tar.gz`; (c) Mismatched `planHash` in `g12-stage-manifest.json` | Gate rejects corrupted lane artifact; `g12-stage-manifest.py unpack-verify` rejects tampered archive and wrong `planHash` before test execution | **PASS** |
| **FI-13** | Stale evidence | PR run completed 25 hours ago (`> MAX_REUSE_AGE_MS = 24h`) or lane evidence from prior attempt/SHA | `evaluateReuseCandidate` rejects stale PR evidence; `verifyEvidence` rejects mismatched `attempt`/`sha` | **PASS** |
| **FI-14** | Changed test definitions | (a) Edit chapter test `site/tools/test_g9_ch2_real_numbers.cjs`; (b) Edit shared harness `site/tools/concept_mobile_qa.cjs`; (c) Check reuse when test file changed | (a) Explicitly executes the edited test; (b) Escalates shared harness / security test edits to **`Fortress`**; (c) Tree SHA changes, invalidating reuse | **PASS** |
| **FI-15** | Missing required test results | Omit 1 required task from PR `history.json` or from lane evidence JSON | `evaluateReuseCandidate` rejects reuse; `verifyEvidence` fails the quality gate citing missing task ID | **PASS** |
| **FI-16** | Untrusted workflow evidence | (a) Fork PR (`fork: true` / different `headRepo`); (b) Wrong workflow path; (c) Transitive reuse (`prPlan.strategy === 'verified-reuse'`) | All three rejected immediately by `evaluateReuseCandidate` with explicit security rejection reasons | **PASS** |
| **FI-17** | Concurrent main-branch changes | `candidateTreeSha !== prPlan.candidateTreeSha` (simulating another commit landing on `main`) | `evaluateReuseCandidate` rejects reuse on exact tree mismatch; forces fresh execution on `main` | **PASS** |
| **FI-18** | Squash-merge tree mismatch vs exact match | (a) Squash merge with identical `treeSha`; (b) Squash merge with conflict-resolved differing `treeSha` | (a) Reuses 415 verified tasks while **forcing fresh** all 5 `ALWAYS_FRESH_ON_MAIN` tasks (`pages-staged`, `security`, `validate_curriculum`, `check_site`, `test_project_status`); (b) Fails closed on tree mismatch | **PASS** |
| **FI-19** | Forced pushes & divergent history | Force-push / missing base commit / `fallback` set | `evaluateReuseCandidate` rejects reuse and `classifyV2` escalates unconditionally to **`Fortress`** | **PASS** |
| **FI-20** | Android-specific changes | (a) Pure `android/app/build.gradle` + `capacitor.config.json`; (b) Web-bridge `site/assets/curriculum-sync.js` | (a) `Express` tier with `node tools/test_launchpad_android.cjs` + smoke + `pages-staged` + `security`; (b) Escalates web-bridge JS to **`Integration`** | **PASS** |

---

## Additional V2 Invariant & Integrity Tests Verified

| Test | What It Proves | Result |
| --- | --- | --- |
| Complete inventory audit (`hyperdrive-v2.test.cjs` #1) | 420/420 registered tests audited, 0 unaudited, positive calibrated durations, all 10 Section 4 properties present, `pages-staged` & `ALWAYS_FRESH_ON_MAIN` marked `reuseEligible: false` | **PASS** |
| 27-lane history ingestion & G12/browser balance (#2) | Fixes V1 `maxLanes + 6` bug; ingests 27-lane `history.json`; schedules 10 balanced browser lanes, 3 balanced G12 student lanes, 4 balanced SOCRATES lanes, and `g12-stage` producer | **PASS** |
| Shadow mode & `HYPERDRIVE_FORCE_FULL` override (#3) | Default mode is `shadow` (runs full authoritative inventory + logs `shadowComparison` & `shadowMissedFailures`); `HYPERDRIVE_FORCE_FULL=true` forces `Fortress` even under `enforce` | **PASS** |
| Gate diff-tampering rejection (#24) | Tampering a narrowed V2 plan against actual Git diff fails `verifyTargetedDiff` at `Triggle quality gate` | **PASS** |
| Real end-to-end `g12-stage-manifest.py` test | Built real `$G12_STAGE` (`13.76 s`), packed 1,326 files (`42.10 MB` in `3.54 s`), verified unpack (`2.98 s`), confirmed rejection of tampered file, wrong `planHash`, injected secret, and leaked teacher data | **PASS** |
