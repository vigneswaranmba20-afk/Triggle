# Grade 10 independent practice rollout

The [pilot](INDEPENDENT_PRACTICE_PILOT.md) established the English and Tamil flow in Algebra, Coordinate Geometry and Mensuration. The rollout adds four pairs in each of the other five chapters. Students can open a linked practice question after reading a worked solution, request hints one at a time and compare their working with the existing solution whenever they choose. Three of the 32 targets use the existing multiple-choice feedback. The other 29 are paper exercises with a self-check.

The reader uses its shared maroon action for opening practice, a tinted hint button and a quieter return link with a back arrow. The three controls have visible keyboard focus, localized labels and a 48px minimum tap height. The same controls serve every selected question.

## Source review

The locators below are 1-based PDF pages in the 2025 English and Tamil Standard Ten Mathematics books in the [source register](../../reference-library/2025-user-textbook-manifest.json). The downloaded files matched the registered SHA-256 digests. The review compared the existing prompts with both books, including signs, interval boundaries, units, requested results and subparts. The [pair manifest](../../../site/data/g10-independent-practice.js) contains the canonical IDs and the bilingual hints. The [chapter ledgers](socrates/) record the existing independent solution checks.

| Chapter | Worked question → practice question | English PDF pages | Tamil PDF pages | Target check |
| --- | --- | --- | --- | --- |
| 1 Relations and Functions | 1.3 Q2 → 1.3 Q3 | 19 → 20 | 20 → 21 | Substitution gives 12, 4a² − 10a + 6, 0 and x² − 7x + 12. |
| 1 | 1.4 Q6 → 1.4 Q7 | 31 → 31 | 32 → 32 | The real linear map reaches any output exactly once. Opposite inputs collide for the quadratic, whose maximum is 3. |
| 1 | 1.4 Q9 → 1.4 Q10 | 31 → 31 | 32 → 32 | The endpoints 2 and 6 enter the second and third rules. Results are 2, 10, 178 and −9/17. |
| 1 | 1.5 Q1 → 1.5 Q2 | 37 → 37 | 38 → 38 | Both orders give identical x coefficients. Equating constants gives k = −5 and k = −5/3. |
| 2 Numbers and Sequences | 2.5 Q4 → 2.5 Q5 | 68 → 68 | 68 → 68 | The common difference is −5, and 14 steps from 16 reach −54. |
| 2 | 2.7 Q3 → 2.7 Q7 | 78 → 79 | 79 → 79 | Two multiplications by 2 take 768 to 3072. |
| 2 | 2.8 Q2 → 2.8 Q7 | 82 → 82 | 82 → 83 | There are ten terms, with ratio 2 and sum 3069. |
| 2 | 2.8 Q4 → 2.8 Q5 | 82 → 82 | 82 → 82 | The first term 8 and sum 32/3 give ratio 1/4. |
| 4 Geometry | 4.2 Q1(i) → 4.2 Q1(ii) | 187 → 187 | 193 → 193 | The proportion gives roots 1 and −1/2. Only 1 gives four positive lengths. |
| 4 | 4.3 Q1 → 4.3 Q3 | 193 → 193 | 199 → 199 | The two legs total 75 m and the diagonal is about 53.26 m, saving about 22 m. |
| 4 | 4.3 Q6 → 4.5 Q9 | 193 → 205 | 200 → 212 | The legs are 5 m and 12 m. The distance is 13 m, choice A. |
| 4 | 4.4 Q1 → 4.4 Q7 | 204 → 204 | 211 → 211 | The smaller radius and half-chord make a 6–8–10 triangle. |
| 6 Trigonometry | 6.1 Q1(ii) → 6.1 Q5(i) | 255 → 256 | 264 → 264 | Factoring the difference of squares and simplifying leaves 1 wherever the expression is defined. |
| 6 | 6.1 Q2(ii) → 6.1 Q10 | 255 → 256 | 264 → 264 | Squaring the reciprocal of the given ratio reduces the final expression to sine, on the original domain. |
| 6 | 6.2 Q1 → 6.2 Q2 | 263 → 263 | 271 → 271 | The tangent ratio gives 12 m to the median, so the road is 24 m wide. |
| 6 | 6.3 Q1 → 6.3 Q4 | 267 → 267 | 275 → 275 | Subtract the two distances on the same side. Using the stated square-root approximation gives 2078.4 m. |
| 8 Statistics and Probability | 8.1 Q9 → 8.5 Q7 | 319 → 336 | 328 → 349 | The shift cancels in deviations. The scale triples standard deviation, choice B. |
| 8 | 8.2 Q1 → 8.2 Q3 | 322 → 322 | 331 → 331 | 48 percent of 15 is 7.2. |
| 8 | 8.2 Q7 → 8.2 Q8 | 322 → 322 | 332 → 332 | The table gives 21.43%, 21.54% and 16.67%. Social Science is most consistent and Science is least. |
| 8 | 8.3 Q4 → 8.3 Q8(iii) | 328 → 329 | 340 → 341 | Four of eight outcomes have at most one head. The Tamil PDF repeats (ii) for this subpart. The canonical Tamil question retains the printed label. |

For the eight selected Relations and Functions routes, the 2025 page images match the complete mathematical tasks in both canonical languages. The Tamil prompts preserve the mapped inputs, rules, codomains, requested computations, justifications and grouping. The [chapter ledger](socrates/ch1-review.md) records legacy Tamil wording and formatting differences. The manifest records the task-level comparison for the selected routes.

Exercise 4.3 Q2 was excluded because its existing street diagram reverses the labels on the two legs relative to the textbook. Q3 contains the required distances in the prompt. In Statistics and Probability, Exercise 8.2 Q8 keeps its canonical bilingual input table visible during practice.

## Verification

The [browser check](../../../site/tools/test_g10_independent_practice_browser.cjs) checks all 32 pairs in English and Tamil under Chromium. It compares the standard prompt and worked solution, verifies progressive hints and feedback, and exercises the return path. It also checks representative routes at 320px with enlarged text and the Mensuration route at 412px. WebKit and live representative routes cover all eight chapters. Staged Chromium checks cached and uncached practice navigation offline.
