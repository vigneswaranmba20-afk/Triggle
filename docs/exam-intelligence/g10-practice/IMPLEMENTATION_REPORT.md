# Grade 10 chapter practice and source audit

The December 2 baseline on samacheermaths.in offered five DGE booklets, indexed three papers and supplied ten in-app bilingual answers. At 360 CSS px, the Home label disappeared in all three chapter views. The candidate on [pull request 534](https://github.com/vigneswaranmba20-afk/Triggle/pull/534) preserves those ten IDs and supplies original questions and VER labs worked answers for the remaining 220 paper records.

## What students can use

All eight chapter cards lead to questions grouped by the marks actually present. A student can narrow the list by year, see the original task before opening it, use a question-specific hint, reveal its solution, switch languages and continue within the same results. The Home and Grade 10 destinations, All chapters, and a return to the filtered list have distinct controls. Four independently authored practice tasks remain separate. The overview is a small generated file. Opening a chapter requests its own question pack. Textbook exam references carry only full matches verified with the prescribed exercises.

## Examination coverage

The five official PDF hashes, subject codes, year, session, combined and printed pages, chapter, and individual answer evidence are recorded in [the exam ledger](exam-coverage.json). Numbered questions 1–42 and the two alternatives for each of 43 and 44 give 46 records per paper. An explicitly labelled subpart contributes one atomic task and remains attached to its original question. Unlettered instructions are checked within that response. English and Tamil share each ID.

| DGE session | Worked bilingual records | Labelled atomic tasks |
|---|---:|---:|
| May 2022 | 46/46 | 50 |
| March 2023 | 46/46 | 52 |
| March 2024 | 46/46 | 50 |
| March 2025 | 46/46 | 54 |
| March 2026 | 46/46 | 47 |

| Chapter | Complete records in each language | Labelled atomic tasks |
|---|---:|---:|
| Relations and Functions | 28/28 | 38 |
| Numbers and Sequences | 30/30 | 31 |
| Algebra | 43/43 | 47 |
| Geometry | 30/30 | 30 |
| Coordinate Geometry | 29/29 | 29 |
| Trigonometry | 15/15 | 15 |
| Mensuration | 29/29 | 29 |
| Statistics and Probability | 26/26 | 34 |
| **All chapters** | **230/230** | **253** |

The original 138 IDs cover 151 atomic tasks. The two earlier papers contribute 92 IDs and 102 tasks. Some printed questions require an explicit qualification. For example, March 2024 Q23 and March 2026 Q25 require positive sine for the stated radical identity, and March 2023 Q28 needs a prime-base assumption for uniqueness. The reader preserves each question and shows the condition or counterexample in its answer.

## Textbook exercises and concepts

Both user-supplied 2025 editions matched their registered SHA-256 digests. The audit enumerated the 664 printed numbers in 69 sections from the books before comparing them with the reader. The [textbook report](textbook/README.md), [task ledger](textbook/source-tasks.jsonl), and [summary](textbook/summary.json) record the task recount, per-language coverage, canonical IDs, known source contradictions and verification limits. All 97 existing concept stages were exercised in both languages. The [concept audit](textbook/concepts/coverage.json) maps 56 top-level textbook sections and verifies the stages and their exercise destinations.

The verified textbook total is **918/939 in English and 914/939 in Tamil**. Worked content renders for 933/939 in each language. These totals reflect the same 939 printed tasks in both editions. The [source exceptions](textbook/SOURCE_EXCEPTIONS.md) identify the questions, media and reasons that account for the difference. The six tasks without a working route are 3.20 Q11, Unit 4 Q6(i), Q6(ii) and Q10, 8.4 Q1 and 8.5 Q11. The English statement of 3.20 Q11 is independently solvable. The current reader omits that record in both media because the Tamil premise differs.

| Chapter | Printed textbook tasks | Verified English | Verified Tamil |
|---|---:|---:|---:|
| 1 | 132 | 131 | 131 |
| 2 | 161 | 158 | 157 |
| 3 | 236 | 234 | 234 |
| 4 | 88 | 83 | 83 |
| 5 | 97 | 94 | 94 |
| 6 | 69 | 64 | 62 |
| 7 | 62 | 62 | 62 |
| 8 | 94 | 92 | 91 |

## Release checks and restart point

[Browser verification and screenshots](qa/README.md) cover both languages, every exam ID, source links, disclosure and filter history, accessible controls, retry, font fallback, rendering and cache upgrade. These are Chromium and release-build observations. The protected GitHub workflow additionally runs its configured browser partitions and Grade 12 access checks. Android regression uses the bundled web application. The installed Android release excludes the exam module. The website does not distribute a replacement Android bundle.

Rebuild the public data with the official PDFs saved as YEAR.pdf in a local source directory. Run the same command with `--check` to check the projection. Refer to the textbook report for its source-page and browser audit commands.

```sh
python docs/exam-intelligence/v1-1/build_public_index.py --sources /path/to/dge-papers --check
python docs/exam-intelligence/v1-1/verify_independent_math.py --check-ledger
python docs/exam-intelligence/g10-practice/2022-23/verify.py --sources /path/to/dge-papers
node site/tools/test_exam_papers.cjs
node site/tools/test_exam_papers_browser.cjs
python docs/exam-intelligence/g10-practice/build_coverage.py --check
```

Deployment status and the post-deploy custom-domain checks are recorded with the pull request and its release workflow. Outstanding textbook source differences remain in the inventory for an official clarification or corrected edition. No files from unrelated PRs were merged as part of this change.
