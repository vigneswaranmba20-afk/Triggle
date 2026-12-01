# Project Exam Intelligence V0.1 — Discovery, Verification & Pilot Mapping Report

- **Organization:** VER labs
- **Product:** Samacheer Maths (`https://samacheermaths.in`)
- **Repository:** `vigneswaranmba20-afk/Triggle`
- **Branch:** `feat/exam-intelligence-v0-1`
- **Date:** 1 December 2026
- **Scope Status:** Isolated research and structured datasets under `docs/exam-intelligence/`. Zero changes to Grade 9/10/12 exercises, production UI, shared schemas, or deployment.

---

## 1. Executive Summary

All **6 target Tamil Nadu State Board regular public examination Mathematics question papers** (Class 10 and Class 12 for **2024, 2025, and 2026**) were discovered directly on the **official Directorate of Government Examinations (DGE), Tamil Nadu** portal (`https://apply1.tndge.org/dge-notification/questbank`) and independently verified via HTTP fetch and local PDF inspection.

Every official DGE Mathematics paper is published as a **bilingual (Tamil & English)** booklet inside the annual all-subject DGE compilation PDF. No regular target question papers are missing.

In addition, **9 secondary third-party records** (school mirrors and answer keys/marking schemes) were audited to distinguish official DGE valuation schemes from commercial/teacher keys and to document reliability risks.

For the **Grade 10 Question Intelligence Pilot**, the official **Class 10 (SSLC) March 2026 Mathematics Public Examination Paper (Code `9212`)** was extracted (all 44 questions / 46 sub-items across Parts I–IV) and **19 representative questions** across 7 chapters and all 4 parts were mapped against live Grade 10 Triggle curriculum IDs in `site/data/`.

---

## 2. Official Examination Papers Discovered & Verified (6 / 6)

All 6 official papers were downloaded into an isolated scratch workspace, verified with `pdfinfo`/`pdftotext` (and visual page rendering where mathematical symbols required checking), and **not** committed to GitHub to respect DGE copyright.

| Inventory ID | Grade | Year | Session | Paper Code | Language | Marks | Compilation Pages | Official DGE Source URL | Status |
|---|---|---|---|---|---|---:|---|---|---|
| `tn-g10-2024-mar-qp-dge` | 10 | 2024 | Mar/Apr 2024 (Regular) | `7722` | Bilingual (TA & EN) | 100 | pp. 17–27 (11 pp) | `https://tnegadge.s3.amazonaws.com/notification/questbank/1713432060.pdf` | Verified |
| `tn-g10-2025-mar-qp-dge` | 10 | 2025 | Mar/Apr 2025 (Regular) | `8512` | Bilingual (TA & EN) | 100 | pp. 83–93 (11 pp) | `https://tnegadge.s3.amazonaws.com/notification/questbank/2025_MAR_10_QUESTION_PAPER.pdf` | Verified |
| `tn-g10-2026-mar-qp-dge` | 10 | 2026 | Mar 2026 (Regular, 25 Mar) | `9212` | Bilingual (TA & EN) | 100 | pp. 77–87 (11 pp) | `https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/SSLC_2026_Q.pdf` | Verified (Pilot) |
| `tn-g12-2024-mar-qp-dge` | 12 | 2024 | Mar 2024 (Regular, 19 Mar) | `7412` (Type A) | Bilingual (TA & EN) | 90 | pp. 90–104 (15 pp) | `https://tnegadge.s3.amazonaws.com/notification/questbank/2200420242.pdf` | Verified |
| `tn-g12-2025-mar-qp-dge` | 12 | 2025 | Mar 2025 (Regular) | `8312` (Type A) | Bilingual (TA & EN) | 90 | pp. 81–92 (12 pp) | `https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/2025_MAR_12_QUESTION_PAPER.pdf` | Verified |
| `tn-g12-2026-mar-qp-dge` | 12 | 2026 | Mar 2026 (Regular, 17 Mar) | `9012` (Type M) | Bilingual (TA & EN) | 90 | pp. 82–93 (12 pp) | `https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/HSE2_2026_Q.pdf` | Verified |

---

## 3. Answer Keys, Marking Schemes & Missing Items

- **Official DGE portal hosting:** **0** answer keys or marking schemes are published directly on `dge.tn.gov.in` or `apply1.tndge.org`. DGE distributes official valuation marking schemes internally to evaluation camps.
- **Third-party mirrors of official DGE valuation keys (4 verified):**
  - Class 10 Mar/Apr 2025 — English Medium (`tn-g10-2025-mar-ak-em-kalvinesan`, 8 pp, verified DGE Chennai-6 header) & Tamil Medium (`tn-g10-2025-mar-ak-tm-kalvinesan`, 9 pp, verified DGE Chennai-6 header).
  - Class 12 Mar 2025 — English Medium (`tn-g12-2025-mar-ak-em-kalvinesan`, 8 pp, verified DGE Chennai-6 header) & Tamil Medium (`tn-g12-2025-mar-ak-tm-kalvinesan`, 8 pp, watermarked scan).
- **Missing / unverified official answer keys:**
  - **2026 (Class 10 & Class 12):** No independently verified official DGE marking scheme PDF located on public portals.
  - **2024 (Class 10 EM & Class 12 EM/TM):** No clean official DGE English Medium marking scheme verified; the Padasalai Class 10 2024 EM key (`tn-g10-2024-apr-ak-em-padasalai`) is a commercial Sura Books guide (excluded from ingestion), and the Kalvi Nesan Class 12 2024 EM link was mislabeled (see Section 5).
- **Supplementary exams (June/July sessions):** Not hosted on the DGE Question Bank index; regular March/April papers were prioritized per V0.1 scope.

---

