# PROJECT EUCLID IX — SHIELD V2.0

**Status** — Draft release candidate. Full textbook fidelity and mathematical verification are open, and production deployment is pending. [Draft PR #602](https://github.com/vigneswaranmba20-afk/Triggle/pull/602)

## Scope and source reconciliation

The feature branch started at main commit `1e2af25ef5a3a929c7084a0bb45c4616a7f0ef2d`. The baseline includes the original Grade 9 worked examples and the follow-up fix that loaded the coordinate renderer for the Grade 9 Algebra chapter bundle. The scope excludes Grade 9 exercises, Grade 10 and Grade 12 redesign, PRISM, supplementary exam papers and Android packaging. [EUCLID IX V1.0](https://github.com/vigneswaranmba20-afk/Triggle/pull/597) · [Coordinate packaging fix](https://github.com/vigneswaranmba20-afk/Triggle/pull/599)

Both Grade 9 PDFs were downloaded from the connected Drive. Their SHA-256 hashes match the V1.0 source inventory. Extraction recovered all 213 distinct example identifiers in each language on their indexed PDF pages. Repeated references or repeated headings were reconciled by example identifier and page. The repair updates **154 worked-example records** with incorrect English or Tamil page references. This verifies the identity and location of each example. Verbatim wording, all individual transformations, and all source figure details still require a complete manual comparison. [English textbook](https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view) · [Tamil textbook](https://drive.google.com/file/d/1gp6z1UOuqoH6MCuZt_qNi492R3vZUWaj/view)

## Chapter scorecard and figure inventory

The rubric weights mathematical accuracy at 30%, typography at 20%, diagrams at 20%, Grade 12 reader parity at 15%, mobile accessibility at 10%, and performance at 5%. Numerical scores are pending in every chapter. The automated checks support route, typesetting and package coverage. Full independent mathematical review, figure-by-figure source comparison and device performance measurements are still open.

| Chapter | Examples in each language | Page records fixed | Figure-bearing routes per language | Evidence and remaining review |
|---|---:|---:|---:|---|
| 1. Set Language | 35 | 11 | 14 | Checked source headings and selected Venn counts. Localized the magazine subscription table. The remaining set calculations and figure-region associations need a full manual review. |
| 2. Real Numbers | 31 | 17 | 3 | Rebuilt the square-root construction and the equal subdivisions in the successive-magnification diagrams. A full worked calculation review is open. |
| 3. Algebra | 57 | 57 | 5 | Exercised the packaged graphs using the coordinate renderer added by PR #599. The complete independent algebra audit is open. |
| 4. Geometry | 15 | 12 | 15 | Replaced generic geometry diagrams with example-specific constructions and restored all four panels for 4.7. Checked selected congruence, circle-angle and construction invariants. Full bilingual proof and source-image comparison is open. |
| 5. Coordinate Geometry | 21 | 20 | 7 | Replaced 5.13, 5.14 and 5.20 sketches with plots using the solved coordinates. Regression tests verify equal diagonal midpoints, equal segment increments and the centroid coordinates. |
| 6. Trigonometry | 16 | 3 | 5 | Rescaled right triangles from their side ratios, added structured prompt math and documented the acute-angle assumption for 6.10. Preserved the textbook’s table precision where it differs from a calculator result. |
| 7. Mensuration | 15 | 12 | 7 | Restored the 7.12 carton figure, checked the volume ratio, and explained the wall-aligned packing constraint. Comparison of the other solids against both source editions is open. |
| 8. Statistics | 18 | 18 | 0 registered | Checked selected grouped means, median and mode calculations. Localized existing data tables and corrected the interpretation of the empirical relationship in 8.18. |
| 9. Probability | 5 | 4 | 0 registered | Restored the stacked fraction in 9.4 and localized the match table. Full prompt and sample-space review is open. |
| **Total** | **213** | **154** | **56** | **426 English and Tamil routes** |

The figure registry includes 44 generated SVG routes and 12 coordinate-plot routes. The chapter inventory distinguishes existing registrations from the restored figures. An exhaustive source inventory of missing, optional and required figures remains open. Source files, staged chapter bundles and browser rendering were checked separately. The release candidate uses the existing coordinate plot registration and the Algebra and Coordinate Geometry bundle scopes. No additional occurrence of the PR #599 packaging failure was reproduced in the registered plots.

## Content and reader changes

- Example 7.12 preserves the textbook’s volume ratio of 140. Packing 140 wall-aligned boxes would fill the entire carton, but a bottom-to-top line through the boxes would have to express the 63 cm height as a sum of even lengths. The result is an upper bound. The geometric packing maximum remains outside the textbook’s volume calculation.
- Example 8.18 now describes 64 as an estimate from the empirical relationship for a nearly symmetric distribution. The Tamil explanation no longer claims the median always lies between the mean and mode. Example 6.10 explains the acute-angle assumption behind the two reported solutions.
- Structured KaTeX now renders the trigonometric prompts in 6.3–6.6 and 6.8–6.9, the rain probability fraction in 9.4, and the long calculations and four-part answer in 4.7. The renderer retains the existing escaped fallback and uses the bundled KaTeX fonts. Fifteen data tables use the existing localized table structure for Tamil.
- The baseline reader presented working and its final answer in one list, with the detailed explanation as another visible step. The candidate uses Grade 12’s prompt, Quick Solution, separate answer, native Understand Deeply disclosure and top and bottom navigation sequence. The same Grade 9 routes, chapter breadcrumb, worked-example index, language preference, learning progress and accessible figure dialog remain available. [Production Grade 12 exercise reference](https://samacheermaths.in/site/g12-preview/?lang=en#g12-ch3-ex3.5-q6)

## Validation and release record

- Static verification checks all 213 records, both source page locators, unique IDs, 1,037 strict KaTeX expressions, 15 bilingual table structures, 44 SVG registrations, 12 coordinate registrations, explicit difficulty metadata and source offline assets.
- Chromium rendered all 426 staged routes in English and Tamil at 320 × 568. The audit checked page width, raw notation, figure label bounds, answers, disclosures and navigation. The sweep detected zero page overflow, KaTeX fallbacks, raw command leakage or browser exceptions. Local formula scrolling was required on 276 route and language combinations. Example 4.7’s last three label margins were corrected and retested separately in both languages.
- Representative views cover 320 × 568, 360 × 800, 390 × 844, 412 × 915, 768 × 1024 and 1280 × 900 in both languages. The mobile checks include figure enlargement, Escape and focus restoration. The representative 200% root-font checks at 320 CSS px passed after wrapping the Tamil disclosure heading. The last geometry figure correction was checked separately at the same scale. Physical Android and low-bandwidth performance measurements remain open. The local gzip sizes were 160 kB for the shared Grade 9 bundle and 206 kB, 97 kB and 134 kB for chapter bundles 3, 4 and 5 respectively.
- The Cloudflare student release builder and adaptation completed locally. Staged browser smoke verified Grade 12 access, cross-chapter navigation and offline links. The packaged reader also matched the authored records and question markup on 34 chapter and language views. The VER Glyph regression passed 108 bilingual viewport cases. The first PR check run failed the Firestore lane’s plan validation with “Inconsistent shadow projection”. A cache-name-only change was removed after tracing the mismatch to classification of that change in a shallow checkout. The packaged release generates its own versioned worker. GitHub must rerun the mandatory checks before merge.
- The implementation commit is `c9b27fa1592cdfc0d61288987f7c995596fa0168`. Production baseline routes checked are listed below. The candidate has no production deployment or live verification. The merge commit and production artifact identity are pending.

[Grade 9 geometry baseline](https://samacheermaths.in/site/?class=9&question=c9-4-example-4-6&lang=en) · [Grade 12 reference](https://samacheermaths.in/site/g12-preview/?lang=en#g12-ch3-ex3.5-q6)
