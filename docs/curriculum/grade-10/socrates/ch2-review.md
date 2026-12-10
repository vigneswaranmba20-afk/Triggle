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
