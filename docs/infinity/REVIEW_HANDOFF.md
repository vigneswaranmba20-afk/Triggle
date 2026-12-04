# Final Verification & Release-Validation Handoff (Project Infinity V1.2)

## Validation branch & baseline

- **Validation branch:** `antigravity/project-infinity-v1-2`
- **Branched from:** `codex/project-infinity-v1-1` (`94e00ed289d96f5b8099ff6dfb75ecdfcd1dedbb`, Draft PR #567)
- **Repository base (`main`):** `30c9dcf7de8af6f41248450512a32a6f815de4e0`
- **Production isolation:** Strictly preserved. Ordinary `development/g12/build.py` excludes all Infinity assets and reproduces exact baseline `questions.json` SHA-256 `ba572c13d442ad4e6d3bda96bc2a826a4e02110be6092a27c2d3441cbc37516a`.
- **Conflict hygiene:** Kept shared diff outside `development/g12/infinity/` and `docs/infinity/` to a single 1-line guarded hook (`window.InfinityReview?.routeEnhance?.(id);`) in `development/g12/web/reader.js`.

## What V1.2 completed for Codex final verification

1. **All 12 chapters closed against 2025 TN SCERT objectives:** Upgraded all 34 bilingual lessons (`algebra.py`, `geometry.py`, `calculus.py`, `probability.py`), closing every subsection gap from V1.1 `FINAL_REPORT.md` (Ch 3–12) and splitting wide multi-equation rules for clean 390px/320px mobile readability.
2. **18 interactive visualizations verified (162 states):** Added `reciprocalTrig`, `conicEccentricity`, `asymptote`, `tangentPlane`, and `cooling`; upgraded `binomial` (`Obs / 100`) and `logic` (`p ↔ q` + SCERT Tamil terms).
3. **143 original bilingual MCQs (572 SymPy-verified options):** Added 58 items in `checkpoints_v12.py` (all 34 new concepts now have ≥ 3 original MCQs) and 41 scoped items in `legacy_checkpoints.py` covering all 19 existing Chapter 1–2 routes (`lab-0..9`, `complex-lab-0..8`, with 3 each on priority routes `#lab-7`/`#workshop/7`, `#complex-lab-5`, `#complex-lab-8`).
4. **250 textbook MCQs reconciled & enhanced non-destructively:** Added `textbook_mcq_meta.py` assigning `concept`, `difficulty`, bilingual `hint`, and 53 concept-specific diagnostic checks (`conceptChecks`) across all 250 canonical textbook MCQs while keeping all 1,096 canonical exercise records untouched and all 29 source-sensitive holds transparently unscored.
5. **Tamil & Euclid typography validated:** Corrected SCERT 2025 Tamil terminology across lessons, MCQs, and scenes; enforced 100% EN/TA `«...»` token parity, 0 slash fractions, and 0 English prose inside shared LaTeX.
6. **Whole-product & video deliverables completed:** Produced `V1_2_MCQ_RECONCILIATION.json`, `V1_2_MATH_AND_TAMIL_AUDIT.json`, `V1_2_WHOLE_PRODUCT_READINESS.json`, `V1_2_QUALITY_SCORECARD.md`, and expanded `CRITICAL_VIDEOS.md` (7 ranked ≥ 8/10 SymPy-verified storyboards; no videos produced).

## Reproducible verification commands for Codex

```sh
# 1. Exact SymPy verification of all 34 lessons, 19 legacy routes, 143 original MCQs (572 options), 53 checks & 250 textbook meta
python3 -W error::SyntaxWarning development/g12/infinity/test_content.py

# 2. Bounded invariant verification across all 18 interactive scenes (162 states)
node development/g12/infinity/test_models.cjs

# 3. Registry regeneration & parity check
python3 development/g12/infinity/inventory.py

# 4. Build both standard production and opt-in review outputs & verify identical questions.json digest
python3 development/g12/build.py /tmp/samacheer-std
python3 development/g12/build.py --infinity-review /tmp/samacheer-infinity
sha256sum /tmp/samacheer-std/questions.json /tmp/samacheer-infinity/questions.json

# 5. Cache & Euclid typography gates (2,230 bilingual pages)
python3 development/g12/test_cache.py /tmp/samacheer-std
python3 development/g12/test_cache.py /tmp/samacheer-infinity
python3 development/g12/test_euclid_typography.py /tmp/samacheer-infinity

# 6. Full multi-viewport browser, legacy route, textbook Learn-mode, and offline PWA suite
python3 -m http.server 3000 --bind 127.0.0.1 --directory /tmp/samacheer-infinity &
CHROMIUM_PATH=/usr/bin/google-chrome python3 development/g12/infinity/test_browser.py --screenshots /tmp/infinity-screenshots

# 7. Cross-grade, exam papers, homepage SpeedGuard, and Android Launchpad suites
npm test
npm run android:test
node site/tools/test_exam_papers.cjs
node site/tools/test_speedguard.cjs
```

## Remaining human/external gates before any production merge

1. **Human Tamil subject-editor review** of the 34 lessons and 143 original MCQs (AI SCERT-2025 validation is complete, not human teacher certification).
2. **Physical mobile device & screen-reader (TalkBack/VoiceOver) smoke test** on the opt-in review build (and optional axe-core pass once installed in CI).
3. **Official 2026–27 publisher imprint check** when prescribed 2026–27 print editions are available.
4. **Owner decision on flipping `--infinity-review` into production** and handling the 29 Grade 12 / 33 Grade 9–10 external SCERT source holds.
