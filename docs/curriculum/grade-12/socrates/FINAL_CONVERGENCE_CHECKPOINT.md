# SOCRATES XII · Final Convergence checkpoint

**Original convergence batch.** The release added 996 bilingual overlays, including 751 exercise routes and 245 worked examples. The table records that batch. The subsequent exercise scoring audit records five additional verified scoring changes and the current language-specific holds. [Exercise scoring audit](EXERCISE_SCORING_AUDIT.md)

The reconciled remote main was `73e29c371ef67020c7aa66bd5ac0bb89534b7ad1`. PRs #640 and #642–647 are merged. PR #641 was open, 83 commits behind main at intake, and had three review-only solutions. The three routes were recompiled from the pilot's existing authoring and checks against the canonical bank on current main. The stale PR was left open for provenance.

## Canonical bank and overlay coverage

| Chapter | Exercises | Worked examples | Existing exercise overlays preserved | Existing example overlays preserved | Candidate Exam and Detailed overlays | Routes without overlay |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 · Applications of Matrices and Determinants | 91 | 40 | 0 | 0 | 130 | 1 |
| 2 · Complex Numbers | 112 | 36 | 0 | 0 | 142 | 6 |
| 3 · Theory of Equations | 55 | 31 | 0 | 0 | 82 | 4 |
| 4 · Inverse Trigonometric Functions | 81 | 29 | 0 | 0 | 109 | 1 |
| 5 · Two Dimensional Analytical Geometry-II | 93 | 41 | 0 | 0 | 131 | 3 |
| 6 · Applications of Vector Algebra | 102 | 56 | 102 | 56 | 0 | 0 |
| 7 · Applications of Differential Calculus | 125 | 72 | 125 | 72 | 0 | 0 |
| 8 · Differentials and Partial Derivatives | 94 | 22 | 94 | 22 | 0 | 0 |
| 9 · Applications of Integration | 75 | 69 | 0 | 69 | 74 | 1 |
| 10 · Ordinary Differential Equations | 107 | 30 | 0 | 0 | 136 | 1 |
| 11 · Probability Distributions | 86 | 22 | 0 | 0 | 101 | 7 |
| 12 · Discrete Mathematics | 75 | 19 | 0 | 0 | 91 | 3 |
| **Total** | **1,096** | **467** | **321** | **219** | **996** | **27** |

The 540 baseline routes include 539 unchanged data records and the original Exercise 6.1 Q9 pilot. The candidate has 1,536 routes with an overlay, including that pilot. The other 27 routes retain canonical working and final answers, with documented scoring holds on 24 exercises and three worked examples. All 1,072 eligible textbook exercise routes have bilingual overlays, including the existing baseline and original pilot.

The inventory records 211 routes with canonical figures, 250 textbook MCQs with 33 held from mixed-language quiz scoring, and 298 exact whole-question ECHO mappings. The INFINITY register carries 34 authored lessons, 19 legacy concept routes, 80 mapped textbook sections, 11 introductory sections, and 143 authored conceptual MCQs. Exercises 9.8 and 9.9 retain their registered geometry. Exercise 2.2 places its two existing Argand plots at the plotting stage in both solution modes. [Exact route inventory](FINAL_CONVERGENCE_INVENTORY.json)

## Sources and validation

The four private 2025 Drive PDFs were downloaded and matched all four byte SHA-256 values in the edition manifest. English chapter titles matched the textbook contents. The scope below uses page-image comparison, the same canonical solution and answer in both languages, and the existing CONVERGENCE and independent symbolic/arithmetic checks. The prompt repair preserves the printed wording, with normalization for KaTeX and line wraps. Multi-part routes repeat the printed common instruction with their existing subpart label. Question IDs, page locators, mathematical prompt data and canonical answers are preserved. Documented language-specific notation and punctuation follow their respective editions. No source facsimiles or private PDFs are included. [Registered source digests](../../../reference-library/2025-user-textbook-manifest.json)

