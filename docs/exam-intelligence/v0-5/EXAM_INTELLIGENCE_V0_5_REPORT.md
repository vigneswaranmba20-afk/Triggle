# Project Exam Intelligence V0.5 — Canonical Bilingual Answers, Verification Repairs & Mobile Review Preview

- **Organization:** VER labs
- **Product:** Samacheer Maths (`https://samacheermaths.in`)
- **Repository:** `vigneswaranmba20-afk/Triggle`
- **Branch:** `feat/exam-intelligence-v0-5` (created from current `main`, carrying forward V0.1–V0.4 without overwriting Grade 12 work)
- **Baseline V0.4 Commit:** `335a23a65577b906d5eb8e4b80584584dbd5a5d0` (`feat/exam-intelligence-v0-4`)
- **Scope Isolation:** Strictly isolated under `docs/exam-intelligence/v0-5/`. Zero modifications to `site/`, `development/g12/`, Android Capacitor files, or production navigation.

---

## 1. Canonical Dataset & Exact Item Counts

- **Canonical Dataset:** `docs/exam-intelligence/v0-5/canonical-exam-dataset-g10.json`
- **Verification Report:** `docs/exam-intelligence/v0-5/examguard-v0-3-verification-report.json`
- **Canonical Records SHA-256 (exact 138-item array verified & rendered in preview):**
  `deebea58a31af7ee72977cb2309adf08ca53d49a2eb31cef96e539172e9cfe19`

| Metric | Exact Count | Notes |
|---|---:|---|
| Total Grade 10 exam sub-items (2024, 2025, 2026) | **138** | 2024 (`7722`): 46 · 2025 (`8512`): 46 · 2026 (`9212`): 46 |
| Reused live textbook items (full scope) | **78** | Live `site/index.html` Grade 10 items + V0.4 Tamil patches (`28` direct + `2` extra `answer_ta`) |
| Reused live textbook items (partial-scope exam fixes) | **3** | `tn-g10-2025-q15` (`A × B` only), `tn-g10-2026-q30` (subpart `(i)` only), `tn-g10-2026-q36` (altitude through `A` only) |
| Newly authored V0.3 Answer Factory items | **57** | 41 worked-example origin + 12 concept-level + 4 similar pattern |
| Source textbook fingerprints locked (`patch-fingerprints.json`) | **85** | Upstream textbook changes trigger `PatchInvalidationError` |
| Step-array length mismatches | **0** | Checked explicitly before EN/TA pairing; no silent truncation |
| `tn-g10-2026-q35` attributed to `c10-5-ex5-1-q5-ii` | **0 (Purged)** | `referenced_triggle_ids: []`; `worked_example_provenance.worked_example_ref: "Example 5.6"` |
| Automated Math Verification (`TRACE ExamGuard V0.3`) | **129 passed / 9 needs geometry review / 0 failed** | All 9 geometry items require human proof/construction sign-off |
| Automated Language Checks (narrow scope) | **81 passed / 57 needs review (incomplete wording) / 0 failed** | 57 V0.3 items honestly marked incomplete wording (Tamil concept titles are NOT used as translated questions) |
| Human Editorial & Teacher Review | **0 / 138 approved (`pending`)** | No human approval fabricated |
| Publication Clearance | **0 / 138 cleared (`blocked`)** | Blocked pending human teacher sign-off and written DGE Tamil Nadu permission |

---

## 2. Five Demonstrated Verification Failures — Reproduction & Repair

All five failures were reproduced against V0.4 (`trace_examguard_v0_2.py`) on deep copies of records and repaired at the architectural level in **TRACE ExamGuard V0.3** (`trace_examguard_v0_3.py`, zero hardcoded rejection strings):

| Case | Exam Item | Demonstrated Corruption | V0.4 Result | V0.5 Result | Underlying Class Repaired |
|---|---|---|---|---|---|
| **A** | `tn-g10-2024-q31` | Change `final_answer_en` & `final_answer_ta` `52065 → 52064`, keep valid `final_answer_math` | Incorrectly passed | **Rejected** (`en_text` + `numeric_value_disagreement`) | Independent validation of every displayed answer representation + cross-field agreement |
| **B** | `tn-g10-2024-q31` | Change `final_answer_math` `52065 → 52064`, keep valid text answers | Incorrectly passed | **Rejected** (`en_math` + `numeric_value_disagreement`) | Independent validation of `final_answer_math_en` / `final_answer_math_ta` + cross-field agreement |
| **C** | `tn-g10-2026-q42` | Replace intermediate step `eq` & `math` with `S = 6` (correct `S = 5`), keep final equation | Incorrectly passed | **Rejected** (`quadratic_sum_binding_inconsistency`) | Safe exact-`Fraction` step arithmetic evaluator + cross-step & quadratic variable-binding consistency |
| **D** | `tn-g10-2025-q19` | Swap `AB` and `BA` matrices in `final_answer_ta` (same numeric entries) | Incorrectly passed | **Rejected** (`named_matrix_binding_mismatch`) | Structured named-matrix (`AB` vs `BA`), ordered-pair, and scalar variable-binding comparison |
| **E** | `tn-g10-2024-q31` | Replace `quick_solution_ta` & `understand_deeply_ta` with `"கூடுதல் = 999"` | Incorrectly passed | **Rejected** (`contradictory_assignment` + `unexplained_number`) | Mathematical consistency validation on Quick Solution & Understand Deeply (both EN and TA) |

