# Grade 12 Exam Intelligence V3.0

## Checkpoint

The candidate accounts for all five main Grade 12 Mathematics papers. The Grade 12 entry uses the existing public exam reader and links to the DGE-hosted bilingual PDFs. The local review build contains 178 bilingual worked-answer and hint drafts, including the complete March 2024, 2025 and 2026 papers. The candidate's public assets contain official question locators and zero worked answers. The mission remains in progress.

| DGE session | Original PDF pages | Printed numbers | Selectable records | Labelled tasks | Drafted and math-checked | Wording/domain exceptions |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| May 2022 | 85–99 | 47 | 54 | 56 | 12 | 1 |
| March 2023 | 17–28 | 47 | 54 | 56 | 4 | 1 |
| March 2024 | 90–104 | 47 | 54 | 56 | 54 | 7 |
| March 2025 | 81–92 | 47 | 54 | 55 | 54 | 7 |
| March 2026 | 82–93 | 47 | 54 | 61 | 54 | 9 |
| **Total** | **66 pages** | **235** | **270** | **284** | **178** | **25** |

The selectable denominator counts both A and B for each of Q41–Q47. Each MCQ counts once. Numbered subparts contribute individual tasks and share the parent record's mark allocation. Unlettered compound instructions share a task ID. Sections II and III offer ten questions each and require seven responses, including Q30 and Q40, respectively. Each paper is scored out of 90. The learner-facing counts describe the available archive, with no forecasts.