| Exercise | Routes | Questions EN print/PDF | Questions TA print/PDF | Answer key EN print/PDF | Answer key TA print/PDF |
| --- | ---: | --- | --- | --- | --- |
| 9.1 | 3 | 96/100 | 100/104 | 257/261 | 274/278 |
| 9.2 | 2 | 98/102 | 102/106 | 257/261 | 274/278 |
| 9.3 | 17 | 112–113/116–117 | 117–118/121–122 | 257/261 | 274/278 |
| 9.4 | 4 | 115/119 | 120/124 | 257/261 | 274/278 |
| 9.5 | 2 | 117/121 | 122/126 | 257/261 | 274/278 |
| 9.6 | 8 | 120/124 | 125/129 | 258/262 | 274/278 |
| 9.7 | 3 | 122/126 | 127/131 | 258/262 | 274/278 |
| 9.8 | 10 | 134–135/138–139 | 140–141/144–145 | 258/262 | 274/278 |
| 9.9 | 6 | 139/143 | 146/150 | 258/262 | 274/278 |
| 10.1 | 10 | 148/152 | 156/160 | 258/262 | 275/279 |
| 10.3 | 9 | 154/158 | 162–163/166–167 | 258/262 | 275/279 |
| 10.4 | 10 | 157–158/161–162 | 166/170 | 258/262 | 275/279 |
| 10.5 | 13 | 161–162/165–166 | 170–171/174–175 | 258/262 | 275/279 |
| 10.6 | 8 | 165–166/169–170 | 175/179 | 259/263 | 275/279 |
| 11.1 | 4 | 184/188 | 195/199 | 259–260/263–264 | 276/280 |
| 11.2 | 18 | 194/198 | 205–206/209–210 | 260–261/264–265 | 276–277/280–281 |
| 11.3 | 16 | 202–203/206–207 | 214/218 | 261/265 | 277/281 |
| 11.4 | 10 | 210/214 | 222/226 | 261/265 | 277/281 |
| 11.5 | 18 | 218/222 | 230–231/234–235 | 262/266 | 278/282 |
| 12.1 | 18 | 235–236/239–240 | 250–251/254–255 | 262–263/266–267 | 278–279/282–283 |
| 12.3 | 20 | 249–251/253–255 | 265–268/269–272 | 264/268 | 280/284 |

The first 37 overlays use 115 formula fields. ATHENA accepted 111 exact claims. Its supported language covers 56 formula fields. The remaining 59 require independent formula-to-claim review even where separate Fraction, SymPy, truth-table, matrix or domain checks passed. Two Exercise 10.1 routes retain verified whole-exam totals from ECHO (March 2025 Q5 and March 2026 Q29). All step allocations are explicitly suggested. The other 35 routes use suggested practice totals. No figures are required by the original questions in the integrated batches. Existing grids, tables and matrices are retained as structured mathematics.

The two changed ECHO fingerprints were rebound after verifying the original Directorate of Government Examinations files against the source SHA-256 digests and inspecting their bilingual PDF pages 82 and 89 alongside both Exercise 10.1 pages. March 2025 Q5 asks for the order and degree of the same radical equation as Q1(iv), through four choices. March 2026 Q29 asks for the order and degree of the same equation as Q1(vi). The verified classifications, Q numbers, mark totals and student-facing index were preserved.

The continuation adds 672 formula fields and 481 accepted ATHENA claims. Structured checks cover 324 fields, with 348 fields retained for independent formula review under ATHENA's bounded input rules. Independent symbolic, numerical, exact-enumeration and truth-table checks supplement the structured claims. The integrated stages preserve all 576 earlier data-driven overlays plus the separate pilot. Reviewers can compare the other canonical fields and provenance through the route inventory.

