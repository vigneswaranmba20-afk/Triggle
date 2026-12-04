# Source and implementation evidence

## Tamil Nadu textbook provenance

All four owner-supplied SCERT Mathematics volumes were retrieved through the connected Drive. The 2025 revision and first 2019 edition appear on page 2. The byte hashes and counts matched the maintained repository manifest. English and Tamil headings were reconciled by volume. Both language copies supply evidence for one set of 250 canonical MCQ IDs. [Manifest and SHA-256 values](../reference-library/2025-user-textbook-manifest.json) · [Title and Drive ID register](../curriculum/sources.json)

| Book | PDF pages | Printed page 1 |
| --- | ---: | ---: |
| English Volume I | 304 | PDF 9 |
| Tamil Volume I | 336 | PDF 9 |
| English Volume II | 272 | PDF 5 |
| Tamil Volume II | 288 | PDF 5 |

The state corporation’s school distribution page and catalogue corroborate the availability of English and Tamil Class 12 volumes in 2026–27. The repository’s education-policy evidence places the new 2026–27 curriculum rollout in Classes I–III. An identifiable 2026–27 Class 12 printing or written SCERT confirmation would settle page-for-page equivalence. The review scope here remains the directly available 2025 revision. [Corporation notices](https://www.textbookcorp.in/schools) · [Price list](https://www.textbookcorp.in/files/PRICELIST.pdf) · [EUCLID source context](../curriculum/grade-12/completion-ledger.json)

The source audit checked the locations of 92 headings in each medium. Its printed-key routines now compare all 12 paired objective exercise keys. In Exercise 2.9 Q8 both editions print choice 1 in the key. The Tamil stem asks for the greatest modulus and the reader correctly retains choice 3 for Tamil. The 1,096 terminal IDs split explicitly labelled subparts, while the count of 784 is by printed question number. Twenty-four figure associations use 23 maintained original assets. [Audit tool](../../development/g12/audit_sources.py) · [EUCLID V2 report](../curriculum/grade-12/reports/euclid-v2.md)

The manuscript and source pages remain on Drive. Infinity adds original explanations, practice questions and diagrams, and reuses the maintained textbook reader records without adding textbook transcriptions. New production use of textbook stems or figures needs a documented publication basis. The private preview and archived repository evidence carry the original edition context.

## Research decisions

| Reference | Principle | Implemented change | Evaluation |
| --- | --- | --- | --- |
| [IES What Works Clearinghouse practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) | Put verbal explanations near related visuals and use retrieval after explanation. | A prediction prompt and mathematical output accompany each scene. Each new lesson links to an original assessment. | Check every route in both languages and verify that hints and explanations appear only at the appropriate stage. |
| [3Blue1Brown linear algebra](https://www.3blue1brown.com/topics/linear-algebra) and [calculus](https://www.3blue1brown.com/topics/calculus) | Tie transformations and rates to visible geometric changes. | Use the image of a unit square for the determinant and two moving points for the secant limit. | Compare polygon area with the exact determinant and secant slope with its direct quotient. |
| [Desmos documentation](https://help.desmos.com/) and [GeoGebra mathematics](https://www.geogebra.org/math) | Let learners vary one quantity and see its consequences together. | Use labelled native range inputs, explicit reset, and common numeric models for plots and formulas. | Test both endpoints, keyboard input, reset and state after a language change. |
| [CAST UDL](https://udlguidelines.cast.org/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Provide a keyboard-operable control and alternatives to information encoded by position or color. | Use labelled radios and sliders, native disclosures, equation output and a data table where appropriate. | Run the responsive Chromium harness and targeted accessibility scans. Manual assistive-technology review is pending. |
| [NBME Item-Writing Guide](https://www.nbme.org/educators/item-writing-guide) | A clear lead-in and homogeneous choices help make a single-best-answer item meaningful. | Keep four distinct choices, stable IDs and feedback specific to each distractor in original practice. | Independently derive each answer and compare every option, including equivalent representations. |
| [Web Vitals](https://web.dev/articles/vitals) | Measure with device, network and collection context. | Use local SVG, KaTeX and the existing worker, with the new payload gated to the review build. | Record build-byte delta and fresh local lab timings separately from unavailable field metrics. |

## Registries

[Source sections and extracted subsection locators](sections-2025.json) · [Concept and route coverage](coverage-registry.json) · [MCQ source and scoring dispositions](mcq-coverage.json)

Section mappings describe where the preview addresses a topic. They are an index for checking depth and completeness. The subsection anchors come from bounded PDF text extraction and may miss nonnumbered objectives or garbled headings. The old classroom practice examples are outside student-facing navigation.
