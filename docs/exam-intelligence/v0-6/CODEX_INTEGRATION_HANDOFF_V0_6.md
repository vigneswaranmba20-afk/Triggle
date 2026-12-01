# Codex Integration Handoff — Project Exam Intelligence V0.6 (Grade 10)

- **Organization:** VER labs | **Product:** Samacheer Maths (`https://samacheermaths.in`)
- **Branch:** `feat/exam-intelligence-v0-6` (includes latest `main` Grade 12 commits + V0.1–V0.5 history)
- **Isolation Guarantee:** Zero edits to `site/`, `development/g12/`, Android Capacitor files, signing config, or existing website authentication. All V0.6 work lives strictly under `docs/exam-intelligence/v0-6/`.

---

## 1. Canonical V0.6 Artifacts & Tools

- `docs/exam-intelligence/v0-6/canonical-exam-dataset-g10-v0-6.json` — 138 canonical Grade 10 records with all 8 separated fields + per-record `record_fingerprint_sha256` (`canonical_payload_sha256`: `fc03d562ba339d1bc5301f11c86a309b55b67827fc9cb029ae7c4e8b2862e449`).
- `docs/exam-intelligence/v0-6/practice_paraphrases_57.py` + `incomplete-57-remediation-ledger.json` — 57 individually audited withheld-verbatim items with original Samacheer-register bilingual practice paraphrases (`is_verbatim_exam_question: false`).
- `docs/exam-intelligence/v0-6/tamil_parity_engine_v1.py` + `bilingual-audit-138.json` — 15-dimension deterministic bilingual audit (`pass: 46`, `needs_human_semantic_review: 35`, `needs_source_verification: 57`, `needs_correction: 0`).
- `docs/exam-intelligence/v0-6/trace_examguard_v0_4.py` + `examguard-v0-4-verification-report.json` + `test_examguard_v0_4.py` — Extended verification engine + 44 new mutations across 10 categories + 10 valid equivalent-answer controls.
- `docs/exam-intelligence/v0-6/geometry-review-pack-9.json` + `GEOMETRY_TEACHER_REVIEW_PACK_V0_6.md` — 9 geometry review items distinguishing illustrative theorem diagrams from exact proportioned constructions.
- `docs/exam-intelligence/v0-6/studio/` — Teacher Review Studio V1.0 (Bond-light mobile UI, dashboard, multi-filters, `localStorage` persistence, stale-approval invalidation, JSON/CSV export, local-only `serve_studio.py`).
- `docs/exam-intelligence/v0-6/exam-frequency-intelligence-g10.json` — Mission G 6-category mapping & historical frequency dataset (`tn-g10-2026-q35` purge enforced; worked examples kept strictly as provenance).
- `docs/exam-intelligence/v0-6/publication-compliance-inventory.json` + `SECURITY_ACCESS_ASSESSMENT.md` — 7-category compliance inventory, 3 owner publication options, and independent Cloudflare Worker deployment blueprint.

---

## 2. Proposed Production Patches (Hold Until Teacher Sign-Off & Owner Compliance Decision)

1. **Live Grade 10 Tamil Remediation Patches (`v0-4/exam-tamil-remediation-patches.json`):**
   - Apply `reused_textbook_tamil_patches_29` and `extra_answer_ta_patches` to `site/data/` Grade 10 files ONLY after human Tamil teacher sign-off, verifying `v0-5/patch-fingerprints.json` first to prevent drift.
2. **Three Partial-Scope Exam Overrides:**
   - `tn-g10-2025-q15` (`A × B` only), `tn-g10-2026-q30` (subpart `(i)` only), `tn-g10-2026-q36` (altitude through `A` only).
3. **Mapping Rules:**
   - Never attribute `tn-g10-2026-q35` to `c10-5-ex5-1-q5-ii`.
   - Never restore a student-facing Worked Examples section; keep worked-example references strictly as provenance metadata.
   - Never represent original practice-question paraphrases as verbatim DGE examination questions.
4. **Release Gates (Currently Blocked):**
   - Human mathematics & Tamil teacher approvals via Teacher Review Studio V1.0 JSON export (`0 / 138` approved).
   - Owner decision among Publication Options 1, 2, or 3 in `publication-compliance-inventory.json` (`0 / 138` cleared).
