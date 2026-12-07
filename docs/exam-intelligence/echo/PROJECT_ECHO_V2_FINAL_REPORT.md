# Project ECHO V2.0 final report

Samacheermaths · VER labs · Grades 10 and 12

## Coverage

The review began at main commit `c205f65ad3d9aff77c060f3ba80e53ac314391f2`, after the PDF-only paper-card release. The six supplementary sittings have 300 question records, counting each OR branch once. The four 2024–2025 papers now contribute 200 source records and 171 textbook tags. The 2026 review contributes 58 additional tags and retains all 23 previous exact tags. The total rises from **23 to 252**.

| Grade | Year | Paper questions reviewed | Example matches | Exercise matches | Total exact tags | Unresolved |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 10 | 2026 | 46 | 7 | 34 | 41 | 1 |
| 10 | 2025 | 46 | 12 | 23 | 35 | 2 |
| 10 | 2024 | 46 | 9 | 35 | 44 | 0 |
| 12 | 2026 | 54 | 12 | 28 | 40 | 1 |
| 12 | 2025 | 54 | 12 | 30 | 42 | 0 |
| 12 | 2024 | 54 | 13 | 37 | 50 | 0 |

The exact column counts textbook item–paper question pairs. For example, two routed textbook subparts may each match a separately printed task of an exam question. Marks in the tag belong to the printed question or OR branch. There are 246 distinct paper question records with an exact tag. The unresolved column counts explicit source or publication holds, including Grade 12 July 2026 Q47B(i), whose part (ii) independently matches.

| Grade | Year | Exact tags before | Exact tags after |
| --- | --- | ---: | ---: |
| 10 | 2026 | 17 | 41 |
| 10 | 2025 | 0 | 35 |
| 10 | 2024 | 0 | 44 |
| 12 | 2026 | 6 | 40 |
| 12 | 2025 | 0 | 42 |
| 12 | 2024 | 0 | 50 |

## Chapter distribution

| Grade | Chapter | 2026 | 2025 | 2024 | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| 10 | 1 | 6 | 3 | 5 | 14 |
| 10 | 2 | 5 | 5 | 5 | 15 |
| 10 | 3 | 8 | 6 | 9 | 23 |
| 10 | 4 | 4 | 4 | 5 | 13 |
| 10 | 5 | 5 | 4 | 6 | 15 |
| 10 | 6 | 2 | 3 | 4 | 9 |
| 10 | 7 | 3 | 6 | 4 | 13 |
| 10 | 8 | 8 | 4 | 6 | 18 |
| 12 | 1 | 4 | 4 | 4 | 12 |
| 12 | 2 | 3 | 4 | 5 | 12 |
| 12 | 3 | 3 | 3 | 3 | 9 |
| 12 | 4 | 1 | 1 | 4 | 6 |
| 12 | 5 | 2 | 3 | 5 | 10 |
| 12 | 6 | 4 | 5 | 5 | 14 |
| 12 | 7 | 5 | 5 | 6 | 16 |
| 12 | 8 | 3 | 3 | 3 | 9 |
| 12 | 9 | 5 | 4 | 5 | 14 |
| 12 | 10 | 4 | 4 | 5 | 13 |
| 12 | 11 | 3 | 4 | 2 | 9 |
| 12 | 12 | 3 | 2 | 3 | 8 |

## Source verification

| Grade | Mathematics sitting | Booklet | Pages | Printed marks by section | Question records |
| --- | --- | ---: | ---: | --- | ---: |
| 10 | 10 July 2026 | 9612 | 11 | 14 + 20 + 50 + 16 | 46 |
| 10 | 8 July 2025 | 8912 | 11 | 14 + 20 + 50 + 16 | 46 |
| 10 | 4 July 2024 | 8222 | 11 | 14 + 20 + 50 + 16 | 46 |
| 12 | 1 July 2026 | 9412 | 12 | 20 + 14 + 21 + 35 | 54 |
| 12 | 27 June 2025 | 8712 | 12 | 20 + 14 + 21 + 35 | 54 |
| 12 | 1 July 2024 | 7912 | 12 | 20 + 14 + 21 + 35 | 54 |

