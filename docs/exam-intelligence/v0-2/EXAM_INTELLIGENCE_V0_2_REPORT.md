# Project Exam Intelligence V0.2 — Historical Question Mapping & Intelligence Engine Report

- **Organization:** VER labs
- **Product:** Samacheer Maths (`https://samacheermaths.in`)
- **Repository:** `vigneswaranmba20-afk/Triggle`
- **Branch:** `feat/exam-intelligence-v0-2` (branched from `feat/exam-intelligence-v0-1`)
- **Date:** 1 December 2026
- **Scope Status:** Strictly isolated under `docs/exam-intelligence/v0-2/`. Zero modifications to Grade 9/10/11/12 exercises, production UI, shared schemas, TRACE MathGuard, or `main`.

---

## 1. Mission Overview & V0.1 Validation

Building on the preserved V0.1 deliverables under `docs/exam-intelligence/`, V0.2 independently validated all V0.1 findings and scaled Grade 10 historical examination intelligence from the 19-question pilot to **100% of all regular Grade 10 Mathematics public examinations for 2024, 2025, and 2026**.

- **Official papers processed:** **3 / 3** regular DGE Tamil Nadu SSLC Mathematics papers (`2024 Code 7722`, `2025 Code 8512`, `2026 Code 9212`), all bilingual (Tamil & English).
- **Expected vs. extracted counts:** **132 numbered questions** (44/year) + **6 Part IV internal-choice pairs** = **138 total sub-items** (46/year), 100% accounted for with zero omissions.
- **V0.1 pilot reassessment:** V0.2 introduces Category E (`Textbook worked-example origin`) and confirms that the V0.1 pilot (73.7% exact) was slightly higher than the full 3-year population exact-exercise rate (**59.4%**), because **29.0%** of full-paper questions originate from textbook Worked Examples (which are archived, not exposed as student-facing exercises per Triggle's 2026-11-11 policy).

---

## 2. Complete 3-Year Classification Summary (138 Sub-Items)

| Classification Category | 2024 (`7722`) | 2025 (`8512`) | 2026 (`9212`) | 3-Year Total | Share |
|---|---:|---:|---:|---:|---:|
| **A. Exact textbook exercise match** | 24 | 29 | 29 | **82** | 59.4% |
| **B. Mathematically equivalent question** | 0 | 0 | 0 | **0** | 0.0% |
| **C. Similar question pattern** | 2 | 1 | 1 | **4** | 2.9% |
| **D. Concept-level match** | 4 | 5 | 3 | **12** | 8.7% |
| **E. Textbook worked-example origin** | 16 | 11 | 13 | **40** | 29.0% |
| **F. No verified match** | 0 | 0 | 0 | **0** | 0.0% |
| **Total sub-items** | **46** | **46** | **46** | **138** | **100.0%** |

> **Historical observation only:** Across 2024–2026, **88.4% (122/138)** of sub-items originated verbatim from the Samacheer Kalvi textbook (82 Exercises + 40 Worked Examples). Historical patterns do not guarantee future exam content.

---

## 3. Chapter-Wise Historical Weightage (2024–2026 Combined)

Each paper awards **100 required attempt marks** out of **144 total available sub-item marks** (Part I: 14×1 = 14; Part II: 10 of 14 × 2 = 20 required / 28 available; Part III: 10 of 14 × 5 = 50 required / 70 available; Part IV: 2 either/or pairs × 8 = 16 required / 32 available sub-item marks).

| Chapter | Sub-Items (3 yrs) | Available Sub-Item Marks | Max Attemptable Marks (Choice-Adjusted) | Compulsory Subjective | Exact Exercise Matches | Worked-Example Origins | Similar / Concept |
|---|---:|---:|---:|---:|---:|---:|---:|
| **1. Relations & Functions** | 18 | 48 | 48 | 0 | 11 | 5 | 2 |
| **2. Numbers & Sequences** | 18 | 48 | 48 | **3** | 11 | 4 | 3 |
| **3. Algebra** | 25 | 98 | 74 | **2** | 17 | 6 | 2 |
| **4. Geometry** | 16 | 73 | 49 | 0 | 8 | 6 | 2 |
| **5. Coordinate Geometry** | 17 | 47 | 47 | 0 | 13 | 3 | 1 |
| **6. Trigonometry** | 9 | 24 | 24 | 0 | 4 | 4 | 1 |
| **7. Mensuration** | 17 | 46 | 46 | **1** | 8 | 7 | 2 |
| **8. Statistics & Probability** | 18 | 48 | 48 | 0 | 10 | 5 | 3 |
| **Total (3 years)** | **138** | **432** | **384** | **6** | **82** | **40** | **16** |

---

## 4. Compulsory Question Intelligence (Q28 & Q42 Across 2024–2026)

In addition to **42 compulsory Part I MCQs** (14/year), **6 compulsory subjective questions** appeared across 2024–2026 — and **5 of the 6** required creative/transfer application rather than rote repetition:

| Exam ID | Year | Q# | Marks | Chapter | Concept | Classification | Creative? | Practice IDs |
|---|---|---|---:|---|---|---|---|---|
| `tn-g10-2024-q28` | 2024 | 28 | 2 | Ch 2 | HCF of coprime integers (23, 12) | Concept-level match | Yes | `c10-2-ex2-2-q3` |
| `tn-g10-2024-q42` | 2024 | 42 | 5 | Ch 2 | Repunit GP sum `7+77+777+...` | Similar question pattern | No | `c10-2-ex2-8-q6-i`, `c10-2-ex2-8-q6-ii` |
| `tn-g10-2025-q28` | 2025 | 28 | 2 | Ch 2 | AP check on `√2, √8, √18, √32, √50, ...` | Concept-level match | Yes | `c10-2-ex2-5-q1-i` |
| `tn-g10-2025-q42` | 2025 | 42 | 5 | Ch 3 | Discriminant of `(x-1)²+(x-2)²+(x-3)²=0` | Concept-level match | Yes | `c10-3-ex3-13-q1-i`, `c10-3-ex3-13-q1-ii` |
| `tn-g10-2026-q28` | 2026 | 28 | 2 | Ch 7 | Volume ratio of cube to inscribed sphere (`6:π`) | Concept-level match | Yes | `c10-7-ex7-5-q13`, `c10-7-ex7-3-q6` |
| `tn-g10-2026-q42` | 2026 | 42 | 5 | Ch 3 | Quadratic with roots `1/α², 1/β²` from `2x²-3x+1=0` | Similar question pattern | Yes | `c10-3-ex3-14-q3-i`, `c10-3-ex3-14-q3-ii` |

---

## 5. Historical Frequency & Cross-Year Repetitions

- **Unique live Triggle Grade 10 IDs linked:** **134** (verified against all **884** live Grade 10 items loaded from `site/index.html`).
- **Unique Triggle IDs with exact appearances:** **86** (note: multi-part exercises like Ex 8.3 Q9(i)–(iv) and Ex 3.15 Q2(i)–(ii) map multiple Triggle sub-part IDs to one exam question; each exam appearance is strictly deduplicated per ID).
- **Exact live exercise repeated across years:** **`c10-8-ex8-2-q5`** (Ex 8.2 Q5, coefficient of variation of `24, 26, 33, 37, 29, 31`) appeared verbatim in **both 2024 Q40 and 2026 Q40** (5 marks each).
- **Worked-example origins repeated verbatim across 2024 & 2026:** Example 6.9 (`2024 Q23` & `2026 Q25`, 2 marks), Example 6.20 (`2024 Q37` & `2026 Q37`, 5 marks), and Example 4.31 (`2024 Q43(b)` & `2026 Q43(b)`, 8 marks).

---

## 6. Extraction Reliability, Answer Readiness & Copyright Safeguards

- **Tamil extraction discrepancies:** **138 / 138** items in official DGE PDFs use legacy non-Unicode Bamini-class fonts in the PDF text layer, making raw `pdftotext` Tamil unusable without visual rendering or legacy font conversion.
- **Mathematical symbol/layout discrepancies:** **47 / 138** items exhibit dropped radicals (`√` dropped in `2025 Q28`, `2024 Q23`, `2026 Q25`), garbled operators (`∩` as `1` in `2026 Q29`, `||` as `??`, `°` as `8`/`E`, `|·|` as `?·?`), split fractions/matrices, or diagram dependency (`2025 Q20`). Seven critical pages were visually rendered via `pdftoppm` and verified directly.
- **Answer readiness:** **82 / 138 (59.4%)** exam sub-items already have verified step-by-step solutions in live Samacheer Maths (`71 / 82` with Tamil question parity). **56 / 138** (40 worked-example origins + 16 similar/creative/theorem items) require future original solution authoring. Commercial publisher keys (Sura Books) and the mislabeled 2024→2023 Kalvi Nesan key remain strictly excluded.
- **Copyright & publication gate:** Per DGE TN Copyright Policy (`https://dge.tn.gov.in/privacy_policy.html`), raw PDFs are **not** committed and verbatim question booklets are **not** republished. Student-facing exam-paper publication remains **disabled** pending written DGE permission; analytical metadata (e.g., frequency badges on existing Triggle exercises) can be planned cleanly for V1.0.

---

## 7. Reproducible Execution & Quality Gates

Run the self-contained build and validation engine from the repository root:

```bash
python3 docs/exam-intelligence/v0-2/build_and_validate.py
```

- **Quality gates:** **14 / 14 PASSED** (`exam-mapping-validation-report.json`)
- **Negative tests:** **6 / 6 PASSED** (confirming `2025 Q2`, `2024 Q11`, `2025 Q43(a)`, `2026 Q42`, `2026 Q43(b)`, and `2024 Q42` are rejected as exact matches).

### Deliverables Created under `docs/exam-intelligence/v0-2/`
1. `exam-question-index-g10.json`
2. `exam-question-mappings-g10.json`
3. `exam-frequency-index-g10.json`
4. `exam-chapter-weightage-g10.json`
5. `exam-compulsory-questions-g10.json`
6. `exam-answer-readiness-g10.json`
7. `exam-source-validation.json`
8. `exam-mapping-validation-report.json`
9. `EXAM_INTELLIGENCE_V0_2_REPORT.md`
10. `build_and_validate.py`
