# Reference correction register

Each row records one mathematical issue addressed in the new English and Tamil notes. “Source” marks a discrepancy or missing qualification in the prescribed presentation. “Guard” marks a likely error in applying a result. These counts exclude editorial changes, diagrams and existing problem holds. No textbook file, exercise, worked solution or answer key was edited. See [the ledger](sources.csv) for the matching Tamil and English source spans.

| Chapter | Key | Kind | Check and resolution |
|---|---|---|---|
| 3 | complete | Guard | The square of x² + 1 has degree four with only two distinct complex roots. Count both twice. |
| 3 | conjugate | Guard | Conjugating x − i changes the polynomial. Require real coefficients before pairing roots and multiplicities. |
| 3 | surds | Guard | The negative cube root of two fails x³ − 2. Restrict the sign rule to the indicated radicals and coefficient field. |
| 3 | signs | Guard | Skip zero coefficients and test the sign-reversed input separately. Two changes in x² − 2x + 2 allow zero positive roots. |
| 4 | periodicity | Source | A common period of two summands need not be least after addition. Equal and opposite sine waves give a constant. EN 131. |
| 4 | secant | Source | On [1,∞), inverse secant rises from 0 toward π/2. On the negative component it rises toward π. A single decreasing label fails. EN 169–171. |
| 4 | cosecant | Source | Inverse cosecant decreases on each component in the table on EN 169. Comparing −1 and 1 rules out global decrease. |
| 4 | reciprocals | Guard | At −1 the principal inverse tangent is −π/4 while inverse cotangent is 3π/4. Subtract π for negative input and exclude division by zero. |
| 4 | sums | Guard | At x = y = 1 the tangent denominator vanishes. The sum of the angles still exists. Require a positive denominator to invert directly. |
| 5 | circle | Guard | Completing squares gives a squared radius. Take its nonnegative square root for the radius. Compare EN 218 and TA 237. |
| 5 | slope | Source | The zero-intercept limit of the hyperbola slope equation gives an asymptote with no finite contact. Require a positive squared intercept. EN 219, TA 238. |
| 5 | classify | Source | Account for the xy coefficient and degeneracy before naming a conic. The real locus of x² + y² = 0 is a point. EN 220, TA 240. |
| 5 | contact-count | Source | For x²/4 + y² = 1, normals through (3,0) force zero contact height. Four real distinct normals are not guaranteed. EN 205, TA 223. |
| 6 | mirror | Source | EN 274 repeats the first normal component in all three coordinates and doubles the multiplier twice. Use the corresponding component and double the foot displacement once, as in the vector formula and summary 42. |
| 6 | planes | Guard | Flipping a normal cannot change the smaller plane angle. Apply the absolute value in 6.18 and 6.19. |
| 6 | inclination | Guard | Flipping line direction leaves inclination unchanged. Take the absolute projection before inverse sine in summary 34. |
| 6 | coplanar | Source | Parallel offset lines have zero scalar triple product. Require independent directions for sufficiency in summary 18. Summary 20 gives only the necessary implication. |
| 6 | family | Source | The finite parameter in 6.22 misses the second generating plane. Use both coefficients up to a common nonzero scale. |

Totals by chapter are 4, 5, 4 and 5. The 18 entries comprise 9 source qualifications and 9 application guards.
