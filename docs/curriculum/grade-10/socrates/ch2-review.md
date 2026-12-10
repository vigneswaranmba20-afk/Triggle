# Chapter 2 — Numbers and Sequences

The 2025 TRACE exercise manifest lists 115 numbered questions and 161 canonical tasks across 11 exercise sections, linked to 150 unique student exercise IDs. EUCLID Shield lists 58 worked-example IDs. Exercise 2.10 contains 15 objective questions in the textbook inventory. The runtime does not currently expose these entries through the question reader’s `choices` field. Treat their MCQ interaction and option fidelity as pending.

This SOCRATES batch covers the 10 exercise routes in Exercise 2.1 (13 printed tasks because Q6 groups four parts) and worked Example 2.6. The source images were read in the exact matching 2025 PDFs. Q1 and Q2 appear on English printed p. 42 / PDF p. 48. Q3–Q10 appear on English printed p. 43 / PDF p. 49. All ten questions appear on Tamil printed p. 43 / PDF p. 49. Example 2.6 appears on English printed p. 42 / PDF p. 48 and Tamil printed p. 43 / PDF p. 49. The source IDs and checksums are in [EUCLID Shield](../euclid-shield-v1-inventory.json). Q5 says any integer in English and any positive integer in Tamil. The even/odd proof applies to the wider English domain and therefore also to the Tamil domain.

| Record | Independent mathematical review |
| --- | --- |
| 2.1 Q1 | The remainder form has a unique quotient and a valid remainder. Positivity forces the quotient to be at least zero, since the previous possible integer is −1. Adding 3 preserves residue 2. |
| 2.1 Q2 | The 25th full group uses 525 pots. The 26th would require 546, so 25 is maximal. The difference between 532 and 525 is 7 pots. |
| 2.1 Q3 | For an even input the first factor is even. For an odd input its successor is even. Expanding either displayed product gives an even multiple. |
| 2.1 Q4 | The sum of 9, 7 and 10 is twice 13. The sum of the quotient terms remains a multiple of 13 for arbitrary quotients. |
| 2.1 Q5 | The four residue classes modulo 4 have square residues 0, 1, 0 and 1. The displayed even and odd expansions agree. |
| 2.1 Q6 | Trial divisibility confirms the four greatest common factors 4, 51, 144 and 6. Dividing by them leaves coprime groups, respectively (85, 103), (17, 5), (71, 67) and (14, 15, 20). Each displayed Euclidean division has a nonnegative remainder smaller than its divisor. |
| 2.1 Q7 | Subtracting 12 leaves 1218 and 1914, equal to 174 times 7 and 11. Those cofactors are coprime. Both original divisions leave 12, which is less than 174. |
| 2.1 Q8 | Division by 4 leaves 8 and 15, which are coprime. Two copies of 32 minus 60 independently give 4, establishing one integer pair. |
| 2.1 Q9 | Adding any multiple of 88 adds only full groups of 11. Five groups of 11 use 55 of the remaining 61, leaving 6. |
| 2.1 Q10 | A common divisor must divide the difference 1, so no divisor greater than 1 is common. The positive pair beginning at 1 also has greatest common factor 1. |
| Example 2.6 | Dividing the three numbers by 12 yields 33, 42 and 53. The first two quotients have greatest common factor 3, which does not divide 53. This verifies the final factor independently of the Euclidean derivation. |

ECHO evidence gives Exercise 2.1 Q2 two marks (March 2025, Q17) and Example 2.6 five marks (July 2025 supplementary, Q31). Their stage split is pedagogical. The other nine routes use suggested practice marks. These source prompts do not require textbook figures. Independent human Tamil editorial review remains pending.
## Exercise 2.2 checkpoint

All nine routes were compared with page images of 2025 English printed p. 46 / PDF p. 52. The Tamil Q1–Q5 are on printed p. 46 / PDF p. 52 and Q6–Q9 are on printed p. 47 / PDF p. 53. The TRACE section-level Tamil locator lists p. 53 only. Q8 in both textbooks omits a constraint requiring positive quotients. Its canonical answer preserves the literal minimum 7 and the appendix's positive-quotient answer 3647.

Independent verification checked the 4 ↔ 6 units digit recurrence and the factor of 10 for Q1 and Q2. Trial divisibility gave 10101 for Q3. Reconstructing the prime products with exact integer arithmetic gave 13824 and 113400 for Q4 and Q5. Independent common-divisor and common-multiple searches gave 34 and 2040 for Q6. Descending search from 999999 found 999720 for Q7. Exhaustive positive-candidate search through 3647 confirmed both interpretations of Q8. Divisibility by every number from 1 to 10 gave 2520 as the first common multiple for Q9. Strict KaTeX validated 46 scored or localized display instances. The existing Exercise 2.2 math and source release test passed.

