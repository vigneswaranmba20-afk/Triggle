# Project ECHO v1.2 implementation report

**Verified coverage for this release.** The ECHO branch connects 94 textbook items to 102 exam-question routes. Its index contains 98 exact links and six variants across 11 verified sittings. Both grades now land on Past Papers. The current public catalogue has one Grade 10 supplementary question pack and zero Grade 12 supplementary question packs. Seven additional Grade 12 comparisons are ready for the July 2026 pack in PR #603. They stay out of the index until the canonical catalogue contains their verified paper and answer routes.

## Source boundary

The inventory below covers bilingual Tamil Nadu Mathematics papers with selectable, worked answers on the base revision. Page ranges use one-based pages of the original compilation. Each edition, source URL, source hash, booklet code, crop hash, page range and answer count can be traced through the inventory and edition register. Regular paper headers establish the session and year. For the supplementary sitting, the timetable establishes 10 July 2026. Item-level textbook links use the 2025 revised edition. Earlier papers retain their own provenance. [Paper register](sources.json) · [Textbook register](../../reference-library/2025-user-textbook-manifest.json)

| Sitting | Grade 10 booklet · original pages · answers | Grade 12 booklet/series · original pages · answers |
|---|---|---|
| May 2022 public | 6112 · 81–91 · 46 | 5912/A · 85–99 · 54 |
| March 2023 public | 6822 · 17–28 · 46 | 6612/A · 17–28 · 54 |
| March 2024 public | 7722 · 17–27 · 46 | 7412/A · 90–104 · 54 |
| March 2025 public | 8512 · 83–93 · 46 | 8312/A · 81–92 · 54 |
| March 2026 public | 9212 · 77–87 · 46 | 9012/M · 82–93 · 54 |
| July 2026 supplementary | 9612 · 1–11 · 46 | 9412 · 1–12 · 54 on the separate Phoenix branch |

All six English and Tamil source books matched the registered SHA-256 values. All 122 regular Mathematics download pages matched the corresponding original rendered pixels. All 11 Grade 10 supplementary pages matched the native scan pixels in their original order. The supplementary download removes the archive overlay. Repeating the same native-image comparison for booklet 9412 on the Phoenix branch passed on all 12 pages.

**Exclusions.** The current catalogue has no additional verified supplementary answer routes. The Phoenix intake records Grade 10 sittings on 30 June 2023, 4 July 2024 and 8 July 2025, and Grade 12 sittings on 23 June 2023, 1 July 2024, 27 June 2025 and 1 July 2026. At Phoenix commit `47486506d14257e58ab86b77356bc886df79c772`, both grades' 2024 and 2025 supplementary downloads have empty question/solution packs. The Grade 10 July 2025 scan also has faded portions of Q32–33. The 2022 supplementary scans have unresolved full-paper syllabus compatibility. Grade 10's August window and conflicting archive label do not establish a Mathematics date. Grade 12's 2022 archive indicates July. Only series A is available here for the Grade 12 May 2022 public paper. Other sets, pre-2022 papers and any later syllabus equivalence require independent evidence. [Supplementary source audit and timetable references](../phoenix/IMPLEMENTATION_REPORT.md) · [Phoenix PR #603](https://github.com/vigneswaranmba20-afk/Triggle/pull/603)

## Coverage and frequency

Every row counts a distinct routed textbook ID. Items with both classifications count in the exact column. An unresolved item has a candidate in the internal queue and no verified link. “No verified match” means retrieval left no outstanding candidate or approved link for that item under the current sources and search settings. The search has no measured exhaustive recall. [All 40 chapter and item-type rows](coverage.csv)

| Grade and item type | Scanned | Exact | Variant only | No verified match | Unresolved |
|---|---:|---:|---:|---:|---:|
| 10 exercises | 864 | 27 | 1 | 579 | 257 |
| 10 examples | 321 | 11 | 1 | 190 | 119 |
| 12 exercises | 1,096 | 52 | 0 | 947 | 97 |
| 12 examples | 467 | 1 | 1 | 358 | 107 |
| **Total** | **2,748** | **91** | **3** | **2,074** | **580** |

