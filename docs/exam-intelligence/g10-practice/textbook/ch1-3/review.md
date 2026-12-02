# Grade 10 textbook source review

The 2025 English PDF has SHA-256 `602eb88de6fc05200199bcb4c31e7b8a02175513c6ac2594e49b479cc6aec09d`. The Tamil PDF has SHA-256 `6c6629e39b3ba5c7fccf43c320dc54eec56f7aed393895409eaaad1a7907b22f`. English and Tamil pagination diverges. The JSONL records give PDF pages separately.

| Exercise scope | Source leaves | Reviewed English | Reviewed Tamil | Checks |
| --- | ---: | ---: | ---: | --- |
| 2.1–2.5 | 70 | 69 | 69 | English and Tamil page evidence, independent arithmetic, original input restrictions, Monday time-zone crossover, A.P. identities, recurrence and word problems |
| 3.1 and 3.7–3.15 | 89 | 88 | 88 | Source images, exact systems, original domains, extraneous and repeated roots, polynomial identities, six graphs and three source tables in 3.15 |
| **Total in early-tasks.jsonl** | **159** | **157** | **157** | **154 distinct student-reader IDs** |

The positive counts cover the printed instructions, data, subparts and mathematical outcome in each language. Some readers use equivalent prose. A claim of letter-for-letter transcription requires the corresponding prompt evidence. The two source holds are Ex 2.2 Q8, where the literal minimum and prescribed positive-quotient answer differ, and Ex 3.13 Q4, where the printed theorem needs a nonzero quadratic coefficient. Both currently have an explanatory reader.

The project also records 97 late Algebra leaves from the independent final-batch proof, excluding Ex 3.20 Q11. The bilingual reader regression for Ex 1.3 Q4, 2.3 Q10, 2.8 Q8 and 2.10 Q3/Q5/Q10 compares the adapted prompts with printed-source transcriptions. The eight Ex 1.3 Q4 leaves share one figure and one worked reader. Ex 2.3 Q10 also appears in the 159-row ledger. The other two chapter teams report the remaining Chapter 1, later Chapter 2 and Exercises 3.2–3.6 separately. Aggregate coverage uses the union of exercise, printed question and subpart.

## Reproduction

Run these from the repository root.

```sh
node docs/exam-intelligence/g10-practice/textbook/ch1-3/check-source-routes.cjs
node docs/exam-intelligence/g10-practice/textbook/ch1-3/check-reviewed-reader.cjs
python docs/exam-intelligence/g10-practice/textbook/ch1-3/verify-additional-math.py
node site/tools/curriculum_bulk.cjs validate docs/curriculum/grade-10/batches/g10-ch2-ex2-1.json --integrated
node site/tools/test_g10_ch3_ex315_browser.cjs
node site/tools/test_standard_solutions.cjs
```

The integrated Exercise 2.1 validator reruns the per-question arithmetic checks and compares the English and Tamil text of the ten browser records with their source evidence. Its ten records contain thirteen leaves. The 19 earlier regression commands in `legacy-checks.json` also passed. The browser check for Exercise 3.15 independently exercises every part, table and linked graph in three mobile viewport widths and in both languages.

The reader fingerprints cover both prompts, every step, both answers, structured notation, data tables and figure paths and descriptions. They bind the review to the actual records after the browser has applied the Tamil lesson adapters. The independent calculations, printed-source snapshots and route evidence establish the mathematical review. A subsequent fingerprint mismatch calls for rechecking the changed question.
