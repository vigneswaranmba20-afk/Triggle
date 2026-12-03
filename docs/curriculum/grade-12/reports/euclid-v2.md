# Project EUCLID V2

The audit covers all **1,096** terminal exercise records in the Grade 12 English and Tamil reader. It reconciles 12 chapters, 92 exercises, 784 printed question numbers and 250 multiple-choice records. The ledger records the exact candidate revision, source pages, derivation, Tamil meaning, figure needs and test evidence for each stable ID. The candidate has **154 corrected records**, **zero confirmed unresolved exercise defects**, **zero source-blocked records** and **zero unreviewed exercise records**. [Completion ledger](../completion-ledger.json) · [Release checkpoint](../checkpoint.json) · [Defect register](euclid-v2-defects.md)

| Chapter | Reviewed | Corrected |
| --- | ---: | ---: |
| 1 Matrices and determinants | 91 | 8 |
| 2 Complex numbers | 112 | 47 |
| 3 Theory of equations | 55 | 6 |
| 4 Inverse trigonometric functions | 81 | 13 |
| 5 Two-dimensional analytical geometry | 93 | 10 |
| 6 Vector algebra | 102 | 11 |
| 7 Applications of differential calculus | 125 | 11 |
| 8 Differentials and partial derivatives | 94 | 12 |
| 9 Applications of integration | 75 | 7 |
| 10 Ordinary differential equations | 107 | 10 |
| 11 Probability distributions | 86 | 13 |
| 12 Discrete mathematics | 75 | 6 |
| **Total** | **1,096** | **154** |

## Textbook evidence and mathematics

All four prescribed 2025 Google Drive PDFs matched the manifest’s SHA-256 hashes and page counts. Their page 2 imprints were visually checked. The source audit matched 184 exercise headings and selected answer keys in the extracted text. The per-record review compared both printed page images, including coefficients, wording, domains, units, notation and figures. Poppler produced Tamil font-extraction warnings, so page images were used to check mathematical meaning. A separate 2026–27 printing remains outside this comparison. [Textbook manifest](../../../reference-library/2025-user-textbook-manifest.json)

The 92 exercises reconcile with the generated question bundle. Seventy-six have dedicated paired terminal records. Exercises 1.1–1.3 use earlier source schemas, and Exercise 1.8 has dedicated paired evidence for two records. The remaining 12 exercises retain their existing authoring and PDF locators without a dedicated exact-source file. The mathematical and Tamil semantic review covers these exercises through the actual printed pages. Exact arithmetic, algebra and symbolic checks, independent row-operation replay, labelled geometry and exhaustive finite cases supplied the verification appropriate to each item. Read-only review passes supplemented implementation.

The paired source discrepancies include the two polynomials printed for Exercise 3.1 Q4, the empty conic locus identified as a circle in both 5.3 Q2 keys, the divergent integral whose symmetric principal value is printed in 9.3 Q2(ii), the constant solutions omitted from both 10.7 Q7 keys, and the distribution requested in Tamil and variance requested in English in 11.6 Q18. The defect register gives the before and after for each corrected batch. [Defect register](euclid-v2-defects.md)

## Concepts and figures

The review covers **19 existing concept pages** and **nine matrix workshop scenes**. The matrix pages map to §§1.1–1.5 and the complex-number labs map to §§2.1–2.8. The matrix material describes elementary column operations and the interactive activity performs row operations. The complex-number reader has separate labs on principal argument and on polar multiplication in the Euler-form section. Relevant controls, labels, formulas and boundary states were checked in both languages. [Matrix concepts and workshop](euclid-v2-matrix-review.md) · [Concept section inventory](../completion-ledger.json)

The paired-page scan identified three printed question figures, eight terminal records with explicit sketch or plot requests and 13 additional exercise illustrations. All 24 reader associations point to original assets and passed geometry and render checks. The shared Argand triangle accounts for 23 unique assets across those 24 associations. The source-linked figures appear in Exercises 5.5 Q5 and Q6 and 9.9 Q5. Their dimensions, alternative text, reading order and mobile presentation were checked. [Figure census and stable IDs](../completion-ledger.json)

Chapters 3–12 have exercise working and lack dedicated concept pages. The cited sections identify their textbook topics.