ECHO preserves the five-mark March 2025 Q31 exact match for Q5 and the one-mark March 2024 Q3 exact match for Q9. Other stage marks are suggested practice. None of these nine prompts requires a figure. Human Tamil editorial review remains pending.
## Exercise 2.3 checkpoint

All 14 student routes were compared with both 2025 PDF page images. In English, Q1(i–v) and Q2–Q9 are on printed p. 51 / PDF p. 57, and Q10 continues on printed p. 52 / PDF p. 58. In Tamil, all are on printed p. 52 / PDF p. 58. TRACE's English section locator omits Q10's continuation page. The canonical prompt's last sentence for Q7 substitutes a modern English phrasing for the printed sentence. The weekday and day count agree, and the source wording discrepancy remains for a separate fidelity correction. Q10 uses the offset printed in the problem, four hours and thirty minutes, with no external clock assumptions.

| Routes | Independent verification |
| --- | --- |
| Q1(i–v) | Exhaustive checking over the first applicable residue classes established least positive values 7, 5, 2, 7 and 2. In part (iv) only multiples of 7 give an integer quotient. |
| Q2 | Substitution into the original expression confirms remainder 3. Its difference for any congruent input is 7 times a multiple of 17. |
| Q3 and Q4 | Checked every residue class, including negative representatives. Solutions are x congruent to 2 modulo 6 and x congruent to 8 modulo 11 respectively. |
| Q5–Q7 | Exact cyclic arithmetic gives 11 a.m., 8 a.m. and Friday. |
| Q8 | Factoring the difference of two powers independently establishes divisibility by 7 for every positive exponent. BigInt checks agreed for exponents 1–80. |
| Q9 | Exact BigInt calculation gives remainder 2. |
| Q10 | Converting departure to London time first and adding 660 elapsed minutes gives Monday 06:00. |

Strict KaTeX validated 37 scored or localized display instances. The existing modular arithmetic release test passed. ECHO gives two marks for Q1(i)'s exact March 2026 Q17 match. Other marks are suggested practice. None of these 14 prompts requires a textbook figure. Human Tamil editorial review remains pending.
## Exercise 2.4 checkpoint

The English 2025 source is printed p. 55 / PDF p. 61. The Tamil 2025 source is printed p. 56 / PDF p. 62. Both images were inspected for all six numbered questions and their thirteen tasks. The existing Q1 student route groups parts (i)–(iii), so the section has eleven routes. The original canonical content and route identities are retained. There are no textbook figure dependencies.

| Record | Independent mathematical review |
| --- | --- |
| Q1(i–iii) | Directly recomputed the first six terms under the observed power-of-three, constant difference and indexed-fraction patterns. The continuation gives (216, 648, 1944), (−7, −11, −15) and (4/25, 5/36, 6/49). |
| Q2(i–iii) | Reversed the cube and square formulas by adding the subtracted constants. For alternating products, checked parity and evaluated the unsigned product of consecutive integers. |
| Q3(i–iii) | Substituted the initial indices into the square-plus-one, one-minus-reciprocal and arithmetic-progressions formulas. The values reproduce each printed prefix. As with any finite prefix, other continuations can exist without further constraints. |
| Q4(i–ii) | Exact cross-products confirm 15/4 and 13/3. Factoring 4 minus the square confirms −12 and −117. |
| Q5 | Both denominator and numerator independently recomputed using the appropriate parity branch yield 63/11 and 225/31. |
| Q6 | Reversed each recurrence step by subtracting twice the preceding term from the later term, recovering the correct older term throughout the list 1, 1, 3, 7, 17, 41. |

ECHO gives two marks for the whole Q4(i) route in the July 2026 supplementary paper, Q17. Remaining marks are suggested practice. Strict KaTeX passed the scored and localized displays, and the existing Exercise 2.4 staging validation passed. Independent human Tamil editorial review remains pending.
## Exercise 2.5 and Example 2.30 checkpoint

