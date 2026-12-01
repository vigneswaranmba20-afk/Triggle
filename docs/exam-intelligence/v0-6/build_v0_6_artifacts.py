#!/usr/bin/env python3
"""
Master V0.6 Artifact Generator — Project Exam Intelligence V0.6
Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)

Generates all 7 structured V0.6 datasets & audit ledgers deterministically:
  1. canonical-exam-dataset-g10-v0-6.json
  2. incomplete-57-remediation-ledger.json
  3. bilingual-audit-138.json
  4. examguard-v0-4-verification-report.json
  5. geometry-review-pack-9.json
  6. exam-frequency-intelligence-g10.json
  7. publication-compliance-inventory.json
"""

from collections import Counter, defaultdict
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import sys

REPO_ROOT = Path(__file__).resolve().parents[3]
V04_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-4"
V05_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-5"
V06_DIR = Path(__file__).resolve().parent

for d in (str(V05_DIR), str(V06_DIR)):
    if d not in sys.path:
        sys.path.insert(0, d)

import build_canonical_dataset as bcd  # noqa: E402
import practice_paraphrases_57 as pp57  # noqa: E402
import tamil_parity_engine_v1 as tpe  # noqa: E402
import trace_examguard_v0_4 as eg4  # noqa: E402

TNDGE_OFFICIAL_PORTAL = "https://apply1.tndge.org/dge-notification/questbank"

GEOMETRY_DIAGRAM_CLASS = {
    "tn-g10-2024-q34": ("illustrative_theorem_diagram", "Basic Proportionality Theorem (Thales Theorem)"),
    "tn-g10-2024-q43a": ("exact_scaled_construction", "Triangle construction (PQ = 4.5 cm, ∠R = 35°, median RG = 6 cm)"),
    "tn-g10-2024-q43b": ("exact_scaled_construction", "Pair of tangents to circle (d = 6 cm ⇒ r = 3 cm, OP = 8 cm, PA = PB ≈ 7.4 cm)"),
    "tn-g10-2025-q34": ("illustrative_theorem_diagram", "Internal Angle Bisector Theorem (AB/AC = BD/DC)"),
    "tn-g10-2025-q43a": ("exact_scaled_construction", "Triangle construction (BC = 8 cm, ∠A = 60°, angle bisector BD = 6 cm)"),
    "tn-g10-2025-q43b": ("exact_scaled_construction", "Pair of tangents to circle (r = 4 cm, OP = 11 cm, PA = PB ≈ 10.2 cm)"),
    "tn-g10-2026-q34": ("illustrative_theorem_diagram", "Concurrency of internal angle bisectors (Ceva's Theorem)"),
    "tn-g10-2026-q43a": ("exact_scaled_construction", "Similar triangle construction (scale factor 3/5 < 1, △P'QR' inside △PQR)"),
    "tn-g10-2026-q43b": ("exact_scaled_construction", "Pair of tangents to circle (d = 6 cm ⇒ r = 3 cm, OP = 8 cm, repeat of 2024 Q43b)"),
}


def _compute_sha256_obj(obj) -> str:
    encoded = json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


def _classify_v06_mapping(rec: dict) -> str:
    """Classify each record into Mission G's 6 strict relationship categories."""
    if rec.get("partial_scope_fix", {}).get("applied"):
        return "Partial textbook exercise match"
    cls = rec.get("classification", "")
    if cls == "Exact textbook exercise match":
        return "Exact textbook exercise match"
    if cls == "Textbook worked-example origin":
        return "Worked-example origin"
    if cls == "Concept-level match":
        return "Concept-level relationship"
    if cls == "Similar question pattern":
        return "Similar mathematical pattern"
    return "Unmapped"


