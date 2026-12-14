# Grade 12 Chapter 1 supplemental review

The owner’s addendum to the 14 December 2026 review completes F001 and F003. The baseline is main a89bf531, release b9591e50ec7bd0da, after PR 679. The [original register](CH1_REVIEW_20261214.md) and [source ledger](CH1_RECONCILIATION_LEDGER.csv) retain their original review scope. The [supplement inventory](CH1_SUPPLEMENT_20261214.csv) has one row per method and language, with 2025 Volume I PDF pages. Each identifier below uses the prefix g12-ch1-. A row covering a group lists the principal examples. The inventory gives exact membership.

## Confirmed changes and checks

| Rule | Principal IDs | Status | What the checks establish |
|---|---|---|---|
| D01 | ex1.2-q1-i to v, example-1.15, ex1.7-q1-i | Updated and verified | Bound first. The five deciding determinants are 0, −5, 1, 4 and 8. The first matrix contains a nonzero entry. The row relation in Example 1.15(ii) holds in every three-column restriction. |
| D02 | ex1.2-q1-v, example-1.1, ex1.4-q5, ex1.8-q25 | Updated and verified | Columns 1, 2 and 4 give first column (0,0,8). Deleting row 3 and column 1 gives rows (1,1), (2,3). The positive sign yields 8(3−2) = 8. Signed expansions checked with exact minors. |
| D03 · F001 | ex1.2-q2-i | Completed and verified | R₂ − 2R₁, R₃ − 5R₁, R₃ − 2R₂. The third row vanishes. Rank 2. |
| D04 · F002 | ex1.2-q2-ii | Already compliant, verified | Rank equality precedes the transpose. Three pivots, no fractions. |
| D05 | ex1.2-q2-iii, ex1.2-q3-i, example-1.13, 1.14, 1.19, 1.21 | Updated and verified | Swap rows 1 and 3, then add 2R₁ to R₂ and 3R₁ to R₃. Subtract 2R₂ from R₃. Pivots −1, −1, −4 in columns 1, 2, 4. Rank 3. Exact divisions preserve integer entries when possible. |
| D06 | ex1.1-q1-i, ex1.1-q2-i, example-1.2, ex1.8-q9 | Updated and verified | Direct diagonal interchange and two sign changes for order two. Higher orders retain signed minors and transposition. |
| D07 | ex1.3-q1-ii, ex1.1-q2-i to iii, example-1.22 and 1.23 | Updated and verified | Numerator rows (2,1), (−3,2) times (8,−2) give (14,−28). Divide by 7 last. Both original equations hold. |
| D08 | ex1.3-q2, example-1.24 | Updated and verified | Both products equal 4I. Dividing gives two-sided inverses. The displayed equations yield BX = C with C = (1,7,2). AC = (8,4,−4). Thus X = (2,1,−1). The example uses 8I. |
| D09 | ex1.3-q3 | Updated and verified | Numerator rows (9,−3), (−1,1) times (19800,23400) give (108000,3600). Division by 6 gives ₹18,000 and ₹600. |
| D10 | ex1.3-q5 | Updated and verified | Adjoint rows (7,19,3), (−1,7,19), (10,−2,14) give (136000,68000,204000). Division by 68 gives (2000,1000,3000). All three earnings agree. |
| D11 | ex1.4-q1-ii, ex1.4-q1-iv, ex1.4-q4 | Updated and verified | Nonzero denominators, X, Y, Z and inverse substitution. Q1(iv) yields reciprocal values (1,⅓,⅓), hence (1,3,3). |
| D12 | ex1.4-q3, ex1.5-q3 | Updated and verified | x and y measure litres of 50% and 25% solutions. x + y = 10 and x/2 + y/4 = 4 give 2x + y = 16. Six and four litres supply four litres of acid. Bond rates use LCM 100. |
| D13 | ex1.4-q5, ex1.4-q2, ex1.3-q3 and q4 | Updated and verified | Defined unknowns with units. Prices ₹30, ₹10, ₹30 give ₹330 and ₹20 left. Printed symbols and polynomial coefficients retained. |
| D14 · F003, F005 | ex1.5-q1-i, ex1.5-q1-ii | Completed and verified | Number all three equations in (i). From −5z = −20 obtain z = 4, then y = 4 and x = −1. Original right sides are (2,3,1). Part (ii) retains its own equations. |
| D15 · F004 | ex1.5-q2, ex1.5-q4, example-1.26 and 1.28 | Already compliant, verified | Each condition is followed by substitution. The collected coefficient rows for Q2 are (9,−3,1), (25,5,1), (1,1,1) with right sides (21,61,9). Solution (2,1,6). |

## Verification and isolation

The supplement’s numerical data agree with the registered problems. The original F005 transcript discrepancy remains documented in the original register. For Exercise 1.6 Q1(i) the printed problem gives (1,1,1). The ten Exercise 1.6 records remain identical to the previous release in both languages, including F006 and F007. No new teacher decision is outstanding. The bilingual technical review does not confer human translation approval.

In development/g12, test_socrates_ch1_supplement.py decodes displayed data using SymPy. test_socrates_ch1.py checks marks and replays the row operations, test_socrates_ch1_teacher.py checks equations, transpose and echelon-only rank, and test_socrates_guru.py checks products and cofactors. The chapter browser suite covers both languages, alternative methods and the held item. PR checks and the post-release report record deployment evidence separately.

The comparison with the previous production build includes all 1,563 Grade 12 records and their solution overlays. Changes affect 18 examples and 51 exercise items. No question, assessment hold, mark, difficulty or method count changed. Seven Exercise 1.1 answer displays now keep the scalar outside. The numerical answers are equivalent. Gauss–Jordan still normalizes pivots when required, including Example 1.20. The original ungraded Exercise 1.8 Q1 and both valid answers to Q22 are preserved.