The 2025 English Exercise 2.5 Q1–Q2 appear on printed p. 61 / PDF p. 67 and Q3–Q14 on printed p. 62 / PDF p. 68. The 2025 Tamil Q1–Q8 appear on printed p. 62 / PDF p. 68 and Q9–Q14 on printed p. 63 / PDF p. 69. The existing TRACE Tamil section locator lists p. 68 only. Both English and Tamil page images were checked. The same images establish Example 2.30 on English printed p. 61 and Tamil printed p. 62. All 21 exercise student routes and Example 2.30 use the existing canonical source identities and working, with supplemental bilingual reasoning and formula typesetting. No prompt requires a textbook figure.

| Record | Independent mathematical review |
| --- | --- |
| Q1(i–v) | Comparable integer or rational differences give −2, inconsistent fractions, 4, one-third, and inconsistent alternating signed differences. |
| Q2(i–iii) | Generating the first four terms from the supplied first term and common difference gives 5, 11, 17, 23; 7, 2, −3, −8; and 3/4, 5/4, 7/4, 9/4. The comma-separated sequences correspond to the given values exactly. |
| Q3(i–ii) | Directly evaluating the two first terms and then comparing successive values yields first term and difference pairs (−1, 2) and (−3, −7). |
| Q4–Q6 | The nineteenth term is −83, −54 occurs at position 15, and indexing the thirty values gives middle terms 93 and 99. |
| Q7–Q9 | Expansion gives a as −23 times the common difference in Q7. Substitution verifies 7, 14, 21 when k is 4 in Q8, and exact adjacent differences verify x, y and z as 3, 17 and 31 in Q9. |
| Q10–Q11 | Direct generation gives 78 seats at position 30. The increasing sequence 2, 9, 16 and its reverse both have sum 27 and product 288. |
| Q12 | Equal step differences relate the scaled sixth and eighth terms. Advancing the same steps gives 10 to 14 for the ninth and thirteenth, reduced to 5 to 7. The given ratio requires a nonzero denominator before cancellation. |
| Q13–Q14 | The five-day change is 3 °C per day and the two temperature group sums recompute to 0 °C and 18 °C. After 29 salary-and-expense adjustments, savings are ₹19,400 monthly. After 30 adjustments they are ₹20,000, at the start of year 31. |
| Example 2.30 | Exact arithmetic gives sum 207, smaller product 4623 and common difference 2 for the three amounts ₹67, ₹69 and ₹71. |

ECHO's exact July 2024 supplementary Q28 match supplies two marks for Q5. Its exact July 2026 supplementary Q31 match supplies five marks for Example 2.30. All other marks are suggested practice. Strict KaTeX passed for 67 scored and localized display instances. The existing Exercise 2.5 release validation passed. Human Tamil editorial review remains pending.
## Exercise 2.6 checkpoint

The complete English exercise appears on 2025 printed p. 67 / PDF p. 73. In Tamil, Q1–Q9 are on printed p. 67 / PDF p. 73 and Q10–Q12 on printed p. 68 / PDF p. 74. Both books were inspected from page images. TRACE's Tamil section locator lists only PDF p. 74. The 13 existing routes collectively cover all 16 printed tasks through grouped parts in Q1, Q8 and Q10. None of the exercise prompts requires a textbook figure.

Independent exact checks validated both Q1 mixed groups and endpoint sums, term counts, direct integer sums, cash and instalment totals, bracket and denominator algebra, the full formula on a grid of small m and n values, and the exact weighted symbolic coefficients in Q12. The latter now shows the condition that its common denominator must be nonzero. Q7 is interpreted as excluding the bounding integers, as in both original prompts. The independent sum of the three allowed residue classes confirms 168,448.

Strict KaTeX validated 38 scored or localized displays, and the existing Exercise 2.6 release test passed. No exact whole-route ECHO marks are recorded for these routes, so each uses suggested practice marks. Human Tamil editorial review remains pending.
## Exercise 2.7 and Example 2.45 checkpoint

Exercise 2.7 Q1–Q5 appear in the English 2025 edition on printed p. 72 / PDF p. 78 and Q6–Q12 on printed p. 73 / PDF p. 79. In Tamil, Q1–Q2 appear on printed p. 72 / PDF p. 78 and Q3–Q12 on printed p. 73 / PDF p. 79. Both page sets were read. TRACE's Tamil section locator lists PDF p. 79 only. Example 2.45 appears on English and Tamil printed p. 72 / PDF p. 78.

