# SOCRATES IX release checkpoint

The working branch is `codex/socrates-ix-grade9-20261211`, based on `0028a238171ed338c4dde1f99607ef10037381d1`. The intake began at 06:05 UTC on 11 December 2026. Grade 10 practice PRs #645 and #646 were already merged. The Grade 9 and integration leases were acquired through the repository's guarded Git command. The two private owner receipts are in `/workspace/scratch/socrates-ix-grade9-owner.json` and `/workspace/scratch/socrates-ix-integration-owner.json`.

## Source and coverage

The connected English and Tamil Drive books match both registered SHA-256 digests. This run inspected PDF page 2 in both books and verified the 2025 revised imprint. It also compared Examples 2.3, 3.1, 4.1, 5.3, 6.1, 7.4, 8.5 and 9.2 with the two page images at their [EUCLID locators](../euclid-ix-v1-inventory.json). For Exercise 9.1 Q9–Q10, English PDF 305 / printed 299 and Tamil PDF 322 / printed 316 both show eight equal sectors labelled 1–8. The six nonmultiples of 3 give 3/4. Of the eight labels, four are even and four are outside the prime set {2, 3, 5, 7}. The pre-existing spinner graphic and both worked answers were reused. [English book](https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view) · [Tamil book](https://drive.google.com/file/d/1gp6z1UOuqoH6MCuZt_qNi492R3vZUWaj/view)

The [AEGIS ledger](../../../aegis/CURRICULUM_COMPLETION_LEDGER.json) reconciles 482 numbered exercise questions in 60 sections, 843 printed exercise tasks and 748 exercise cards. Some cards contain multiple tasks. The worked-example inventory covers 213 distinct printed example numbers. The source evidence is inherited for unchanged records. The 950 mode overlays cover 213 worked examples, 594 non-choice exercises and 143 choice exercises. The 780 scored overlays use suggested marks. The book imprint alone does not establish equivalence to a later school printing. Independent Tamil subject review is pending.

| Chapter | Printed exercise questions | Printed exercise tasks | Exercise cards | Examples |
| --- | ---: | ---: | ---: | ---: |
| Set Language | 72 | 176 | 120 | 35 |
| Real Numbers | 53 | 120 | 120 | 31 |
| Algebra | 109 | 227 | 224 | 57 |
| Geometry | 69 | 86 | 86 | 15 |
| Coordinate Geometry | 58 | 75 | 58 | 21 |
| Trigonometry | 30 | 54 | 49 | 16 |
| Mensuration | 36 | 42 | 36 | 15 |
| Statistics | 30 | 32 | 30 | 18 |
| Probability | 25 | 31 | 25 | 5 |

The [route inventory](route-inventory.jsonl) records reader IDs, source tasks and locators, record hashes, eligibility, visual classification, figure references and mode placement. The [exercise evidence](../../../aegis/FINAL_SOURCE_RECONCILIATION.json) carries seven source holds. Four other cards preserve the existing diagnostic for inconsistent survey totals, a missing distinct-intersection condition, an unspecified chord configuration or the printed geometry notation error in Exercise 4.6 Q7.

The English PDF page 129 and Tamil PDF page 138 both require a graphical solution for Example 3.47. Both show the intersection at breadth 4 m and length 14 m in Figure 3.24. Substitution into the perimeter and side-length conditions confirms both dimensions. The existing plot is used within both solution modes.

## Reader and practice

The chapter overlays reference the existing working and canonical answer in both modes. Exam Mode starts selected. Detailed Mode reuses authored explanatory steps and question-specific checks where the proof supports one. Suggested practice marks use one point for a supported choice task, two for a direct worked response, or one for setup plus two for the remaining reasoning and result. Grade 9 carries no Grade 10 public-exam metadata or verified official stage marks. Existing diagnostics and examples without an independent scoring basis have no suggested score.

The [practice manifest](../../../../site/data/g9-independent-practice.js) contains five pairs in Set Language, Geometry and Coordinate Geometry. One uses the existing choice checker and four use paper comparison. Each pair has two bilingual hints and cited source locators. The Venn pair reuses the English and Tamil given-figure variants. The pilot uses the shared Grade 10 practice interface.

The release builder scopes the overlays to chapter bundles. It reuses the existing solution and expansion controls. The construction viewer opens completed results inside the answer and retains its step-by-step controls. Grade 9 questions, source routes, Grade 10 content and Grade 12 content are kept in the existing data paths.

## Verification and continuation

The initial Chromium pilot and the packaged pilot at 216a9db2 passed both modes and languages on five representative routes and all five bilingual practice pairs. The packaged pilot also passed offline reopening and unavailable-chapter checks. Existing Grade 9 Chapter 1 SOCRATES, Grade 9 Geometry and Grade 10 SOCRATES deterministic checks passed during implementation. The first route sweep isolated 32 failures. The subsequent targeted run passed all 32 after 43 Tamil formula presentations and two figure placements were corrected. The revised candidate still requires the final Chromium route sweep, second-engine checks, package and offline verification, protected CI, merge and production checks. Copy results from the exact release revision into the release record. Check both lease owner receipts before integration and release only the two refs claimed by this execution.