## 4. Grade 10 Question Intelligence Pilot (`Code 9212` — March 2026)

Full details live in [`exam-question-mapping-pilot.json`](./exam-question-mapping-pilot.json).

- **Paper extracted:** Class 10 SSLC March 2026 Mathematics (`9212`), 44 numbered questions (46 sub-items including Part IV either/or choices), 100 marks.
- **Questions mapped to live Triggle curriculum:** **19 questions** across Parts I, II, III, and IV and Chapters 1, 2, 3, 4, 6, 7, and 8.
- **Classification breakdown:**
  - **Exact textbook question match:** **14** (`Q1, Q4, Q7, Q11, Q12, Q14, Q17, Q20, Q26, Q29, Q32, Q34, Q40, Q44(b)`)
  - **Mathematically equivalent question:** **0**
  - **Similar question pattern:** **3** (`Q37, Q42 [compulsory], Q43(b)`)
  - **Concept-level match:** **2** (`Q28 [compulsory], Q41`)
  - **No verified match:** **0**

**Key pedagogical insight:** In this pilot sample, **73.7% (14/19)** of mapped public exam questions are verbatim repetitions of Grade 10 Samacheer Kalvi textbook exercises already present in Triggle (`site/data/`). Three additional questions (`Q37, Q41, Q43(b)`) originate from textbook Worked Examples (which are intentionally excluded from student-facing Triggle menus per the 2026-11-11 product policy) and were classified strictly as *Similar question pattern* or *Concept-level match* against live exercises. Both compulsory questions (`Q28` and `Q42`) are creative/modified problems requiring transfer rather than rote memorization.

---

## 5. Source Reliability, Technical & Legal Concerns

1. **Mislabeled third-party PDF caught (`tn-g12-2024-mar-ak-em-kalvinesan-mislabeled`):** Kalvi Nesan's URL explicitly claims *12th Maths Public Exam Official Answer Key English Medium 2024*, but local PDF inspection proved the document header is **March/April 2023**. Automated year/code header validation is mandatory before ingesting any third-party file.
2. **DGE Copyright & Redistribution Policy (`https://dge.tn.gov.in/privacy_policy.html`):** DGE states that website contents *"may not be reproduced partially or fully, without due permission"* and requires prior permission for external hyperlinks. Accordingly, Triggle must **never host or redistribute raw DGE PDFs**; Exam Intelligence should store structured metadata, original analytical tags, and curriculum cross-references only.
3. **Legacy non-Unicode Tamil fonts & math glyph loss:** Official DGE PDFs encode Tamil text using legacy Bamini-class fonts (`pdftotext` outputs garbled ASCII) and drop or mangle math symbols (`∩` rendered as `1`, `°` as `8`, `||` as `??`, `|·|` as `?·?`). Visual page rendering (`pdftoppm`) is required for accurate extraction (e.g., Q29's `B ∩ C` was verified visually on page 84).
4. **TLS / certificate issues on official & school servers:** `www.dge.tn.gov.in` serves an incomplete TLS intermediate certificate chain in standard Linux trust stores (while `tnegadge.s3.*.amazonaws.com` and `apply1.tndge.org` work cleanly), and `psgsjhss.edu.in` had an expired TLS certificate as of 2026-12-01.
5. **Commercial publisher contamination:** Third-party portals mix official DGE valuation keys with commercial publisher keys (e.g., Sura Books on Padasalai). Commercial keys must be strictly excluded from ingestion.

---

## 6. Datasets Delivered

All files reside in `docs/exam-intelligence/`:

1. [`exam-source-inventory.json`](./exam-source-inventory.json) — Machine-readable inventory of 15 sources (6 official DGE papers + 9 audited third-party mirrors/keys) with provenance, verification status, SHA-256 prefixes, and redistribution constraints.
2. [`exam-source-inventory.csv`](./exam-source-inventory.csv) — Flat tabular export synchronized 1:1 with `exam-source-inventory.json`.
3. [`exam-question-mapping-pilot.json`](./exam-question-mapping-pilot.json) — Complete 44-question structural extraction of Class 10 March 2026 (`9212`) plus 19 evidence-backed curriculum mappings to live `site/data/` Triggle question IDs.
4. [`EXAM_INTELLIGENCE_V0_1_REPORT.md`](./EXAM_INTELLIGENCE_V0_1_REPORT.md) — This summary report.

---

## 7. Recommended Next Steps for Exam Intelligence V1.0

1. **Extend Grade 10 mapping across 2024, 2025, and 2026 (all 132 questions):** Build a 3-year frequency and chapter-weightage index (`exam-frequency-index-g10.json`) linking every live Triggle exercise ID to the exam years/marks in which it appeared (e.g., *"Asked in 2026 Public Exam · 5 Marks"* badge).
2. **Add an automated PDF-to-image verification pipeline:** For V1.0 extraction, render each DGE Maths page to PNG and verify math notation and Tamil text visually rather than relying on `pdftotext` alone, and require automated header-year/code checks on any secondary source.
3. **Create a "Compulsory / Creative Transfer" practice tag:** Flag high-value compulsory exam patterns (like `Q28` inscribed sphere in cube and `Q42` reciprocal-square roots) so Triggle can offer original, independently authored practice variations without copying copyrighted third-party guides.
4. **Formalize DGE attribution & non-redistribution guardrails:** Keep raw PDFs out of GitHub and production bundles; only surface original analytical metadata (year, mark weightage, chapter frequency, and links to Triggle's own exercises).
5. **Defer Grade 12 Exam Intelligence UI activation:** Respect the active Grade 9/10 public product policy (`AGENTS.md`); keep Grade 12 source metadata archived in `docs/exam-intelligence/` until Grades 11–12 are officially unfrozen against the future prescribed syllabus.
