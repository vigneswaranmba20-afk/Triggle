#!/usr/bin/env python3
"""
Executable Regression & Negative Test Suite for Exam Intelligence V0.3 & TRACE ExamGuard V0.1.

Run from repository root:
    python3 -m unittest docs/exam-intelligence/v0-3/test_trace_examguard.py -v
"""

import json
from pathlib import Path
import sys
import unittest

THIS_DIR = Path(__file__).resolve().parent
REPO_ROOT = THIS_DIR.parents[2]
sys.path.insert(0, str(THIS_DIR))

from solutions_part1_2024 import SOLUTIONS_2024
from solutions_part2_2025 import SOLUTIONS_2025
from solutions_part3_2026 import SOLUTIONS_2026
from trace_examguard import (
    check_bilingual_parity,
    run_adversarial_negative_tests,
    verify_solution_record,
)


class TestExamIntelligenceV03(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.audit = json.loads((THIS_DIR / "exam-mapping-independent-audit-g10.json").read_text())
        cls.en = json.loads((THIS_DIR / "exam-solutions-g10-en.json").read_text())
        cls.ta = json.loads((THIS_DIR / "exam-solutions-g10-ta.json").read_text())
        cls.refs = json.loads((THIS_DIR / "exam-existing-solution-references-g10.json").read_text())
        cls.parity = json.loads((THIS_DIR / "exam-bilingual-parity-report.json").read_text())
        cls.comp = json.loads((THIS_DIR / "exam-compulsory-question-solutions.json").read_text())
        cls.guard = json.loads((THIS_DIR / "examguard-validation-report.json").read_text())
        cls.pub = json.loads((THIS_DIR / "exam-publication-readiness.json").read_text())
        cls.ledger = json.loads((THIS_DIR / "exam-completion-ledger.json").read_text())

    def test_01_complete_138_inventory_partition(self):
        self.assertEqual(self.audit["summary"]["total_sub_items_audited"], 138)
        self.assertEqual(len(self.audit["records"]), 138)
        self.assertEqual(len(self.en["solutions"]), 57)
        self.assertEqual(len(self.ta["solutions"]), 57)
        self.assertEqual(len(self.refs["references"]), 81)
        en_ids = {s["exam_question_id"] for s in self.en["solutions"]}
        ta_ids = {s["exam_question_id"] for s in self.ta["solutions"]}
        ref_ids = {r["exam_question_id"] for r in self.refs["references"]}
        self.assertEqual(en_ids, ta_ids)
        self.assertEqual(len(en_ids & ref_ids), 0)
        self.assertEqual(len(en_ids | ref_ids), 138)

    def test_02_independent_audit_corrected_2026_q35(self):
        rec = next(r for r in self.audit["records"] if r["exam_question_id"] == "tn-g10-2026-q35")
        self.assertTrue(rec["mapping_corrected"])
        self.assertEqual(rec["v02_classification"], "Exact textbook exercise match")
        self.assertEqual(rec["v03_verified_classification"], "Textbook worked-example origin")
        self.assertEqual(rec["worked_example_origin_ref"], "Example 5.6")

    def test_03_all_57_authored_solutions_pass_examguard_math_and_parity(self):
        all_sols = SOLUTIONS_2024 + SOLUTIONS_2025 + SOLUTIONS_2026
        self.assertEqual(len(all_sols), 57)
        for sol in all_sols:
            res = verify_solution_record(sol)
            self.assertTrue(res["math_verified"], f"Math failed for {sol['exam_question_id']}: {res}")
            self.assertTrue(res["bilingual_parity_ok"], f"Parity failed for {sol['exam_question_id']}: {res}")
            self.assertFalse(res["status_ladder"]["publication_cleared"])
            self.assertTrue(res["status_ladder"]["human_editorial_review_pending"])

    def test_04_all_12_adversarial_negative_tests_pass(self):
        adv = run_adversarial_negative_tests()
        self.assertGreaterEqual(len(adv), 12)
        for t in adv:
            self.assertTrue(t["passed"], f"Adversarial test failed: {t}")

    def test_05_compulsory_subjective_solutions_and_variations(self):
        items = self.comp["compulsory_subjective_solutions"]
        self.assertEqual(len(items), 6)
        expected_ids = {
            "tn-g10-2024-q28", "tn-g10-2024-q42",
            "tn-g10-2025-q28", "tn-g10-2025-q42",
            "tn-g10-2026-q28", "tn-g10-2026-q42",
        }
        self.assertEqual({i["exam_question_id"] for i in items}, expected_ids)
        for it in items:
            self.assertTrue(it["practice_variation"]["verified_check"])
            self.assertGreaterEqual(len(it["common_mistakes_en"]), 2)
            self.assertGreaterEqual(len(it["common_mistakes_ta"]), 2)

    def test_06_publication_safety_and_no_pdfs_in_v03(self):
        self.assertEqual(self.ledger["summary"]["publication_cleared"], 0)
        self.assertEqual(self.pub["publication_clearance_summary"]["v0_3_solutions_publication_cleared"], 0)
        self.assertFalse(self.pub["legal_and_compliance_assessment"]["is_reproduction_authorized_without_permission"])
        pdfs = list(THIS_DIR.glob("*.pdf"))
        self.assertEqual(pdfs, [], "No PDFs may be committed under docs/exam-intelligence/v0-3/")

    def test_07_v1_paper_id_reconciliation(self):
        manifest = json.loads((REPO_ROOT / "site" / "exam-papers" / "manifest.json").read_text())
        v1_ids = {p["id"] for p in manifest["papers"]}
        for rec in self.audit["records"]:
            self.assertIn(rec["v1_paper_id"], v1_ids)

    def test_08_placeholder_tamil_never_passes_parity(self):
        bad = {
            "exam_question_id": "test-bad-ta",
            "quick_solution_ta": "Tamil review pending",
            "understand_deeply_ta": "English source",
            "final_answer_en": "42",
            "final_answer_ta": "42",
            "final_answer_math": "42",
            "steps": [{"en": "Step 1", "ta": "Tamil review pending", "eq": "x=42", "math": "x=42"}],
        }
        ok, issues = check_bilingual_parity(bad)
        self.assertFalse(ok)
        self.assertGreater(len(issues), 0)


if __name__ == "__main__":
    unittest.main()
