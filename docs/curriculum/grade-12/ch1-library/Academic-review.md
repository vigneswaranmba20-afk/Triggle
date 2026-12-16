# Grade 12 • Applications of Matrices and Determinants

## How to read the register

The two review PDFs reproduce the student reader in textbook order. Each entry begins on a fresh page. The print view omits navigation, keeps equations and individual paragraphs together, and adds a running page number and the reader build ID. Refer to coverage.csv for each statement’s chapter route and original source pages. No teacher approval of this new material is implied.

Both owner-supplied 2025 revised Mathematics Volume I files match the hashes in the repository’s textbook manifest. The English Drive ID is `1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm` and the Tamil ID is `1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c`. PDF page 2 in each volume lists the 2025 revision. English printed 1–51 correspond to PDF 9–59, Tamil printed 1–57 to PDF 9–65. This audit makes no claim about later editions.

| Register IDs | Source count | Reader presentation |
|---|---:|---|
| D1.1–D1.8 | 8 numbered definitions | The cofactor matrix and adjoint share 1.1. Consistent and inconsistent share 1.8. |
| F01–F20 | 20 supporting groups | Unnumbered definitions, notes, methods, conditions and associated properties across 14 topics |
| S1–S11 | 11 numbered points | 27 separate entries, including every numbered subpart |
| T1.1–T1.10 | 10 theorems with proofs | Detailed proofs under the statements |
| T1.11–T1.14 | 4 statement-only theorems | No proof headings or additional derivations |

The summary counts in the two volumes agree. English pp. 50–51 and Tamil pp. 56–57 both go through **11**, beyond the ten recalled in the teacher recording. Counts by point are 1, 1, 1, 3, 2, 7, 2, 2, 3, 3 and 2. Each numbered subpart counts once, including chains of equalities and the three simultaneous Cramer ratios. In Tamil point 6 begins on p. 56 and its seven parts are on p. 57. The 18 entries in the earlier revision audit use a different grouping. No summary point has been dropped. The categories above overlap and should not be added to estimate lesson counts.

## Notes for the teacher

* **Theorem 1.1** on p. 3 of each book uses order three. Both multiplication orders are shown. The same cofactor argument is written for arbitrary order, including why replacing the relevant row or column leaves its cofactors unchanged. The extra detail generalises the printed calculation.
* **Theorem 1.9** has six parts. Summary 6(vii) comes from Theorem 1.10. For a nonzero determinant d, taking the determinant of the double adjoint gives exponent n(n−2)+1 = (n−1)². Transposition and product reversal are separate operations. The inverse identities use non-singular factors and nonzero scalars.
* **Summary 7** on English p. 51 and Tamil p. 57 needs the restriction in the note on p. 9 of both editions. With J the adjoint of a non-singular order-three matrix A, det J = (det A)² and adj J = (det A)A. Use the sign of det A for both recovered matrices. Given J alone, both signs are possible since A and −A have the same order-three adjoint. The restriction is necessary. For A = 2I of order two, det J = 4 and det A = 4, so the square root 2 is insufficient.
* **Rotation of axes** on p. 12 in both editions prints the correct inverse matrix but repeats the forward signs when expanding its product. Taking the scalar products of its rows with the old coordinate column gives X = x cos θ + y sin θ and Y = −x sin θ + y cos θ. The display uses these checked signs. A quarter-turn sends (1, 0) to (0, −1) in the new axes. The rotation matrix times its transpose is the identity in both orders.
* **Theorem 1.13** has a numerical illustration, explicitly introduced without proof at English p. 23 and Tamil p. 26. It remains statement-only. Cramer’s rule, Gauss–Jordan inversion, Gaussian elimination and the rank cases are methods or rules. The rank-equivalence statement retains its separate number 1.14.
* **Summary 11** concerns square systems. The zero vector solves every homogeneous system. When the determinant is nonzero it is the only solution. Rectangular systems use rank compared with the number of unknowns. Positive integral coefficients are required for the balancing application.
* **Exercise 1.8 Q22** on English p. 50 and Tamil p. 56 has two listed roots, 3π/4 and π/4, at options 2 and 4. The single-answer practice bank excludes the item. The original exercise, both choices, feedback and assessment policy remain intact.

## Migration and preservation

The public Chapter 1 hub replaces Concepts (T10) and Formulas & Revision (T09) with the two library indexes (T01, T06). Adjoint and inverse come first (T04, T05). The old Concepts destination remains an authenticated teacher tool. The global revision catalogue, existing chapter sheets and their saved and fragment links still work. The separate teacher environment keeps the labs and their entry points. No private lesson payload is republished. The following table reconciles the eleven previous revision and concept IDs. The same destinations apply to the corresponding quick-revision panels.

| Legacy ID | Treatment | Formula topic |
|---|---|---|
| lab-0 | Rows, columns, minors, cofactor signs, adjoint | adjoint |
| lab-1 | Inverse conditions, order-two formula | inverse |
| lab-2 | Product order and inverse reversal | inverse |
| lab-3 | Axis rotation and transpose, corrected signs | orthogonal |
| lab-4 | Encoding and recovery with row matrices | coding |
| lab-5 | Elementary operations and equivalence | transformations, elementary |
| lab-6 | Pivot count and rank | echelon, rank |
| lab-7 | All consistency cases | systems, consistency, homogeneous |
| lab-8 | General rank and parameter cases covered. Interactive numerical example retained privately | consistency, gaussian |
| lab-9 | Notation covered alongside each definition | adjoint, inverse, systems |
| g12-ch1-determinant-area | Extra signed-area demonstration retained in its original context, outside the chapter’s formal scope | determinant convention in adjoint |

## Reproduction

From the repository root, run `python development/g12/build.py --production /path/to/new-directory/site/g12-preview`. Use a fresh destination outside the checkout. For testing, use the project’s staged worker and `CHROMIUM_PATH=/usr/bin/chromium python development/g12/test_library.py http://127.0.0.1:3904/site/g12-preview/ /path/to/screenshots`. Keep private build outputs off public static servers. The public reader paths begin at `?lang=en#chapter-1` and `?lang=ta#chapter-1`. The existing Grade 12 switch changes language in place.
