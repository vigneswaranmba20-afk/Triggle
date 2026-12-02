# Grade 10 Mensuration

The 2025 English and Tamil books contain 60 printed question numbers in Chapter 7. Exercise 7.3 Q7 has three printed subparts, giving 62 source tasks. Exercises 7.1 Q1 and Q2 each request a radius and a height in one stem. Each student record supplies both values. The table in the source after Unit 7 Q10 belongs to the chapter summary.

| Section | Printed numbers | Tasks | English PDF pages | Tamil PDF pages |
|---|---:|---:|---|---|
| 7.1 | 10 | 10 | 288 | 296 |
| 7.2 | 10 | 10 | 296 | 304 |
| 7.3 | 7 | 9 | 300 | 308 |
| 7.4 | 8 | 8 | 302–303 | 310–311 |
| 7.5 | 15 | 15 | 303–304 | 311–312 |
| Unit 7 | 10 | 10 | 304–305 | 312–313 |

Both editions’ page images were inspected, including the continuation of Unit Q4 on English PDF page 305, all 15 multiple-choice rows and their choices, the lamp in 7.1 Q10 and the composite-solid illustrations in 7.3 Q4 and Q6. The corresponding 7.1 Q4 and Q5 reader diagrams are supplemental. The page-image edition hashes and exact per-task page references are in [coverage.json](coverage.json). The PDF page number exceeds the printed number by six.

The independent calculations in the chapter test scripts were rerun against these editions. Five answers now distinguish exact mathematics, the approximation for π, the requested precision and rounding in the printed keys. Unit Q2’s Tamil final answer also displays the unit for time. The per-ID evidence records the corrections. Using 22/7 in intermediate arithmetic reproduces the convention used for many decimal answers in this chapter. The original printed prompts were retained.

[check.cjs](check.cjs) exercised all 62 canonical IDs in each language, checked question-specific reasons and the final answer in the actual reader, rejected math errors, decoded the five figures in both languages and captured the descriptions. The source pages and numerical tests supply the independent content review. These checks support all 62 IDs in the chapter as a bilingual student-use lower bound. Professional Tamil editorial sign-off and physical-device testing are separate.

Run from the repository root with the registered Chromium binary.

```sh
CHROMIUM_PATH=/usr/bin/chromium node docs/exam-intelligence/g10-practice/textbook/ch7/check.cjs
node site/tools/test_g10_ch7_ex71_pilot.cjs
node site/tools/test_g10_ch7_ex71_q6_q10_draft.cjs
node site/tools/test_g10_ch7_ex71_ta.cjs
node site/tools/test_g10_ch7_ex72_ex73.cjs
node site/tools/test_g10_ch7_ex74.cjs
node site/tools/test_g10_ch7_ex75.cjs
node site/tools/test_g10_ch7_unit7.cjs
```

Set `G10_AUDIT_URL` to the deployed or locally adapted site's main `index.html` for a release-specific run, and `G10_CH7_REPORT` to write a separate observation file.
