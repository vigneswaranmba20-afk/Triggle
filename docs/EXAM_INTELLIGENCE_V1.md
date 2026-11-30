# Exam Intelligence V1.0 — Official Public Examination Paper Library

**Organization:** VER labs  
**Product:** Samacheer Maths (`https://samacheermaths.in`)  
**Release:** V1.0 (2026-11-30)

## 1. Official Source Provenance

Primary official source portal:
- Tamil Nadu Directorate of Government Examinations (TNDGE) Question Bank: `https://apply1.tndge.org/dge-notification/questbank`
- Secondary reference portals checked: `https://www.dge.tn.gov.in/sslc.html`, `https://dge.tn.gov.in/hsc.html` (host older 2016–2019 archives; 2022–2026 papers are published on the primary Question Bank portal).

Every paper in V1.0 was audited directly from the original TNDGE PDF:
- Verified Part-III **Mathematics (Tamil & English Version)** header, subject code, maximum marks, duration, printed page count, and `- o O o -` ending marker.
- Excluded Business Mathematics (`9067`, `8367`, `7467`, `6667`, etc.), model examinations, and supplementary examinations.
- Extracted unmodified original vector pages into lightweight Mathematics-only PDFs (140–394 KB each) while also linking directly to the official TNDGE PDF with `#page=<start>`.

## 2. Verified Paper Inventory (2022–2026)

### Grade 10 — SSLC Public Examination (Publicly Accessible at `/site/exam-papers/`)
| Paper ID | Year | Session | Code | Marks | Duration | Printed Pages | Official PDF Range | Maths PDF Size |
|---|---|---|---|---|---|---|---|---|
| `tn-dge-g10-2026-mar-maths` | 2026 | March 2026 | 9212 | 100 | 3 Hours | 11 | pp. 77–87 / 173 | 143 KB |
| `tn-dge-g10-2025-mar-maths` | 2025 | March 2025 | 8512 | 100 | 3 Hours | 11 | pp. 83–93 / 178 | 204 KB |
| `tn-dge-g10-2024-mar-maths` | 2024 | March 2024 | 7722 | 100 | 3 Hours | 11 | pp. 17–27 / 113 | 140 KB |
| `tn-dge-g10-2023-mar-maths` | 2023 | March 2023 | 6822 | 100 | 3 Hours | 12 | pp. 17–28 / 52 | 223 KB |
| `tn-dge-g10-2022-may-maths` | 2022 | May 2022 | 6112 | 100 | 3 Hours | 11 | pp. 81–91 / 393 | 178 KB |

### Grade 12 — HSC Second Year (+2) Public Examination (Reviewer-Protected at `/site/g12-preview/exam-papers/`)
| Paper ID | Year | Session | Code | Marks | Duration | Printed Pages | Official PDF Range | Maths PDF Size |
|---|---|---|---|---|---|---|---|---|
| `tn-dge-g12-2026-mar-maths` | 2026 | March 2026 | 9012 | 90 | 3 Hours | 12 | pp. 82–93 / 432 | 390 KB |
| `tn-dge-g12-2025-mar-maths` | 2025 | March 2025 | 8312 | 90 | 3 Hours | 12 | pp. 81–92 / 448 | 296 KB |
| `tn-dge-g12-2024-mar-maths` | 2024 | March 2024 | 7412 | 90 | 3 Hours | 15 | pp. 90–104 / 491 | 377 KB |
| `tn-dge-g12-2023-mar-maths` | 2023 | March 2023 | 6612 | 90 | 3 Hours | 12 | pp. 17–28 / 366 | 300 KB |
| `tn-dge-g12-2022-may-maths` | 2022 | May 2022 | 5912 (Type A) | 90 | 3 Hours | 15 | pp. 85–99 / 2362 | 394 KB |

## 3. Access Control & Caching Architecture

- **Grade 10:** Publicly accessible at `https://samacheermaths.in/site/exam-papers/` (EN & TA).
- **Grade 12:** Preserves server-side Cloudflare Pages Worker authentication (`development/g12/cloudflare_worker.js`). Unauthenticated requests to `/site/g12-preview/exam-papers/*` return HTTP 401 with `Cache-Control: private, no-store`. Grade 12 PDFs and manifest are never copied into `site/exam-papers/` or Android bundles.
- **On-Demand PDF Loading:** PDFs are never precached in service workers (`site/service-worker.js`, `site/tools/student_service_worker.js`, or `g12-preview/sw.js`) and never bundled in the Android APK.

## 4. Future-Ready Schema (V1.1+ Roadmap)

Each paper record in `manifest.json` includes a reserved `intelligence` block (`status: "reserved_for_v1_1"`) with empty structured hooks for:
- Question-level identifiers (`questions[]`)
- Chapter and concept mapping (`chapterMappings[]`)
- Textbook exercise references (`textbookExerciseRefs[]`)
- Verified worked solutions (`workedSolutions[]`)
- Public examination year tags (`examYearTags[]`)
- Marks-based filtering (`marksFilterReady`)
- Chapter-wise examination frequency analysis (`chapterFrequencyAnalysis`)

No unverified solutions, inferred tags, or artificial frequency statistics are published in V1.0.