All 19 existing exercise routes cover the 21 printed tasks. Q2's grouped route also displays part (ii), and the existing standalone Q2(ii) route was preserved. No textbook figures are needed. The source prompt for Q12 omits a domain restriction. Both language overlays state that positive G.P. bases suffice for real powers, preserving the source wording. For example, the legitimate G.P. 1, −1, 1 and equally spaced exponents 0, 1/4, 1/2 make the middle base's exponent 1/2, which is undefined over the reals.

| Record | Independent mathematical review |
| --- | --- |
| Q1(i–vii) | Cross-products of neighboring terms independently identify the geometric cases (i), (iii), (iv), (v), (vii). Direct forward or backward reconstruction checks each ratio. |
| Q2 and standalone Q2(ii) | Direct multiplication gives (6, 18, 54), (square root of 2, 2, twice the root) and (1000, 400, 160). |
| Q3–Q7 | Exact powers and substitutions confirm seventh term 1, x = −18 with consecutive ratios of 1/2, term counts 12 and 7, twelfth term 885,735, and tenth term 3072. |
| Q8 | Dividing neighboring powers of 3 gives equal ratios because the exponent differences are equal. |
| Q9 | Both orderings of 2, 3 and 9/2 have product 27 and pair-product sum 57/2. |
| Q10–Q11 and Example 2.45 | Exact rational growth or decay gives 76,576.89375 after five salary increases, fourth-year offers 23,820.32 and 24,039.994 before rounding, and sixth-year machine value 23,619.60. |
| Q12 | The exponents of each factor cancel when the bases are expressed using a positive common ratio. The missing unrestricted-real assumption is documented above. |

ECHO gives two marks for Q3's exact July 2025 supplementary Q18 match and two marks for Q4's exact March 2023 Q17 match. All other marks are suggested practice. Strict KaTeX validated 60 scored or localized displays and the existing Exercise 2.7 release check passed. Human Tamil editorial review remains pending.
## Exercise 2.8 and Examples 2.52–2.53 checkpoint

English 2025 Exercise 2.8 is printed p. 76 / PDF p. 82. Tamil Q1–Q5 are on printed p. 76 / PDF p. 82 and Q6–Q10 on printed p. 77 / PDF p. 83. TRACE's Tamil section locator lists p. 83 only. Both textbooks were inspected in page images. The exercise's 12 student routes cover 13 printed tasks because Q4 groups two parts. No question here needs a textbook figure.

Examples 2.52–2.53 start on English printed p. 75 / PDF p. 81, with Example 2.53's solution continuing on PDF p. 82. Both Tamil examples appear on printed p. 76 / PDF p. 82. Example 2.52's two printed solutions conflate the highest exponent and the count of terms. Under the original printed question the least exponent is 5, giving six terms. The familiar textbook answer 6 is the term count. The overlay preserves the stem and explains the existing correction in both languages.

| Record | Independent mathematical review |
| --- | --- |
| Q1–Q3 | Direct rational sequence summation agrees with both parameterized formulas. Direct addition of six terms gives 1820 in Q2 and 46872 when Q3's first term is 12. |
| Q4–Q5 | Multiply each claimed infinite sum by one minus its strictly convergent ratio to recover the original first term. |
| Q6(i)–(ii) | Exact integer sums after clearing powers of ten agree with both closed forms for several n. The general formulas follow from digit rewriting and finite geometric sums. |
| Q7 | Exact direct summation of ten terms gives 3069. |
| Q8 | Direct addition yields 87,380 letters and ₹174,760 through round eight. The English phrase “when 8th set of letters is mailed” could refer to only that round, but Tamil expressly asks the cumulative total, and the English appendix also lists ₹174,760. The eighth round by itself costs ₹131,072. |
| Q9 | Both printed bars span 123. Multiplying the decimal by 1000 and subtracting the original yields 123/999, which equals 41/333. |
| Q10 | Exact polynomial and integer checks for representative pairs and indices agree with the difference-of-powers formula. The printed quotient expression requires x and y both different from 1. x may equal y. |
| Example 2.52 | Exact summation through exponents 4 and 5 gives 1555 and 9331, settling the threshold because every term is positive. |
| Example 2.53 | Direct exact addition of 4000, 2000, 1000, 500, 250 and 125 yields 7875. |

ECHO documents exact whole-route five-mark matches for Q6(ii) in March 2026 Q32 and July 2024 supplementary Q31, plus five marks for Q7 in July 2026 supplementary Q32. The Q4(i) March 2026 Q18 entry stays on that evidenced subpart and is not used as a whole-route mark total for grouped Q4. Strict KaTeX validated 41 scored or localized displays. The existing Exercise 2.8 release validation passed. Human Tamil editorial review remains pending.
## Exercise 2.9 and Examples 2.57–2.58 checkpoint

