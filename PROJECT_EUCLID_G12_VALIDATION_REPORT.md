# Project Euclid · Grade 12 validation report

**Release decision — BLOCKED.** The local reader contains all 467 numbered examples. Each has an independent calculation or proof note. Thirty-two examples have passed the bilingual source-wording and worked-solution check with saved transcriptions. The remaining 435 still require source and solution review in both languages. Production continues to serve the previously deployed reader.

## Revision and deployment record

| Item | Finding |
|---|---|
| Repository | [vigneswaranmba20-afk/Triggle](https://github.com/vigneswaranmba20-afk/Triggle) |
| Production starting commit and rollback | `69759cbea2363c9952475d91687ed229892fb88b`, local reference `euclid/rollback-20261206-69759cb` |
| Batch 01, chapters 1–4 | `feat/eureka-xii-batch-01` at `037b7423b6103693056e1e0287b62dee437391fa`. No associated pull request found. |
| Batch 02, chapters 5–8 | `feat/eureka-xii-batch-02` at `4a9c79ca60f298af101a2bf0a62f438e0160e0e1`, open and unmerged. [PR 590](https://github.com/vigneswaranmba20-afk/Triggle/pull/590) · [incoming CI passed](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47645631501/job/146075860339) |
| Batch 03, chapters 9–12 | `feat/eureka-xii-batch-03` at `0a431b1bcf37143fe37db6d9789209a0194ffcbd`, open and unmerged. [PR 591](https://github.com/vigneswaranmba20-afk/Triggle/pull/591) · [incoming CI passed](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47649196917/job/146087289696) |
| Integrated handoff tree | `1f0f356ce12becee8478eeba03bc132b86dfa6c7`, before validation corrections |
| Final local application commit | `ac1f148b05eaad09afbc051e58e2b1aa9be52e90` on `codex/euclid-g12-validation`. Local production-mode reader marker `4e0beb57bf75922b`. |
| Final release-validated revision | None. The local application commit is a review candidate. |
| Release PR, candidate CI, merge and deployment | Blocked before push. No new PR, remote workflow, merge or production deployment. |
| Last confirmed production deployment | Cloudflare Pages `triggle-direct`, `ec17d8ab-0c41-423f-938d-a949c667a523`, from the starting commit. Public reader marker `6d12647f90f0b0ed`. [Cloudflare deployment](https://ec17d8ab.triggle-direct.pages.dev) · [deployment workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47668721393) · [baseline CI](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47665961950) |

During validation, main advanced to `b26080b86230341e177f75a819ef79cabd97a8c2` through [PR 594](https://github.com/vigneswaranmba20-afk/Triggle/pull/594). The local branch incorporates its PRISM journey and CSS. Its independent [main CI run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47673182613) is distinct from candidate CI.

The first branch conflict was in the Grade 12 reader dispatcher. The local integration preserves the current PRISM Fusion route and Socrates hold and adds the worked-example route. Batch 02 and 03 previously staged examples only inside their preview tests. The corrected production builder includes all chapters. Every one of the 1,096 existing exercise records compares equal to the live production data, including order.

## Textbook reconciliation

The audit used the four 2025 revised-edition textbook PDFs supplied in Google Drive. Their hashes matched the repository's 2025 reference manifest. The report uses printed page numbers for students and one-based PDF pages for verification. All four originals were available. The [edition record](docs/reference-library/edition-and-tamil-audit-2026-11-06.md) documents a separate unverified comparison with the 2026–27 printings. The open verification gap concerns checking the candidate against those pages, including Tamil prose, equations, solution steps and figures.

| Chapter | Expected | Implemented locally | Independent answer check | Corrected records | Source and steps signed off | Pending full sign-off |
|---|---:|---:|---:|---:|---:|---:|
| 1. Applications of Matrices and Determinants | 40 | 40 | 40 | 28 | 0 | 40 |
| 2. Complex Numbers | 36 | 36 | 36 | 3 | 0 | 36 |
| 3. Theory of Equations | 31 | 31 | 31 | 1 | 0 | 31 |
| 4. Inverse Trigonometric Functions | 29 | 29 | 29 | 5 | 1 | 28 |
| 5. Two Dimensional Analytical Geometry-II | 41 | 41 | 41 | 14 | 1 | 40 |
| 6. Applications of Vector Algebra | 56 | 56 | 56 | 33 | 0 | 56 |
| 7. Applications of Differential Calculus | 72 | 72 | 72 | 37 | 1 | 71 |
| 8. Differentials and Partial Derivatives | 22 | 22 | 22 | 2 | 1 | 21 |
| 9. Applications of Integration | 69 | 69 | 69 | 18 | 26 | 43 |
| 10. Ordinary Differential Equations | 30 | 30 | 30 | 8 | 1 | 29 |
| 11. Probability Distributions | 22 | 22 | 22 | 5 | 0 | 22 |
| 12. Discrete Mathematics | 19 | 19 | 19 | 3 | 1 | 18 |
| **Total** | **467** | **467** | **467** | **157** | **32** | **435** |

The corrected column counts distinct IDs with a changed prompt, solution, answer, textbook page or figure. It overlaps the other columns. The independent-answer column records the mathematical result of solving the implemented question. Only the signed-off column certifies the complete question and solution against both source editions. All 467 IDs and their English and Tamil heading pages reconcile. No numbered examples were missing, added or duplicated. The candidate makes 331 previously unintegrated examples available to its local production build.

The [item register](docs/curriculum/grade-12/euclid-validation.csv) gives the two page pairs, independent calculation, changed fields, figure and remaining status for every example. The [source transcriptions](site/data/textbook-fidelity/g12-euclid-examples.json) and [regression test](development/g12/test_euclid_examples.py) cover 32 bilingual questions. Each of these IDs is marked checked in both source columns of the register. All other IDs are explicitly pending. The figure field also records the clarified caption in 4.15. The original handoff ledgers retain historical review fields. Use this dated audit for the release decision.

| Prescribed source | SHA-256 |
|---|---|
| [English I](https://drive.google.com/open?id=1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm) | `d930d0c7d4ca52ebdbceeeca3e2f11e372b0874024f69691b63a639d067feb3a` |
| [Tamil I](https://drive.google.com/open?id=1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c) | `2aed3006325727da9cb9be4eaadb76d89586b71677200652c8c95b4ad66845e8` |
| [English II](https://drive.google.com/open?id=1EpNZmRikhWY6zsYRMnAtC4N_K6S3iB34) | `379e496ea7d093fe5cf8a9a3801128a5645344b1c431d6ed9665886751c48c75` |
| [Tamil II](https://drive.google.com/open?id=1XdaQTr6BsERWUJNQr-yUsxr7bKnfMxtw) | `3b5769235e90e3176719d15110a9eabbccbcbd3ec23d66cd12068a4115f4ebea` |

## Corrections and student impact

- Repaired 97 incorrect printed-page references across 90 examples. Fourteen were English references and 83 were Tamil references.
- Changed a worked step or the final answer on 28 distinct examples. Nineteen of these had a changed final answer or qualification. The register lists the exact IDs. Changes include proper domains, exceptional solutions and numerical precision. In 7.38 the printed operation is division, and the limit is zero. In 9.12 the upper limit is one over the square root of two and the integral is π/4 − log(2)/2. Both were checked visually against both editions.
- In 12.11 the English sentence has a free variable while its Tamil counterpart specifies x = 3. The two sets of valid statements now differ. In 7.64 nonnegative production permits an unbounded branch. The solution distinguishes the textbook's bounded optimum from the unrestricted problem. In 6.38 both signs give the required unsigned distance. In 6.42 parallel planes give a counterexample when the constant is zero.
- Repaired 31 figure associations or artworks. Corrected the drawn side ratios in 4.14 and 4.29 and aligned the filled circular arcs with their outlines in 9.57 and 9.64. Added 25 missing figures, corrected the cosine lobes in 9.53 and added the marked die net to the existing probability chart in 11.8. The candidate now has 106 figure placements using 104 distinct assets. Figure 5.55 is associated with the arch in 5.31, whose printed question cites 5.6. The restored rational-function graphs have separate branches at vertical asymptotes. Six contact sheets in the evidence archive cover all 104 distinct assets.
- Corrected the alternative partial fractions in 9.16 and the signed integration constant in 10.30. Both previously had the right final value alongside an invalid intermediate step. Clarified the negative-input branch in the Tamil explanation of 4.15 and restored the given brine definition in 10.30. In 5.13 the English edition calls the same openings “semi circular” and “semi-verticular”. The reader uses “semi-circular” consistently.
- Corrected equation wrapping for enlarged text, added keyboard-focusable local equation scrolling for indivisible expressions, preserved diagram aspect ratios and shortened the repeated matrix multiplication in 1.1 using a checked column calculation. Preserved separate example/exercise navigation, UI language switching, Quick Solution and Understand Deeply. The additional scan found zero unmatched inline math delimiters or raw LaTeX commands outside the math markup in the questions and solutions. No new application dependency or Android bundle.

## Test evidence and quality gates

| Activity | Status and evidence |
|---|---|
| Source access and inventory | **Completed.** Opened both volumes in both media. Reconciled the 467 example headings and page anchors. The source-aware exercise audit also checked the edition hashes and all 12 objective-exercise answer keys. |
| Exact bilingual questions and solutions | **Partial.** 32 archived paired transcriptions with corresponding source-and-step reviews. The remaining 435 require comparison at the same standard. Matching a heading or a numerical answer cannot establish wording, subparts or Tamil editorial accuracy. |
| Mathematics | **Partial.** 467 independently checked final outcomes, with the derivation or counterexample per ID in the register. Exact algebra, reduction, limits, integration, finite counting and case analysis were used. The proof and wording of every displayed intermediate line in both languages have not yet received final sign-off. |
| Geometry and notation | **Partial.** All associated assets loaded during route tests and no KaTeX error was detected. Source-matched repairs include the restored conics, graphs, die and absolute-cosine curve. Thumbnail inspection covered all 104 distinct figure assets. Page-by-page geometric and label verification of every pre-existing figure is still open. |
| Grade 12 browser | **Completed for measured conditions.** All 467 example detail routes were exercised in both languages at 390 px. A separate 320 px sweep opened all details at standard and 150% text size, covering 1,868 route/language/text-size combinations. Representative testing covered all 12 chapters in both languages at 320, 360, 390, 412, 768 and 1280 px. |
| Interaction and PWA | **Completed for tested interactions.** Twelve figure captures and browser Back transitions passed at 360 px. Existing Figure disclosures load. Service-worker upgrade, unrelated cache retention, Tamil selection and offline bookmark restoration passed. Native-device and full-screen interaction coverage across the assignment remains unverified. |
| Production build and repository tests | **Passed locally.** Production-mode reader, all three example schema/math suites, all three batch browser suites, the new source-regression test, repository unit/curriculum tests and all eight CI-planner tests passed. The 73 registered exercise math/source commands passed, including targeted reruns of the two affected assertions. The initial failures counted newly integrated examples as exercises. Separate checks now enforce the complete exercise and example inventories. |
| Cross-grade and required remote CI | Representative local cross-grade checks passed including public papers, coordinate figures, diagram layout and Grade 9 offline reading. The repository-wide sequential browser suite was still running at this report cutoff and has no overall pass recorded. The most recent changes to three example explanations were targeted at all six requested widths. After integrating the later main revision, its dedicated Fusion browser test passed in both languages at 320, 360, 390 and 1280 px. Full release CI was not run on the local application commit. The incoming PR and baseline CI links above apply only to their respective revisions. |
| Production verification | **Baseline confirmed, candidate blocked.** A live Chromium session received HTTP 200, read the public release marker and counted zero worked-example objects. A direct hash visit for the first example in each of the 12 chapters opened the Grade 12 home, rather than an example. No new live example URL can be certified. No rollback was required. |

**Measured results** include 467/467 numbered IDs present, 467/467 independent mathematical outcome checks, 32/467 paired question transcriptions and 32/467 full bilingual source-and-solution sign-offs. Full sign-off coverage is 6.85%. There is no defensible assignment-wide score for solution clarity, UI consistency, diagram readability or overall quality yet. The requested 9/10 and 9.5/10 thresholds remain unverified.

## Live URLs and recovery

The [live Grade 12 reader](https://samacheermaths.in/site/g12-preview/) is the existing production release. The starting and final live probes each tested twelve hashes. The archive contains the result and actual heading for each URL in `evidence/production-baseline.json` and `evidence/production-at-report.json`. Representative probes include [1.1](https://samacheermaths.in/site/g12-preview/#g12-ch1-example-1.1), [7.1](https://samacheermaths.in/site/g12-preview/#g12-ch7-example-7.1) and [12.1](https://samacheermaths.in/site/g12-preview/#g12-ch12-example-12.1). Verified live candidate example URLs total **zero**.

The local rollback branch points to the exact production starting SHA. The starting Cloudflare deployment and its CI and deployment workflow are recorded above. An eventual rollback must preserve PR 594 and any newer unrelated releases. The recorded starting SHA is an audit reference, not a direction to reset main. All validation changes are isolated on the local audit branch. The accompanying Git bundle preserves that branch relative to the production starting commit.

_Audit date: 6 December 2026 UTC._