The Grade 10 exercise register has 939 printed tasks. Of these, 933 resolve to 864 distinct reader items, including compound items. Six printed tasks have no route. Another 23 reader exercise IDs lack a verified identity in that edition. Those two populations have separate entries outside the 2,748-item denominator. The internal queue contains 847 candidate pairs spanning 388 exam question routes and 601 textbook IDs, including items already matched to other questions. Four documented rejections cover false positives including a whole example suggested for just one division subpart. [Unlocated records](unlocated.jsonl) · [Review queue](review-queue.jsonl) · [Rejected comparisons](rejections.json) · [Grade 10 printed-task audit](../g10-practice/textbook/README.md)

| Grade and exam type | Exact links | Variants | Sittings with exact links | Sittings with variants |
|---|---:|---:|---:|---:|
| 10 public | 23 | 3 | 5 | 3 |
| 10 supplementary | 17 | 2 | 1 | 1 |
| 12 public | 58 | 1 | 5 | 1 |
| 12 supplementary on base | 0 | 0 | 0 | 0 |

Of the exact-linked items, 84 appeared in one verified sitting and seven in two. None reaches the threshold of three. The variants span five grade-specific sittings. Zero identical decision rows needed removal. Grade 12 March 2026 Q47A has three independently verified subparts and one parent answer route. The 57 inherited Grade 12 exercise links have source-page reviews in the existing bilingual ledger. Twenty-eight explicitly preserve reordered answer choices. ECHO revalidates the canonical route, both book locators, original paper identity and the current input fingerprint. The remaining 47 links were compared against the original paper and the two textbook media for this assignment. [Versioned evidence](matches.jsonl) · [Prior bilingual ledger](../v3/VERIFIED_TEXTBOOK_MAPPINGS.json)

## Examples a student can follow