def build_all():
    generated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    # 1. Start from reproducible V0.5 canonical records (with V0.5 source fingerprint drift check)
    v05_records, patch_audit, fingerprints = bcd.build_canonical_records(verify_fingerprints=True)
    v05_sha = bcd.compute_records_sha256(v05_records)

    geom_v04 = json.loads((V04_DIR / "exam-geometry-review.json").read_text())
    geom_detail_by_id = {}
    for g in geom_v04.get("v0_3_six_geometry_records", []):
        geom_detail_by_id[g["exam_question_id"]] = g
    for g in geom_v04.get("additional_reused_live_geometry_records", []):
        geom_detail_by_id[g["exam_question_id"]] = g

    compliance_v04 = json.loads((V04_DIR / "exam-publication-compliance-plan.json").read_text())

    v06_records = []
    remediation_57 = []

    for r in v05_records:
        eid = r["exam_question_id"]
        is_57_incomplete = r["source_type"] == "v0_3_answer_factory"
        v06_mapping_cls = _classify_v06_mapping(r)

        if is_57_incomplete:
            para = pp57.PRACTICE_PARAPHRASES_57[eid]
            original_wording = {
                "en": "",
                "ta": "",
                "en_status": "withheld_pending_dge_permission",
                "ta_status": "withheld_pending_dge_permission",
                "note": "Verbatim DGE public examination question wording is withheld pending written permission from DGE Tamil Nadu.",
            }
            verified_translation = {
                "status": "not_applicable_pending_verbatim_source",
                "text_ta": "",
                "source": None,
            }
            practice_paraphrase = {
                "en": para["en"],
                "ta": para["ta"],
                "is_verbatim_exam_question": False,
                "authoring_status": "original_bilingual_paraphrase_authored_v0_6",
                "review_status": "pending_owner_and_teacher_review",
                "note": "Independently written original practice-question paraphrase in Samacheer Kalvi textbook register — NEVER presented as verbatim DGE wording.",
            }
            pub_perm = {
                "status": "restricted_pending_dge_permission_or_paraphrase_mode",
                "cleared": False,
                "verbatim_wording_permitted": False,
                "original_solution_permitted_after_teacher_review": True,
                "original_paraphrase_permitted_after_owner_review": True,
                "blocker": "Written DGE Tamil Nadu permission required for verbatim exam wording; owner & teacher sign-off required before any release.",
            }
        else:
            is_patched = bool(r.get("patches_applied"))
            original_wording = {
                "en": r["question_en"],
                "ta": r["question_ta"],
                "en_status": r["question_en_status"],
                "ta_status": r["question_ta_status"],
                "note": "Sourced from live Samacheer Kalvi Grade 10 textbook item" + (" with V0.4 isolated patch." if is_patched else "."),
            }
            verified_translation = {
                "status": "patched_v0_4_pending_human_review" if is_patched else "verified_live_textbook_source",
                "text_ta": r["question_ta"],
                "source": r["referenced_triggle_ids"],
            }
            practice_paraphrase = None
            pub_perm = {
                "status": "pending_teacher_review_and_dge_mapping_decision",
                "cleared": False,
                "verbatim_wording_permitted": False,
                "textbook_exercise_reuse_permitted": True,
                "blocker": "Human teacher review pending; exam-year badge/mapping release pending owner compliance decision.",
            }

        source_ref = {
            "examination_year": r["examination_year"],
            "paper_code": r["paper_code"],
            "part": r["part"],
            "question_number": r["question_number"],
            "source_pdf_page": r["source_pdf_page"],
            "official_portal_url": TNDGE_OFFICIAL_PORTAL,
            "mapping_classification_v0_6": v06_mapping_cls,
            "referenced_triggle_ids": r["referenced_triggle_ids"],
            "worked_example_provenance": r["worked_example_provenance"],
        }

        # Enrich geometry_review with diagram_type (illustrative vs exact construction)
        geom_rev = dict(r["geometry_review"])
        if geom_rev.get("required"):
            dtype, topic_label = GEOMETRY_DIAGRAM_CLASS[eid]
            geom_rev["diagram_type"] = dtype
            geom_rev["diagram_type_label_en"] = (
                "Illustrative Theorem Diagram (not to compass scale)"
                if dtype == "illustrative_theorem_diagram"
                else "Exact Proportioned Construction Diagram"
            )
            geom_rev["diagram_type_label_ta"] = (
                "தேற்ற விளக்கப் படம் (அளவீட்டு வரைபடம் அல்ல)"
                if dtype == "illustrative_theorem_diagram"
                else "துல்லிய விகித அமைப்பு வரைபடம்"
            )
            geom_rev["theorem_or_construction"] = topic_label

        rec_v06 = dict(r)
        rec_v06["mapping_classification_v0_6"] = v06_mapping_cls
        rec_v06["original_question_wording"] = original_wording
        rec_v06["verified_translation"] = verified_translation
        rec_v06["practice_question_paraphrase"] = practice_paraphrase
        rec_v06["source_reference"] = source_ref
        rec_v06["geometry_review"] = geom_rev
        rec_v06["publication_permission"] = pub_perm
        rec_v06["human_review_status"] = {
            "math_approved": False,
            "tamil_approved": False,
            "geometry_approved": False if geom_rev.get("required") else None,
            "overall": "pending",
        }
        # Compute deterministic per-record SHA-256 fingerprint for stale-approval invalidation
        rec_v06["record_fingerprint_sha256"] = eg4.compute_record_fingerprint(rec_v06)
        v06_records.append(rec_v06)

    # 2. Run TRACE ExamGuard V0.4 & Tamil Parity Engine V1.0 on all 138 V0.6 records
    eg4_by_id = eg4.verify_v06_dataset(v06_records)
    bilingual_by_id = {
        rec["exam_question_id"]: tpe.audit_bilingual_record(rec, eg4_by_id[rec["exam_question_id"]])
        for rec in v06_records
    }

    # Attach separated verification summaries into each record (outside core fingerprint)
    for rec in v06_records:
        eid = rec["exam_question_id"]
        rec["mathematical_verification"] = {
            "engine": "TRACE ExamGuard V0.4",
            "status": eg4_by_id[eid]["automated_math_status"],
            "passed": eg4_by_id[eid]["automated_math_passed"],
            "requires_human_geometry_review": eg4_by_id[eid]["requires_human_geometry_review"],
            "errors": eg4_by_id[eid]["math_errors"],
        }
        rec["tamil_semantic_verification"] = {
            "engine": "Tamil Parity Engine V1.0",
            "audit_status": bilingual_by_id[eid]["audit_status"],
            "automated_parity_passed": bilingual_by_id[eid]["automated_parity_passed"],
            "dimensions_passed": f"{bilingual_by_id[eid]['dimensions_passed_count']}/{bilingual_by_id[eid]['dimensions_total']}",
            "unresolved_issues": bilingual_by_id[eid]["unresolved_issues"],
            "automated_check_is_human_approval": False,
        }

        if rec["source_type"] == "v0_3_answer_factory":
            remediation_57.append({
                "exam_question_id": eid,
                "examination_year": rec["examination_year"],
                "question_number": rec["question_number"],
                "marks": rec["marks"],
                "chapter": rec["chapter"],
                "chapter_name_en": rec["chapter_name_en"],
                "mathematical_topic_en": rec["concept_en"],
                "mathematical_topic_ta": rec["concept_ta"],
                "mapping_classification_v0_6": rec["mapping_classification_v0_6"],
                "source_reference": rec["source_reference"],
                "original_question_wording": rec["original_question_wording"],
                "verified_translation": rec["verified_translation"],
                "practice_question_paraphrase": rec["practice_question_paraphrase"],
                "worked_solution_validated": eg4_by_id[eid]["automated_math_passed"],
                "quick_and_deeply_validated": not any(
                    "quick_solution" in e or "understand_deeply" in e
                    for e in (eg4_by_id[eid]["math_errors"] + eg4_by_id[eid]["language_errors"])
                ),
                "mathematical_verification": rec["mathematical_verification"],
                "tamil_semantic_verification": rec["tamil_semantic_verification"],
                "publication_permission": rec["publication_permission"],
                "human_review_status": rec["human_review_status"],
                "remediation_outcome": "original_bilingual_practice_paraphrase_authored_verbatim_withheld_pending_dge",
                "record_fingerprint_sha256": rec["record_fingerprint_sha256"],
            })

    assert len(remediation_57) == 57, f"Expected 57 remediation items, got {len(remediation_57)}"

    v06_records_sha = _compute_sha256_obj(v06_records)

    # Summary counts
    math_pass = sum(1 for v in eg4_by_id.values() if v["automated_math_status"] == "passed")
    math_geom = sum(1 for v in eg4_by_id.values() if v["automated_math_status"] == "needs_human_geometry_review")
    math_fail = sum(1 for v in eg4_by_id.values() if v["automated_math_status"] == "failed")

    bi_counts = Counter(b["audit_status"] for b in bilingual_by_id.values())
    auto_lang_passed = sum(1 for b in bilingual_by_id.values() if b["automated_parity_passed"])
    mapping_counts = Counter(r["mapping_classification_v0_6"] for r in v06_records)

    assert math_fail == 0, f"Unexpected V0.4 math failures: {[k for k, v in eg4_by_id.items() if v['automated_math_status'] == 'failed']}"
    assert bi_counts["needs_correction"] == 0, f"Unexpected bilingual defects: {[k for k, v in bilingual_by_id.items() if v['audit_status'] == 'needs_correction']}"

    summary = {
        "total_items": len(v06_records),
        "v0_5_baseline_records_sha256": v05_sha,
        "v0_6_canonical_records_sha256": v06_records_sha,
        "by_mapping_classification_v0_6": dict(sorted(mapping_counts.items())),
        "automated_math_checks": {
            "passed": math_pass,
            "needs_human_geometry_review": math_geom,
            "failed": math_fail,
        },
        "tamil_parity_engine_v1": {
            "automated_parity_passed_all_15_dims": auto_lang_passed,
            "pass": bi_counts.get("pass", 0),
            "needs_correction": bi_counts.get("needs_correction", 0),
            "needs_source_verification": bi_counts.get("needs_source_verification", 0),
            "needs_human_semantic_review": bi_counts.get("needs_human_semantic_review", 0),
            "automated_check_is_human_approval": False,
        },
        "incomplete_verbatim_wording_items": 57,
        "original_bilingual_practice_paraphrases_authored": 57,
        "geometry_review_items_pending": math_geom,
        "human_teacher_approvals": 0,
        "publication_cleared_items": 0,
        "publicly_deployed_new_answers": 0,
    }

    # --- Write Deliverable 1: Canonical V0.6 Dataset ---
    ds_payload = {
        "schema_version": "0.6.0",
        "project": "Project Exam Intelligence V0.6",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": generated_at,
        "canonical_payload_sha256": v06_records_sha,
        "v0_5_baseline_sha256": v05_sha,
        "summary": summary,
        "patch_audit": patch_audit,
        "records": v06_records,
        "verification_by_id": eg4_by_id,
        "bilingual_audit_by_id": bilingual_by_id,
    }
    (V06_DIR / "canonical-exam-dataset-g10-v0-6.json").write_text(
        json.dumps(ds_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    # --- Write Deliverable 2: 57-Item Remediation Ledger ---
    rem_payload = {
        "schema_version": "0.6.0",
        "project": "Project Exam Intelligence V0.6 — Mission A (57-Item Wording & Source Remediation Ledger)",
        "generated_at": generated_at,
        "canonical_payload_sha256": v06_records_sha,
        "summary": {
            "total_incomplete_records_audited": 57,
            "verbatim_dge_wording_withheld_pending_permission": 57,
            "original_bilingual_practice_paraphrases_authored": 57,
            "worked_solutions_computationally_verified": sum(1 for x in remediation_57 if x["worked_solution_validated"]),
            "quick_and_deeply_validated": sum(1 for x in remediation_57 if x["quick_and_deeply_validated"]),
            "human_approved": 0,
            "publication_cleared": 0,
        },
        "policy": "Original practice-question paraphrases are NEVER labeled as verbatim DGE public examination questions.",
        "records": remediation_57,
    }
    (V06_DIR / "incomplete-57-remediation-ledger.json").write_text(
        json.dumps(rem_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    # --- Write Deliverable 3: 138-Item Bilingual Audit ---
    bi_payload = {
        "schema_version": "0.6.0",
        "project": "Project Exam Intelligence V0.6 — Mission B (Tamil Parity Engine V1.0 — 138-Item Bilingual Audit)",
        "generated_at": generated_at,
        "canonical_payload_sha256": v06_records_sha,
        "disclaimer": "Automated deterministic checks across 15 linguistic/mathematical dimensions. Automated checks are NEVER human Tamil teacher approval.",
        "summary": summary["tamil_parity_engine_v1"],
        "records": list(bilingual_by_id.values()),
    }
    (V06_DIR / "bilingual-audit-138.json").write_text(
        json.dumps(bi_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    # --- Write Deliverable 4 Evidence: TRACE ExamGuard V0.4 Report ---
    eg4_payload = {
        "schema_version": "0.6.0",
        "project": "Project Exam Intelligence V0.6 — TRACE ExamGuard V0.4 Verification Report",
        "generated_at": generated_at,
        "canonical_dataset_path": "docs/exam-intelligence/v0-6/canonical-exam-dataset-g10-v0-6.json",
        "canonical_records_sha256": v06_records_sha,
        "summary": summary,
        "verification_by_id": eg4_by_id,
    }
    (V06_DIR / "examguard-v0-4-verification-report.json").write_text(
        json.dumps(eg4_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    # --- Write Deliverable 6: Nine-Item Geometry Review Pack ---
    geom_items = []
    for rec in v06_records:
        if not rec["geometry_review"]["required"]:
            continue
        eid = rec["exam_question_id"]
        gdet = geom_detail_by_id.get(eid, {})
        geom_items.append({
            "exam_question_id": eid,
            "examination_year": rec["examination_year"],
            "question_number": rec["question_number"],
            "marks": rec["marks"],
            "source_status": rec["source_type"],
            "mapping_classification_v0_6": rec["mapping_classification_v0_6"],
            "referenced_triggle_ids": rec["referenced_triggle_ids"],
            "theorem_or_construction": rec["geometry_review"]["theorem_or_construction"],
            "diagram_type": rec["geometry_review"]["diagram_type"],
            "diagram_type_label_en": rec["geometry_review"]["diagram_type_label_en"],
            "diagram_type_label_ta": rec["geometry_review"]["diagram_type_label_ta"],
            "question_en": rec["question_en"] or (rec["practice_question_paraphrase"] or {}).get("en", ""),
            "question_ta": rec["question_ta"] or (rec["practice_question_paraphrase"] or {}).get("ta", ""),
            "is_verbatim_question": rec["source_type"] != "v0_3_answer_factory",
            "steps_count": len(rec["steps"]),
            "verification_calculations": rec["geometry_review"].get("measurements_verified"),
            "teacher_review_checklist": gdet.get("teacher_review_questions") or rec["geometry_review"].get("teacher_review_questions", []),
            "automated_math_status": "needs_human_geometry_review",
            "human_teacher_approval": False,
            "record_fingerprint_sha256": rec["record_fingerprint_sha256"],
        })
    assert len(geom_items) == 9, f"Expected 9 geometry items, got {len(geom_items)}"
    (V06_DIR / "geometry-review-pack-9.json").write_text(
        json.dumps({
            "schema_version": "0.6.0",
            "project": "Project Exam Intelligence V0.6 — Mission D (Nine-Item Geometry Teacher Review Pack)",
            "generated_at": generated_at,
            "canonical_payload_sha256": v06_records_sha,
            "policy": "Computational checks verify measurements and proportions only; human mathematics teacher approval is mandatory for all 9 items.",
            "counts": {
                "total_geometry_items": 9,
                "illustrative_theorem_diagrams": sum(1 for g in geom_items if g["diagram_type"] == "illustrative_theorem_diagram"),
                "exact_scaled_constructions": sum(1 for g in geom_items if g["diagram_type"] == "exact_scaled_construction"),
                "human_approved": 0,
            },
            "items": geom_items,
        }, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    # --- Write Deliverable 8: Examination Frequency Intelligence (Mission G) ---
    by_chapter = defaultdict(lambda: {"total_items": 0, "total_marks": 0, "by_year": Counter(), "by_marks": Counter(), "classifications": Counter()})
    by_marks_global = Counter()
    tid_to_exams = defaultdict(list)
    we_to_exams = defaultdict(list)
    concept_to_exams = defaultdict(list)

    for rec in v06_records:
        ch = rec["chapter"]
        yr = str(rec["examination_year"])
        m = rec["marks"]
        cls6 = rec["mapping_classification_v0_6"]

        by_chapter[ch]["chapter"] = ch
        by_chapter[ch]["chapter_name_en"] = rec["chapter_name_en"]
        by_chapter[ch]["chapter_name_ta"] = rec["chapter_name_ta"]
        by_chapter[ch]["total_items"] += 1
        by_chapter[ch]["total_marks"] += m
        by_chapter[ch]["by_year"][yr] += 1
        by_chapter[ch]["by_marks"][str(m)] += 1
        by_chapter[ch]["classifications"][cls6] += 1
        by_marks_global[str(m)] += 1

        if cls6 in ("Exact textbook exercise match", "Partial textbook exercise match"):
            for tid in rec["referenced_triggle_ids"]:
                tid_to_exams[tid].append({
                    "exam_question_id": rec["exam_question_id"],
                    "year": rec["examination_year"],
                    "question_number": rec["question_number"],
                    "marks": m,
                    "relationship": cls6,
                })

        we = (rec.get("worked_example_provenance") or {}).get("worked_example_ref")
        if we:
            we_to_exams[we].append(rec["exam_question_id"])

        concept_key = (rec["chapter"], rec.get("concept_en") or rec["chapter_name_en"])
        concept_to_exams[concept_key].append(rec["exam_question_id"])

    # Hard guard: 2026 Q35 must NEVER appear under c10-5-ex5-1-q5-ii
    assert not any(
        x["exam_question_id"] == "tn-g10-2026-q35"
        for x in tid_to_exams.get("c10-5-ex5-1-q5-ii", [])
    ), "2026 Q35 leaked into c10-5-ex5-1-q5-ii frequency index!"

    exact_repeats = {tid: exs for tid, exs in sorted(tid_to_exams.items()) if len(exs) > 1}
    we_repeats = {we: eids for we, eids in sorted(we_to_exams.items()) if len(eids) > 1}
    repeated_concepts = [
        {"chapter": ch, "concept": cname, "count": len(eids), "exam_question_ids": eids}
        for (ch, cname), eids in sorted(concept_to_exams.items(), key=lambda kv: (-len(kv[1]), kv[0][0]))
        if len(eids) >= 2
    ]

    freq_payload = {
        "schema_version": "0.6.0",
        "project": "Project Exam Intelligence V0.6 — Mission G (Examination Frequency Intelligence 2024–2026)",
        "generated_at": generated_at,
        "canonical_payload_sha256": v06_records_sha,
        "disclaimer": "Historical examination frequency analysis (2024–2026) only. Never advertise historical patterns as guaranteed future examination questions.",
        "worked_example_policy": "Worked-example references are preserved strictly as provenance metadata; no student-facing Worked Examples section is restored.",
        "tn_g10_2026_q35_purge_verified": True,
        "relationship_classification_counts": dict(sorted(mapping_counts.items())),
        "marks_distribution_2024_2026": dict(sorted(by_marks_global.items(), key=lambda kv: int(kv[0]))),
        "chapter_wise_frequency": [
            {
                "chapter": d["chapter"],
                "chapter_name_en": d["chapter_name_en"],
                "chapter_name_ta": d["chapter_name_ta"],
                "total_items": d["total_items"],
                "total_marks": d["total_marks"],
                "by_year": dict(sorted(d["by_year"].items())),
                "by_marks": dict(sorted(d["by_marks"].items(), key=lambda kv: int(kv[0]))),
                "classifications": dict(sorted(d["classifications"].items())),
            }
            for _, d in sorted(by_chapter.items())
        ],
        "exact_textbook_exercise_repeats": exact_repeats,
        "worked_example_origin_repeats_provenance_only": we_repeats,
        "repeated_concepts_across_2024_2026": repeated_concepts[:25],
        "verified_textbook_exercise_references_count": len(tid_to_exams),
        "verified_textbook_exercise_references": dict(sorted(tid_to_exams.items())),
    }
    (V06_DIR / "exam-frequency-intelligence-g10.json").write_text(
        json.dumps(freq_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    # --- Write Deliverable 9: Publication Compliance Inventory (Mission H) ---
    comp_payload = {
        "schema_version": "0.6.0",
        "project": "Project Exam Intelligence V0.6 — Mission H (Publication Compliance Inventory)",
        "generated_at": generated_at,
        "canonical_payload_sha256": v06_records_sha,
        "dge_permission_obtained": False,
        "external_messages_sent": False,
        "inventory_categories": {
            "1_material_cleared_for_publication": {
                "count": 0,
                "items": [],
                "note": "Zero new V0.6 exam answer records are cleared for public deployment pending human teacher sign-off and owner compliance decision.",
            },
            "2_material_requiring_permission": {
                "count": 10,
                "items": [
                    "5 publicly hosted Grade 10 official DGE PDFs in site/exam-papers/pdfs/tn-g10-2022..2026-mar-maths.pdf",
                    "5 reviewer-protected Grade 12 official DGE PDFs in development/g12/exam-papers/pdfs/tn-g12-2022..2026-mar-maths.pdf",
                ],
                "authority": "Directorate of Government Examinations (DGE), Tamil Nadu",
                "draft_letter_path": "docs/exam-intelligence/v0-4/DGE_PERMISSION_REQUEST_DRAFT.md",
            },
            "3_authorised_external_references": {
                "count": 1,
                "items": [TNDGE_OFFICIAL_PORTAL],
                "note": "Publicly linked official TNDGE portal reference; direct deep-linking/embedding policy should still be confirmed with DGE.",
            },
            "4_original_educational_explanations": {
                "count": 138,
                "items": "All 138 Quick Solutions, Understand Deeply boxes, step-by-step derivations, and 15 original SVG diagrams authored by VER labs.",
                "status": "Original VER labs authorship; pending human mathematics & Tamil teacher editorial sign-off.",
            },
            "5_original_practice_questions": {
                "count": 57,
                "items": "57 independently authored bilingual practice-question paraphrases in practice_paraphrases_57.py (explicitly marked is_verbatim_exam_question: false).",
                "status": "Pending owner legal/editorial decision and teacher sign-off.",
            },
            "6_restricted_examination_wording": {
                "count": 57,
                "items": "Verbatim DGE public examination wording for the 57 non-exercise items — intentionally withheld from canonical V0.6 dataset.",
            },
            "7_unverified_source_material": {
                "count": 0,
                "items": [],
                "note": "All 138 items have verified paper codes, printed page numbers, and source provenance; 0 fabricated sources.",
            },
        },
        "owner_publication_options": [
            {
                "option_id": "option_1_full_dge_permission",
                "title": "Obtain Written DGE Tamil Nadu Permission (Full Official Archive + Solutions)",
                "limitations": "External approval timeline depends on DGE Tamil Nadu.",
                "required_evidence": [
                    "Signed written permission from DGE Tamil Nadu (draft ready in v0-4/DGE_PERMISSION_REQUEST_DRAFT.md)",
                    "Signed human teacher approvals for all 138 items (including all 9 geometry items)",
                ],
            },
            {
                "option_id": "option_2_metadata_plus_original_practice_paraphrases",
                "title": "Metadata-Only Official Reference + Original Practice-Question Paraphrases",
                "limitations": "Does not display verbatim DGE question booklets or locally hosted DGE PDFs; clearly labels practice items as original Samacheer Maths practice questions inspired by exam concepts.",
                "required_evidence": [
                    "Owner legal/product sign-off on metadata-only compliance mode",
                    "Signed human teacher approvals for all 138 bilingual solutions and 57 practice paraphrases",
                    "Removal/disabling of local DGE PDF downloads per v0-4/exam-publication-compliance-plan.json",
                ],
            },
            {
                "option_id": "option_3_exact_textbook_matches_only",
                "title": "Phased Release — 78 Exact + 3 Partial-Scope Textbook Matches Only",
                "limitations": "Covers 81/138 exam sub-items via existing Grade 10 textbook exercises with year tags; omits the 57 worked-example/concept items until Options 1 or 2 are approved.",
                "required_evidence": [
                    "Human teacher sign-off on the 29 V0.4 Tamil patches, 3 partial-scope fixes, and 3 reused geometry items",
                    "Owner sign-off on exam-year metadata tagging",
                ],
            },
        ],
        "v0_4_compliance_plan_ref": compliance_v04.get("schema_version"),
    }
    (V06_DIR / "publication-compliance-inventory.json").write_text(
        json.dumps(comp_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    print("Project Exam Intelligence V0.6 — Generated all 7 structured artifacts:")
    print(f"  V0.5 baseline SHA-256:    {v05_sha}")
    print(f"  V0.6 canonical SHA-256:   {v06_records_sha}")
    print(f"  Automated Math (V0.4):    passed={math_pass}, geometry_review={math_geom}, failed={math_fail}")
    print(f"  Tamil Parity (V1.0):      {dict(bi_counts)} (automated_parity_passed={auto_lang_passed}/138)")
    print(f"  57-Item Remediation:      57/57 audited, 57 original bilingual practice paraphrases authored")
    print(f"  Mapping Classifications:  {dict(sorted(mapping_counts.items()))}")
    print(f"  Human Approvals:          0/138 | Publication Cleared: 0/138")


if __name__ == "__main__":
    build_all()
