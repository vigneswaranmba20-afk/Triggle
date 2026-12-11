# Grade 10 independent practice pilot

Twelve source questions offer **Try a similar question** below their existing worked solutions. The link opens the separate exercise in the same reader with the question and any given figure visible. Hints open individually. **View solution** or **Compare with solution** opens the full working immediately. A return link opens the original worked solution.

The [pair manifest](../../../site/data/g10-independent-practice.js) records the 24 canonical IDs, chapter, skill, transfer rationale, bilingual hints, response type and actual PDF page evidence. The three chapters each contributed four suitable pairs. The one multiple-choice pair checks the selected option against the canonical key. Every other pair uses paper work with explicit self-comparison. The reader uses text to distinguish correct and incorrect final answers. A blank selection stays unanswered. The pilot contains no free-text or numeric input fields. Equivalent mathematical forms and units can be compared in the worked solution for the paper questions.

The normal reader supplies the question, mathematics, figure, solution, marks, examination tags and manual completion controls. A practice URL adds `practiceFrom` to its canonical target route. Both records in each pair are in the same pre-existing chapter pack. The attempt stays available during a language change. A refresh or a return to the URL starts a fresh attempt. The existing release loader handles direct entry to an uncached chapter offline.

## Source and answer review

The connected revised-2025 [English textbook](https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view) and [Tamil textbook](https://drive.google.com/file/d/1BLAJHjMzbBuYesS2qL6NDEl7Tf3xmNBC/view) matched both hashes in the [book register](../../reference-library/2025-user-textbook-manifest.json). Both page 2 edition imprints and all selected exercise pages were visually inspected. The locators below use printed page / PDF page. The [Algebra](socrates/ch3-review.md), [Coordinate Geometry](socrates/ch5-review.md) and [Mensuration](socrates/ch7-review.md) ledgers record the independent mathematics checks and existing bilingual working. The selected route inventory entries all have completed source tasks. The scope is editorial review of the pilot's hints and bilingual presentation, with formal Tamil editorial signoff still pending in the chapter ledgers.

| Chapter | Source → practice | English pages | Tamil pages | Target check |
| --- | --- | --- | --- | --- |
| Algebra | 3.8 Q3(i) → 3.20 Q10 | 106 / 112 → 155 / 161 | 108 / 114 → 159 / 165 | Option C. Squaring (2x² − 6x + 10) gives the required coefficients and the missing pair (−120, 100). |
| Algebra | 3.9 Q1(i) → Q1(ii) | 109 / 115 | 111 / 117 | (3x² − 5x + 12 = 0) has root sum (5/3) and product 4. |
| Algebra | 3.9 Q2(i) → Q2(iii) | 109 / 115 | 111 / 117 | Exclude zero before clearing denominators. The coefficients of (3a² + a − 10 = 0) give (−1/3) and (−10/3). |
| Algebra | 3.10 Q1(i) → Q1(ii) | 111 / 117 | 113 / 119 | Substitution of (−2) and (9/2) satisfies the original equation. |
| Coordinate Geometry | 5.1 Q1(i) → Q1(ii) | 211 / 217 | 218 / 224 | The difference-vector determinant has magnitude 23. The area is 11.5 square units. |
| Coordinate Geometry | 5.1 Q11(i) → Q11(ii) | 212 / 218 | 219 / 225 | The given grid supplies F, E and D. The base is 3 and the perpendicular height is 2, giving 3 square units. |
| Coordinate Geometry | 5.4 Q7 → Q8 | 235 / 241 | 242 / 248 → 243 / 249 | The bisector passes through ((1,−1)) with slope (5/3). |
| Coordinate Geometry | 5.3 Q7(ii) → Q8 | 230 / 236 | 237 / 243 | Both endpoints satisfy (15x − 11y + 46 = 0). |
| Mensuration | 7.1 Q2 → Q3 | 282 / 288 | 290 / 296 | Both curved surfaces and both rings sum to (952π) cm², or 2992 cm² at (π = 22/7). |
| Mensuration | 7.3 Q1 → Q5 | 294 / 300 | 302 / 308 | A radius of 1.5 mm and a cylindrical length of 9 mm give (24.75π) mm³. |
| Mensuration | 7.1 Q4 → Q7 | 282 / 288 | 290 / 296 | The two slant heights are (√10) and (3√2) times the smaller radius. The curved-area ratio reduces to (√5 : 9). |
| Mensuration | 7.4 Q1 → Q6 | 296 / 302 → 297 / 303 | 304 / 310 → 305 / 311 | Equating shell and cylinder volumes gives (196π/3 = 49πh), so (h = 4/3) cm. |

## Exclusions

- The [current SOCRATES checkpoint](socrates/SOCRATES_X_PROGRESS.md#continuation-points) lists ten unresolved records. These are Algebra 3.20 Q11, Geometry 4.2 Q8(i) and Unit Exercise 4 Q6(i), Q6(ii) and Q10, Trigonometry 6.1 Q7(i) and Q7(ii), and Statistics and Probability 8.1 Q5, 8.4 Q1 and 8.5 Q11.
- Exercise 5.2 Q12 has a printed order conflict. Exercise 5.3 Q11(i) asks for a file size that the supplied data cannot determine. Exercise 5.5 Q12 omits an explicit rounding instruction.
- Exercise 7.3 Q3 specifies whole-unit rounding in English. The Tamil prompt leaves the precision open. The available diagram for Exercise 7.3 Q4 states the solution relationship in its title, so it would disclose part of the working during an attempt.
- Exercise 5.4 Q8 and 5.3 Q8 have explanatory plots. Their full givens are in the question text. The plots become available with the solution. Exercise 5.1 Q11(ii) uses its existing visible, bilingual coordinate figure from the start.

## Verification and learner review

The [browser check](../../../site/tools/test_g10_independent_practice_browser.cjs) verifies canonical IDs and source status, compares standard question and solution rendering, and exercises the twelve bilingual routes at 390 px in Chromium. It covers representative cases in WebKit and at 320 px with the project's 200% root text enlargement check. The staged Chromium mode also exercises a saved chapter with its given figure and the existing offline fallback for an unvisited chapter.

For a later learner review, ask a student to attempt the paired question without consulting the first solution or the hints, explain one key step, and attempt another suitable problem after a delay. These observations have yet to be collected.