The new historical totals apply where ECHO binds the complete routed task. Exercise 9.5 Q1(i) retains March 2025 Q37's three marks. Exercise 9.6 Q1(i) retains March 2026 Q28's two marks and its separate March 2024 Q28 match. Exercise 9.8 Q7 retains the five-mark March 2025 Q42B match. Exercise 10.5 Q4(i) and Q4(viii) retain the whole-question totals of two and three marks. Exercise 10.6 Q8 retains March 2026 Q45B's five marks. Exercise 11.2 Q1 retains June 2025 supplementary Q29's two marks. March 2024 Q39 is a separate three-mark match for the same book question. The March 2024 Q42(a) tasks retain the ECHO links to the first three parts of 11.2 Q2. The March 2023 Q42(b) tasks retain their ECHO links to the three parts of 11.3 Q3. Exercise 11.5 Q8 retains March 2026 Q38's three marks. Exercise 12.3 retains its verified one-mark whole-task links. Each marked stage allocation is suggested. The other routes use suggested practice totals.

The full source audit checked the four registered PDFs, all 92 exercise headings, twelve objective-exercise answer keys, 1,096 ledger IDs and both PDF anchors. Six Exercise 12.1 routes use the existing source-audit mechanism for documented variations in the printed mathematical notation or repeated symbols. The remaining bilingual block and formula checks continue to apply. Q8 and Q9 group each language's prose around the same formulas without empty language blocks.

Automated bilingual checks verify rendered text and math, mode parity, stage totals, final answers and route behavior. The candidate includes no independent human Tamil certification. The review copy uses the standard protected release process. The 9.1 pilot prior to its source wording correction passed original PROMETHEUS in 47.2 s. Subsequent local per-batch preflights include 44.8 s for 9.2, 50.0 s for 10.1, and 93.4 s for 11.1 with exact wording. These timings vary with concurrent browser load and exclude hosted CI. The five final CONVERGENCE assemblies took approximately 11.2 s in aggregate, excluding source retrieval, PDF inspection, authoring, and browser validation.

The English and Tamil answer keys both give the canonical antiderivative for Exercise 10.5 Q4(vii). The Tamil page image confirms the negative sign on the power term and the positive sign before the integration constant.

## Source exceptions and next eligible batches

- **9.1 Q1–Q3.** Both editions omit 1 from the partition list. The questions retain the printed sets. The derivations explicitly include the integral's lower endpoint and agree with both answer keys.
- **9.3 Q2(ii).** Both printed keys give π, the symmetric principal value. The ordinary improper integral diverges. The complete draft shows the independent endpoint limits and derives the printed value by applying an equal cutoff at both ends.
- **10.2 Q2.** English gives loss proportional to surface area, while Tamil gives loss proportional to its rate of change. Both keys give the English result. The canonical solution derives both models. The Tamil scoring hold excludes this route from the bilingual overlay. Each of the four determinate Q1 subparts has an overlay.
- **11.1 Q2.** Preserve the textbook wording. Both keys classify the number of apples among all three-fruit draws. Under the literal all-apples reading there are four draws and every outcome has X = 3. The Detailed Mode explains both readings.
- **10.3 Q4.** Both keys show right-opening parabolas. The printed question permits either orientation. The draft includes both differential equations and retains the keyed case.
- **10.4 Q3.** The English statement and both keys use the ordinate. The Tamil axis-distance phrase also supports a literal alternative reading. The draft gives the keyed equation and explains the different local solution that this reading yields.
- **11.2 Q3.** Both keys use independent births. The draft makes that assumption explicit before deriving the distribution.
- **11.3 Q6.** The keys and canonical solution assign different density values at zero. The CDF has different left and right derivatives there. The pointwise conventions yield the same interval probabilities.
- **11.4 Q3.** Both keys read the printed square as part of the expectation. The solution writes the second moment with explicit brackets.
- **11.5 Q6 and Q8.** Q6 preserves 600 hours in the English question and 600 minutes in the Tamil question. Each edition gives the same probability at its respective threshold. Q8 derives the keyed nondegenerate binomial result and describes the two endpoint distributions allowed by the probability equality.
- **12.1 Q7 and Q9.** The English Q7 key's wording is ambiguous. The Tamil key and direct table counterexamples show neither commutativity nor associativity. Both keys omit Q9(i–ii). The candidate verifies them by multiplying the matrices and preserving the nonzero inverse condition.
- **12.2.** English Q3(iii) admits narrow or wide negation. In both editions Q4(iii) uses a free variable. The canonical solutions explain the alternative interpretations. Q6(ii)'s printed heading discrepancy is explained and the displayed statement is verified by enumeration.
- **12.3 Q4, Q11 and Q17.** Q4 interprets the minimum of each displayed scalar as the minimum of a singleton. Q11 distinguishes the structural inverse from an equivalent converse. Q17 gives the formal dual by swapping the connectives. The solution distinguishes it from a distractor with the same truth function.

