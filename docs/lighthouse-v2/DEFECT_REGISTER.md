# Project Lighthouse V2.1 — Outstanding Defect & Advisory Register

- **Generated At:** 2026-11-29T05:08:43.548Z
- **Blocking Engineering Defects:** **0** (0 P0, 0 P1, 0 P2)
- **258-Page Validation Result:** **258/258 PASS**
- **Playwright Browser Verification (JS-Disabled, 320/390/412/1280px):** **40/40 pages PASS (160 viewport checks)**
- **Live PWA Deep-Link Click-Through:** **4/4 PASS**

## 1. Engineering Gaps Resolved in Lighthouse V2.1 (Mission 1)

| ID | Gap Resolved | Status | Verification Evidence |
|---|---|---|---|
| LH-RES-01 | Complete static dataTable rendering (all 44 items × 2 languages = 88 tables) | **RESOLVED** | 88/88 tables rendered with exact header/row counts, scope="col"/"row", captions, KaTeX numeric cells, and keyboard-focusable horizontal scroll containers. |
| LH-RES-02 | Accessible MCQ option rendering (all 127 structured MCQs = 508 options per language) | **RESOLVED** | 1,016/1,016 bilingual options rendered inside semantic <ol class="mcq-options"> lists without duplicate markers, plus preserved inline .g9-question-option formatting. |
| LH-RES-03 | Currency symbol (₹) and KaTeX metric warnings (16 raw warnings in c10-8-ex8-1-q5) | **RESOLVED** | 0 KaTeX strict errors, 0 strict warnings, 0 metric warnings across 11,480 KaTeX render calls while preserving authentic ₹ glyphs in HTML and MathML without mutating source data. |
| LH-RES-04 | Server-side inline SVG serialization for CoordinateFigures, DiagramGuard, and GeometryConstructions | **RESOLVED** | 310 figures per language (620 total) rendered with unique per-question SVG IDs and zero JS dependency. |

## 2. Outstanding Blocking Engineering Defects

> **None (0 blocking defects).** Every single one of the 258 bilingual static exercise pages passed all 11 static validation checks, zero KaTeX strict/metric warnings across 11,480 formula renders, and 100% of Playwright mobile/desktop/JS-off/PWA deep-link audits.

## 3. Non-Blocking Governance, Content & Performance Advisories

| ID | Category | Severity | Scope | Detail | Mitigation |
|---|---|---|---|---|---|
| LH-ADV-01 | Editorial Certification (Not an Engineering Defect) | Advisory / Release Governance | All 17 Grade 9 & 10 chapters (curriculum.js) | curriculum.js marks review.state="unreviewed" and terminology.ta="pending" across all 17 chapters. Runtime-record completeness is 100%, but independent teacher textbook certification is required before full-curriculum publication. | Controlled Wave 1 rollout (Top 20 priority exercises = 40 pages) with Teacher Editorial Review Checklist sign-off prior to removing noindex. |
| LH-ADV-02 | Source Data Bilingual Granularity (Data Untouched per Restriction) | Advisory / Content | 14 questions across 5 Tamil exercise pages | 14 runtime items store a single string-only answer containing English prose without a separate answerTa key (g9-ch1 Ex 1.3: 3, g10-ch3 Ex 3.6: 1, g10-ch3 Ex 3.11: 1, g10-ch3 Ex 3.12: 1, g10-ch3 Ex 3.13: 8). Per mandatory restriction ("Do not rewrite existing mathematics or Tamil content"), source data was left untouched and lang="en" attributes were applied where English prose appears in Tamil pages for screen-reader accuracy. | Tracked in Teacher Editorial Review Checklist for future content batches; does not break rendering or accessibility. |
| LH-ADV-03 | Payload Weight on Largest Multi-Part Exercises | Low / Performance Watch | 17 pages exceed 450 KB raw HTML (max 615.5 KB raw / 40.9 KB gzipped on ta/class-9/chapter-3-algebra/exercise-3-1/) | Long multi-part exercises with dense KaTeX HTML+MathML trees (e.g., Grade 9 Ex 3.1, Grade 10 Ex 3.1/3.2) reach 450–616 KB uncompressed HTML, though Cloudflare Brotli/gzip compresses them to 30–41 KB on the wire. | Monitor Core Web Vitals (LCP/INP/CLS) in Wave 1; gzipped transfer stays <= 41 KB with zero blocking JS. |
