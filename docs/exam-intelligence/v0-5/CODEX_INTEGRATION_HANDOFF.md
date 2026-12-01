# Codex Integration Handoff — Project Exam Intelligence V0.5

- **Organization:** VER labs · **Product:** Samacheer Maths (`https://samacheermaths.in`)
- **Isolated Branch:** `feat/exam-intelligence-v0-5` (branched from `main` at `16615d6`)
- **Scope:** Grade 10 Public Exam Intelligence (2024, 2025, 2026 — 138 sub-items) and isolated Mobile Review Preview only.
- **Zero Production Changes Made:** `site/`, `site/data/`, `android/`, Grade 9/10/11/12 curriculum, and existing student navigation are completely untouched.
- **Canonical Payload SHA-256:** `deebea58a31af7ee72977cb2309adf08ca53d49a2eb31cef96e539172e9cfe19`

---

## 1. Authoritative V0.5 Files to Consume

| File | Purpose |
|---|---|
| `docs/exam-intelligence/v0-5/canonical-exam-dataset-g10.json` | Single canonical review dataset (138 records) with V0.4 patches applied, distinct EN/TA math fields, honest question-wording status, diagrams, provenance, and SHA-256 hash. |
| `docs/exam-intelligence/v0-5/examguard-v0-3-verification-report.json` | Hash-locked TRACE ExamGuard V0.3 verification evidence tied to the exact canonical payload. |
| `docs/exam-intelligence/v0-5/patch-fingerprints.json` | Pre-patch SHA-256 fingerprints of live Grade 10 textbook items targeted by V0.4 patches; detects live textbook drift before patching. |
| `docs/exam-intelligence/v0-5/build_canonical_dataset.py` | Reproducible canonical dataset builder with strict step-array length checks and fingerprint drift detection. |
| `docs/exam-intelligence/v0-5/generate_v0_5_artifacts.py` | Emits the hash-locked canonical dataset JSON and verification report JSON. |
| `docs/exam-intelligence/v0-5/trace_examguard_v0_3.py` | Repaired verification engine fixing all 5 V0.4 failure classes (A–E). |
| `docs/exam-intelligence/v0-5/test_examguard_v0_3.py` | Automated regression suite (reproducing V0.4 failures A–E, verifying V0.3 fixes, generalized class mutations, valid equivalent-answer controls, and source-drift detection). |
| `docs/exam-intelligence/v0-5/preview/` | Isolated mobile review preview (`index.html`, `preview.css`, `preview.js`, `diagrams.js`, `serve_preview.py`). |
| `docs/exam-intelligence/v0-5/test_preview_browser.py` | Playwright browser verification across all 138 items (EN & TA) at 320, 360, 390, and 412 px widths. |

---

## 2. Patches to Integrate (Only After Gates Pass)

All patches originate in `docs/exam-intelligence/v0-4/exam-tamil-remediation-patches.json` and are already applied and hash-verified inside `canonical-exam-dataset-g10.json`:

1. **`reused_textbook_tamil_patches_29` (28 applied directly + 1 superseded by partial-scope patch `tn-g10-2026-q36`)**:
   - Merge into the corresponding Grade 10 records in `site/data/` via a dedicated Tamil parity PR.
   - Before merging, run `python3 docs/exam-intelligence/v0-5/build_canonical_dataset.py` to verify `patch-fingerprints.json` reports zero drift against `main`.
2. **`extra_answer_ta_patches` (4 items)**:
   - Merge dedicated Tamil `answer.ta` strings into `site/data/` (`c10-3-ex3-20-q12`, etc.).
3. **`partial_scope_exam_scoped_patches_3` (3 exam-scoped overrides — DO NOT overwrite full textbook exercises)**:
   - Wire into the future exam-question resolver so students opening these exam questions see **only** the requested exam scope:
     - `tn-g10-2025-q15` (`c10-1-ex1-1-q2`): **`A × B` only** (exclude `B × A`).
     - `tn-g10-2026-q30` (`c10-1-ex1-5-q8-i`): **subpart `(i)` only** (`f(x) = x − 1`, `g(x) = 3x + 1`, `h(x) = x²`).
     - `tn-g10-2026-q36` (`c10-5-ex5-4-q7`): **altitude through `A` only** (`2x + 5y + 6 = 0`; exclude altitude through `B`).

---

## 3. Mandatory Mapping & Product Rules

1. **Corrected Mapping Index (`docs/exam-intelligence/v0-4/exam-frequency-index-corrected.json`):**
   - `tn-g10-2026-q35` (`A(8,6), B(5,11), C(-5,12), D(-4,3)`, area `79 sq. units`) is `Example 5.6` (`Textbook worked-example origin`) and MUST NEVER be attributed to `c10-5-ex5-1-q5-ii`.
2. **Worked-Example Provenance Only:**
   - Keep `worked_example_provenance` as metadata/provenance only. Per `AGENTS.md` (2026-11-11 directive), **do not** restore a student-facing Worked Examples section.
3. **Honest Question Wording Policy:**
   - Never display `concept_ta` (a Tamil concept title) as `question_ta` (a translated question).
   - The 57 V0.3 answer-factory items currently have `question_en_status: "incomplete_descriptor_only"` and `question_ta_status: "incomplete_pending_verified_source"`.
4. **Grade 11/12 Policy:**
   - Keep student-facing Grade 11/12 frozen per `AGENTS.md`; Codex's Grade 12 work remains independent and untouched by this branch.

---

## 4. Remaining External Decisions & Release Gates (Blocking Production)

1. **Human Mathematics Teacher Sign-Off (`GEOMETRY_REVIEW_CHECKLIST.md` & `docs/exam-intelligence/v0-4/TEACHER_REVIEW_PACK.md`):**
   - Required for the **9 geometry review items** (6 authored + 3 reused), 6 compulsory 2/5-mark items, 3 partial-scope patches, 29 Tamil patches, and full Tamil semantic QA of all 57 authored solutions.
2. **DGE Tamil Nadu Permission / Compliance Decision (`docs/exam-intelligence/v0-4/exam-publication-compliance-plan.json`):**
   - Written permission from DGE Tamil Nadu for hosting/linking PDFs or reproducing verbatim exam question wording (resolving the 57 incomplete verbatim EN/TA question wordings), **or** owner approval to ship metadata-only / original-paraphrase mode.
3. **Hosting Decision for Review Preview:**
   - No approved password-protected preview hosting mechanism exists in this repository today (`noindex` alone is not access protection). Until an approved protected preview host is configured, reviewers run the local preview via:
     ```bash
     python3 docs/exam-intelligence/v0-5/preview/serve_preview.py --port 8765
     # Open http://127.0.0.1:8765/docs/exam-intelligence/v0-5/preview/
     ```