## Prior continuation

| Exercise | Routes with new overlays | Source holds |
| --- | ---: | --- |
| 1.1 | 19 | |
| 2.1–2.2 | 15 | |
| 9.10 | 19 | Q20 in both languages |
| 10.2 | 4 | Q2 in Tamil |
| 10.7–10.9 | 52 | |
| 11.6 | 15 | Q3 and Q18 in Tamil. Q10, Q11 and Q20 in both languages. |
| 12.2 | 35 | Q3(iii) in English. Q4(iii) in both languages. |
| **Total** | **159** | **9 question routes** |

The source audit uses the four registered PDFs. This assembly preserves all 748 earlier data records and the separate pilot. Its 550 display formulas include 65 fields with supported structured checks. The other fields retain manual review evidence and require independent editorial sign-off. The Grade 12 authoring schema requires every eligible route in an exercise and keeps scored overlays off the reviewed holds. The reader preserves the canonical explanations and disables scoring only in the affected language.

Exercise 9.10 Q20 fails the original integral equation despite matching the equation obtained by differentiation. Exercise 11.6 holds cover unstated die fairness, the number of printed distractors, the zero-mass Bernoulli endpoint, the difference between distribution and variance, and dependence between sales. The printed Q20 option has numerator 19³. The June 2025 supplementary Q17 match was removed from the public bilingual EXACT index because the Tamil textbook asks for the transformed distribution while the Tamil exam asks for its variance. The review history records the variant. The other reviewed links retain documented whole-question totals. No new official step allocations are assigned.

Exercise 1.1 Q15 retains the repeated Tamil source matrix. Exercise 2.2 Q3 explains the real-domain assumption in both languages. In Exercise 10.8 Q7(ii), exact evaluation gives about 51.89 minutes, while both printed keys give 51.91 minutes. Q8 retains the printed rounding and gives the more precise values in the worked solution.

The review build includes 48 independent practice pairs, four per chapter. Each uses an existing question from the checked 2025 edition, supplies two bilingual hints and a paper self-check, and reveals the canonical solution only after the learner opens it. The pairs are held from production. The attached route inventory records the count per chapter. The concept and MCQ updates use the same protected review build.

## Latest continuation

| Exercise | Routes with new overlays |
| --- | ---: |
| 1.2 | 11 |
| 1.3 | 8 |
| 2.3 | 5 |
| 3.1 | 14 |
| 3.2 | 5 |
| 3.3 | 8 |
| 4.1 | 12 |
| 4.2 | 13 |
| 4.3 | 10 |
| 5.1 | 15 |
| **Total** | **101** |

The latest assembly preserves all 907 earlier data records and the original pilot. Verified whole-question exam totals remain distinct from suggested study-stage marks. The Chapter 1 and 2 browser suites verify both study modes on routes with overlays and retain the original fallback and figure checks elsewhere.

Direct inspection of the registered Tamil Volume I PDF 123 confirms the term −6 in Exercise 3.1 Q4. The corrected source prompt, worked solution and exact factorization now agree with both printed keys. Exercise 3.2 Q5 retains its existing line-and-parabola figure at the setup step. Exercise 4.1 places its sine sketch at the plotting stage. May 2022 Q34 is an ECHO variant of Exercise 3.3 Q6(i) because the exam supplies one root. The textbook route uses suggested practice marks. Exercise 5.1 retains the canonical tangent and normal diagram.