| Chapter | Textbook topics without dedicated concept pages |
| --- | --- |
| 3 | Polynomial basics, root and coefficient relations, transformed roots, polynomial models, methods for equations with and without additional data, and Descartes’ rule (§§3.2–3.9) |
| 4 | Inverse-function domains and ranges, restricted trigonometric functions, principal values and identities (§§4.2–4.10) |
| 5 | Circles, conics and their sections, parametric forms, tangents, normals and applications (§§5.2–5.7) |
| 6 | Vector geometry, scalar and vector products, triple products, Jacobi and Lagrange identities, lines, planes, projections and intersections (§§6.2–6.10) |
| 7 | Derivative meaning, mean value theorem, series, indeterminate forms, derivative applications, optimization, symmetry, asymptotes and curve sketching (§§7.2–7.10) |
| 8 | Linear approximation, differentials, functions of several variables, limits and continuity, partial derivatives, the chain rule and Euler’s theorem (§§8.2–8.6) |
| 9 | Definite integrals and fundamental theorems, Bernoulli’s formula, improper and reduction integrals, the gamma integral, area and volumes of revolution (§§9.2–9.9) |
| 10 | Order and degree, classification, formation, solution methods, linear equations and applications (§§10.2–10.8) |
| 11 | Random variables, discrete and continuous distributions, expectation and the prescribed theoretical distributions (§§11.2–11.6) |
| 12 | Binary operations and their properties, propositions, connectives, equivalence and truth tables (§§12.2–12.3) |

## Candidate checks

The exact reviewed question bundle has SHA-256 `ba572c13d442ad4e6d3bda96bc2a826a4e02110be6092a27c2d3441cbc37516a` and reader revision `50a6fffc7d644c96`. The PDF-backed audit, exact textbook-fidelity check, Chapter 1 display-bound check for 91 answers, chapter mathematics programs, `npm test`, Grade 12 workshop and two-revision cache checks passed. Chromium emulation exercised changed routes in both languages at 320, 390, 412 and 1280 CSS pixels and used 200% text size at 390 px. The strict Grade 12 typography sweep passed 2,230 pages and 238 additional checks across seven widths. The required hosted Chromium, WebKit, Firestore and published-integrity gates passed.

Representative 390 px captures show the checked changes in both languages.

| Example | English | Tamil |
| --- | --- | --- |
| Argand construction | [English](euclid-v2-screenshots/argand-en-390.png) | [Tamil](euclid-v2-screenshots/argand-ta-390.png) |
| Frustum dimensions in the question | [English](euclid-v2-screenshots/frustum-en-390.png) | [Tamil](euclid-v2-screenshots/frustum-ta-390.png) |
| Chain rule and partial notation | [English](euclid-v2-screenshots/partial-chain-rule-en-390.png) | [Tamil](euclid-v2-screenshots/partial-chain-rule-ta-390.png) |
| Improper integral and principal value | [English](euclid-v2-screenshots/principal-value-en-390.png) | [Tamil](euclid-v2-screenshots/principal-value-ta-390.png) |
| Constant differential-equation solutions | [English](euclid-v2-screenshots/ode-constant-branches-en-390.png) | [Tamil](euclid-v2-screenshots/ode-constant-branches-ta-390.png) |
| Bernoulli distribution and variance | [English](euclid-v2-screenshots/bernoulli-distribution-en-390.png) | [Tamil](euclid-v2-screenshots/bernoulli-distribution-ta-390.png) |
| Logical dual | [English](euclid-v2-screenshots/logical-dual-en-390.png) | [Tamil](euclid-v2-screenshots/logical-dual-ta-390.png) |
| Matrix identity domain | [English](euclid-v2-screenshots/matrix-domain-en-390.png) | [Tamil](euclid-v2-screenshots/matrix-domain-ta-390.png) |

## Release record

The starting main commit was `c818a61ae1862a421bd14251800b297e3ec3a8a9`. PR #546 brought the bilingual live-reader label check into the audited release after the earlier verification-only PR #545 failed a required browser shard. The maintained Cloudflare workflow verifies the exact merged artifact before mirroring. [Starting release](https://github.com/vigneswaranmba20-afk/Triggle/pull/544) · [Verification-only PR](https://github.com/vigneswaranmba20-afk/Triggle/pull/545)

