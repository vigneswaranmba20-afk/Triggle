# Grade 12 Chapter 1 | Applications of Matrices and Determinants

CH1_RELEASE_STATUS = WIP

This is the pre-merge evidence record. The final browser and CI results must be recorded on the candidate PR before release. No Android release is part of this change.

## Sources and reconciliation

- The starting commit is ffb805fe7056c97abf11473d54b0dc9fefc643a1. Chapter 1 comes from 76bcb58 (release 675). The original 219-page review PDF was unavailable. The baseline is the production reader generated from tracked source. No line-by-line comparison to that PDF is claimed.
- The supplied NEON audit has 77 pages, SHA-256 09a37bbf75e0e6c133d2adfedcf05db75a0a5d38f404e5c1551fdcef15099167. Its 135 headings, formula sections, answers and verification sections were indexed against CHAPTER_1_INVENTORY.csv. The independent review and verify_known_findings.py provide the initial regression cases. The original files remain in the supplied archive.
- The prescribed 2025 Grade 12 Volume I English and Tamil books are the sources for the problems. The [ledger](CH1_RECONCILIATION_LEDGER.csv) gives the one-based PDF page per method and medium, including examples. Exercise PDF pages are listed in the GURU README. The printed keys are on English PDF 291 and Tamil PDF 319. Internal audit pagination can differ from textbook pagination.
- 91 exercise items and 40 examples give 131 routes. Exercise 1.1 Q3, Q8, Q9 and Q14 each have two methods, giving 135 entries per medium and 270 ledger rows. Q5 retains the complete direct product proof. No extra teacher-approved Q5 tab was present in the two available release snapshots.
- Of 1,563 reader records compared to the starting build, 87 Chapter 1 routes have changed detailed content, including overlays. The remaining 44 are reused. Question order, prompts, answer blocks, options, assessment flags, marks, historical tags, diagrams, difficulty and the 130 scored overlay step arrays are unchanged. No other chapter's record or overlay changed.

## Mathematical decisions

- Exercise 1.1 Q1(iii) takes out the scalar before forming signed minors. Q7 retains the adjugate and determinant division and now multiplies the candidate back. Q14 starts the second method with the proposed identity as a question. Both methods compute the powers independently. Q8 and Q9 retain a single consistent sign for each branch.
- Exercise 1.6 Q2(iii) uses the sum of all three augmented rows at k = −2. The minor is −6. The family is (t, −(1+t)/2, t). All three equations are checked for arbitrary real t. The case k = 1 contradicts the constants. Other values give an invertible matrix.
- Exercise 1.7 Q2(i) and (ii) distinguish existence from uniqueness in both languages. The Tamil printed stem says trivial solution. The explanation separately identifies the intended unique solution. At λ = 8 the vector (1, −4, 1) has zero residual. NEON's (1, 4, −1) gives (2, 8, 4).
- Exercise 1.8 Q1 retains the published option 2 for the general identity. A fixed determinant of 0 or 1 permits every order at least two. A determinant of −1 permits even orders. The original ungraded disclosure remains. Q22 retains both 2 and 4 and tests both vectors. Both books list 4. The reader provides feedback per question, with no cumulative chapter score or results denominator. Of 25 MCQs, 24 allow scoring per language. Q11 proves the general identity and illustrates the negative identity product. Q24 checks all nine entries.
- NEON p. 69 changes the first equation of Example 1.22 to a minus sign. Both textbooks (PDF 39 and 42) have 5x + 2y = 3, giving (−1, 4). NEON p. 75 changes the first equation of Example 1.35 to x + 2y − 3z = 0. Both books have +3z. The true determinant is −2, not −14. Both authentic inputs and answers were retained.
- All 40 examples have specific bilingual plans and checks. Detailed overrides align the inline expressions and split row operations. Example 1.11 shows both products, 1.12 fixes all signs together and 1.15(ii) demonstrates both dependencies. Examples 1.30, 1.31 and 1.36 substitute arbitrary parameters. The method selector now retains the chosen alternative through a language switch and resets on navigation.

## Executed checks

| Command from checkout root | Evidence |
| --- | --- |
| python ../ch1-input/verify_known_findings.py | Eight independent regression groups passed |
| python development/g12/audit_sources.py | 1,096 exercise ledger IDs and anchors matched. This invocation checks the source register. The Chapter 2 diagnostic is outside this change. |
| python development/g12/test_math.py | 91 exercise checks, 89 rendered operations, 923 transformation replays, eight parameter outcomes and 25 MCQs passed |
| python development/g12/test_examples_math.py | 136 schema and asset checks across Chapters 1–4 with the native mathematical spot checks |
| python development/g12/socrates_preflight.py --syntax-only | Passed |
| python -m unittest discover -s development/g12 -p 'test_socrates_*.py' | 60 tests passed before the additional product regression. Run the focused Chapter 1 file for the final additions. |
| python development/g12/build.py --production /tmp/neon-final | Passed. Reader data and overlays matched the audited build byte for byte. |
| node site/tools/guru_audit.cjs /tmp/neon-reader | 3,744 routes, 7,488 language records and 2,475 strict formula render checks in the complete register. Chapter 1 has 114 repaired and 17 reused review decisions, including prior work. |
| python development/g12/test_socrates_ch1.py | Seven tests passed. Exact examples and exceptions, 132 individual operations across 28 routes, bilingual step alignment, product checks and Exam Mode snapshot |
| python development/g12/test_neon_ch1_browser.py BUILD EVIDENCE | Chromium inventory sweep with targeted reruns for revised routes. Widths 320, 360, 390, 412, 768 and 1280. EN and TA. |

The first browser sweep treated every scrolling formula as a failure. Six observations involved the two approved exact matrices in Examples 1.11 and 1.12. The focused retest uses the repository's existing keyboard and containment assertions for those exact expressions. It passed both languages at 320, 360 and 390. Other formulas must fit. The screenshot archive uses ch1-evidence/g12-ch1-*-WIDTH-LANG.png with refreshed captures in final/ and methods/. Results are keyed by the last column of the ledger. The chapter-wide browser test and the focused retests use the same route and formula checks.

The mathematical evidence is scoped to the listed calculations. SymPy verifies the algebra and exact solutions, while proof structure, applicability and textbook wording require separate review. The tests do not mechanically prove arbitrary prose. The supplied PDFs and browser captures are kept outside the production asset bundle.