## Prior review batch

| Exercise | Routes with new overlays |
| --- | ---: |
| 1.4 | 8 |
| 2.4 | 14 |
| 3.4 | 3 |
| 3.5 | 10 |
| 3.6 | 5 |
| 4.4 | 6 |
| 4.5 | 19 |
| 4.6 | 20 |
| 5.2 | 28 |
| 5.3 | 6 |
| **Total** | **119** |

The candidate retains all 1,008 previously authored routes. Exercise 4.1 Q1(i) now places its two equivalent bounds on separate displays after hosted Chromium found that the original line overflowed at 320 pixels. The derivation, answer and mark totals remain the same. It adds 11 independently checked practice pairs, with bilingual hints, paper self-checks, and explicit solution reveal. The practice release setting remains on hold.

Exercise 4.5 Q5 carries a bilingual scoring hold. Both printed prompts omit the principal-branch restriction, and the assertion fails at x = y = z = 1. The original wording and corrected canonical explanation remain accessible. Q8 derives the two principal-value cases because the printed key gives only one.

Exercise 5.2 Q1(ii), Q1(iv), and Q3(iii) accept any valid derivation and teach the complete solution sets. Its existing July 2024 three-mark ECHO match is preserved.

Exercise 5.3 Q2 explains the empty real locus and the equivalent qualified imaginary-circle classification. Both published keys use the unqualified circle label.

## Prior review batch

| Exercise | New bilingual overlays |
| --- | ---: |
| 1.5 | 5 |
| 1.6 | 10 |
| 2.5 | 15 |
| 2.6 | 11 |
| 3.7 | 6 |
| 5.4 | 8 |
| 5.5 | 11 |
| 5.6 | 22 |
| 1.7 | 5 |
| **Total** | **93** |

This review batch preserves all 1,127 earlier data overlays and the separate Exercise 6.1 pilot. The exact route inventory records eligibility, marks, canonical figures and outstanding editorial work. The 24 additional practice pairs use the existing questions with bilingual hints and reveal the canonical solution on request. The independent practice release setting remains on hold.

Exercise 1.5 retains the verified five-mark whole-question exam occurrence. Exercises 1.5 and 1.6 reflow wide canonical answers onto separate displays. The equations, parameter domains and results are preserved. The Exercise 1.6 Tamil question leaves the rank method implicit. Both printed texts and the independently verified answer families remain in the review.

Exercise 2.5 retains four verified whole-question ECHO occurrences and its bilingual Argand triangle schematic. Exercise 2.6 Q2 teaches the punctured circle, including the excluded source point, and retains its verified five-mark history. Both routes preserve their canonical answers.

Exercise 3.7 holds Q6–Q8 in both languages because the printed statements leave an ambiguity or provide no fully correct choice. Q9 is held in Tamil because its translated choice describes real rather than imaginary roots. The English choice remains selectable. The source prompts, order of printed choices, answer-key evidence and worked explanations remain available.

Exercise 5.4 keeps the exact five-mark history on Q3. Q6 remains a variant with no historical mark attribution. Exercise 5.5 retains five verified occurrences and both registered diagrams. Q2 states the nominal height used, and Q5 and Q6 explain the independently checked results when the printed keys disagree.

The INFINITY MCQ report now matches the reader’s 218 scorable questions and 32 mixed-language scoring holds. The concept review preserves all 143 earlier authored MCQs and adds three verified bilingual checks. It extends ten existing lessons with textbook objectives for conics, vector and plane equations, work and torque, tangents and normals, differential equations and discrete data. The refreshed registry records the current source dispositions.

Exercise 1.7 preserves the printed Tamil wording on the trivial solution and explains the uniqueness condition. The verified ECHO edge covers July 2026 Q47(b)(ii). The five marks printed for the combined question supply no official single-subpart allocation.