English 2025 Exercise 2.9 appears on printed p. 81 / PDF p. 87. The Tamil exercise appears on printed p. 82 / PDF p. 88. TRACE lists Tamil PDF p. 87, which contains the examples and the preceding Progress Check but not Exercise 2.9. Worked Examples 2.57 and 2.58 appear on printed p. 81 / PDF p. 87 in both editions. The relevant page images were inspected. The exercise has 14 student routes and 14 printed tasks. None of the included questions or examples requires a textbook diagram.

| Record | Independent review |
| --- | --- |
| Q1(i–vii) | Direct integer sums reproduce 1830, 1584, 3003, 1240, 3256, 42,075 and 1296. |
| Q2–Q5 | Directly recomputed ordinary and cube sums over the inferred integer counts. The results agree with the square-of-triangular-number identity and the displayed positive-count restrictions. |
| Q6 | Squared every side length from 10 to 24 cm and added by blocks. These disjoint groups give 730, 1455 and 2430 square centimetres, for 4615 square centimetres. |
| Q7(i–ii) | The exact difference of cubes expands to the displayed quadratic in its index. Its summed polynomial agrees with direct addition through indices 1–40. At index 8 direct addition gives 2240. |
| Examples 2.57–2.58 | Exact direct sums give 18,496 and 52,065 for the two cube ranges. The sum from 1 through 36 is 666, and positive consecutive summands make this count unique. |

ECHO exact whole-route Q1(v) match is March 2025 Q32 (5 marks). Q6 matches July 2025 supplementary Q32 and July 2024 supplementary Q33 (both 5 marks). Exercise Q1(vii)'s existing variant tag is not treated as official marks. Example 2.57's exact match covers part (ii) only, so the whole example uses practice marks. Strict KaTeX validated 47 scored or localized displays. The existing Exercise 2.9 release check passed. Human Tamil editorial review remains pending.
## Exercise 2.10 checkpoint

All 15 MCQ student routes were compared with the 2025 English and Tamil page images. English Q1–Q12 are on printed p. 82 / PDF p. 88 and Q13–Q15 on printed p. 83 / PDF p. 89. Tamil Q1–Q8 are on printed p. 82 / PDF p. 88 and Q9–Q15 on printed p. 83 / PDF p. 89. The established choice order and keyed options are preserved in both languages. The canonical Chapter 2 question data lists the choices in the prompt. These entries do not currently use the app’s interactive choice fields. The overlay provides the source-backed answer explanation within the existing route, and no interactive self-marking is claimed.

Q1's Tamil source calls the quotient and remainder positive, whereas the English stem says they are integers. The keyed choice permits zero, as Euclid’s division lemma requires. The Tamil teaching explains the discrepancy. For Q14, the arithmetic classification is always valid. The constant classification is applicable only in the special zero-difference case.

Independent checks verified all 15 options, rather than relying on the appendix key. Arithmetic checks used exact residues, divisors, prime products, recurrences, paired arithmetic terms, and a BigInt comparison of the geometric sums through the sixty-fourth power of 2. For Q2, the overlay now proves that the three residue cases apply generally before calculating the cubes. Display checks validated strict KaTeX for 34 scored or localized formula instances. The existing combined Exercise 2.10, Unit Exercise 2 and Exercise 3.1 release validation passed.

Each route has one mark. ECHO exact marks provide the one-mark totals for Q3, Q5–Q7, Q9–Q10 and Q14–Q15. The other totals are suggested practice. No route requires a textbook figure. Human Tamil editorial review remains pending.
## Unit Exercise 2 checkpoint

The English 2025 edition places Q1–Q10 on printed p. 83 / PDF p. 89. The Tamil edition places Q1–Q6 on printed p. 83 / PDF p. 89 and Q7–Q10 on printed p. 84 / PDF p. 90. Both editions were checked visually. Ten printed questions map to 12 distinct routes because Q2 has three parts. None requires a textbook figure.

