# Grade 10 Algebra, Exercises 3.2–3.6

The two prescribed 2025 editions contain 49 tasks across 21 printed question numbers in this range. The per-ID proof in [coverage.json](coverage.json) records each exact result and its English and Tamil PDF page. The page images in both editions were inspected, including the two polynomial tables in Exercise 3.3 Q4. Each corresponding student record gives its own row's LCM, GCD, known polynomial and requested polynomial. Neither exercise page needs a separate geometry figure.

| Exercise | Tasks | English PDF pages | Tamil PDF pages |
|---|---:|---|---|
| 3.2 | 10 | 102–103 | 104 |
| 3.3 | 9 | 103–104 | 105 |
| 3.4 | 8 | 105 | 107 |
| 3.5 | 11 | 107 | 109 |
| 3.6 | 11 | 109 | 111 |

The English text defines an “excluded value” using the lowest form on PDF pages 104–105. For 3.4 Q2(iii), the reduced denominator vanishes at 1. The source denominator vanishes at both −2 and 1. Both language versions now distinguish these in the final answer. For the simplifications and identities, source-denominator and divisor restrictions are stated in the worked steps in both languages.

The positive input coefficients for 3.2 Q2(ii) and (iii) on both originals agree with the current student questions. The prior trace inserted a minus in each item. For exercises 3.2 and 3.3 the verifier computes the GCD/LCM over integer polynomials, retaining coefficient factors, and checks the product and missing-polynomial identities. For 3.4–3.6 it checks rational identities by exact cancellation and separately checks excluded factors. It independently solves the combined-work and fruit-cost questions.

From the repository root, run the following with SymPy, the project Node dependencies and Chromium installed.

```sh
python docs/exam-intelligence/g10-practice/textbook/ch3-early/verify.py
CHROMIUM_PATH=/usr/bin/chromium node docs/exam-intelligence/g10-practice/textbook/ch3-early/check-reader.cjs
node site/tools/test_g10_ch3_ex32_to_36_release.cjs
CHROMIUM_PATH=/usr/bin/chromium node site/tools/test_g10_ch3_ex32_to_36_browser.cjs
```

The reader check accepts `G10_AUDIT_URL` for an adapted build or deployed main `index.html`. Professional Tamil editorial review remains pending.
