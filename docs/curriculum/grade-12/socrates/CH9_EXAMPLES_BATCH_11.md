# SOCRATES Batch 11 — Chapter 9 worked examples

Applications of Integration, Grade 12, SCERT 2025 revised Volume II. Work began on 10 December 2026 at 15:27:08 IST (09:57:08 UTC), from `6412de4a1a30f7735763078338e21f28bf039bc1`.

## Scope

The batch adds original English and Tamil SOCRATES walkthroughs for all 69 worked examples, 9.1–9.69. Example 9.1 contains three numbered answer parts and 9.39 contains two: 72 numbered answer parts in total. It retains the existing reader, source questions, mathematical answers, question IDs, progress keys, and navigation. Chapter 9 exercise routes are outside this batch.

The candidate adds 238 scored stages and 586 mathematical displays. All 470 prior SOCRATES records are preserved exactly; the combined registry contains 539 records. The only canonical-module edit is the bilingual figure description/caption for 9.57, aligning its symmetry-reduced diagram labels with the already-existing `d = |h|` result. No question or answer expression is changed.

Each walkthrough has an Understand and Plan explanation, scored mathematical stages, and a final check. Mark totals on the eight exact whole-question historical matches follow the maintained ECHO registry: 9.5, 9.15, 9.27, 9.29, 9.35, 9.49, 9.54, and 9.58. Other allocations are practice guidance, not official marking schemes.

The 25 existing source-backed figure routes are 9.14, 9.15, and 9.47–9.69. Their figures are placed before calculations in Exam Step 1 and in Understand and Plan in Detailed Mode through the existing figure component, including fullscreen access. The batch uses local SVGs with mathematical coordinates, readable labels, explicit bounds, and the existing SOCRATES colours. It introduces no new figure renderer or generated artwork.

Actual-reader visual review found that long Tamil marks badges squeezed Exam headings into narrow columns on a 320px phone. The existing wrapping flex layout now gives solution and step headings a 12rem preferred basis, allowing the badge to move to the next line when needed. This one-line CSS change retains the reader structure, font sizes, and mark labels.

## Original source verification

The original user-provided English and Tamil PDFs were retrieved through connected Google Drive. Both PDF page 2 imprints were visually inspected and identify the 2025 revised SCERT edition. Their hashes exactly match the [source manifest](../../../reference-library/2025-user-textbook-manifest.json).