The booklets contain bilingual Mathematics pages. Original and Mathematics-only PDF hashes, page ranges, booklet codes and DGE timetable references are recorded in the source register. The Grade 12 June 2025 original checksum had two transposed characters in both manifests. The corrected checksum matches the downloaded 4,033,182-byte original and the Phoenix intake. The Grade 10 July 2024 DGE timetable URL timed out during this review. The archived date in Phoenix agrees with a contemporaneous subject-by-subject schedule. [Source register](sources.json) · [Phoenix intake](../phoenix/IMPLEMENTATION_REPORT.md) · [July 2024 schedule corroboration](https://dinamalar.com/news/kalvimalar-news-en/-tn-supplementary-exams-schedule-announced/51047)

The six English and Tamil textbook PDFs were downloaded from the connected Drive and matched the 2025 Revised edition register by SHA-256, page count and imprint. The scope is the prescribed 2025 Revised files used for the current corpus. Question-level syllabus alignment follows the section content and mathematical definitions in those files. Equivalence to a separate 2026–27 printing remains unverified. [2025 edition register](../../reference-library/2025-user-textbook-manifest.json)

The search compared every paper record against 2,748 source-located reader items across 20 chapters, including MCQs, unit exercises and routed subparts. Candidate retrieval used Unicode, signed numbers, grouped fractions, powers, formulas, English and Tamil wording, and MCQ options, with the chapter used as a ranking aid. The review checked the printed records for candidate identity, givens, conditions, options, figures, and the requested result. PDF text and page images resolved notation and diagrams that the authoring records describe separately. The complete textbook PDFs also supplied references for printed tasks outside the reader inventory. [Reader crosswalk gaps](unlocated.jsonl)

The four older files record normalized mathematical statements, the four options or numbered requests, required diagram relationships, choice groups, question marks, verification status and one-based source pages. The six paper manifests provide the grade, month, year, type, subject and source metadata. Grade 10 July 2025 Q32 was recovered with contrast enhancement and corroborated in both languages. Q33 remains unresolved because the scan degrades some coefficients and signs. The original plus the Mathematics-only image were inspected at higher contrast and a separate archive copy was sought. [Older paper inventory](supplementary/) · [Explicit dispositions](supplementary/review.jsonl)

## Match register and exclusions

The generated register is the complete published match ledger. Each row binds the examination ID, printed question, section, marks and original SHA-256/page range to the exact textbook reader ID and both edition SHA-256/page locators. The reviewed comparison explains the mathematical equivalence. Fingerprints require renewed review when an evidence input changes. The four PDF-only sessions have zero answer routes. Their matching rows omit the solution field. [Complete register](matches.jsonl) · [Reviewed decisions](decisions.jsonl)

The explicit supplementary dispositions include 20 variants, 18 partial candidates, 13 with no exact exercise or example located and four unresolved. Two unresolved rows correspond to the same printed Grade 10 Exercise 8.5 Q11. Its page-count assumption and answer key conflict already hold it out of the reader. One is Grade 10 July 2025 Q33, and one is Grade 12 July 2026 Q47B(i), where the English paper says “a trivial solution” and the English textbook requires “a unique solution.” The existing ECHO rejection ledger separately records four rejected pairs. The generated similarity queue retains 180 supplementary pair suggestions for research. That queue is broader than the four explicit holds and confers no verification status. [Dispositions](supplementary/review.jsonl) · [Rejected pairs](rejections.json) · [Similarity queue](review-queue.jsonl)

The 81 existing exact regular Public Exam rows and four regular variants match main’s evidence records byte for byte. Each of the 23 previous exact supplementary rows was retained. The old paper-detail and answer deep links still use the same identifiers. The paper overview fetches the manifest for its PDF cards and omits both localized answer-availability statuses.

## Browser evidence

The 390 px captures show the modified textbook routes and the PDF-only overviews in both languages.

| Reader | English tags | Tamil tags | English PDF cards | Tamil PDF cards |
| --- | --- | --- | --- | --- |
| Grade 10 | [English](v2-mobile/tags/g10-en.png) | [Tamil](v2-mobile/tags/g10-ta.png) | [English](v2-mobile/papers/g10-en.png) | [Tamil](v2-mobile/papers/g10-ta.png) |
| Grade 12 | [English](v2-mobile/tags/g12-en.png) | [Tamil](v2-mobile/tags/g12-ta.png) | [English](v2-mobile/papers/g12-en.png) | [Tamil](v2-mobile/papers/g12-ta.png) |

The ECHO browser suite exercises both languages at 320, 360, 375, 390, 412, 768 and 1440 CSS pixels. It verifies text-only tags, chronological ordering, occurrence deduplication, source-only historical tags, readability, placement, and retained regular tags. The examination browser tests check both PDF libraries and their preserved worked-answer routes. The Grade 10 staging build incorporates the ECHO resources into its release revision. The Class 12 build already hashes these resources into its reader revision.

Local validation passed the full unit and curriculum suite, both examination browser suites, the Cloudflare release-format checks, all 69 native scan-page checks, and the Grade 10 and Grade 12 PWA migration checks. A separate Chromium run opened every tagged item in both languages on the staged build. All 472 visits across 236 items rendered the expected text with zero JavaScript errors or failed examination asset responses.

## Release record

The screenshots are local browser evidence. The production deployment record follows the protected pull request, the main-branch GitHub quality run and its Cloudflare Pages mirror. [Pull request #608](https://github.com/vigneswaranmba20-afk/Triggle/pull/608)

- Grade 10 Example 8.19 for July 2025 and July 2024. [English route](https://samacheermaths.in/site/?class=10&question=c10-8-example-8-19&lang=en) · [Tamil route](https://samacheermaths.in/site/?class=10&question=c10-8-example-8-19&lang=ta)
- Grade 12 Example 9.29 for July 2026, June 2025 and July 2024. [English route](https://samacheermaths.in/site/g12-preview/?lang=en#g12-ch9-example-9.29) · [Tamil route](https://samacheermaths.in/site/g12-preview/?lang=ta#g12-ch9-example-9.29)
- PDF libraries. [Grade 10](https://samacheermaths.in/site/exam-papers/?class=10&lang=en) · [Grade 12](https://samacheermaths.in/site/exam-papers/?class=12&mode=public&lang=en)
