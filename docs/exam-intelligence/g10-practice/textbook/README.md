# Grade 10 textbook and concept evidence

The 2025 SCERT mathematics books in English and Tamil were retrieved from their registered Drive files. Both file hashes matched the source register. The 69 exercise sections contain 664 printed question numbers. Each language is an edition of the same exercise population. Historical example cards and separate original practice are excluded.

## Coverage of the paired books

The adapted release tested at 08:39:44 UTC on December 2, 2026 contained 933 of the 939 source tasks in each reader. Source wording, options, figures where applicable, worked mathematics and rendered content were reviewed for all 939. The audit credited 918 in English and 914 in Tamil. There are 913 tasks verified in both. Six tasks have no reader destination in either language. Among the 933 rendered tasks, 15 English and 19 Tamil solutions have an identified source caveat.

| Chapter | Printed tasks | English verified | Tamil verified |
| --- | ---: | ---: | ---: |
| Relations and Functions | 132 | 131 | 131 |
| Numbers and Sequences | 161 | 158 | 157 |
| Algebra | 236 | 234 | 234 |
| Geometry | 88 | 83 | 83 |
| Coordinate Geometry | 97 | 94 | 94 |
| Trigonometry | 69 | 64 | 62 |
| Mensuration | 62 | 62 | 62 |
| Statistics and Probability | 94 | 92 | 91 |
| **Grade 10** | **939** | **918** | **914** |

The exercise-level totals are in [summary.json](summary.json). Each omitted credit has a recorded reason in [source-tasks.jsonl](source-tasks.jsonl). [browser-evidence.json](browser-evidence.json) identifies the tested release by its eight content-addressed chapter bundles.

## Reading the evidence

- `number-start-pages.jsonl` gives the one-based PDF page on which each printed question number starts in each book. `locate-pages.py` checks both hashes and finds the sequential printed numbers after the exercise heading. A subpart or diagram can continue on another page.
- `source-tasks.jsonl` joins the independently enumerated source population to canonical student IDs. English and Tamil print page numbers follow the six preliminary PDF pages. The `pdf.basis` field identifies records with item-level evidence, direct page checks, or only a printed-number start. The latter require continued inspection for subpart locators. A matching file hash establishes the edition.
- `rendered-routes.jsonl` records actual DOM observations in the reader. Each chapter was loaded from its own direct URL to hydrate its deployed-format pack. Each question then passed through the application's history handler. The event's active record ID, rendered question, nonempty reasons, final answer and math errors were inspected independently in each language. The completion time, audited URL and content-addressed chapter asset filenames are recorded in `browser-evidence.json`. The separate Tamil record pass runs after app initialization, which applies the site's authored Tamil modules. Direct earlier-edition bookmarks are included in the route sweep and excluded from the source denominator when superseded.
- `summary.json` aggregates by exercise and chapter. “Rendered” requires the applicable script and visible reader data. “WithoutKnownBlock” also excludes the listed source contradictions, missing records and conditional answers. Neither measure independently certifies every premise, intermediate mathematical step, Tamil phrase, or graphic. The independent chapter checks complement these counts.
- `concept-routes.jsonl` lists the rendered heading and checked exercise targets for every existing concept in both languages. Additional control, feedback and link checks are under `concepts/`.

## Source corrections

Exercise 1.2 Q4 requires three representations of each of two relations. Exercise 1.3 Q4 has four requested values in (i) and two requested sets in (iii). Exercise 1.3 Q10 continues across the page break with (iii) and (iv). Unit 5 Q1 asks for one justified quadrilateral classification, with three candidate names. Exercise 6.3 Q5 asks for one proof of the distance between two ships. Its previous (i) and (ii) rows both pointed to the same proof. `priorParts` retains the crosswalk to the earlier 932-row population, including the unrenderable records.

For the corrected trigonometry figures, English PDF pages 263–264, 267, 270–271 and 273 and Tamil pages 271–272, 275, 278–279 and 281 were checked visually. Sixteen Tamil thumbnail and expanded-figure descriptions now give the problem's actual objects, distances, directions or angles. Existing routes for Exercise 6.1 Q1(ii) and 6.4 Q4 reuse the source-matched prompt and bilingual answer while preserving the bookmark ID. Unit 6 Q3 retains the printed givens. The solution establishes its conditional conclusion and exhibits the counterexample at zero degrees.