| Textbook item and PDF pages (English / Tamil) | Exam evidence | Classification and answer |
|---|---|---|
| Grade 10 Example 5.1 · 214 / 220 | July 2026 supplementary Q23, original p7. All three vertices and the triangle area request agree. | [Exact · worked answer](https://samacheermaths.in/site/exam-papers/?paper=2026-jul-supp&question=tn-dge-g10-2026-jul-supp-maths-q23&answer=1&lang=en) |
| Grade 10 Exercise 2.9 Q1(vii) · 87 / 88 | July 2026 supplementary Q18, p6. Both sum consecutive odd integers. The exam ends at 55 and the book at 71. | [Variant · worked answer](https://samacheermaths.in/site/exam-papers/?paper=2026-jul-supp&question=tn-dge-g10-2026-jul-supp-maths-q18&answer=1&lang=en) |
| Grade 10 Example 8.22 · 327 / 338 | March 2026 Q27, p83. The event is an odd die outcome and a head. The source pages identify Example 8.22, correcting an older 8.18 attribution. | [Exact · worked answer](https://samacheermaths.in/site/exam-papers/?paper=2026-mar&question=tn-g10-2026-q27&answer=1&lang=en) |
| Grade 12 Example 2.7 · 72 / 78 | March 2023 Q39, p25. Both request the multiplicative inverse of (2+3i)(1−i). | [Exact · worked answer](https://samacheermaths.in/site/exam-papers/?class=12&mode=public&paper=2023-mar&question=tn-dge-g12-2023-mar-maths-q39&answer=1&lang=en) |
| Grade 12 Example 7.11 · 14 / 14 | March 2023 Q29, p23. Same curve and point. The book requests tangent and normal, while the exam asks only for the tangent. | [Variant · worked answer](https://samacheermaths.in/site/exam-papers/?class=12&mode=public&paper=2023-mar&question=tn-dge-g12-2023-mar-maths-q29&answer=1&lang=en) |

For a diagram-dependent exact match, the English and Tamil versions of Grade 10 Example 4.15 (PDF 183 / 189) and March 2025 Q20 (p88) all show D on BC and AD bisecting angle A, with BD=4 cm, DC=3 cm and AB=6 cm. All three request AC. For a rejected example, July 2026 supplementary Q20 matches only division (ii) of a three-part exercise within Example 3.16. Its whole-example route receives no badge for Q20.

The five existing production answer URLs above were opened and checked for the expected question ID and expanded solution. The ECHO labels and navigation changes were tested on the branch.

## Retired navigation and retained records

The shared English/Tamil exam page no longer renders the segmented control, its chapter cards, marks/year/difficulty filters or the Grade 12 OR-choice count explanation. The grade-specific paper heading, language switch, selectors, Mathematics downloads, original numbers, OR choices, answer panels, PDF locators and chapter metadata remain accessible. The normal textbook chapter grids and internal chapter-data files are retained. The exam landing already has the canonical URL and sitemap entry. The retired view was query-driven and had no independent sitemap entry.

A legacy `view=chapters`, `chapter=…` or practice-fragment entry uses history replacement. An official ID resolves through the selected grade's manifest and question pack, then opens its canonical question. Old practice-only aliases represented different authored tasks, so they return to the same-grade paper list. Invalid IDs and mismatched grades use that same fallback. Explicit reviewer access gates continue to apply. Browser Back returns to the textbook item and restores its expanded appearances.

| Grade | Papers before → after | Question/answer routes before → after | Selectable OR alternatives before → after |
|---|---:|---:|---:|
| 10 | 6 → 6 | 276 → 276 | 24 → 24 |
| 12 | 5 → 5 | 270 → 270 | 70 → 70 |

The base-to-branch diff for both manifests, the question and solution packs, chapter indexes, PDF and figure directories is empty. Mobile captures show the previous landing, retired view and direct landing. [Grade 10 English](mobile/grade-10-en.webp) · [Grade 10 Tamil](mobile/grade-10-ta.webp) · [Grade 12 English](mobile/grade-12-en.webp) · [Grade 12 Tamil](mobile/grade-12-ta.webp) · [Expanded bilingual worked example](mobile/textbook-example.webp)

## Refreshing the evidence

1. Add the canonical paper, original hash and page range, Mathematics download, bilingual question IDs and worked routes through the existing paper intake. Preserve sets and OR parts. Record a distinct `sittingId` when the grade, year and documented session code alone cannot distinguish sittings. Obtain the originals and the registered edition locally.
2. Run `python3 tools/echo/check_sources.py ORIGINAL_PDF_DIR BOOK_PDF_DIR` with PyMuPDF. Name originals by paper ID and textbooks by their registered SHA-256, each with a `.pdf` extension. Regular pages are rendered and compared. Archive-overlay removals use the native scan images. The raw PDFs stay outside Git.
3. Run `python3 tools/echo/generate.py`. It loads the actual reader records, preserves subparts, tokenizes both languages and ranks up to four candidates per question. Use `python3 tools/echo/inspect_pair.py EXAM_QUESTION_ID TEXTBOOK_ITEM_ID --originals ORIGINAL_PDF_DIR --books BOOK_PDF_DIR --pages-out LOCAL_REVIEW_DIR` to inspect both source languages and extract the cited pages. Ranking never authorizes a link. Check both original page locators, the complete requested result, choices, figures and scope. Record a decision, its comparison and the `fingerprint` from the verified question, book and paper inputs. Keep unresolved pairs in review. A source change fails generation until reviewed.
4. Run `npm run test:echo` to regenerate in memory and compare tracked results. Check the generated changes, run the browser gates below and commit the evidence and index together. An exact claim requires a complete item or a separately identified subpart. Distinct paper occurrences stay in the detail rows. Sitting totals are computed separately for exacts and variants. The single frequency setting is `FREQUENT_SITTINGS` in the generator.
5. Reconcile after Phoenix lands. Seven fingerprinted comparisons for booklet 9412 are held behind that paper's canonical routes. On an isolated replay using the Phoenix source packs, regeneration produced 111 links, including six additional exacts and one variant. All seven routes opened the correct worked answer and backlink in both languages at 320 px. Four incoming PDF-only packs still need verified questions and solutions. [Pending paper comparisons](pending-papers.json)

## Validation and performance

| Executed check | Result |
|---|---|
| `npm test` and `npm run test:echo` | Full repository unit/curriculum suite passed. The ECHO check rebuilds all tracked outputs, verifies the curated data and exercises changed signs, domains, targets, missing figures, missing sources and subpart boundaries. |
| `python3 tools/echo/check_sources.py ORIGINAL_PDF_DIR BOOK_PDF_DIR` | Six book hashes and all 133 current Mathematics crop pages passed. |
| `node site/tools/test_echo_browser.cjs` | English and Tamil, 320/360/390 px, exact and variant labels, empty and mixed states, keyboard expansion, canonical answer and backlink, and Back to the expanded entry. A test with multiple sets, repeated occurrences and language copies exercises the three-sitting threshold. |
| `node site/tools/test_exam_papers_browser.cjs` | Bilingual Grade 10 sweep, all source IDs, eight viewports, text at 200%, downloads, legacy bookmarks, error recovery and release access gates passed. |
| `node site/tools/test_g12_exam_browser.cjs` | All 270 question routes in both languages, 55 prior exercise links, six viewport widths, figures, downloads, progress, retry and legacy navigation passed. |
| Student release build, Cloudflare adaptation and `node development/g12/test_auth_security.mjs RELEASE_DIR` | Adapted public metadata, canonical URLs, site map, synchronized cache revision, Grade 12 access and seven-width bilingual auth flow passed with the repository production settings. |
| `node site/tools/test_cloudflare_release_browser.cjs --local RELEASE_DIR` | Service-worker migration, bilingual exam reload, a previously visited Tamil textbook example reopening its supplementary solution offline, Grade 9/10 directories and textbook paths, local social metadata, 37 offline lessons, and installed PWA relaunch passed. |

Browser commands use `CHROMIUM_PATH=/usr/bin/chromium`. Full source checks and the timing probe run locally. The reviewed index is 18,041 bytes (2,734 bytes gzip). Its UI script is 4,578 bytes (1,773 gzip). The Grade 10 shell requests these only when a textbook item opens. The exam landing requests neither. No runtime corpus search or network matching service is involved.

At 390 × 844, local Chromium recorded the first animation frame containing a paper card. The median uses eight fresh contexts per grade/language per revision after warm-up, alternating which revision runs first. Service workers were disabled for this comparison. Reproduce with `python3 tools/echo/measure_landing.py BASE_SITE_DIR BRANCH_SITE_DIR` and Python Playwright. These measurements describe the local browser and loopback network.

| Landing | Base | ECHO |
|---|---:|---:|
| Grade 10 English | 219 ms | 227 ms |
| Grade 10 Tamil | 245 ms | 212 ms |
| Grade 12 English | 222 ms | 228 ms |
| Grade 12 Tamil | 251 ms | 253 ms |

## Release handoff

Branch `feature/echo-v1-2` started at `c43aaf8f3dcd67442ebafdef26b16ee4bfcb52bb`. Source and UI changes are confined to ECHO and exam navigation, the student release and service-worker wiring, the Grade 12 reader integration, tests, and the required generated status hash. Other assignments are active. PR #603 overlaps the exam reader and tests, and PR #604 works on the Grade 12 reader. Merge sequentially, retain the PDF-only protections, regenerate against the resulting manifests and rerun gates. The requested production release covers the 104 links in the current canonical catalogue. Full supplementary coverage still requires verified answer routes and review of additional tags against original sources. GitHub records the merge, deployment and production verification for this revision.
