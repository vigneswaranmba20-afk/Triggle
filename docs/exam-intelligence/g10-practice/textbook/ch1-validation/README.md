# Chapter 1 independent bilingual review

The 2025 English and Tamil books print 69 numbered questions (132 inventory leaves) in this chapter. The 74 published student cards cover the complete inventory. The reviewer checked printed tasks, mathematical inputs, requested representations, MCQ choices and order, and the rendered explanatory steps and final answers. Source wording is occasionally shortened in the reader. These observations measure preservation of the mathematical task.

The audit supports 131 of 132 tasks in each medium. Exercise 1.5 Q5 leaves A, B and C unspecified. The reader gives the composition on its admissible domain and explains the additional assumption for the published key. The source ambiguity remains recorded in both counts. For 1.5 Q1(iii), direct composition gives (9−x)/3 then (3−x)/3 in the printed question's order. The English answer key reverses those two expressions. Exercise 1.3 Q10 measures forearm length in centimetres and height in inches in both editions.

The chapter 1 source pages used the following registered Google Drive files. The file SHA-256 values identify the editions. Each task row records the one-based PDF page and a fingerprint of the public reader's question, steps, equations, answer, media and tables. Printed page numbers are six less than the PDF page numbers. Source comparison included the Exercise 1.2 Q5 continuation on English PDF page 16, the visual forms of radicals and exponents, and both sets of four vertical-line-test graphs.

| Medium | Drive file ID | SHA-256 |
| --- | --- | --- |
| English | 13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of | 602eb88de6fc05200199bcb4c31e7b8a02175513c6ac2594e49b479cc6aec09d |
| Tamil | 1BLAJHjMzbBuYesS2qL6NDEl7Tf3xmNBC | 6c6629e39b3ba5c7fccf43c320dc54eec56f7aed393895409eaaad1a7907b22f |

The mathematical checks enumerate products and relations, test coordinate orientation, check formula results and both locales' option labels, independently factor the prime-factor question, reconstruct plotted coordinates from SVG positions and match every salary arrow with its source and destination. The per-question mathematical argument also covers proof conditions, partial domains, graph interpretations, temperature units and piecewise boundary choices. The prior independent graph check for Exercise 1.3 Q4 remains in the sibling ch1-3 folder.

From the repository root, run the two commands below. Use G10_AUDIT_URL for a built or published student index and CHROMIUM_PATH when using a system Chromium. The second command regenerates the task ledger.

```sh
D=docs/exam-intelligence/g10-practice/textbook/ch1-validation
node "$D/inspect.cjs" /tmp/ch1-rendered.json
python3 "$D/check.py" /tmp/ch1-rendered.json
```
