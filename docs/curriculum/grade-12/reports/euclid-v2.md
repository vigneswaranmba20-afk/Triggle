# Project EUCLID V2 checkpoint

The Grade 12 candidate reconciles 12 chapters, 92 exercises, 784 printed question numbers and 1,096 terminal records, including 250 multiple-choice records. All 1,096 are authored in English and Tamil, with prompt, quick working, extended working and answer fields. The 92 exercise counts match the authoring inventory and the release bundle. The maintained completion ledger records the current revision of every stable ID and preserves the earlier publication evidence.

The base is `c818a61ae1862a421bd14251800b297e3ec3a8a9` (PR #544). The Grade 12 question bundle on the public custom domain matched the base build byte for byte. The earlier Cloudflare run deployed #544 and then failed its post-deploy reader check. PR #545 prepares the exact bilingual label check. Its full browser shard 0 and aggregate gate failed, so it was still open when EUCLID started from merged main. This candidate incorporates the smoke-test assertion from #545 for its own release verification. [PR #544](https://github.com/vigneswaranmba20-afk/Triggle/pull/544) · [Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47065103101) · [PR #545](https://github.com/vigneswaranmba20-afk/Triggle/pull/545)

## Review coverage

| Measure | Count | Evidence |
| --- | ---: | --- |
| Terminal exercise records | 1,096 | Authored, generated and ledger IDs reconcile |
| Exercises with paired terminal block records | 76 | All terminal stems in the exercise have English and Tamil fields in the dedicated fidelity record |
| Exercises with other source-record coverage | 4 | Exercises 1.1–1.3 use earlier schemas, and 1.8 has a dedicated paired record for two questions |
| Exercises without a dedicated exact-source file | 12 | Inventory and existing authoring still carry page locators. IDs are in the ledger |
| Terminal records with fresh derivation and bilingual semantic review | 706 | All 112 Chapter 2, 55 Chapter 3, 81 Chapter 4, 93 Chapter 5, 102 Chapter 6, 125 Chapter 7 and 94 Chapter 8 records, plus reviewed batches in every other chapter |
| Corrected and locally rendered records | 116 | Subset of the 706 reviewed items |
| Unresolved defects in the reviewed exercise records | 0 | Recorded textbook discrepancies retain their source wording and explanations |
| Records blocked by source access | 0 | All four prescribed PDFs were available |
| Terminal records awaiting substantive review | 390 | Explicit IDs in the checkpoint |
| Concept pages | 19 | 10 matrix concepts and nine complex-number labs |
| Concept pages with fresh mathematical and bilingual review | 19 | Matrix and complex-number labs, including controls and boundary states |
| Additional workshop scenes | 9 | All nine matrix workshop scenes reviewed against the paired sources and exercised in Chromium |
| Exercise records with an original figure | 24 | Figure files and associations in the generated release |
| Figure associations with fresh math and visual checking | 24 | Each existing figure association now has geometry and mobile evidence in the ledger. Full question-level diagram dependency census is pending |

The reader offers dedicated concept pages for Chapters 1 and 2. Full section coverage within those chapters still needs a topic-by-topic comparison. Chapters 3–12 have authored exercises with working, but the following prescribed topics have no dedicated reader concept page. Section numbers follow the authenticated English tables of contents, Volume I PDF pages 4–5 and Volume II PDF pages 3–4.

| Chapter | Prescribed topics without a dedicated concept page |
| --- | --- |
| 3 | Vieta’s relations and transformed roots (§3.3), conjugate-root conditions (§3.4), polynomial models (§3.5), rational roots and Descartes’ rule (§§3.8–3.9) |
| 4 | Inverse-function domains and ranges (§4.2), restricted trigonometric graphs (§§4.3–4.8), principal values and identities (§4.9) |
| 5 | Circle and conic equations (§§5.2–5.4), parametric forms (§5.5), tangent and normal equations and applications (§§5.6–5.7) |
| 6 | Scalar, vector and triple products (§§6.3–6.5), Jacobi and Lagrange identities (§6.6), lines, planes and reflection in 3D (§§6.7–6.9) |
| 7 | Derivative as slope and rate (§7.2), mean value theorem, series and indeterminate forms (§§7.3–7.5), extrema, optimization, asymptotes and curve sketching (§§7.6–7.10) |
| 8 | Linear approximations (§8.2), multivariable limits and continuity (§§8.3–8.4), partial derivatives and total differentials (§§8.5–8.6) |
| 9 | Definite integrals and the fundamental theorems (§§9.2–9.3), Bernoulli, improper, reduction and gamma integrals (§§9.4–9.7), area and solids of revolution (§§9.8–9.9) |
| 10 | Order, degree and classification (§§10.2–10.3), formation and solutions (§§10.4–10.5), first-order methods and applications (§§10.6–10.8) |
| 11 | Random variables and their distributions (§§11.2–11.4), expectation and the binomial and Poisson distributions (§§11.5–11.6) |
| 12 | Binary operations and their properties (§12.2), propositions, connectives, equivalence and truth tables (§12.3) |

## Textbook evidence and mathematics

Authenticated Google Drive bytes for both 2025 English and Tamil volumes matched the recorded SHA-256 hashes. PDF page 2 in each book was visually checked for the 2025 revision. The PDF-enabled source audit matched all 184 exercise-heading locations and the selected paired answer keys it implements. Fresh item work compared the printed givens, formulas, instructions and relevant figures in both PDFs. The ledger identifies those pages and the printed key pages where checked. A distinct 2026–27 printing still needs a separate comparison. [Textbook manifest](../../../reference-library/2025-user-textbook-manifest.json)

The four types of evidence have different coverage.

- **Structural checks** cover the 92 exercises and 1,096 bilingual records, including stable ID uniqueness, authored/generated parity and page locators.
- **PDF byte checks** match the four whole-file fingerprints and counts, exercise headings and selected answer keys via Poppler. Tamil font-extraction warnings occurred during the successful scan.
- **Page-image review** covers the imprints and the PDF pages listed for each of the 706 reviewed exercise records and 19 concept pages. The nine workshop scenes have separate source and control evidence. Repeated instructions and punctuation can be normalized in the bilingual reader. Remaining verbatim-fidelity checks are identified in the ledger.
- **Mathematics and Tamil meaning** were checked using exact arithmetic, symbolic derivatives, independent algebra, labelled figure relationships and exhaustive finite cases where appropriate. Read-only Codex passes supplemented the implementation review. Formal Tamil style and teacher editorial review remain pending.

Key source exceptions were rechecked. Exercise 1.8 Q1 asks a conditional question, and Q22 has two solutions despite the single printed choice. Exercise 3.7 includes an English/Tamil coefficient discrepancy, a missing equality and a necessary condition printed as sufficient. Exercise 4.6 Q10 has two equivalent choices, though both printed keys give only choice 4. Exercise 5.3 Q2 is an empty real locus despite the circle label in both keys. Exercise 5.6 Q6 supplies lines that form a rectangle with unequal sides, although the English prompt calls it a square and asks for a radius in Tamil, with four point options. Exercise 7.5 Q4 has different approach directions that yield the same limit. Both Exercise 8.1 Q4(ii) keys give units to a relative error. Both Exercise 8.6 Q7 keys use total-derivative notation for a partial derivative. Exercise 8.8 Q9 prints an approximate request in English and a change request in Tamil. The [defect register](euclid-v2-defects.md) records exercise findings. The [matrix review](euclid-v2-matrix-review.md) covers concept and workshop corrections.

## Checks and release

The PDF-backed audit, the exact textbook fidelity Node test and the focused chapter mathematics checks passed locally. The baseline also passed 70 exercise test programs, 14 Grade 12 browser programs and `npm test`. The release candidate passed `npm test` during implementation, bilingual Chapter 2 and Chapter 9 route checks, the cache upgrade check and the strict EUCLID typography sweep of 2,230 language-specific routes before the final Argand-triangle addition. The first candidate passed 35 corrected routes at 320, 390, 412 and 1280 CSS pixels. The later checks covered the reviewed records in Chapters 2–8 at the same four widths and used 200% root text at 390 px. The tests used Chromium emulation. A hosted Chapter 10 check caught a wide domain-condition line at 320 px. The candidate splits the line, and the complete Chapter 10 browser test passes locally in both languages at 320, 390 and 412 px.

Representative candidate screenshots show the English and Tamil Argand figure the frustum dimensions in the question, and the corrected partial-derivative notation. [Argand English](euclid-v2-screenshots/argand-en-390.png) · [Argand Tamil](euclid-v2-screenshots/argand-ta-390.png) · [Frustum English](euclid-v2-screenshots/frustum-en-390.png) · [Frustum Tamil](euclid-v2-screenshots/frustum-ta-390.png) · [Chain rule English](euclid-v2-screenshots/partial-chain-rule-en-390.png) · [Chain rule Tamil](euclid-v2-screenshots/partial-chain-rule-ta-390.png)

Cloudflare published the first candidate from PR #546 as commit `a873a43acb03096ca4f0f733cdece25736b6b676`, reader revision `aff61232283d391b`. Both public hosts returned exactly the candidate question bundle and reported `PUBLIC`. Chromium verified the corrected Argand and frustum figures in English and Tamil, the corrected ODE and probability routes, offline reload, the retained Tamil preference and open explanation, and Grade 9 and 10 navigation. PR #548 covers all Chapter 3 exercises and merged as `184c6b76dfe8046c1930ea097e2f588eba646855`. Main release checks are underway. PRs #549–#551 cover Chapters 4–6. PR #552 covers Chapter 7. All 94 Chapter 8 records have now passed the local mathematics, PDF and bilingual browser checks. [PR #546](https://github.com/vigneswaranmba20-afk/Triggle/pull/546) · [PR #547](https://github.com/vigneswaranmba20-afk/Triggle/pull/547) · [PR #548](https://github.com/vigneswaranmba20-afk/Triggle/pull/548) · [PR #549](https://github.com/vigneswaranmba20-afk/Triggle/pull/549) · [PR #550](https://github.com/vigneswaranmba20-afk/Triggle/pull/550) · [PR #551](https://github.com/vigneswaranmba20-afk/Triggle/pull/551) · [PR #552](https://github.com/vigneswaranmba20-afk/Triggle/pull/552) · [Main quality run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47081305542) · [Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47085430977) · [Public reader](https://samacheermaths.in/site/g12-preview/) · [Argand route](https://samacheermaths.in/site/g12-preview/#g12-ch2-ex2.2-q2-i) · [Frustum route](https://samacheermaths.in/site/g12-preview/#g12-ch9-ex9.9-q5)

PR #547 completed Chapter 2 and published from `db92399e342cafbfbb3a2397e4bde2bffdfaea5a` as reader revision `a4d439c14c902203`. Both hosts reported `PUBLIC` and returned the exact bundle with SHA-256 `0b33668c5d32c0770d6d292e25ffb698933bc1ea1c58bf051ea7c0a348f7057d`. A returning Chromium profile initially reopened the old shell offline. After another normal online refresh and worker activation, the same profile passed offline reload, retained the Tamil preference and open explanation, and exercised the corrected routes and Grades 9 and 10 navigation on both hosts. [Chapter 2 Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47091752721) · [Custom domain](https://samacheermaths.in/site/g12-preview/#g12-ch2-ex2.8-q4-iii) · [Direct Cloudflare host](https://triggle-direct.pages.dev/site/g12-preview/#g12-ch2-ex2.8-q4-iii)

Resume from the [checkpoint](../checkpoint.json) and [completion ledger](../completion-ledger.json), starting with Chapter 9 definite integrals, area and solids of revolution. The Tamil Intelligence mission can reuse the 706 recorded semantic passes and should continue grammar and explanatory polish against the same source revisions.