### Regression & Control Suite (`test_examguard_v0_3.py` + V0.4 `test_examguard_mutations.py`)
- **12 / 12** `unittest` test cases passing (2.58 s):
  - V0.4 baseline reproduction of A–E
  - V0.5 rejections for A–E + 6 generalized failure-class mutations (false arithmetic equality, arbitrary `S = 9`, swapped ordered pairs `(0,1) → (1,0)`, corrupted `final_answer_math_ta`, corrupted `quick_solution_en`, within-step `eq_en` vs `math_en` disagreement)
  - 5 valid equivalent-answer controls (`52,065` ↔ `52065`, `9/2 cm` ↔ `4.5 cm` ↔ `\dfrac{9}{2}\text{ cm}`, `17/2` ↔ `8.5`, LaTeX `\begin{pmatrix}...\end{pmatrix}` ↔ `[[...]]`, `x^{2}` ↔ `x^2`)
  - V0.4 retained 24-mutation negative controls + 12 positive controls
  - Canonical dataset integrity, partial-scope enforcement, `2026 Q35` purge, and `PatchInvalidationError` source-drift test

---

## 3. Mobile Review Preview & Access Instructions

Because `<meta name="robots" content="noindex">` alone is not access protection and no public production route should expose unapproved exam answers, the preview is delivered as an **offline-capable local review preview** under `docs/exam-intelligence/v0-5/preview/`.

### Run Locally
From the repository root:
```bash
python3 docs/exam-intelligence/v0-5/preview/serve_preview.py --port 8765
```
Then open:
- All years / default: `http://127.0.0.1:8765/docs/exam-intelligence/v0-5/preview/`
- Focused 9 Geometry Review items: `http://127.0.0.1:8765/docs/exam-intelligence/v0-5/preview/#filter=geometry&lang=en`
- Direct deep-link example (Tamil): `http://127.0.0.1:8765/docs/exam-intelligence/v0-5/preview/#id=tn-g10-2024-q31&lang=ta&filter=2024`

### Browser Verification (`test_preview_browser.py`)
- Verified in headless Chromium via Playwright across **all 138 IDs** and **320, 360, 390, and 412 px** widths in both **English** and **Tamil**.
- Zero console errors, zero page errors, zero HTTP >= 400 responses, zero `.katex-error`, zero horizontal page overflow.
- Representative mobile screenshots (EN & TA across 320, 360, 390 px) saved in `docs/exam-intelligence/v0-5/screenshots/`.

---

## 4. Remaining Limitations & Separated Status Matrix

### Limitations
1. **Automated language checks are NOT full Tamil semantic validation.** They check structure, Unicode Tamil presence, numeric/unit/inequality/option-letter parity, named bindings, polarity reversals, and summary consistency. Human Tamil mathematics teacher review remains mandatory.
2. **57 V0.3 items lack verified verbatim question wording.** Per copyright safeguards and V0.5 policy, Tamil concept titles are never placed in `question_ta`; those fields are explicitly marked incomplete and flagged `needs_review_incomplete_question_wording`.
3. **9 geometry proofs/constructions require human teacher sign-off** (`GEOMETRY_REVIEW_CHECKLIST.md`).
4. **DGE Tamil Nadu written permission** is not yet obtained; no external messages were sent and no approval was fabricated.

### Status Separation
| Stage | Status |
|---|---|
| **Implemented** | Canonical 138-item dataset builder, SHA-256 patch-drift lock, TRACE ExamGuard V0.3, mobile review preview with offline KaTeX & 15 SVG diagrams, checklists, and Codex handoff (`docs/exam-intelligence/v0-5/`). |
| **Tested** | Python `unittest` suites (`test_examguard_v0_3.py` + V0.4 `test_examguard_mutations.py`) and Playwright mobile browser suite (`test_preview_browser.py`) across all 138 IDs & 320/360/390/412 px viewports. |
| **Available in Preview** | Local offline-capable mobile review preview (`docs/exam-intelligence/v0-5/preview/serve_preview.py`). |
| **Publicly Deployed** | **None (0 / 138).** Production `site/`, Android APK, and Grade 12 workspace are completely untouched. |

---

## 5. Reproducible Verification Commands

```bash
python3 docs/exam-intelligence/v0-5/generate_v0_5_artifacts.py
python3 docs/exam-intelligence/v0-5/trace_examguard_v0_3.py
python3 -m unittest docs/exam-intelligence/v0-5/test_examguard_v0_3.py docs/exam-intelligence/v0-4/test_examguard_mutations.py -v
python3 docs/exam-intelligence/v0-5/test_preview_browser.py
```
