# Project ZENITH V1.0 test report

## Release state

The Grade 12 candidate uses the production `PUBLIC` access mode and `RELEASED` Infinity bundle. The live baseline browser loaded revision `f3a6a80154159eef` from `samacheermaths.in`. The cached profile contains a real checked v1 practice answer for the post-deployment upgrade check. The starting checkout was clean at `cd23a74d7d7e40d35ba560238baa103324da6756`. The implementation starts at commit `3083dd3a92312f257b4e66cd90dd13aa76fdd8fd`. The candidate asset revision is `79dea909563507d3`. Production verification awaits the repository quality gate and Cloudflare mirror. [Pull request #572](https://github.com/vigneswaranmba20-afk/Triggle/pull/572)

## Coverage

The route count is **1,434 distinct locations** across the audited suites. It includes 1,344 Grade 12 reader routes (156 core, 92 exercise lists and 1,096 question pages), 87 Grade 9 and 10 journey routes (two grade directories and five surfaces per chapter), and three representative public exam routes. Language variants and repeat visits at different widths count once.

| Scope | Coverage |
|---|---|
| Required investigation | 30 checkpoints. The audit and JSON report include the observation, expected behavior, cause, severity, evidence and final disposition for each. |
| Grade 12 core surface | 12 chapter hubs, 12 concept indexes, 53 concept lessons, 9 workshop lesson routes, 12 chapter practice routes and 53 concept practice routes. Also tested the Class 12 directory, legacy index links, workshop entrance and complex-number symbol guide. |
| Grade 12 exercises | Existing Chapter 1–12 browser suites cover 1,096 exercise question records, including direct histories, both languages, existing figures and worked solutions. |
| Grade 9 and Grade 10 | 17 chapter hubs. The adapted Cloudflare build passed 34 language journeys from the grade directory through Concepts, Exercises, question, Back and offline reopen. |
| Public exam papers | Public Grade 10 and 12 catalogue entries, bilingual question paths, Grade 12 March 2026 Q32, source-page link and service-worker migration. |
| Widths | Chromium mobile and desktop at 320, 360, 390, 412, 430, 768 and 1280 CSS px, plus 844×390 landscape. Exam coverage additionally used 375px and 1440px. Grade 12 WebKit acceptance targets 390px and 320px at 200% text. |
| Languages | English and Tamil. The checks include change of language with multiple selected answers and open worked reasoning, Tamil exercise displays, and 200% text layout. |
| Android | Existing packaging and grade boundary checks plus a Chromium simulation of the packaged WebView bundle. A physical Android WebView was unavailable. The native release boundary excludes Grade 12 and the public exam module. |
| Screenshots | Baseline and candidate mobile captures are in [screenshots](screenshots/). [Chapter 1 English before](screenshots/before-practice-ch1-en-390.png) · [Chapter 1 English after](screenshots/after-practice-ch1-en-390.png) · [Tamil 320px enlarged text](screenshots/after-public-hub-ta-320-200-percent.png) |

## Defects and reconciliation

The audit tracks 11 underlying defects across the 30 checkpoints. Three were high severity, five medium and three low. The defects concern the continuous practice model, per-option feedback, different Grade 12 concept sequences, inconsistent card and index presentation, formula overflow, hidden submission, vague labels, focus loss and repeated controls. Additional entries record verified behavior and the release gate. [Checkpoint record](ZENITH_V1_0_AUDIT.md)

| Chapter | Original MCQs | Textbook MCQs | Held | Eligible on the chapter page |
|---:|---:|---:|---:|---:|
| 1 | 24 | 25 | 2 | 47 |
| 2 | 23 | 25 | 2 | 46 |
| 3 | 12 | 10 | 7 | 15 |
| 4 | 9 | 20 | 1 | 28 |
| 5 | 9 | 25 | 3 | 31 |
| 6 | 9 | 25 | 3 | 31 |
| 7 | 12 | 20 | 4 | 28 |
| 8 | 9 | 15 | 3 | 21 |
| 9 | 12 | 20 | 2 | 30 |
| 10 | 6 | 25 | 0 | 31 |
| 11 | 12 | 20 | 3 | 29 |
| 12 | 6 | 20 | 0 | 26 |
| **Total** | **143** | **250** | **30** | **363** |

The 30 holds stay linked to their printed exercises, where existing conditional and language-specific explanations remain available. The browser tests compare rendered ID sequences, independently named radio groups and printed option order against release data. The default is the full eligible bank. Shorter presets sample across concepts and display the chosen items in bank order.

## Content integrity

Baseline and candidate have identical generated data bytes. The 1,096 exercise records, 34 Infinity lesson descriptions, 19 legacy concept references, 143 original questions, answer keys, source holds, hints, difficulty metadata and model definitions are preserved. The content suite evaluated all 572 original answer options and the model suite exercised 162 supported states across 18 scenes. This UI release did not recertify textbook wording against new PDF editions.

| Asset | SHA-256 |
|---|---|
| `questions.json` | `b2e5d11439890d8a1b3bcf3aa54425d4706802ed5f8b40ff5e477c2b79ab1677` |
| `infinity-content.js` | `034c6eea31286b378643027b7f1994fccb4bc908be40efd7c21261dc4101b888` |
| `infinity-models.js` | `7f62b6ac6184a4fccd2b37728fdf49ca91b561d6be0b16d8f135c9eb6d27d97e` |

## Test record

| Check | Result |
|---|---|
| `npm test` | Passed. |
| Infinity symbolic content and model checks | Passed. |
| Chromium mobile and desktop matrix with axe | Passed in both languages at all listed widths and landscape. |
| Real v1 practice and worker upgrade | Passed on a staged build. The selected and checked answer survived the cache revision and an offline reload. |
| Grade 12 route census | All 1,344 routes reached in both languages, including question answers and exercise-list entries. |
| Chromium and WebKit release acceptance | Passed in both languages for 53 concept routes, 18 scenes, 143 original answers, all 12 chapter banks, Exam and 30 held links. |
| Public, locked, logout, cache and worker security | Staged server and mobile browser checks passed. |
| Adapted Cloudflare regression | Passed the 34 bilingual touch paths, exam cache migration, MathML, offline solutions and installed Chromium relaunch. |
| Android native policy and packaged browser simulation | 12/12 static checks and 27/27 browser checks passed. |
| `npm run test:g12-concepts` | Passed all seven widths, both languages, 200% text, offline, and 320 seeded matrix cases. |
| `npm run test:browser` and repository quality gate | Full runs in progress. |
| Production smoke | Pending publish. |

During iteration, the legacy 200% text gate caught a layout change before commit. Preserving display overflow containment fixed it. The full-bank axe run also found textbook options whose KaTeX line boxes overflowed vertically by several pixels. Increasing the inner KaTeX display space fixed the short-fraction case without reducing font size. The language-switch regression caught in the locked and Chapter 1–12 exercise suites was corrected in the shared reader. The first GitHub Cloudflare preflight caught a timing assumption in its test after entering Chapter 1. The test now waits for the rendered chapter before selecting the route to the workshop. The Grade 12 integrity run then caught a second smoke test that still expected a direct Workshop link. The replacement follows the concept index, verifies all nine workshop scenes and returns through browser history before continuing to Exercise 1.1.

## Representative routes

- [Grade 12 Chapter 1 hub](https://samacheermaths.in/site/g12-preview/#chapter-1)
- [Grade 12 Chapter 1 concept index](https://samacheermaths.in/site/g12-preview/#concepts-1)
- [Grade 12 Chapter 1 MCQ Practice](https://samacheermaths.in/site/g12-preview/#practice/1)
- [Grade 12 Tamil secant lesson](https://samacheermaths.in/site/g12-preview/?lang=ta#concept/g12-ch7-secant-to-tangent)
- [Grade 12 March 2026 public examination paper](https://samacheermaths.in/site/exam-papers/?class=12&mode=public&question=tn-dge-g12-2026-mar-maths-q32)