| Record | Independent mathematical review |
| --- | --- |
| Q1 | The adjacent factors n and n−1 have opposite parity, so their product is even for every positive n. |
| Q2(i–iii) | Both capacities divide exactly at 35 litres, giving five and three cans. The Tamil source expressly requests the maximum, while English only specifies equal capacity. If smaller equal capacities are allowed, 35/k litres gives counts 5k and 3k for positive integer k. |
| Q3 | Independent modular reduction of 9 + 2×7 + 3×10 gives remainder 1. |
| Q4 | English prints “for any integer q,” while Tamil asks for an integer q with the stated form. The equality holds at q = 26 uniquely, and the source distinction is explained in both student languages. |
| Q5 | Subtracting twice either right-hand term from its left-hand partner gives the same algebraic expression in both the given and required equalities. |
| Q6 | Position 12 from the end of a 50-term list equals position 39 from the start, giving −78. |
| Q7 | The two printed editions differ in the conclusion. English equates corresponding-term gaps. Tamil also claims the gap equals the common difference. Taking a common difference of 3 gives gaps of 5 at both stated positions, disproving that extra claim. The overlay preserves the source stem and explicitly teaches the valid corresponding-term statement. |
| Q8 | The ten annual savings starting at 1200 and ending at 2100 sum directly to 16500. |
| Q9 | Both positive and negative square-root ratios have fourth power 9. Their separately derived starting values yield the same stipulated second and sixth terms. |
| Q10 | Exact compound calculation produces ₹27,635.625 before the textbook rounding to ₹27,636. |

All marks in this group are suggested practice. Strict KaTeX validated 43 scored or localized display instances. The combined exercise integrity test passed. Human Tamil editorial review remains pending.

With this checkpoint the authored SOCRATES overlay covers 150 of 150 canonical Chapter 2 exercise student routes, spanning 161 printed tasks and including the 15 MCQ prompts in their existing baseline presentation. Seven of the chapter’s 58 worked examples have matching overlays. This count describes authored coverage. Separate browser acceptance and release gates still apply.
### Worked Examples 2.1–2.5 and 2.7–2.10

The nine added routes use the existing worked examples. Compare English source PDF pp. 44–47 and 51 with Tamil source PDF pp. 44–48 and 51–52. Example 2.1 starts on Tamil PDF p. 44 and the worked table continues on p. 45. Example 2.7 uses the same factor tree on English and Tamil PDF p. 51. The existing vector and bilingual alternative text give the same four branch pairs. Example 2.6 was reviewed separately.

| Example | English / Tamil PDF page | Independent mathematics |
| --- | --- | --- |
| 2.1 | 44 / 44–45 | 34 = 5 × 6 + 4. Six complete groups and four unpacked cakes implement the printed interpretation. |
| 2.2 | 44 / 45 | Enumerating integer quotients under the Euclidean remainder bound gives (−3, 3), (−5, 2), (5, 1) respectively. |
| 2.3 | 45 / 46 | An odd square expands to 4k(k + 1) + 1. The product of successive integers is even, so the remainder is also 1 modulo 8. |
| 2.4 | 46 / 47 | 210 = 5 × 42 and 55 = 5 × 11, with 42 and 11 coprime. The substitution x = 6 gives 55x − 325 = 5. |
| 2.5 | 47 / 48 | Subtracting the remainders gives 441 = 63 × 7 and 567 = 63 × 9. Their highest common factor is 63 and the resulting remainders are 4 and 5. |
| 2.7 | 51 / 51 | Multiplication from the four branch pairs gives 10, n = 50, 150 and m = 300. The products of all leaves and of the subtree below n independently give 300 and 50. |
| 2.8 | 51 / 52 | The powers are even for n ≥ 1. Their units digit is 6 because multiplication by 6 fixes that digit. |
| 2.9 | 51 / 52 | The direct total is 213, with digit sum 6 and proper factor 3. Its complementary factor is 71. |
| 2.10 | 51 / 52 | The two printed solutions (2, 5) and (5, 2) satisfy the exercise. The positive-integer domain also allows (1, 800) and (800, 1). Enumeration among the positive divisors of 800 verifies exactly these four pairs. |

Example 2.10 carries an ECHO-supported two-mark total for March 2024 Q17 and July 2025 supplementary Q17. The two individual stage credits are practice guidance. The remaining eight examples use suggested practice marks. All nine records passed the existing canonical worked-example suite, the staged bilingual and stage-order checks, and 54 strict KaTeX renders across working and answers. The factor tree was compared with the PDF and existing vector labels. This batch did not run a fresh standalone fullscreen browser pass.
### ECHO-linked Worked Examples 2.36, 2.38, 2.42 and 2.51

Both 2025 PDF editions were visually checked against the four existing bilingual routes. The ECHO total for each route is supported by a whole-question exact match. Individual stage credits are practice guidance.