Exercise 8.1 Q5 lists the same nine wages on English PDF page 319 and Tamil PDF page 328. English specifies nine workers, Tamil ten. The nine values have mean 300 and population variance 2000/9. The existing Tamil reader explicitly states the missing tenth observation. A ten-worker answer remains underdetermined.

## Reproduction

Run from the repository root after installing its dependencies. Set `CHROMIUM_PATH` if Chromium is installed separately. Set `G10_AUDIT_URL` to the full `site/index.html` URL of an adapted build or live deployment. `G10_AUDIT_DIR` preserves separate output for a previous release.

```sh
python docs/exam-intelligence/g10-practice/textbook/locate-pages.py EN_2025.pdf TA_2025.pdf
node docs/exam-intelligence/g10-practice/textbook/audit-routes.cjs
node docs/exam-intelligence/g10-practice/textbook/verify-trig.cjs
python docs/exam-intelligence/g10-practice/textbook/verify-identities.py
node site/tools/test_g10_frontier_hints.cjs
node site/tools/test_g10_ch6_ex61_release.cjs
node site/tools/test_g10_ch6_ex62_ex63_release.cjs
node site/tools/test_g10_ch6_ex64_ex65_release.cjs
node site/tools/test_g10_ch6_unit_release.cjs
node site/tools/test_g10_ch6_mobile_browser.cjs
```

The symbolic script uses rational parametrizations and nonzero-domain checks for identities. It handles principal square roots on the acute-angle branch and independently checks the counterexamples and wage variance. The release tests also exercise numerical calculations, source wording, local KaTeX and figure registration. Chromium checks are browser simulations.

## Verified lower bound

A row receives a nonempty `review.en` or `review.ta` only when it has passed the real reader check in that language, has no recorded source hold, and belongs to an identified item-level review below. Unreviewed rows stay in the denominator. A single unlettered request for multiple quantities is one source task, and its solution must supply all requested quantities. Explicitly lettered outputs are separate tasks.

| Review | Evidence |
| --- | --- |
| Chapters 1–3 | The 132 source tasks, render digests and mathematical checks for Chapter 1 are in `ch1-validation/tasks.jsonl`. Paired-page corrections and independent per-item checks in `site/data/textbook-fidelity/g10-practice-20261202.json` and `ch1-3/`. Exact late Chapter 2 source and mathematical checks are in `ch2-validation/late-tasks.jsonl`. The Algebra final batch has 97 per-ID recorded hashes, a bilingual source-image audit, exact SymPy checks in `docs/curriculum/grade-10/tests/verify_algebra_source.py` and rerun `test_g10_ch3_final_release.cjs`. The quarantined 98th task is excluded. The early and middle algebra and early number sequences are documented in `ch1-3/early-tasks.jsonl` and `ch3-early/coverage.json`, with independent calculations and current answer checks. |
| Geometry and coordinate geometry | Individually reviewed textbook records, with source correspondence and independent calculations in `../ch4-8/relationships.json` and `ch4-5/`. |
| Trigonometry | All five exercises and the unit exercise. Exercises 6.1, 6.5 and the unit exercise also have independent symbolic identities and numerical checks in `verify-identities.py`, including branches, source-key precision, and direction conventions. Unit 6 Q7(i) and (ii) omit the first bearing’s reference axis; (iii) and (iv) in Tamil omit the second bearing’s reference axis. Both language routes state the conventions used. Paired source-page image inspection, question wording checked against per-item source records, diagram verification, degree-unit tangent calculations, bilingual working, actual rendered answers, and the two exercise release checks listed above. The distance between the two ships follows algebraically for any positive height from adding the opposite-side horizontal distances. For the cloud problem, eliminating the horizontal distance from the direct and reflected lines of sight gives the printed formula. All 18 sight-line diagrams were visually checked. |
| Mensuration | All 62 source tasks have paired page locators, independent computations and bilingual browser checks in `ch7/coverage.json` and the chapter release evidence. |
| Statistics and probability | The 94 item-level rows in `ch8/tasks.jsonl` indicate the verified medium, source page, independent math gate, and printed source exceptions. |

The review floor is reported separately from total rendered content and separately from deployment. To verify the production release, rerun the route audit and changed-item checks on the custom domain after the intended revision is live.
