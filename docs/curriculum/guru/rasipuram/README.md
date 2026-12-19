# PROJECT RASIPURAM · Grade 12 Volume I

This is a Detailed Mode editorial checkpoint. The production reader still serves the same 279 records in Chapters 1 and 2. No teacher approval, scoring, access or publication state is assigned here.

## Reading the evidence

[The ledger](04_PROGRESS_LEDGER.csv) has one row per terminal task and language. Each checkpoint identifies the chapter snapshot or the subsequent correction for that row. Filter on the stable ID plus language for a reader route. The 15 examples with grouped parts contribute 42 rows in each medium. [The register](05_CORRECTION_REGISTER.csv) uses a common issue ID for translations of the same change. A stage number is one-based and its offset counts preceding original equations. Each check gives the reason for accepting the result, or a counterexample or condition when the source is defective. The file records editorial work on an explanation separately from permission to grade the problem.

| Chapter | Sections | Numbered exercises | Worked examples | MCQs included in exercises | Reader IDs | Individual tasks | Practice links | Corrected EN + TA | Open notes EN + TA |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 3.1–3.7 | 46 | 31 | 10 | 86 | 87 | 3 | 172 | 0 |
| 4 | 4.1–4.6 | 51 | 29 | 20 | 110 | 123 | 19 | 220 | 0 |
| 5 | 5.1–5.6 | 69 | 41 | 25 | 134 | 138 | 22 | 268 | 0 |
| 6 | 6.1–6.10 | 98 | 56 | 25 | 158 | 167 | 22 | 316 | 0 |
| Total | 29 | 264 | 157 | 80 | 488 | 515 | 66 | 976 | 0 |

The final two columns count language presentations per reader ID. Each medium contains 331 exercise IDs, including 104 individually routed subparts, and 157 examples. All 421 numbered items already had answers. The changes add 872 bilingual reasoning blocks, revise guidance on 130 IDs and put each Detailed answer immediately before the localized rationale. The separate vector demonstration keeps its original proof and interactive check. No additional methods or public items were introduced.

## Source and teaching checks

Use the Grade 12 Volume I EN and TA files identified by the 2025 reference manifest. The ledger maps printed pages to PDF pages with an offset of eight. The source inventory is in development/g12/edition2025/inventory.json. Exercise prompts and choices are compared to site/data/textbook-fidelity. The generated teacher payload is the review surface. No textbook scans belong in this directory.

- Foundations (1–10) identify the givens, notation, applicable formula and domain. Exercise 4.2 Q4 restricts the inverse-cosine input to the open interval from zero to one before concluding the angle is acute.
- Computation (11–23) shows substitutions, intermediate signs and separate components. Exercise 6.3 Q4(i) expands the ordered cross products and compares all three coordinates with the independent scalar-product expansion. The English rationale now distinguishes cross product from inner product.
- Proof and discovery (24–32) check claims forwards and preserve valid methods. Example 3.19 tests the mean in the cubic and uses Vieta to prove the converse. Exercise 6.9 Q2 retains the plane lost by dividing through a potentially zero coefficient. The two representations of the dot product in 6.1 Q9 are parts of one proof.
- Geometry (33–38) interprets algebraic restrictions. In Exercise 5.5 Q10 the sign of the difference of distances selects the left branch. Substituting the vertex gives a difference of six.
- Communication (39–45) keeps formulae structured and pairs each answer with its explanation. Checks cover both languages, mobile layouts, verification of the result, and the original exam method and marks.

These checks address foundational meaning, reasons for choosing the method, reproducible operations, validity conditions, discovery and independent verification. The principle IDs identify relevant checks on a solution. A new alternative method is warranted only when it improves the explanation.

## Detailed Mode textbook corrections

The eight questions below now have suggested corrections in both languages. Six affect both editions and two concern the Tamil edition. The 14 previously open editorial decisions are resolved for Detailed Mode only. These suggestions are independent explanations, without official errata or permission to change grading. The printed question and choices stay visible. Where the shared reader abbreviates a vector stem, the expanded view supplies the textbook wording.

The note explains the change before the derivation. The highlighted answer addresses the proposed reading. Closing the disclosure or returning to Exam restores the original answer. For 3.7 Q8 ask for the strongest necessary condition among the listed choices and retain the exact existence proof. For 5.6 Q6 solve the printed rectangle first, then change the first constant to +12 and ask for the centre in both languages. For 6.10 Q3 ask for magnitude and for Q4 require the same direction.

Run `python development/g12/test_rasipuram_corrections.py CANDIDATE` against a curriculum-check build to verify the original prompts, choices, scoring eligibility, localized revisions and reasons, working, answer placement and return to the closed view at four widths. Use a separate build from 89e54566 as the baseline to compare this follow-up alone.

| Exercise and question | Medium | Reason to retain the existing restriction |
|---|---|---|
| 3.7 Q7 | Both | The printed expression omits the relation. The angle calculation assumes equality to zero. |
| 3.7 Q8 | Both | The keyed condition is necessary. No listed choice gives the full existence criterion. |
| 3.7 Q9 | Tamil | The first choice says real where the English choice says imaginary. |
| 4.5 Q5 | Both | The identity needs a positive denominator for the principal branch. Three unit inputs disprove the unrestricted claim. |
| 5.6 Q6 | Both | The lines bound a nonsquare rectangle. The two media also request different quantities. |
| 5.6 Q15 | Tamil | The requested ellipse is underdetermined. English asks for a circle. |
| 6.10 Q3 | Both | The ordered scalar triple product changes sign with orientation. |
| 6.10 Q4 | Both | Parallel unit vectors can point in opposite directions. |

The first six IDs retain their historical GURU exclusions. The two vector explanations have reviewed working and remain unscored. A change to any printed relation, option or assessment policy would require separate source review. Keep all existing holds, including any additional Practice exclusions.

## Replaying the checks

Build the baseline and candidate separately with the same dependencies. Use a clean checkout of 6126ce14 for BASE and the proposed revision for CANDIDATE. Use new output paths outside the checkouts. From the candidate checkout run the following commands with those variables set.

```sh
python development/g12/build.py --curriculum-check "$CANDIDATE"
python development/g12/test_rasipuram_browser.py "$BASE" "$EVIDENCE/baseline.json"
python development/g12/test_rasipuram_browser.py "$CANDIDATE" "$EVIDENCE/render.json" --baseline "$EVIDENCE/baseline.json"
python development/g12/test_rasipuram_practice.py "$CANDIDATE"
```

The 320 px Exam and Quick comparisons preserve annotated mathematics, answer text, links, figures, options and marks. They ignore transient layout attributes, image revision parameters and the contents of closed disclosures. The other widths check layout and Detailed order. Control routes sample each of the other eight Grade 12 chapters. The Practice check uses local, already checked Learn sessions and verifies the canonical explanation, original choice IDs and answer. The existing release suite covers grading and access separately.