| Example | English / Tamil PDF page | Independent check | ECHO match |
| --- | --- | --- | --- |
| 2.36 | 71 / 72 | Enumerated all 43 multiples of 7 strictly between 300 and 600. They run from 301 through 595 and sum to 19,264. | March 2026 Q31, 5 marks |
| 2.38 | 72 / 72 | Directly summed each side for house numbers 1 through 49. Only 35 yields equal sides, each 595. | March 2023 Q30, 5 marks |
| 2.42 | 76 / 76 | Divided 9 by 3 seven times using exact rational arithmetic, obtaining 1/243. | July 2024 supplementary Q17, 2 marks |
| 2.51 | 81 / 81 | Summed repeated-digit integers directly for n = 1 through 20 and checked the symbolic formula by subtracting the sum for n − 1. | March 2023 Q31, 5 marks |

The four overlays passed the staged curriculum loader, bilingual stage checks, 18 strict KaTeX renders, and exact ECHO checks. Example 2.51's two variant ECHO matches remain variants.
### Worked Examples 2.11–2.18

The eight source prompts and their printed working were checked in both 2025 PDF editions. The listed spans include solutions on following pages. All stage credits in this batch are suggested practice marks.

| Example | English / Tamil PDF pages | Independent check |
| --- | --- | --- |
| 2.11 | 55 / 55–56 | Dividing 70,004 and 778 by 7 gives remainders 4 and 1 respectively. |
| 2.12 | 55 / 56 | For positive moduli, the congruence requires a divisor of 12, giving 1, 2, 3, 4, 6 and 12. Both books treat 3 as the actual remainder, which further requires d > 3 and gives 4, 6 and 12. The lesson shows both readings. |
| 2.13 | 55 / 56 | Testing positive integers in increasing order gives first solutions 2 and 4. The underlying divisibility checks are 68 ÷ 4 and 90 ÷ 5. |
| 2.14 | 56 / 56–57 | Multiplying by 7 modulo 11 gives the full solution class x = 7 + 11t for integer t. The printed solutions in both editions begin with the positive members. The lesson derives the class, including negative members. |
| 2.15 | 56 / 57 | 10,000 = 19 × 526 + 6. Both books give the least nonnegative representative 6. The lesson also states the full congruence x ≡ 6 modulo 19. |
| 2.16 | 56 / 57 | Checking each residue from 0 to 14 gives no solution. The divisibility proof shows that a solution would require 3 to divide 1. |
| 2.17 | 56–57 / 57 | Wednesday 22:30 plus 32 hours is Friday 06:30 by calendar arithmetic. The lesson uses integral minutes to preserve the 30-minute component of the printed clock notation. |
| 2.18 | 57 / 57–58 | Subtracting 75 days from a Monday reaches Wednesday. The weekday residue is 3 when Sunday is coded 0. |

All eight staged routes passed the curriculum loader, bilingual stage and canonical ordering checks, exact ECHO checks, and 49 strict KaTeX renders.
### Worked Examples 2.19–2.26

Both 2025 PDF editions were checked visually through each worked solution. The source routes preserve the textbook's intended continuations of the displayed finite prefixes. Stage credits are suggested practice marks.

| Example | English / Tamil PDF pages | Independent check |
| --- | --- | --- |
| 2.19 | 59–60 / 60 | Evaluated general terms 1/(4n − 2), 8 − 3n and 10^(1 − n) at the requested indices. The extensions agree with the three printed arrow patterns. |
| 2.20 | 60 / 60–61 | Substituted indices 1, 2 and 3 into 3n, n/(n + 1) and (−1)^(n + 1)5^n. All three reproduce the printed sequences. |
| 2.21 | 60 / 61 | The odd branch gives 11² + 3 × 11 = 154 and the even branch gives 18² + 1 = 325. |
| 2.22 | 60–61 / 61 | Exact fraction iteration gave 1, 1, 1/4, 1/16 and 1/52. Multiplying the last result by its divisor 1/4 + 3 recovers 1/16. |
| 2.23 | 63–64 / 64–65 | Symbolic successive differences of the visible patterns give x + 1, 2^n and 2√2. Only the middle difference varies. |
| 2.24 | 64 / 65 | Adding 8 repeatedly to 20 gives 20, 28, 36 and 44. |
| 2.25 | 64 / 65 | Generating the sequence at step size 12 gives terms 171 and 279. The general term 12n − 9 starts at 3 and has the same step. |
| 2.26 | 65 / 66 | Enumerating the multiples of 3 from 3 through 111 gives 37 terms. |
### Worked Examples 2.27–2.29 and 2.31–2.35