Exercise 5.6 keeps Q6 unscored in both languages because the printed rectangle has unequal sides and no inscribed circle. The displayed hyperbola in Q14 and the keyed circle in Q15 retain their English choices. The Tamil wording for each names a different conic and is held from scoring in that language. All seven verified ECHO occurrences are preserved.

## Exercise coverage closure

| Exercise | New bilingual overlays | Scoring holds added |
| --- | ---: | --- |
| 1.8 | 24 | Q1 in both languages |
| 2.7 | 11 | Q3(ii) in both languages |
| 2.8 | 11 | Four parts of Q4 in both languages |
| 2.9 | 24 | Q3 in Tamil |
| **Total** | **70** | **Seven routes** |

The assembly preserves every earlier overlay record and the standalone Exercise 6.1 pilot. It reconciles all 1,096 canonical exercise routes. The nine reverified ECHO bindings preserve their student-facing dates, exact status and whole-question mark totals. The signed input fingerprints track the exact source prompts. The completed exercise inventory retains the 24 documented scoring holds and all corresponding worked explanations.

Exercise 1.8 Q1 has no uniquely determined matrix order. Q22 keeps both mathematically valid choices. Exercise 2.7 Q3(ii) retains the printed modulo-two-pi assertion and shows its counterexample together with the valid modulo-pi result. Exercise 2.8 Q4 retains the four printed identities and explains the missing sign conditions. Exercise 2.9 Q3 keeps its verified English option. The Tamil question omits a vertex and remains unscored. Q8 checks the English minimum and Tamil maximum separately.

The refreshed INFINITY bank scores 217 textbook items and keeps 33 out of mixed-language scoring. All 146 original conceptual MCQs remain available in the review build. The exercise candidate is staged for protected exact-commit validation.

The owner authorized this Grade 12 worked-example release batch and waived the separate Tamil editorial approval requirement on 11 December 2026. This waiver does not assert that editorial certification took place. The release still requires the exact source, mathematics, browser and deployment checks. Essential video topics are recorded in the existing backlog. [Essential PRISM backlog](FINAL_CONVERGENCE_PRISM_BACKLOG.md)

## Worked-example coverage

The batch accounts for all 248 worked examples previously missing overlays. It reuses 70 privately authored drafts and preserves the canonical bilingual steps, mathematics, diagrams and exact source anchors on 175 further routes. The remaining three examples retain the printed prompt and canonical worked solution with scoring held. Examples 11.20 and 11.22 depend on unstated sampling or guessing assumptions. Example 12.11 assigns a variable in Tamil that the English prompt leaves free.

The subsequent [worked-example scoring audit](WORKED_EXAMPLE_SCORING_AUDIT.md) added Tamil suggested marks to 11.20 and bilingual suggested marks to 12.11. The English version of 11.20 and both versions of 11.22 retain their scoring holds.

## Access and release

The existing live reader returned 200 with `X-G12-Access-Mode: PUBLIC` on the custom domain and the Cloudflare mirror. Anonymous Chromium journeys for Grades 9, 10 and 12 worked in English and Tamil on each host. The live reader currently returns `X-Robots-Tag: noindex, nofollow`. Its robots rules exclude the fragment reader and the live sitemap has 40 URLs for the existing indexable site. Cloudflare's baseline workflow verified deployment of the baseline SHA on both hosts. [Baseline quality workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/48735809195) · [Baseline deployment workflow](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/48738100751) · [Live site](https://samacheermaths.in/site/)

The search candidate stages a bilingual static directory and twelve chapter pages with 13 distinct canonical URLs. The approved build contains 53 sitemap URLs. Landing pages link to the existing chapter and exercise routes. The protected reader and assets keep their current controls. Locked builds omit the new directory, and the GitHub Pages mirror carries noindex. The release config records `G12_INDEXING_RELEASE=HOLD` pending indexing approval. Qualification, merge, and exact-SHA production acceptance for this candidate are incomplete. [Release procedure](../../../G12_PUBLIC_RELEASE_PROCEDURE.md)