| Batch | Production record |
| --- | --- |
| [#546](https://github.com/vigneswaranmba20-afk/Triggle/pull/546) | `a873a43acb03096ca4f0f733cdece25736b6b676`, reader `aff61232283d391b`. Both hosts returned the exact public bundle. Corrected figures, bilingual routes, offline updates and shared navigation passed. [Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47085430977) |
| [#547](https://github.com/vigneswaranmba20-afk/Triggle/pull/547) | `db92399e342cafbfbb3a2397e4bde2bffdfaea5a`, reader `a4d439c14c902203`. Both hosts returned the exact public bundle. The returning profile initially opened its previous shell and passed after normal refresh and activation. [Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47091752721) |
| [#548](https://github.com/vigneswaranmba20-afk/Triggle/pull/548) | `184c6b76dfe8046c1930ea097e2f588eba646855`, reader `7cb6e168a5d8657b`. Both hosts returned the exact public bundle. A repeat check after the worker update settled verified both polynomial prompts, figures, retained Tamil and open explanation, offline reload and Grades 9 and 10 navigation. [Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47096948555) |
| Chapters 4–7 | [#549](https://github.com/vigneswaranmba20-afk/Triggle/pull/549) · [#550](https://github.com/vigneswaranmba20-afk/Triggle/pull/550) · [#551](https://github.com/vigneswaranmba20-afk/Triggle/pull/551) · [#552](https://github.com/vigneswaranmba20-afk/Triggle/pull/552) passed their review gates and merged as a cumulative main tree at `f5d5ece36c5c53086432828cbef06684dcd4d81e`. Both production hosts returned reader revision `76b2cdbeda4375b3` and passed English and Tamil routes, figures, offline access and Grade 9 and 10 navigation. [Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47103397167) |
| Chapters 8–12 and final Chapter 1 audit | [#553](https://github.com/vigneswaranmba20-afk/Triggle/pull/553) · [#554](https://github.com/vigneswaranmba20-afk/Triggle/pull/554) · [#555](https://github.com/vigneswaranmba20-afk/Triggle/pull/555) · [#556](https://github.com/vigneswaranmba20-afk/Triggle/pull/556) · [#557](https://github.com/vigneswaranmba20-afk/Triggle/pull/557) · [#558](https://github.com/vigneswaranmba20-afk/Triggle/pull/558) are in the released tree at `a9c8d0174d4c377413f07ef34e0778ac7b0d48d5`. [Main quality workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47108071714) · [Cloudflare workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47112600390) |

On 2026-12-03 13:11 UTC, both public hosts served reader revision `50a6fffc7d644c96` and the exact bundle SHA-256 `ba572c13d442ad4e6d3bda96bc2a826a4e02110be6092a27c2d3441cbc37516a` with public access and no session cookie. A returning Chromium profile on each host upgraded from reader revision `76b2cdbeda4375b3`. Offline checks retained Tamil, the bookmarked route, its open explanation and a saved matrix preset. The public smoke also verified corrected bilingual questions and figures, Grade 9 and 10 navigation, and prior saved completion in both grades. [Samacheer Maths](https://samacheermaths.in/site/g12-preview/) · [Cloudflare Pages](https://triggle-direct.pages.dev/site/g12-preview/)

The correction batches update the [Grade 12 authoring modules](../../../../development/g12/edition2025), selected [textbook fidelity records](../../../../site/data/textbook-fidelity), the original figure assets, focused checks and the [project status data](../../../../site/data/project-status.json). Representative live routes are the [Chapter 3 equation](https://samacheermaths.in/site/g12-preview/#g12-ch3-ex3.1-q4), [Argand construction](https://samacheermaths.in/site/g12-preview/#g12-ch2-ex2.2-q2-i) and [frustum](https://triggle-direct.pages.dev/site/g12-preview/#g12-ch9-ex9.9-q5).

The Tamil Intelligence mission can reuse the 1,096 semantic dispositions and their exact source and content revisions. Formal Tamil wording, grammar and teacher editorial review remain pending.
