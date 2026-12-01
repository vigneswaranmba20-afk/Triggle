#!/usr/bin/env python3
"""
Generate Canonical V0.5 Dataset & Verification Report
Project Exam Intelligence V0.5 | VER labs | Samacheer Maths

Produces:
  - docs/exam-intelligence/v0-5/canonical-exam-dataset-g10.json
  - docs/exam-intelligence/v0-5/examguard-v0-3-verification-report.json

Both files record the EXACT deterministic SHA-256 hash (`canonical_payload_sha256`)
of the 138 canonical records array consumed directly by the mobile review preview.
"""

from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import sys

V05_DIR = Path(__file__).resolve().parent
if str(V05_DIR) not in sys.path:
    sys.path.insert(0, str(V05_DIR))

import build_canonical_dataset as bcd  # noqa: E402
import trace_examguard_v0_3 as eg_v05  # noqa: E402


def main():
    records, patch_audit, fingerprints = bcd.build_canonical_records(verify_fingerprints=True)
    payload_sha256 = bcd.compute_records_sha256(records)
    verification_by_id = eg_v05.verify_canonical_dataset(records)

    years_count = {}
    source_type_count = {}
    classification_count = {}
    for r in records:
        y = str(r["examination_year"])
        years_count[y] = years_count.get(y, 0) + 1
        st = r["source_type"]
        source_type_count[st] = source_type_count.get(st, 0) + 1
        cl = r["classification"]
        classification_count[cl] = classification_count.get(cl, 0) + 1

    math_passed = sum(1 for v in verification_by_id.values() if v["automated_math_status"] == "passed")
    math_geom_review = sum(1 for v in verification_by_id.values() if v["automated_math_status"] == "needs_human_geometry_review")
    math_failed = sum(1 for v in verification_by_id.values() if v["automated_math_status"] == "failed")

    lang_passed = sum(1 for v in verification_by_id.values() if v["automated_language_check_status"] == "passed_automated_checks")
    lang_incomplete_q = sum(1 for v in verification_by_id.values() if v["automated_language_check_status"] == "needs_review_incomplete_question_wording")
    lang_failed = sum(1 for v in verification_by_id.values() if v["automated_language_check_status"] == "failed")

    geom_ids = [r["exam_question_id"] for r in records if r["geometry_review"]["required"]]
    assert len(geom_ids) == 9, f"Expected 9 geometry review items, got {len(geom_ids)}"
    assert math_failed == 0, f"Unexpected math failures: {math_failed}"
    assert lang_failed == 0, f"Unexpected language failures: {lang_failed}"

    generated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    summary = {
        "total_items": len(records),
        "by_year": dict(sorted(years_count.items())),
        "by_source_type": dict(sorted(source_type_count.items())),
        "by_classification": dict(sorted(classification_count.items())),
        "partial_scope_fixes_applied": len(patch_audit["partial_scope_patches_applied"]),
        "tamil_remediation_patches_applied": len(patch_audit["tamil_remediation_patches_applied"]),
        "extra_answer_ta_patches_applied": len(patch_audit["extra_answer_ta_patches_applied"]),
        "geometry_review_items_count": len(geom_ids),
        "geometry_review_item_ids": geom_ids,
        "automated_math_checks": {
            "passed": math_passed,
            "needs_human_geometry_review": math_geom_review,
            "failed": math_failed,
        },
        "automated_language_checks": {
            "passed_automated_checks": lang_passed,
            "needs_review_incomplete_question_wording": lang_incomplete_q,
            "failed": lang_failed,
            "scope_disclaimer": "Automated structural, numerical, binding, polarity, and consistency checks only — NOT complete Tamil semantic validation.",
        },
        "human_editorial_review": {
            "approved": 0,
            "pending": len(records),
        },
        "publication_clearance": {
            "cleared": 0,
            "blocked": len(records),
            "reason": "Pending human teacher editorial sign-off and written DGE Tamil Nadu permission.",
        },
    }

    canonical_payload = {
        "schema_version": "0.5.0",
        "project": "Project Exam Intelligence V0.5",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": generated_at,
        "canonical_payload_sha256": payload_sha256,
        "summary": summary,
        "patch_audit": patch_audit,
        "records": records,
        "verification_by_id": verification_by_id,
    }

    dataset_path = V05_DIR / "canonical-exam-dataset-g10.json"
    dataset_bytes = (json.dumps(canonical_payload, indent=2, ensure_ascii=False) + "\n").encode("utf-8")
    dataset_path.write_bytes(dataset_bytes)
    dataset_file_sha256 = hashlib.sha256(dataset_bytes).hexdigest()

    report_payload = {
        "schema_version": "0.5.0",
        "project": "Project Exam Intelligence V0.5 — TRACE ExamGuard V0.3 Verification Report",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": generated_at,
        "canonical_dataset_path": "docs/exam-intelligence/v0-5/canonical-exam-dataset-g10.json",
        "canonical_records_sha256": payload_sha256,
        "canonical_dataset_file_sha256": dataset_file_sha256,
        "summary": summary,
        "five_demonstrated_failures_status": {
            "A_2024_q31_corrupted_answer_text": {"v0_4": "incorrectly_passed", "v0_5": "rejected"},
            "B_2024_q31_corrupted_answer_math": {"v0_4": "incorrectly_passed", "v0_5": "rejected"},
            "C_2026_q42_corrupted_intermediate_S_equals_6": {"v0_4": "incorrectly_passed", "v0_5": "rejected"},
            "D_2025_q19_swapped_AB_BA_tamil_matrices": {"v0_4": "incorrectly_passed", "v0_5": "rejected"},
            "E_2024_q31_corrupted_tamil_quick_and_deeply": {"v0_4": "incorrectly_passed", "v0_5": "rejected"},
        },
        "verification_by_id": verification_by_id,
    }
    report_path = V05_DIR / "examguard-v0-3-verification-report.json"
    report_path.write_text(json.dumps(report_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"Wrote {dataset_path.relative_to(bcd.REPO_ROOT)} ({len(dataset_bytes)} bytes)")
    print(f"  canonical_records_sha256:      {payload_sha256}")
    print(f"  canonical_dataset_file_sha256: {dataset_file_sha256}")
    print(f"Wrote {report_path.relative_to(bcd.REPO_ROOT)}")


if __name__ == "__main__":
    main()