Both 2025 PDF editions were visually checked. Example 2.30 was reviewed separately. The eight added routes use suggested practice marks.

| Example | English / Tamil PDF pages | Independent check |
| --- | --- | --- |
| 2.27 | 65 / 66 | Solving the simultaneous equations gives a = −13 and d = 2. The resulting 2n − 15 gives −1 and 17 at the two requested indices. |
| 2.28 | 65–66 / 66 | Symbolically expanded both cyclic expressions after substituting the general term, giving zero. Regrouping the second by x, y and z gives the negative of the first. |
| 2.29 | 66 / 67 | The mean is 7, and solving the sum-of-squares equation gives both possible signs for the half-step. The four numbers 1, 5, 9 and 13 satisfy the original sum and square sum in either order. |
| 2.31 | 69 / 70 | Exact fraction summation of fifteen terms gives 165/4. |
| 2.32 | 70 / 70 | Direct summation of integers 40, 43, …, 100 yields 1,470 hundredths. |
| 2.33 | 70 / 71 | Directly summing positive arithmetic prefixes finds 190 at n = 10. Strict increase ensures uniqueness. |
| 2.34 | 70–71 / 71 | A first term of 33 and common difference −5/2 produce t₁₃ = 3, S₁₃ = 234 and S₂₁ = 168 by exact fraction enumeration. |
| 2.35 | 71 / 71 | Exact evaluation gives S₁₇ − S₁₆ = 748 − 664 = 84. Subtracting the polynomial at n and n − 1 gives the general term 5n − 1. |
### Worked Examples 2.37, 2.39–2.41, 2.43–2.44 and 2.46–2.47

Both 2025 PDF editions were examined visually, including all continuation pages. All stage credits in this batch are suggested practice marks.

| Example | English / Tamil PDF pages | Independent check |
| --- | --- | --- |
| 2.37 | 71–72 / 72 | The source mosaic and existing vector each have 12 rows with upright white and inverted blue tiles. Summing the two row counts gives 78 and 66. The area ratio gives an independent total 12² = 144. |
| 2.39 | 72 / 73 | Symbolically expanded the identity using the arithmetic sum polynomial. A second proof uses three equal-size blocks with common difference n²d between block totals. |
| 2.40 | 75–76 / 76 | Direct calculation yields three distinct ratios in (i), a common ratio 2 in (ii), and three distinct ratios in (iii). |
| 2.41 | 76 / 76 | Generated −7, −42, −252 and 256, 128, 64 using the two exact multipliers. |
| 2.43 | 76–77 / 77 | The ratio 2/3 and first term 3 produce 8/9 and 64/243 at the two required indices. |
| 2.44 | 77 / 77–78 | The two reciprocal ratios produce reversed triples whose product equals 343 and whose sum equals 91/3. |
| 2.46 | 80 / 80 | Directly summed the eight signed powers of −3, obtaining −1640. Both books give r < 1 at this step, which holds for −3; the lesson correctly uses the finite formula for r ≠ 1. |
| 2.47 | 80 / 80 | The first six powers of 4 sum to 1365, so the first term is 4095/1365 = 3. |

The existing vector for the mosaic was compared against the source by row count, orientation and unit label. This batch did not run a fresh fullscreen browser pass.
### Worked Examples 2.48–2.50 and 2.54–2.56

Both source editions were checked visually. All six routes use suggested practice marks. Worked Examples 2.51–2.53 were reviewed separately.

| Example | English / Tamil PDF pages | Independent check |
| --- | --- | --- |
| 2.48 | 80 / 80 | Direct prefix summation yields 1365 at n = 6. Every additional term is positive, proving uniqueness. |
| 2.49 | 80 / 81 | Exact finite partial sums differ from 9/2 by (9/2)(1/3)^n. The difference tends to zero. |
| 2.50 | 80 / 81 | Subtracting x = 0.666… from 10x = 6.666… gives 9x = 6, verifying 2/3 by a separate method. |
| 2.54 | 86 / 86 | Direct enumeration and endpoint pairing give 1275 for 1 through 50 and 2730 for 16 through 75. |
| 2.55 | 86 / 86–87 | Direct summation gives 1600 for 40 odd terms, 1640 for the even terms through 80, and 784 for the odd terms through 55. |
| 2.56 | 86 / 87 | Directly summing each requested square list gives, in order, 2470, 82,775, and 6699. |
