# Class 12 Chapter 2 Exam Mode review

The 39 records cover 29 printed problems. The build attaches scored working before the teacher snapshot. Shared SOCRATES steps, fallback solutions and GURU offsets remain unchanged. The production gate requires teacher re-review of those 39 records. No new approval is recorded.

## Source checks

The English and Tamil Volume 1 files in the [source register](../../curriculum/sources.json) matched the [2025 manifest](../../reference-library/2025-user-textbook-manifest.json) by SHA-256. Both imprints on PDF page 2 list 2025 as a revised edition. For these Chapter 2 locations, add eight to the printed page for the PDF page.

| Printed problems | English page | Tamil page |
|---|---:|---:|
| Ex 2.1 Q3 | 54 | 60 |
| Ex 2.2 Q1, Q3 | 58 | 64 |
| Ex 2.3 Q3 | 60 | 66 |
| Examples 2.7, 2.8 | 64 | 70 |
| Ex 2.4 Q5–7 | 65 | 71 |
| Example 2.9 | 68 | 74 |
| Examples 2.12, 2.13 | 69 | 75 |
| Example 2.15 | 70 | 76 |
| Example 2.17 and Ex 2.5 Q6, Q9, Q10 | 72 | 78 |
| Example 2.21 | 74 | 80 |
| Ex 2.6 Q2 | 75 | 81 |
| Examples 2.23–2.27 | 79–82 | 85–88 |
| Ex 2.7 Q5, Q6 | 83 | 89 |
| Example 2.31 | 85 | 91 |
| Examples 2.34, 2.35 | 90–91 | 96–97 |
| Ex 2.9 Q1, Q2, Q7, Q8, Q11, Q15 | 93–94 | 99–100 |

Ex 2.9 Q8 asks for the minimum in English and maximum in Tamil. Both endpoints satisfy the original equation. The assessment choices retain the language-specific answers.

## Marking evidence

The prior audit supplied all eleven splits below. This run separately inspected the indicated pages in DGE-attributed mirrors in Drive and checked session, question and total against exact ECHO records. Mirror attribution does not authenticate a file directly with DGE. An asterisk denotes a two-mark stage allowing formula partial credit. Equivalent rigorous working can use different intermediate expressions.

| Mirror | PDF page | Question | Route | Stages |
|---|---:|---|---|---|
| March 2023 EN | 3 | 21 | Example 2.13 | Both inequalities 1, interval 1 |
| March 2023 EN | 5 | 39 | Example 2.7 | Product 1, reciprocal 2 |
| March 2023 EN | 5 | 41A | Example 2.34 | Formula 2, each root 1 |
| March 2024 EN | 3 | 21 | Ex 2.1 Q3 | 1+1 |
| March 2024 EN | 6 | 42B | Ex 2.6 Q2 | Substitution 1, rationalisation 1, imaginary condition 2, circle 1 |
| July 2024 TA supplementary | 3 | 21 | Example 2.7 | Product 1, reciprocal 1 |
| July 2024 TA supplementary | 4 | 35 | Ex 2.5 Q10(ii) | Modulus 1, roots 2* |
| July 2024 TA supplementary | 9 | 47A | Example 2.27 | Substitution 1, rationalisation 2, argument 1, circle 1 |
| March 2025 TA | 4 | 32 | Ex 2.5 Q6 | Modulus 1, bounds 2* |
| March 2026 EN | 3 | 22 | Ex 2.1 Q3 | 2* |
| March 2026 EN | 5 | 41B | Ex 2.5 Q9 | Moduli 1, zero 1, quartic 1, five solutions 2 |

The newest inspected profile determines the stage badges. The note preserves earlier splits. Ex 2.7 Q6 has historical five-mark totals only. Its stage split is suggested. Other routes without a checked key use practice allocations.

| Key mirror | SHA-256 of inspected file |
|---|---|
| March 2023 EN | 98ad5f22f7560a42e25fbc62452f801ac31ef2126097bc4f92c6d544c96b607b |
| March 2024 EN | f44dffcd46d42bde4d8bc7fb059a5039b2e0d3764a71f3269564d320959a4df5 |
| July 2024 TA | 892355420599b34720437f376a14e6ded2fd9196fafb47c256460ff9f117ebe7 |
| March 2025 TA | 6c55ea02d69f642ed6407ac7f4268f87d55c6e0bd6db0879e74e3cf77fa22bc9 |
| March 2026 EN | c358a5d0941d2d8407ae84891a0055964543bae3fc095b65be2f830860c410b8 |

## ECHO decisions

Only the selected question bands were reviewed for these two supplementary papers. The original file hashes and Drive locators are in grade12-facts.json. Each new promptHash uses SHA-256 of the RGB samples from PyMuPDF 1.26.6 at 144 dpi, clipped to the full page width between the scanBand fractions of page height. The canonical supplementary fingerprint binds the question metadata, paper, book record, edition hashes and task. Run python3 tools/echo/generate.py and npm run test:echo from the repository root.

| Code | PDF page | Question | Match |
|---|---:|---|---|
| 6312 | 2 | 3 | Ex 2.9 Q15 |
| 6312 | 3 | 4 | Ex 2.9 Q1 |
| 6312 | 12 | 42A | Ex 2.4 Q7(i) |
| 7012 | 2 | 3 | Ex 2.9 Q7 |
| 7012 | 2 | 4 | Ex 2.9 Q11 |
| 7012 | 7 | 22 | Example 2.24 |
| 7012 | 10 | 42A | Ex 2.7 Q6 |

**Withheld** March 2020 booklet B, 3262(NS), Q8 on PDF page 4. Both languages print a lower index i = 1 with powers indexed by n. The canonical Ex 2.9 Q2 uses n = 1. The mirrored key also records M/A for B Q8 on page 2. An exact match would require silently correcting the paper. Scan SHA-256 is 5c5db6a97656c5acdd407b2cd0b917bb0bd0dcfcc1eec0ca6175e98760e5ef02 and key SHA-256 is 372b8e606a16fe5e9fc7972622cce82b79d14415e6178853c7c5fc3d436691fc.

## Reproduction

Build the base and candidate separately with the curriculum-check option in development/g12/build.py. Run development/g12/compare_ch2_exam.py with both build directories. It tests each deep link in Chromium at 740 CSS pixels high, counts full-page scroll distance per visit and compares each Detailed Mode panel after normalising the SVG cache version. Grouped questions count once per visited subpart. It also compares all question records after removing only the two new Exam Mode fields and checks the shared solution file and diagram byte for byte.