| Medium | Original source | SHA256 |
| --- | --- | --- |
| English | [Volume II, 2025](https://drive.google.com/file/d/1EpNZmRikhWY6zsYRMnAtC4N_K6S3iB34/view) | `379e496ea7d093fe5cf8a9a3801128a5645344b1c431d6ed9665886751c48c75` |
| Tamil | [Volume II, 2025](https://drive.google.com/file/d/1XdaQTr6BsERWUJNQr-yUsxr7bKnfMxtw/view) | `3b5769235e90e3176719d15110a9eabbccbcbd3ec23d66cd12068a4115f4ebea` |

The English PDF has 272 pages; the Tamil PDF has 288. In both, the PDF page is the printed page plus four. Authoring agents visually reviewed the rendered source pages, including relevant worked-solution continuations and figures, for their assigned examples in both mediums. A separate mathematical reviewer independently checked the source identity and the specific cases below. The parent also visually reviewed the paired volume-figure pages, English printed 136–139 and Tamil printed 143–146.

This verifies the 2025 source identity and the stated page review. It does not establish 2026–27 edition or syllabus parity. Independent human Tamil editorial sign-off remains outstanding; no such sign-off is claimed. Source PDF scans are not committed to the repository.

### Source findings and domain clarifications

| Example | Paired printed pages (EN / TA) | Finding and treatment |
| --- | --- | --- |
| 9.12 | 101 / 106 | Both printed questions and solutions use the upper bound `1/√2`. The old claim of a printed `1/2` was a misreading. The current canonical question and result are already correct. |
| 9.40 | 119 / 124 | The question omits a sign condition, while its printed substitution assumes positive `a`. The existing `5πa³|a|/8` result correctly retains integration orientation for real `a`; the walkthrough explains the positive, negative, and zero cases. |
| 9.47 | 125 / 130 | Both printed Fig. 9.14 diagrams mislabel the y-intercept of `6x + 5y = 30` as `(6, 0)`. The authored diagram uses `(0, 6)`, obtained by setting `x = 0`. The question and final area are unaffected. |
| 9.53 | 128 / 133 | Both printed questions use `y = |cos x|`. The old claim that the printed question omitted the absolute value was a misreading. The current canonical question and area `2` are already correct. |
| 9.57 | 131 / 136 | The printed solution assumes `0 < h < a`. The existing smaller-segment result uses `d = |h|`, covering either chord side for `0 ≤ d ≤ a`, including the diameter and tangent limits. |

Other explicit domain checks include the removable `λ = 0` case in 9.34, convergence at zero in the gamma integral 9.45, the excluded divergent `n = 1` case in 9.46, and cap heights `0`, `r`, and `2r` in 9.64. The mathematical steps retain geometric area as a positive quantity when a graph lies below an axis.

## Independent mathematics and browser validation

`development/g12/test_ch9_examples_socrates.py` binds every canonical final-answer display to a source-derived expected expression, covering all 69 examples and 72 numbered answer parts. Its independent calculations use exact arithmetic, derivatives, definite integrals, limits, substitutions, determinant area checks, and a 50-digit quadrature for 9.19. General-function identities are checked through exact reflection/translation algebra and their stated assumptions; numerical examples are not represented as universal proofs.

The test is called by the existing `test_examples_batch03_math.py` entry point, so the normal hosted Grade 12 maths lane runs it. Overlay checks cover bilingual fields, route inventory, final results and domain notes where explicitly guarded, mark totals, exact historical records, source-figure inventory, SVG structure, and valid insertion stages. These checks do not formally prove all teaching prose or every intermediate expression. The new walkthroughs also receive authored mathematical and semantic review.

The existing Chapters 9–12 browser regression now uses the established `open_detailed` helper for both legacy and SOCRATES routes. Its original 140-example coverage, language switching, navigation, visible figures, KaTeX and overflow checks remain in place. SOCRATES language switching additionally asserts the Detailed state and the actual Tamil plan. This is a reader-migration update to the test, not a release-gate exemption.

### Candidate verification record

Completed locally before the release PR:

- Strict canonical serialization/schema, exact 69-route inventory, and deep-data parity for all 470 prior SOCRATES records.
- `python development/g12/test_examples_batch03_math.py`: all 69 source-bound answer checks, 69 authored final-result guards, domain/unit/history/figure checks, plus the retained 140-example Chapter 9–12 mathematical regression.
- `python development/g12/socrates_preflight.py --exercise examples-9 --workers 3 --build <production-reader>`: all 69 routes in English and Tamil, Exam and Detailed modes, at 320px, 390px, and 412px. Exact stage rendering, mark totals, KaTeX, formula and page overflow, source figures, fullscreen access, language-state retention, and offline reload passed. The scoped preflight completed in 89.07 seconds.
- `python development/g12/test_examples_batch03_browser.py <production-reader>`: the retained 140-example Chapter 9–12 sweep in both languages at 390px, with navigation at 320px and 390px, passed after inline-maths formatting corrections. No test assertion was relaxed.
- `npm run validate`: 41 bilingual chapters, static source, 304 JavaScript files, 398 local HTML links, bilingual UI, JSON and offline assets passed.
- `npm run test:echo`: generated evidence/index parity and all 11 evidence tests passed. No match edges, historical allocations, or review decisions were changed.
- Visual review of all 25 refined SVGs, including phone-sized renders. Separate-agent mathematical geometry review covered all 25, including the discontinuous floor graph and the absolute-value graph. Small label collisions found in the initial drawings were corrected.

The first browser run identified plain-text fractions, equalities and Greek symbols in 25 plan/check fields. These were converted to the existing inline-maths markup; mathematical values were unchanged. The strict prose-maths guard and the subsequent browser runs passed. After the final figure-label/caption refinements, the same three-width preflight passed all 15 area-figure routes in 32.92 seconds. The last teaching refinement added explicit side slopes and antiderivatives to 9.60; its refreshed three-width preflight and the full mathematical regression also passed.

Hosted CI and production results are linked from the PR and release report; they are not inferred from local checks. The 89.07-second local check is not the elapsed authoring, hosted CI, or deployment time.

### Hosted regression follow-up

The first hosted PR run, [48526679382](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/48526679382), passed all ten browser lanes and three of the four Grade 12 lanes, including the full SOCRATES lane. The remaining lane exposed a stale assertion in `test_euclid_examples.py`: the 9.53 diagram check required the old pixel ordinates 45/100 and a fixed 21-point sampling split. The refined diagram has a larger scale and 161 points. The aggregate gate correctly blocked publication.

The regression now calibrates from the actual x-axis, y-axis and marked unit/pi ticks, then checks every plotted point against `|cos(theta)|` in mathematical coordinates. It retains and strengthens the nonnegative-curve, endpoint, midpoint and monotonicity checks without fixing a pixel scale or sample count. The complete 467-example bilingual source-transcription and mathematical regression passes locally with this change. The student-facing candidate is unchanged by this test repair; a new hosted run must pass on the updated commit before merge.

Separate-agent mutation checks accepted the current plot, a translated plot, an independently rescaled/translated plot, and a correct 41-point resampling. They rejected both a signed cosine and a straight V with matching endpoints and midpoint. No production diagram was altered for those temporary checks.

This batch changes figures and a regression entry point and exceeds the data-only Express scope. It must pass the existing full HYPERDRIVE quality strategy. No workflow, risk-policy, worker-count, test-selection, or release-gate configuration is changed by this batch.

## Source page inventory

The pages below are the question start pages, printed / PDF. Worked solutions and figures may continue on following pages. All routes use `/site/g12-preview/#g12-ch9-example-<example>`.

| Example | English page | Tamil page | Source-backed SVG |
| --- | --- | --- | --- |
| 9.1 | 94 / 98 | 99 / 103 | — |
| 9.2 | 97 / 101 | 101 / 105 | — |
| 9.3 | 97 / 101 | 101 / 105 | — |
| 9.4 | 97 / 101 | 102 / 106 | — |
| 9.5 | 99 / 103 | 104 / 108 | — |
| 9.6 | 99 / 103 | 104 / 108 | — |
| 9.7 | 100 / 104 | 104 / 108 | — |
| 9.8 | 100 / 104 | 104 / 108 | — |
| 9.9 | 100 / 104 | 105 / 109 | — |
| 9.10 | 100 / 104 | 105 / 109 | — |
| 9.11 | 101 / 105 | 105 / 109 | — |
| 9.12 | 101 / 105 | 106 / 110 | — |
| 9.13 | 102 / 106 | 106 / 110 | — |
| 9.14 | 102 / 106 | 107 / 111 | `ex9-14-floor.svg` |
| 9.15 | 102 / 106 | 107 / 111 | `ex9-15-abs.svg` |
| 9.16 | 103 / 107 | 108 / 112 | — |
| 9.17 | 103 / 107 | 108 / 112 | — |
| 9.18 | 104 / 108 | 109 / 113 | — |
| 9.19 | 105 / 109 | 109 / 113 | — |
| 9.20 | 107 / 111 | 112 / 116 | — |
| 9.21 | 108 / 112 | 112 / 116 | — |
| 9.22 | 108 / 112 | 113 / 117 | — |
| 9.23 | 109 / 113 | 114 / 118 | — |
| 9.24 | 109 / 113 | 114 / 118 | — |
| 9.25 | 109 / 113 | 114 / 118 | — |
| 9.26 | 110 / 114 | 115 / 119 | — |
| 9.27 | 110 / 114 | 115 / 119 | — |
| 9.28 | 111 / 115 | 116 / 120 | — |
| 9.29 | 111 / 115 | 116 / 120 | — |
| 9.30 | 112 / 116 | 117 / 121 | — |
| 9.31 | 114 / 118 | 119 / 123 | — |
| 9.32 | 114 / 118 | 119 / 123 | — |
| 9.33 | 115 / 119 | 119 / 123 | — |
| 9.34 | 115 / 119 | 120 / 124 | — |
| 9.35 | 116 / 120 | 121 / 125 | — |
| 9.36 | 116 / 120 | 121 / 125 | — |
| 9.37 | 118 / 122 | 123 / 127 | — |
| 9.38 | 118 / 122 | 123 / 127 | — |
| 9.39 | 118 / 122 | 123 / 127 | — |
| 9.40 | 119 / 123 | 124 / 128 | — |
| 9.41 | 119 / 123 | 124 / 128 | — |
| 9.42 | 120 / 124 | 125 / 129 | — |
| 9.43 | 120 / 124 | 125 / 129 | — |
| 9.44 | 121 / 125 | 126 / 130 | — |
| 9.45 | 121 / 125 | 126 / 130 | — |
| 9.46 | 122 / 126 | 127 / 131 | — |
| 9.47 | 125 / 129 | 130 / 134 | `ex9-47-area.svg` |
| 9.48 | 125 / 129 | 130 / 134 | `ex9-48-area.svg` |
| 9.49 | 126 / 130 | 131 / 135 | `ex9-49-ellipse.svg` |
| 9.50 | 126 / 130 | 131 / 135 | `ex9-50-parabola.svg` |
| 9.51 | 127 / 131 | 132 / 136 | `ex9-51-parabola.svg` |
| 9.52 | 127 / 131 | 133 / 137 | `ex9-52-sine.svg` |
| 9.53 | 128 / 132 | 133 / 137 | `ex9-53-cosine.svg` |
| 9.54 | 129 / 133 | 135 / 139 | `ex9-54-parabolas.svg` |
| 9.55 | 130 / 134 | 135 / 139 | `ex9-55-abs-parabola.svg` |
| 9.56 | 130 / 134 | 136 / 140 | `ex9-56-trig.svg` |
| 9.57 | 131 / 135 | 136 / 140 | `ex9-57-segment.svg` |
| 9.58 | 131 / 135 | 137 / 141 | `ex9-58-region.svg` |
| 9.59 | 132 / 136 | 137 / 141 | `ex9-59-triangle.svg` |
| 9.60 | 132 / 136 | 138 / 142 | `ex9-60-triangle.svg` |
| 9.61 | 133 / 137 | 139 / 143 | `ex9-61-tangent-normal.svg` |
| 9.62 | 136 / 140 | 143 / 147 | `ex9-62-sphere.svg` |
| 9.63 | 136 / 140 | 143 / 147 | `ex9-63-cone.svg` |
| 9.64 | 137 / 141 | 143 / 147 | `ex9-64-cap.svg` |
| 9.65 | 137 / 141 | 144 / 148 | `ex9-65-paraboloid.svg` |
| 9.66 | 137 / 141 | 144 / 148 | `ex9-66-ellipsoid.svg` |
| 9.67 | 138 / 142 | 145 / 149 | `ex9-67-solid.svg` |
| 9.68 | 138 / 142 | 145 / 149 | `ex9-68-hyperboloid.svg` |
| 9.69 | 139 / 143 | 146 / 150 | `ex9-69-log-solid.svg` |