All five publisher files match the registered byte counts, SHA-256 and page counts. All 66 Mathematics pages match the repository extracts in rendered pixels and normalized layout text. The cover and running headers identify the bilingual Part III Mathematics papers, and the page boundaries and printed numbers were checked. The project records official URLs and source pages. The DGE portal provides access to the PDF files. Redistribution permission for full papers, figures or verbatim question text was not established. The public projection contains no DGE PDF files or transcriptions. [DGE question bank](https://apply1.tndge.org/dge-notification/questbank) · [Source inventory](EXAM_SOURCE_INVENTORY.json)

## Chapter catalogue

| Chapter | Selectable records | Labelled tasks | Bilingual drafts | Verified exact exercise matches |
| --- | ---: | ---: | ---: | ---: |
| 1 · Matrices and Determinants | 25 | 25 | 16 | 0 |
| 2 · Complex Numbers | 26 | 26 | 17 | 0 |
| 3 · Theory of Equations | 19 | 19 | 14 | 3 |
| 4 · Inverse Trigonometric Functions | 16 | 16 | 10 | 0 |
| 5 · Two Dimensional Analytical Geometry II | 24 | 24 | 15 | 0 |
| 6 · Vector Algebra | 28 | 28 | 16 | 0 |
| 7 · Differential Calculus | 31 | 33 | 19 | 1 |
| 8 · Differentials and Partial Derivatives | 16 | 16 | 12 | 0 |
| 9 · Integration | 24 | 24 | 17 | 2 |
| 10 · Ordinary Differential Equations | 24 | 24 | 16 | 0 |
| 11 · Probability Distributions | 22 | 32 | 18 | 0 |
| 12 · Discrete Mathematics | 15 | 17 | 8 | 0 |

Chapter placements use one primary topic. The four prescribed 2025 textbook PDF hashes match the source register. Both textbook media were visually compared for the six exact mappings:

- March 2026 Q32 matches Exercise 3.5 Q6. March 2025 Q43(A) and March 2023 Q45(B) match Exercise 3.5 Q7. Volume I English printed p.124 (PDF 132) and Tamil printed p.135 (PDF 143).
- March 2025 Q41(B) matches Exercise 7.2 Q8. Volume II English printed p.15 (PDF 19) and Tamil printed p.16 (PDF 20).
- March 2024 Q28 and March 2026 Q28 match Exercise 9.6 Q1(i). Volume II English printed p.120 (PDF 124) and Tamil printed p.125 (PDF 129).

Each exact mapping links to the corresponding question in the Grade 12 textbook reader. The other 264 records have chapter associations only. [Mapping evidence](VERIFIED_TEXTBOOK_MAPPINGS.json)

## Mathematical and editorial checks

The independent oracles ran 379 assertions over 178 bilingual drafts. The evidence includes exact complex arithmetic, symbolic differentiation and integration, matrix identities and substitution, branch and endpoint checks, finite distribution and truth-table enumeration, and separate derivation notes. Numeric cross-checks supplement the proofs and do not constitute formal proofs. The independent calculation corrected the March 2026 Q4 draft to the product 1 and verified the real sign correction for Q27. The answer for Q45(B) includes both signs unless the domain is restricted to positive x. The March 2023 Q7 and March 2025 Q10 printed prompts omit the equality, so their drafts explain the result conditional on equating the expression to zero. The source exception register identifies the other cases and conditional answers. March 2025 Q21 admits both signs for the inverse, and March 2024 Q31's stated inverse-secant identity fails for negative inputs. March 2024 Q25 uses a normalized continuous density and records the English wording discrepancy. All 178 worked records remain on editorial hold and 92 await authoring. Zero V3 worked records are published or live-verified. [Completion ledger](EXAM_COMPLETION_LEDGER.json) · [ExamGuard evidence](EXAMGUARD_VALIDATION_REPORT.json)

The draft browser opens an original graph for March 2026 Q43(B) and a shaded area diagram for March 2025 Q42(B). The browser checks that both load and have bilingual text alternatives. The verifier checks the graph's intercept, marked point, asymptote, monotonicity and concavity. The area diagram uses the verified intersections (1, −1) and (4, 2). A complete usefulness and geometry review of potential solution diagrams remains pending. The unit and browser checks establish shared equations, bilingual presentation, and local expression rendering. Professional Tamil editorial sign-off is pending.

## Verification and release

| Check | Result |
| --- | --- |
| Source hashes, extract bytes, page ranges, printed question labels, alternatives and subparts | Passed for all five papers |
| Existing Grade 12 question-mapping schema | Passed for all six matches |
| Independent mathematics and reproducible evidence | Passed for 178 drafts |
| Grade 12 focused Chromium browser suite | Passed for 178 worked records in both languages, 12 chapter cards, all five papers, six CSS widths including 1280, 200% matrix reflow, language and answer state, saved route, filters, diagrams, offline in-session navigation and fetch retry |
| Existing Grade 10 exam static and Chromium browser suites | Passed, including 230 records and legacy Grade 12 reviewer access |
| npm test and Android boundary unit checks | Passed, including 12/12 Android unit tests |
| Offline reload with the revised release cache, full protected release gate and post-deploy bilingual smoke | Pending final candidate |

The previous AEGIS revision remains on `main` at `e4c6f406f5ebad2213f03ce28b5005fbaa812f56`. The baseline exam hub and Grade 12 textbook reader returned HTTP 200. The local Grade 12 route is `/site/exam-papers/?class=12&mode=public&lang=en`, also with `lang=ta`. V3 has no production revision or deployment run. The Android package, native allowlist, signing, versioning and release track are outside this change. [AEGIS quality and Pages workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/46962356793) · [AEGIS Cloudflare workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/46967884641) · [Existing exam hub](https://samacheermaths.in/site/exam-papers/) · [Existing Grade 12 reader](https://samacheermaths.in/site/g12-preview/)

The protected quality gate, all four browser shards, Firestore rules and Grade 12 preview job passed on the earlier draft revision `93dca3da`. The updated checkpoint has its own PR checks. [Prior draft CI](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/46979104523)

The remaining authoring is 50 March 2023 records and 42 May 2022 records. The exact IDs and commands are in the checkpoint. EUCLID V2.0 follows the completed V3 release. [Resume checkpoint](RESUME_CHECKPOINT.json) · [Android handoff](ANDROID_RELEASE_READINESS.json)
