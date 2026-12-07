# Project Phoenix V1.0 implementation report

**Status as of 6 December 2026**

**Session routing implemented and tested with fixtures. Source acquisition complete for the eight required slots. Publication held for all eight.** Both optional 2022 slots were acquired and also remain held. These are candidate scans of government booklets. Each candidate has third-party branding over the question pages, and a source-specific basis for rehosting the booklets and transcribing all their questions for a public question bank was not established. A question-level comparison against the prescribed 2026–27 curriculum is also outstanding.

## Repository and architecture baseline

The initial review used [main at `cf36c96`](https://github.com/vigneswaranmba20-afk/Triggle/commit/cf36c96563b743dc863b9d993b2ec7cd9910f901). The follow-up was rebased onto [main at `6a42be9`](https://github.com/vigneswaranmba20-afk/Triggle/commit/6a42be9d9c254b38923427af37e5d156b282ec3f). The review covered `AGENTS.md`, the Triggle master development prompt, the exam HTML, browser code, stylesheet, availability contract, manifests, PDF resolver, catalogue generators, evidence ledgers, release adapter, service worker and exam tests. The six historical PRs were reviewed for source access, reader navigation, worked-answer projection, Mathematics-only downloads and difficulty presentation. [#515](https://github.com/vigneswaranmba20-afk/Triggle/pull/515), [#529](https://github.com/vigneswaranmba20-afk/Triggle/pull/529), [#561](https://github.com/vigneswaranmba20-afk/Triggle/pull/561), [#563](https://github.com/vigneswaranmba20-afk/Triggle/pull/563), [#564](https://github.com/vigneswaranmba20-afk/Triggle/pull/564), [#583](https://github.com/vigneswaranmba20-afk/Triggle/pull/583).

The checkpoint uses `<year>-<month>-supp` for supplementary paper routes, pack names and PDF filenames. It preserves legacy Class 10 year routes and both grades' existing question identifiers. The reader sorts the main paper above supplementary entries for the same year, labels the session in English and Tamil, uses the exact paper for question and download links, and supports Class 12 resume. Existing year and marks filters include a supplementary question when a generated chapter pack contains it.

Both catalogue generators group paper packs by exact paper identity. Class 10 still needs reviewed supplementary source records in the authoring flow. Class 12 public generation requires publication clearance for each supplementary record. The release adapter preserves the five required main sessions per grade and checks supplementary pack completeness, PDF filenames, file sizes and hashes. The service worker handles supplementary question packs on demand. PDF payloads stay outside the precache. [Mathematics-only extraction and verification reference](../maths-only-downloads/README.md).

PR #560 remained open on an overlapping exam reader branch. Current main includes the maintained reader improvements from #561, #563, #564 and #583. The feature branch is `codex/project-phoenix-v1`. No integration lease was taken because the checkpoint has no production merge.

## Acquired source inventory

All ten PDFs have a Part III Mathematics cover, Tamil and English version designation, a consistent booklet code through the scan, and the page count advertised on the cover. Page thumbnails were inspected throughout each scan for order, subject boundaries and archive overlays. There are 92 required-session pages and 26 optional-session pages. The original copies and visual inspection evidence are retained in the restricted task scratch directory. The booklets lack a verified printed series field in the available evidence. Identifiers, handwritten annotations and archive labels were not treated as series declarations.

The page range is one-based in the **acquired source PDF**. All pages of each source are Mathematics, so no neighboring subject pages were found and no shared-page crop was needed. The first table records the original source bytes.

| Grade | Session evidence | Code | Source PDF pages | Source bytes | Source SHA-256 | Acquired scan |
| --- | --- | --- | --- | ---: | --- | --- |
| 10 | July 2026, Mathematics on 10 July in the DGE timetable | 9612 | 1–11 | 1,961,862 | `e9b70f2835a97c9c6b69f822abcdcca98f4f62762154ff90926a0cc2244aad5d` | [Archive scan](https://drive.google.com/file/d/17v-4LI2YDn3KPzgzEClWC8-ATWBX4yGO/view) |
| 10 | July 2025, Mathematics on 8 July in the DGE timetable. Archive page is labelled June. | 8912 | 1–11 | 2,806,167 | `4a30647817aee9d0aa7dfc2045f85640169dcbe8cf8acb121cd3cdae767898a1` | [Archive scan](https://drive.google.com/file/d/1M3gp1B340H6SJnds_GQJLu9MuPxjjvuC/view) |
| 10 | July 2024, Mathematics on 4 July in the DGE timetable. Month is absent from the visible printed cover. | 8222 | 1–11 | 2,804,397 | `12f5a3b1ab090a9c54f3446d95e86a243705af8970b1cb1d7feecb707bc6f553` | [Archive scan](https://padasalai.info/wp-content/uploads/2024/07/10th-Maths-Public-Exam-July-2024-Original-Question-Paper-PDF-Download.pdf) |
| 10 | June/July 2023 DGE session, Mathematics on 30 June. Archive page is labelled July. | 7222 | 1–11 | 3,021,083 | `32c7eb8e8bf1b8347950ffbd8d88e34f191a8aad08a41d81d57d290e4ce69a0b` | [Archive scan](https://padasalai.info/wp-content/uploads/2023/07/10th-Maths-Public-Exam-July-2023-Supplementary-Exam-Original-Question-Paper-PDF-Download.pdf) |
| 12 | June/July 2026 DGE session, Mathematics on 1 July. The scan carries a June annotation. | 9412 | 1–12 | 3,669,602 | `6ff9534a4aa520182325a50949315077a093dd9a26d2b24a10c8dcea103c80ad` | [Archive scan](https://drive.google.com/file/d/1tbwN9VjWBdwjHOqcMp3DrOXihoLrzMY2/view) |
| 12 | June 2025, Mathematics on 27 June in the DGE timetable | 8712 | 1–12 | 4,033,182 | `fbc76eb5396f468e83825b8c102387569fb0a8508228aec6778248572dff795c` | [Archive scan](https://padasalai.info/wp-content/uploads/2025/07/12th-Maths-Public-Exam-June-2025-Original-Question-Paper-PDF-Download.pdf) |
| 12 | June/July 2024 DGE session, Mathematics on 1 July. The scan carries a June annotation. | 7912 | 1–12 | 2,128,234 | `fda36d136ec53d5a2d2a7994afba5ee07a3f2bea903f3fd42bbc02dbdc2b3074` | [Archive scan](https://padasalai.info/wp-content/uploads/2024/07/12th-Maths-Public-Exam-June-2024-Original-Question-Paper-PDF-Download.pdf) |
| 12 | June 2023, Mathematics on 23 June in the DGE timetable | 7012 | 1–12 | 4,237,453 | `22ca6595e2937c9a189e13ffb7c9df38e1685a566d0d26a2faec8541d344d2ea` | [Archive scan](https://padasalai.info/wp-content/uploads/2023/07/12th-Maths-June-2023-Original-Question-Paper-PDF-Download.pdf) |
| 10 | Optional 2022. Reported exam window was 2–8 August and the cover has a handwritten August annotation. The archive describes July. | 6512 | 1–11 | 3,606,855 | `ff6a86963e322a20e819a05564270eab1fb10a7b56c4151729f2186c8cf158d9` | [Archive scan](https://padasalai.info/wp-content/uploads/2022/08/10th-Maths-Public-Exam-July-2022-Supplementary-Exam-Original-Question-Paper-PDF-Download.pdf) |
| 12 | Optional 2022. July annotation and archive listing agree. | 6312 | 1–15 | 3,286,520 | `ec9258206b96f3781bb2729826a660d4ae18c010bb542d6361d0421bb9c27071` | [Archive scan](https://padasalai.info/wp-content/uploads/2022/08/12th-Maths-Public-Exam-July-2022-Supplementary-Exam-Original-Question-Paper-PDF-Download.pdf) |

Authoritative session cross-checks. [Class 10 DGE 2026 timetable](https://tnegadge.s3.amazonaws.com/notification/SSLC/1779370372.pdf), [Class 10 DGE 2025 timetable](https://tnegadge.s3.amazonaws.com/notification/SSLC/1747394936.pdf#page=2), [Class 10 DGE 2024 timetable](https://www.dge.tn.gov.in/docs/hsesslc/2024/hse_sslc_supplementry_exam_2024_timetable.pdf#page=3), [Class 10 2022 date corroboration](https://www.hindustantimes.com/education/board-exams/tn-sslc-supplementary-results-2022-how-to-check-on-dgetnnicin-101660970949423.html), [Class 10 DGE 2023 timetable](https://tnegadge.s3.amazonaws.com/notification/SSLC/1684497955.pdf), [Class 12 DGE 2026 timetable](https://tnegadge.s3.amazonaws.com/notification/HRSEC/1778657441.pdf), [Class 12 DGE 2025 timetable](https://tnegadge.s3.amazonaws.com/notification/HRSEC/1746785383.pdf), [Class 12 DGE 2024 timetable](https://tnegadge.s3.amazonaws.com/notification/HRSEC/1715147974.pdf), [Class 12 DGE 2023 timetable](https://tnegadge.s3.amazonaws.com/notification/Press/1683714915.pdf).

## Private Mathematics-only recovery

The follow-up recovered the original scan image on each of the 118 pages into ten private PDFs. The recovered pages retain their source dimensions, rotation, image placement, order and original compressed image bytes. Automated comparisons covered all 118 source-to-extract page pairs. PDF-layer branding and scanner logos were omitted during this private recovery. The removed text layer contained branding and machine OCR. The recovered PDFs are image-only, and digitization and accessibility work remain pending. The recovered Class 10 July 2025 image still has faded text in Q32–33, including in a magnified contrast-adjusted inspection.

Source and private-extract page numbers are identical. This table describes the private review files and does not imply DGE-origin files or publication clearance. The recorded sizes and hashes are for the files retained privately. No final public extract exists.

| Grade and year | Source / extract pages | Private extract bytes | Private extract SHA-256 |
| --- | --- | ---: | --- |
| 10 · 2022 | 1–11 / 1–11 | 3,498,218 | `23e3a2f792b107286207e05ff0d663d25ae3c80b10a0a10a8f42a6bca661bf60` |
| 10 · 2023 | 1–11 / 1–11 | 2,609,443 | `437eed24f31d1c2da57ecb093a84ff24d3489b0700119f6fdf271679269adb72` |
| 10 · 2024 | 1–11 / 1–11 | 2,474,687 | `c4a528ed4661d1a9f7a093ae3295b5b564d6268c67961dc8cf623de3c640747f` |
| 10 · 2025 | 1–11 / 1–11 | 2,472,969 | `8273756c936814d57bfc1edb19e3115dad039c4462e2f6914fe5855684ef5316` |
| 10 · 2026 | 1–11 / 1–11 | 790,395 | `27e3d86633a0c0959d704dc6155ecab0a9455e616b2881341e82e07f527324e1` |
| 12 · 2022 | 1–15 / 1–15 | 3,138,722 | `87eb010bdc87ead054aa66ce4d4f37e83c30aef8baefcc543afeb21d94565c6f` |
| 12 · 2023 | 1–12 / 1–12 | 4,118,642 | `bc5fbddd9e8736060d50e46f4e6e6fea222750a14785982fb01e60d5aa52b6c0` |
| 12 · 2024 | 1–12 / 1–12 | 2,113,551 | `e1cdc301277bee6aeccdb462c9047fff14141ef311b62c5329f4646fcc36746d` |
| 12 · 2025 | 1–12 / 1–12 | 2,837,387 | `5d13bb496b00b1969b04b2f2cf6ee97b7fd5b49cb88617b91c781aebf593db9a` |
| 12 · 2026 | 1–12 / 1–12 | 2,474,086 | `26fa9b9c53865a6577a375f69a603ca311ff61be19d39d04c2ad3a17ae9a1865` |

## Clearance and curriculum

- The DGE question bank surfaced the existing March and May sources. The DGE grade-specific notice pages and timetables corroborate sessions, but yielded no publisher-hosted copies of the ten targeted supplementary Mathematics booklets in this review. The existing Class 12 exam Drive folder contains March compilations. Careers360 listed a separate Class 10 2026 candidate without evidence of reuse clearance, and its Class 12 2026 index did not provide the Mathematics paper. [DGE question bank](https://apply1.tndge.org/dge-notification/questbank), [SSLC notices](https://apply1.tndge.org/dge-notification/SSLC), [HRSEC notices](https://apply1.tndge.org/dge-notification/HRSEC), [Careers360 SSLC entry](https://school.careers360.com/download/ebooks/tamil-nadu-sslc-maths-supplementary-exam-question-paper-2026), [Careers360 HSC entry](https://school.careers360.com/boards/dge-tamil-nadu/tn-12th-supplementary-question-paper-2026).
- A second Class 10 2022 scan from Kalvi Kadal corroborates code 6512 and the 11-page count. It has separate archive branding, SHA-256 `5ae325e3aed238920c5aaff944429308f9de2ede0e6d5ce575603c23f40b0483` and 3,931,751 bytes. The 2023 and 2026 alternatives reviewed there are eight-page typeset question-and-answer editions. Those were excluded as derivatives. [Kalvi Kadal supplementary archive](https://www.kalvikadal.in/p/10th-supplementary-question-papers.html).
- Every acquired candidate scan has archive branding, including marks across the question body. Margin crops would leave body overlays in the archive composites. Private recovery separated the overlay objects from the native page images. The 2025 Class 10 scan has a filled registration field and faded text in Q32–33 on source page 8. Obtain a clean copy and check the affected page at full size before relying on it. The existing publication safeguards require precise provenance and a clear basis for redistribution. The ten PDFs and all supplementary question text remain out of the release. [Class 12 publication clearance ledger](../v3-1/PUBLICATION_CLEARANCE_LEDGER.json), [Tamil Nadu government portal disclaimer](https://www.tn.gov.in/disclaimer.php).
- The six English and Tamil 2025-revised textbooks were opened from connected Drive. All six downloaded SHA-256 hashes matched the repository evidence, and the imprint and contents pages were inspected. The Textbook Corporation confirms 2026–27 textbook distribution and the School Education policy note describes the phased curriculum revision. The 2025 files and those notices do not establish the approved 2026–27 scope at question level. Required evidence is the prescribed 2026–27 Mathematics material or an authoritative crosswalk for both grades, followed by a question-by-question check. [Textbook Corporation](https://www.textbookcorp.in/), [2026–27 School Education policy note, curriculum revision](https://essaaracademy.in/docs/policy-notes-2026/TN_School_Education_Policy_Note_2026-27_English.pdf#page=71), [2025 edition register](../../reference-library/2025-user-textbook-manifest.json).
- Both optional 2022 papers remain held because entire-paper compatibility has not been verified. No 2021 or earlier paper entered intake. No particular question was classified as discontinued, exactly repeated or mathematically equivalent. The transcriptions, worked solutions, diagram validation, chapter maps, difficulty review and duplicate reconciliation remain pending for all supplementary content.

## Coverage and counts

The scans show Class 10 numbered through Q44 and Class 12 through Q47, with printed OR branches in the final sections. The printed section mark totals reconcile to `14 + 20 + 50 + 16 = 100` for Class 10 and `20 + 14 + 21 + 35 = 90` for Class 12. This is a booklet structure check. Individual options, subparts, alternatives and compulsory flags were not counted or validated for publication.

| Measure | Class 10 | Class 12 |
| --- | ---: | ---: |
| Required source scans acquired | 4 of 4 | 4 of 4 |
| Required scans with bilingual cover and numbered question pages | 4 | 4 |
| Supplementary questions and alternatives transcribed and source-validated | 0 | 0 |
| Supplementary worked solutions independently validated | 0 | 0 |
| Supplementary papers cleared for publication | 0 | 0 |
| Supplementary downloads and selectable questions released | 0 | 0 |

Chapter counts below are the generated `worked` totals in chapter order. One selectable record contributes one count to its chapter. An independently selectable OR branch contributes its own count, and compound tasks inside a single selectable record contribute one count. The same convention keeps repeated examination occurrences distinct when their source IDs are distinct.

| Grade | Before Phoenix, chapters in order | After intake | Total |
| --- | --- | --- | ---: |
| 10 | 28, 30, 43, 30, 29, 15, 29, 26 | 28, 30, 43, 30, 29, 15, 29, 26 | 230 |
| 12 | 25, 26, 19, 16, 24, 28, 31, 16, 24, 24, 22, 15 | 25, 26, 19, 16, 24, 28, 31, 16, 24, 24, 22, 15 | 270 |

## Validation and release

- The static exam gate passed on the reviewed main checkout. It checked 230 existing Class 10 bilingual pairs, all ten published Mathematics PDF checksums, file sizes, page offsets, exact asset inventory and the absence of PDFs from the service worker precache.
- The existing Class 10 browser suite passed on the reviewed checkout. It exercised all source IDs and both languages, filters, downloads, eight viewport widths, 200% text, recovery, references and Grade 12 access.
- The existing Class 12 browser suite passed on the reviewed checkout. It exercised 270 questions in both languages, downloads, seven figures, six viewport widths at 200% text, progress, filters, retries and the clearance hold guard.
- Both catalogue generator check modes passed. Class 10 reproduced 230 worked questions and four separately authored practice records. Class 12 reproduced five paper packs, twelve chapter packs and 270 worked solutions.
- Live Chromium baseline passed at 320, 390 and 412 CSS px for both grades and both languages. It found five main paper cards per grade including May 2022, the eight and twelve chapter cards, and no horizontal page overflow on those views. All ten live PDF bodies matched the manifest sizes and SHA-256 hashes. The March 2026 browser download event delivered the expected bytes in both language settings for both grades. This is viewport emulation. Supplementary journeys and Android-device download acceptance are pending a cleared release. [Class 10 live reader](https://samacheermaths.in/site/exam-papers/?class=10&lang=en), [Class 12 live reader](https://samacheermaths.in/site/exam-papers/?class=12&mode=public&lang=en).
- The follow-up fixture tests passed in Chromium for both grades at 320, 390 and 412 CSS px in English and Tamil. They cover same-year ordering, supplementary paper and question links, exact download bytes and source-page offsets, legacy year routes, unified chapter counts and filters, browser Back, language switching and Class 12 resume. The fixture is generated inside a temporary test server from already published assets. The release adapter validated each fixture's manifest and PDF.
- The initial integration CI exposed a multi-tab update timeout. A waiting service worker now gets another activation check when the first request is delayed. The migration test injects a temporary activation delay and still requires updates to preserve in-use dialogs and reload each tab exactly once. The previous code timed out under that test and the corrected code passed the full local migration sequence.
- The full local `npm test` suite and both extended exam browser suites passed for the session-routing implementation. The draft PR is the review checkpoint. [Draft PR #598](https://github.com/vigneswaranmba20-afk/Triggle/pull/598).
- The feature branch contains the source intake, baseline screenshots and session-routing checkpoint. The complete implementation, final integration SHA, release CI, Cloudflare deployment and live Phoenix verification remain pending. The screenshots depict the baseline observed on production.

| 390 px live baseline | English | Tamil |
| --- | --- | --- |
| Class 10 Past Papers | [Screenshot](screenshots/class-10-papers-en.png) | [Screenshot](screenshots/class-10-papers-ta.png) |
| Class 10 Practise by Chapter | [Screenshot](screenshots/class-10-chapters-en.png) | [Screenshot](screenshots/class-10-chapters-ta.png) |
| Class 12 Past Papers | [Screenshot](screenshots/class-12-papers-en.png) | [Screenshot](screenshots/class-12-papers-ta.png) |
| Class 12 Practise by Chapter | [Screenshot](screenshots/class-12-chapters-en.png) | [Screenshot](screenshots/class-12-chapters-ta.png) |
