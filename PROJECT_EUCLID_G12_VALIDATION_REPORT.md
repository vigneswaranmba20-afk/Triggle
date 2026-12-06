# Project Euclid · Grade 12 validation report

**Content validation passed for all 467 worked examples in the 2025 English and Tamil editions.** All 12 chapters have complete numbered inventories, source transcriptions and independent proof notes. This repository copy records the pre-merge review. The PR carries the deployment receipt and completed report after the production smoke test. [Release PR 596](https://github.com/vigneswaranmba20-afk/Triggle/pull/596)

## Revision and deployment record

| Item | Finding |
|---|---|
| Repository | [vigneswaranmba20-afk/Triggle](https://github.com/vigneswaranmba20-afk/Triggle) |
| Production starting commit and rollback | `69759cbea2363c9952475d91687ed229892fb88b`, local reference `euclid/rollback-20261206-69759cb` |
| Batch 01, chapters 1–4 | `feat/eureka-xii-batch-01` at `037b7423b6103693056e1e0287b62dee437391fa`. No associated pull request found. |
| Batch 02, chapters 5–8 | `feat/eureka-xii-batch-02` at `4a9c79ca60f298af101a2bf0a62f438e0160e0e1`, open and unmerged. [PR 590](https://github.com/vigneswaranmba20-afk/Triggle/pull/590) · [incoming CI passed](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47645631501/job/146075860339) |
| Batch 03, chapters 9–12 | `feat/eureka-xii-batch-03` at `0a431b1bcf37143fe37db6d9789209a0194ffcbd`, open and unmerged. [PR 591](https://github.com/vigneswaranmba20-afk/Triggle/pull/591) · [incoming CI passed](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47649196917/job/146087289696) |
| Integrated handoff tree | `1f0f356ce12becee8478eeba03bc132b86dfa6c7`, before validation corrections |
| Final local application commit | `1ee01847d48131e1a01f8257c669bfcdc7b9f4d8` on `codex/euclid-g12-validation`. Local production-mode reader marker `2a1c452c8bbacf46`. |
| Validated application revision | The application commit and reader marker above identify the reviewed code and content. The release workflow records the merge revision. |
| Release PR, candidate CI, merge and deployment | [PR 596](https://github.com/vigneswaranmba20-afk/Triggle/pull/596) · [release checks](https://github.com/vigneswaranmba20-afk/Triggle/pull/596/checks). Merge, deployment and live verification were pending at this checkpoint. |
| Starting production deployment | Cloudflare Pages `triggle-direct`, `ec17d8ab-0c41-423f-938d-a949c667a523`, from the starting commit. Public reader marker `6d12647f90f0b0ed`. [Cloudflare deployment](https://ec17d8ab.triggle-direct.pages.dev) · [deployment workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47668721393) · [baseline CI](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47665961950) |

During validation, main advanced to `b26080b86230341e177f75a819ef79cabd97a8c2` through [PR 594](https://github.com/vigneswaranmba20-afk/Triggle/pull/594). The local branch incorporates its PRISM journey and CSS. Its independent [main CI run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47673182613) passed. The [Cloudflare deployment workflow for PR 594](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47676030435) also succeeded.

The first branch conflict was in the Grade 12 reader dispatcher. The local integration preserves the current PRISM Fusion route and Socrates hold and adds the worked-example route. Batch 02 and 03 previously staged examples only inside their preview tests. The corrected production builder includes all chapters. Every one of the 1,096 existing exercise records compares equal to the live production data, including order.

## Textbook reconciliation

The audit used the four 2025 revised-edition textbook PDFs supplied in Google Drive. Their hashes matched the repository's 2025 reference manifest. The report uses printed page numbers for students and one-based PDF pages for verification. All four originals were available. The [edition record](docs/reference-library/edition-and-tamil-audit-2026-11-06.md) documents a separate unverified comparison with the 2026–27 printings. All 467 prompts have now been checked against the four source books. The intermediate steps, final answers and exceptional cases were also reviewed in both languages.

| Chapter | Expected | Implemented locally | Independent answer check | Corrected records | Source and steps signed off | Pending full sign-off |
|---|---:|---:|---:|---:|---:|---:|
| 1. Applications of Matrices and Determinants | 40 | 40 | 40 | 39 | 40 | 0 |
| 2. Complex Numbers | 36 | 36 | 36 | 36 | 36 | 0 |
| 3. Theory of Equations | 31 | 31 | 31 | 29 | 31 | 0 |
| 4. Inverse Trigonometric Functions | 29 | 29 | 29 | 28 | 29 | 0 |
| 5. Two Dimensional Analytical Geometry-II | 41 | 41 | 41 | 39 | 41 | 0 |
| 6. Applications of Vector Algebra | 56 | 56 | 56 | 55 | 56 | 0 |
| 7. Applications of Differential Calculus | 72 | 72 | 72 | 66 | 72 | 0 |
| 8. Differentials and Partial Derivatives | 22 | 22 | 22 | 22 | 22 | 0 |
| 9. Applications of Integration | 69 | 69 | 69 | 53 | 69 | 0 |
| 10. Ordinary Differential Equations | 30 | 30 | 30 | 28 | 30 | 0 |
| 11. Probability Distributions | 22 | 22 | 22 | 22 | 22 | 0 |
| 12. Discrete Mathematics | 19 | 19 | 19 | 19 | 19 | 0 |
| **Total** | **467** | **467** | **467** | **436** | **467** | **0** |

The corrected column counts distinct IDs with a changed prompt, solution, answer, textbook page or figure. It overlaps the other columns. The independent-answer column records the mathematical result of solving the implemented question. Only the signed-off column certifies the complete question and solution against both source editions. All 467 IDs and their English and Tamil heading pages reconcile. No numbered examples were missing, added or duplicated. The candidate makes 331 previously unintegrated examples available to its local production build.

The [item register](docs/curriculum/grade-12/euclid-validation.csv) gives the two page pairs, independent calculation, changed fields, figure and remaining status for every example. The [source transcriptions](site/data/textbook-fidelity/g12-euclid-examples.json) and [regression test](development/g12/test_euclid_examples.py) cover 467 bilingual questions. The two source columns distinguish the checked prompt from full source-and-step review. The figure field also records the clarified caption in 4.15. The original handoff ledgers retain historical review fields. Use this dated audit for the release decision.

| Prescribed source | SHA-256 |
|---|---|
| [English I](https://drive.google.com/open?id=1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm) | `d930d0c7d4ca52ebdbceeeca3e2f11e372b0874024f69691b63a639d067feb3a` |
| [Tamil I](https://drive.google.com/open?id=1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c) | `2aed3006325727da9cb9be4eaadb76d89586b71677200652c8c95b4ad66845e8` |
| [English II](https://drive.google.com/open?id=1EpNZmRikhWY6zsYRMnAtC4N_K6S3iB34) | `379e496ea7d093fe5cf8a9a3801128a5645344b1c431d6ed9665886751c48c75` |
| [Tamil II](https://drive.google.com/open?id=1XdaQTr6BsERWUJNQr-yUsxr7bKnfMxtw) | `3b5769235e90e3176719d15110a9eabbccbcbd3ec23d66cd12068a4115f4ebea` |

## Corrections and student impact

- Repaired 97 incorrect printed-page references across 90 examples. Fourteen were English references and 83 were Tamil references.
- Changed a worked step or the final answer on 89 distinct examples. 35 of these had a changed final answer or qualification. The register lists the exact IDs. Changes include proper domains, exceptional solutions and numerical precision. In 7.38 the printed operation is division, and the limit is zero. In 9.12 the upper limit is one over the square root of two and the integral is π/4 − log(2)/2. Both were checked visually against both editions.
- In 12.11 the English sentence has a free variable while its Tamil counterpart specifies x = 3. The two sets of valid statements now differ. In 7.64 nonnegative production permits an unbounded branch. The solution distinguishes the textbook's bounded optimum from the unrestricted problem. In 6.38 both signs give the required unsigned distance. In 6.42 parallel planes give a counterexample when the constant is zero.
- Repaired 43 figure associations or artworks. Corrected the drawn side ratios in 4.14 and 4.29 and aligned the filled circular arcs with their outlines in 9.57 and 9.64. Added 29 missing figure placements, corrected the cosine lobes in 9.53 and added the marked die net to the existing probability chart in 11.8. The candidate now has 110 figure placements using 108 distinct assets. Figure 5.55 is associated with the arch in 5.31, whose printed question cites 5.6. The restored rational-function graphs have separate branches at vertical asymptotes. Six final contact sheets cover all 108 distinct assets.
- Corrected the alternative partial fractions in 9.16 and the signed integration constant in 10.30. Both previously had the right final value alongside an invalid intermediate step. Clarified the negative-input branch in the Tamil explanation of 4.15 and restored the given brine definition in 10.30. In 5.13 the English edition calls the same openings “semi circular” and “semi-verticular”. The reader uses “semi-circular” consistently.
- Corrected equation wrapping for enlarged text, added keyboard-focusable local equation scrolling for indivisible expressions, preserved diagram aspect ratios and shortened the repeated matrix multiplication in 1.1 using a checked column calculation. Preserved separate example/exercise navigation, UI language switching, Quick Solution and Understand Deeply. The additional scan found zero unmatched inline math delimiters or raw LaTeX commands outside the math markup in the questions and solutions. No new application dependency or Android bundle.

- Restored the Tamil terms in the telescoping sum in 4.23 and handled the principal arctangent branch. Restored all seven statements in 12.11 and the printed binary-operation questions. In 9.40 the signed integral now covers negative parameter values. In 9.57 the smaller-segment solution handles chords on either side of the centre. In 10.21 an exact differential now includes the zero-constant branch directly. In 10.23 the integrating factor is valid on intervals where the cosine or the independent variable is negative.

- In 6.12 the printed vectors give a scalar triple product of −3. The old answer of 11 came from different vectors in both the reader and its test. In 7.59 the printed linear term is 32x. The corrected minimum is −48 at x = −2.
- In 8.4 the relative error 1/201 rounds to 0.00498 and the percentage error to 0.498%. In 11.13 the density at the two corners is now assigned explicitly because the CDF has no derivative at those points. In 10.17 the vertical integral curve is included. In 10.25 the solution that extends through x = −1 is identified.
- Example 5.15 cites Fig. 5.22 for an ellipse. The elliptical latus rectum is drawn in Fig. 5.23. Four source drawings restored in this pass are 5.18, 5.23, 5.39 and 5.60. Integration and probability panels now cover both strip orientations, cumulative functions and the requested areas.

- Corrected derivative prime commands in 7.30 and 10.10, and doubled math escapes affecting π or a radical in 2.26, 2.31 and 4.17. The source regression checks both notation failures. In 6.7 the drawn orthocentre and altitude feet now match the exact projections of the vertices. In 6.30 and 6.31 an additional scalar triple product shows the lines are skew despite orthogonal directions. In 9.58 substitution gives the intersection equation y² = 4(3 − y). Figure 7.24 explicitly labels its plotted second derivative.

## Test evidence and quality gates

| Activity | Status and evidence |
|---|---|
| Source access and inventory | **Completed.** Opened both volumes in both media. Reconciled the 467 example headings and page anchors. The source-aware exercise audit also checked the edition hashes and all 12 objective-exercise answer keys. |
| Exact bilingual questions and solutions | **Passed.** All 467 examples have English and Tamil source transcriptions, matched page references and reviewed intermediate steps. |
| Mathematics | **Passed.** The register documents all 467 independent outcomes. The methods include exact matrix algebra, calculus, case analysis and discrete counting. The audit also checked the displayed steps, domain restrictions and both language variants. |
| Geometry and notation | **Passed.** Bounds and overlap checks on the final SVG labels yielded zero findings. All associated assets loaded during route tests and no KaTeX error was detected. Source-matched repairs include the restored conics, graphs, die and absolute-cosine curve. Figure contact sheets cover all 108 distinct assets. The extended check compared the candidate drawings with original figure sheets and reviewed the captions of 224 printed diagrams, including diagrams outside examples. It found four further missing associations and seven incomplete artworks. The restored figures include the diagrams underlying both orders of integration and cumulative probability graphs. |
| Grade 12 browser | **Completed for measured conditions.** All 467 example detail routes were exercised in both languages at 390 px. A separate 320 px sweep opened all details at standard and 150% text size, covering 1,868 route/language/text-size combinations. Representative testing covered all 12 chapters in both languages at 320, 360, 390, 412, 768 and 1280 px. |
| Interaction and PWA | **Completed for tested interactions.** Twelve figure captures and browser Back transitions passed at 360 px. Existing Figure disclosures load. Service-worker upgrade, unrelated cache retention, Tamil selection and offline bookmark restoration passed. The full-screen viewer passed 380 Chromium measurements across the 110 placements in English and Tamil, including mobile browser Back. Direct physical-device testing remains unverified. |
| Production build and repository tests | **Passed locally.** Production-mode reader, all three example schema/math suites, all three batch browser suites, the new source-regression test, repository unit/curriculum tests and all eight CI-planner tests passed. The 73 registered exercise math/source commands passed, including targeted reruns of the two affected assertions. The initial failures counted newly integrated examples as exercises. Separate checks now enforce the complete exercise and example inventories. |
| Cross-grade and required remote CI | Representative local cross-grade checks passed including public papers, coordinate figures, diagram layout and Grade 9 offline reading. The repository-wide browser suite was in progress at this pre-merge checkpoint. Representative examples were tested at all six requested widths, including increased text size. After integrating the later main revision, its dedicated Fusion browser test passed in both languages at 320, 360, 390 and 1280 px. The initial Cloudflare preflight found an obsolete total of 1,096. The release checks now assert exactly 1,096 exercises and 467 worked examples and continue to enforce the authentication and cache requirements. [Initial preflight](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47682699344) The incoming PR and baseline CI links above apply only to their respective revisions. |
| Production verification | **Pending for this candidate.** The pre-release Chromium probe counted zero worked examples on the baseline. |

**Measured coverage.** The reader contains 467/467 expected examples. The audit reconciled 467/467 pairs of prompts, verified 467/467 final outcomes and reviewed 467/467 bilingual solutions. No unresolved source gap, mathematical error or critical route, notation, figure or mobile defect was found in the tested scope.

| Editorial acceptance measure | Score | Basis |
|---|---:|---|
| Solution clarity | 9/10 | Every example has a bilingual question, Quick Solution, worked explanation and final answer. All 467 solutions were read for the connection between method and result. A point is withheld because some advanced proofs are terse for first-time readers, as in the reduction-formula products of 9.39. |
| UI consistency | 10/10 | All ten checks passed in the representative route tests: chapter entry, numbering, question-before-solution order, Quick Solution, deeper explanation, answer, language switching, Previous/Next, return navigation and responsive layout. |
| Diagram readability | 9.5/10 | The review covered all 110 placements, 108 assets and the source figures. No clipped or overlapping text was detected in the final SVG scan. Full-screen use passed 380 measurements. The composite probability figures are denser at inline phone size and benefit from enlargement. |
| Overall editorial assessment | 9.5/10 | Equal-weight mean of the three scores above. Completeness and mathematical correctness were separate mandatory gates. |

The scores describe editorial review and Chromium measurements. A classroom comprehension study and direct testing on physical phones were outside the evidence collected.

## Live URLs and recovery

The [live Grade 12 reader](https://samacheermaths.in/site/g12-preview/) is the existing production release. The pre-release live probes each tested twelve hashes. The archive contains the result and actual heading for each URL in `evidence/production-baseline.json` and `evidence/production-at-report.json`. Representative probes include [1.1](https://samacheermaths.in/site/g12-preview/#g12-ch1-example-1.1), [7.1](https://samacheermaths.in/site/g12-preview/#g12-ch7-example-7.1) and [12.1](https://samacheermaths.in/site/g12-preview/#g12-ch12-example-12.1). The post-release URLs and revision comparison are recorded in the final deployment receipt on PR 596.

The local rollback branch points to the exact production starting SHA. The starting Cloudflare deployment and its CI and deployment workflow are recorded above. An eventual rollback must preserve PR 594 and any newer unrelated releases. The recorded starting SHA is an audit reference, not a direction to reset main. To recover after publication, revert the release merge on top of the then-current main through the normal quality and deployment workflows. The immediate pre-release main at this checkpoint is b26080b86230341e177f75a819ef79cabd97a8c2. The accompanying Git bundle preserves that branch relative to the production starting commit.

_Audit date: 6 December 2026 UTC._
