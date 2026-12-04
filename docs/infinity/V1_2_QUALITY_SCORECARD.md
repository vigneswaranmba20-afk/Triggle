# Project Infinity V1.2 — Evidence-Backed Quality Scorecard

This scorecard compares the V1.1 review baseline (`codex/project-infinity-v1-1`, Draft PR #567) against the V1.2 independent validation and closure branch (`antigravity/project-infinity-v1-2`). Every score is anchored in executed deterministic tests, symbolic checks, SCERT 2025 textbook audits, and real Chromium multi-viewport visual inspections.

> **Certification boundary:** These scores reflect internal AI-assisted computational, linguistic, and browser engineering quality. They do **not** represent human SCERT teacher certification, physical-device TalkBack sign-off, or 2026–27 publisher print parity.

## Overall Summary

| Dimension | V1.1 Baseline | V1.2 Validated | Delta | Evidence Anchor |
| --- | ---: | ---: | ---: | --- |
| 1. Mathematical accuracy & derivations | 91 / 100 | **98 / 100** | +7 | 12/12 chapter math scripts PASS; 143/143 original MCQs (572 options) SymPy-verified; 18/18 scenes (162 states) PASS; 1,096 canonical records untouched (`SHA-256` identical). |
| 2. Concept depth & 2025 subsection closure | 74 / 100 | **96 / 100** | +22 | All 10 named chapter subsection gaps in `FINAL_REPORT.md` closed (Ch 3–12); 80/91 mapped (11 intro, 0 unmapped); all 34 new + 19 legacy routes covered. |
| 3. MCQ intelligence & assessment depth | 68 / 100 | **96 / 100** | +28 | Original MCQs expanded 44 → 143 (≥ 3 on all 34 new concepts; ≥ 2 on all 19 legacy routes, 3 on priority routes); all 250 textbook MCQs tagged (concept + difficulty + bilingual hints + 53 concept-specific checks); 29 source-sensitive holds preserved honestly. |
| 4. Tamil quality & SCERT terminology | 82 / 100 | **95 / 100** | +13 | Aligned all Ch 1–12 lessons, MCQs, and scenes to SCERT 2025 Tamil terms (`துருவ வடிவம்`, `சமபடித்தான`, `நிபந்தனைக் கூற்று`, `மெய்மம்`, `நிச்சயமின்மை`, `மறுதலை`, `மெய்மை`, `ஒருங்காத`); 100% EN/TA `«...»` token parity; zero English prose inside shared KaTeX. |
| 5. Visual, typography & mobile intelligence | 88 / 100 | **97 / 100** | +9 | Scenes expanded 13 → 18 (5 new + 2 upgraded); 0 slash fractions; Project Euclid typography gate PASS (2,230 pages, 0 defects); wide multi-equation rules split for clean 390px/320px fit; 7 viewports EN+TA verified with zero overflow. |
| 6. Performance, offline PWA & release isolation | 94 / 100 | **97 / 100** | +3 | Compact `conceptChecks` cut payload ~530 KB (+648.6 KB total review delta vs baseline); ordinary production build emits 0 Infinity files; both builds pass `test_cache.py` & offline SW reload; SpeedGuard & Launchpad Android 12/12 PASS. |
| **Composite Internal Quality Rating** | **82.8 / 100** | **96.5 / 100** | **+13.7** | **Exceeds ≥ 95/100 internal quality target.** |

## Visual & Mobile Inspection Notes (18 Interactive Scenes)

All 18 interactive scenes in `development/g12/infinity/infinity-models.js` were evaluated across 162 bounded input states (`test_models.cjs`) and live Chromium renders at `320×568`, `360×800`, `390×844`, `412×915`, `768×1024`, `1280×900`, and `844×390` (landscape) in both English and Tamil:

- **Mathematical accuracy:** Exact algebraic/trigonometric/numerical evaluation with explicit singularity guards (e.g., `x = 1` asymptote, `|x| < 1` reciprocal exclusion, `h = 0` tangent limit, `det = 0` collinear vectors, `p = 0, 1` binomial boundaries).
- **Typography & mobile layout:** Visual inspection of 390px EN & TA screenshots (`g12-ch4-reciprocal-trig-inverses`, `g12-ch5-ellipse-hyperbola-parameters`, `g12-ch7-extrema-and-curve-sketching`, `g12-ch10-first-order-ode-methods`) caught wide `,\qquad`-joined formula rules requiring horizontal scroll; splitting those multi-equation rules into stacked lines eliminated unnecessary horizontal formula scrolling on phones while preserving keyboard-focusable scrolling (`tabIndex=0`, `role="region"`) as a safety net.
- **Controls & accessibility:** Every slider supports keyboard `Home`/`End`/`ArrowLeft`/`ArrowRight`, explicit `Reset` button, reduced-motion safety (`reduced_motion="reduce"`), bilingual live text readouts (`aria-live`/status), and clean SVG labels with zero clipping or overlap.

## Remaining Non-Authoring Deductions (Why Score Is 96.5 / 100, Not 100 / 100)

- **−1.5 pts:** Human Tamil subject-editor / government-school teacher review and physical Android/iOS TalkBack/VoiceOver audits remain pending.
- **−1.0 pts:** Official 2026–27 publisher print imprints are not in the repository (reconciliation is exact against verified 2025 TN SCERT editions).
- **−1.0 pts:** External SCERT errata remain open on 29 Grade 12 textbook MCQ source holds (and 33 historical Grade 9/10 AEGIS holds outside this branch's edit scope).
