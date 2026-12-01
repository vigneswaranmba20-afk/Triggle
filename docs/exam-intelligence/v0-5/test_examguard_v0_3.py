#!/usr/bin/env python3
"""
TRACE ExamGuard V0.3 Regression, Reproduction & Equivalent-Answer Control Suite
Project Exam Intelligence V0.5 | VER labs | Samacheer Maths

Covers:
  1. Reproducing all 5 demonstrated verification failures (A–E) against V0.4
     (proving V0.4 incorrectly grants a pass on each copied record).
  2. Verifying TRACE ExamGuard V0.3 rejects all 5 demonstrated failures (A–E)
     AND generalized mutations across each underlying failure class.
  3. Valid equivalent-answer controls (confirming equivalent forms remain accepted).
  4. Canonical dataset integrity (138 items, partial-scope fixes, 2026 Q35 purged
     from c10-5-ex5-1-q5-ii, Tamil concept title never used as question wording,
     and source-drift patch invalidation detection).
"""

import copy
from pathlib import Path
import sys
import unittest

REPO_ROOT = Path(__file__).resolve().parents[3]
V04_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-4"
V05_DIR = Path(__file__).resolve().parent

for d in (str(V04_DIR), str(V05_DIR)):
    if d not in sys.path:
        sys.path.insert(0, d)

import trace_examguard_v0_2 as eg_v04  # noqa: E402
import build_canonical_dataset as bcd  # noqa: E402
import trace_examguard_v0_3 as eg_v05  # noqa: E402


class TestExamGuardV05(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.live = bcd.load_live_g10_rich()
        cls.v04_records = eg_v04.load_all_138_exam_records()
        cls.canonical_list, cls.patch_audit, cls.fingerprints = bcd.build_canonical_records(
            live=cls.live, verify_fingerprints=True
        )
        cls.canonical_by_id = {r["exam_question_id"]: r for r in cls.canonical_list}

    # ------------------------------------------------------------------
    # 1. Exact Reproduction of Failures A–E on V0.4 (Baseline Proof)
    # ------------------------------------------------------------------

    def test_v04_reproduces_all_five_demonstrated_failures(self):
        """Confirm that V0.4 (trace_examguard_v0_2) incorrectly passes all 5 corruptions A–E."""
        ra = copy.deepcopy(self.v04_records["tn-g10-2024-q31"])
        ra["final_answer_en"] = ra["final_answer_en"].replace("52065", "52064")
        ra["final_answer_ta"] = ra["final_answer_ta"].replace("52065", "52064")
        self.assertTrue(eg_v04.verify_exam_record(ra)["overall_technical_pass"])

        rb = copy.deepcopy(self.v04_records["tn-g10-2024-q31"])
        rb["final_answer_math"] = rb["final_answer_math"].replace("52065", "52064")
        self.assertTrue(eg_v04.verify_exam_record(rb)["overall_technical_pass"])

        rc = copy.deepcopy(self.v04_records["tn-g10-2026-q42"])
        for st in rc["steps"]:
            if "S" in st.get("eq", "") and "5" in st.get("eq", ""):
                st["eq"] = "S = 6"
                st["math"] = "S = 6"
                break
        self.assertTrue(eg_v04.verify_exam_record(rc)["overall_technical_pass"])

        rd = copy.deepcopy(self.v04_records["tn-g10-2025-q19"])
        rd["final_answer_ta"] = (
            rd["final_answer_ta"]
            .replace("AB = [[5, 3], [5, 9]]", "TMP_AB")
            .replace("BA = [[4, 2], [5, 10]]", "BA = [[5, 3], [5, 9]]")
            .replace("TMP_AB", "AB = [[4, 2], [5, 10]]")
        )
        self.assertTrue(eg_v04.verify_exam_record(rd)["overall_technical_pass"])

        re_rec = copy.deepcopy(self.v04_records["tn-g10-2024-q31"])
        re_rec["quick_solution_ta"] = "கூடுதல் = 999"
        re_rec["understand_deeply_ta"] = "கூடுதல் = 999"
        self.assertTrue(eg_v04.verify_exam_record(re_rec)["overall_technical_pass"])

    # ------------------------------------------------------------------
    # 2. V0.5 Regressions: All 5 Demonstrated Failures Rejected
    # ------------------------------------------------------------------

    def test_v05_rejects_failure_a_corrupted_answer_text_with_valid_math(self):
        r = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q31"])
        r["final_answer_en"] = r["final_answer_en"].replace("52065", "52064")
        r["final_answer_ta"] = r["final_answer_ta"].replace("52065", "52064")
        res = eg_v05.verify_canonical_record(r)
        self.assertFalse(res["overall_automated_pass"])
        self.assertEqual(res["automated_math_status"], "failed")
        self.assertTrue(any("en_text" in e or "numeric_value_disagreement" in e for e in res["math_errors"]))

    def test_v05_rejects_failure_b_corrupted_answer_math_with_valid_text(self):
        r = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q31"])
        r["final_answer_math_en"] = r["final_answer_math_en"].replace("52065", "52064")
        res = eg_v05.verify_canonical_record(r)
        self.assertFalse(res["overall_automated_pass"])
        self.assertEqual(res["automated_math_status"], "failed")
        self.assertTrue(any("en_math" in e or "numeric_value_disagreement" in e for e in res["math_errors"]))

    def test_v05_rejects_failure_c_corrupted_intermediate_step_S_equals_6(self):
        r = copy.deepcopy(self.canonical_by_id["tn-g10-2026-q42"])
        for st in r["steps"]:
            if "S" in st.get("eq_en", "") and "5" in st.get("eq_en", ""):
                st["eq_en"] = "S = 6"
                st["math_en"] = "S = 6"
                st["eq_ta"] = "S = 6"
                st["math_ta"] = "S = 6"
                break
        res = eg_v05.verify_canonical_record(r)
        self.assertFalse(res["overall_automated_pass"])
        self.assertEqual(res["automated_math_status"], "failed")
        self.assertTrue(any("quadratic_sum_binding_inconsistency" in e for e in res["math_errors"]))

    def test_v05_rejects_failure_d_swapped_AB_BA_matrices_in_tamil(self):
        r = copy.deepcopy(self.canonical_by_id["tn-g10-2025-q19"])
        r["final_answer_ta"] = (
            r["final_answer_ta"]
            .replace("AB = [[5, 3], [5, 9]]", "TMP_AB")
            .replace("BA = [[4, 2], [5, 10]]", "BA = [[5, 3], [5, 9]]")
            .replace("TMP_AB", "AB = [[4, 2], [5, 10]]")
        )
        res = eg_v05.verify_canonical_record(r)
        self.assertFalse(res["overall_automated_pass"])
        self.assertEqual(res["automated_language_check_status"], "failed")
        self.assertTrue(any("named_matrix_binding_mismatch" in e for e in res["language_errors"]))

    def test_v05_rejects_failure_e_corrupted_tamil_quick_and_deeply_summaries(self):
        r = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q31"])
        r["quick_solution_ta"] = "கூடுதல் = 999"
        r["understand_deeply_ta"] = "கூடுதல் = 999"
        res = eg_v05.verify_canonical_record(r)
        self.assertFalse(res["overall_automated_pass"])
        self.assertEqual(res["automated_language_check_status"], "failed")
        self.assertTrue(any("quick_solution_ta" in e for e in res["language_errors"]))
        self.assertTrue(any("understand_deeply_ta" in e for e in res["language_errors"]))

    # ------------------------------------------------------------------
    # 3. Generalized Failure-Class Regressions (Zero Hardcoding Proof)
    # ------------------------------------------------------------------

    def test_v05_rejects_generalized_mutations_across_all_classes(self):
        # 3a. False pure arithmetic equality in any step
        r1 = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q31"])
        r1["steps"][-1]["eq_en"] = "53361 - 1296 = 52060"
        self.assertFalse(eg_v05.verify_canonical_record(r1)["automated_math_passed"])

        # 3b. Arbitrary wrong S = 9 (not just S = 6) on 2026 Q42
        r2 = copy.deepcopy(self.canonical_by_id["tn-g10-2026-q42"])
        r2["steps"][1]["eq_en"] = "S = 9"
        r2["steps"][1]["math_en"] = "S = 9"
        self.assertFalse(eg_v05.verify_canonical_record(r2)["automated_math_passed"])

        # 3c. Swapped ordered pair coordinates (0, 1) -> (1, 0) in Tamil final answer
        r3 = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q30"])
        r3["final_answer_ta"] = r3["final_answer_ta"].replace("(0, 1)", "(1, 0)")
        self.assertFalse(eg_v05.verify_canonical_record(r3)["automated_language_checks_passed"])

        # 3d. Corrupted Tamil-specific math field (final_answer_math_ta) while EN is valid
        r4 = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q31"])
        r4["final_answer_math_ta"] = "52000"
        self.assertFalse(eg_v05.verify_canonical_record(r4)["automated_language_checks_passed"])

        # 3e. Corrupted English quick_solution with invented assignment
        r5 = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q31"])
        r5["quick_solution_en"] = "Sum = 88888."
        self.assertFalse(eg_v05.verify_canonical_record(r5)["automated_math_passed"])

        # 3f. Within-step eq_en vs math_en disagreement
        r6 = copy.deepcopy(self.canonical_by_id["tn-g10-2026-q42"])
        r6["steps"][2]["math_en"] = "P = 7"
        self.assertFalse(eg_v05.verify_canonical_record(r6)["automated_math_passed"])

    # ------------------------------------------------------------------
    # 4. Valid Equivalent-Answer Controls (Must Remain Accepted)
    # ------------------------------------------------------------------

    def test_v05_accepts_valid_equivalent_mathematical_forms(self):
        # 4a. Thousands-comma formatting: 52,065 == 52065
        r1 = copy.deepcopy(self.canonical_by_id["tn-g10-2024-q31"])
        r1["final_answer_en"] = "52,065"
        r1["final_answer_math_en"] = "52065"
        res1 = eg_v05.verify_canonical_record(r1)
        self.assertTrue(res1["automated_math_passed"], f"Comma-formatted equivalent failed: {res1['math_errors']}")

        # 4b. Decimal vs exact fraction equivalence: 4.5 cm == 9/2 cm == \dfrac{9}{2}\text{ cm}
        r2 = copy.deepcopy(self.canonical_by_id["tn-g10-2025-q20"])
        r2["final_answer_en"] = "AC = 9/2 cm"
        r2["final_answer_math_en"] = r"AC = \dfrac{9}{2}\text{ cm}"
        r2["final_answer_ta"] = "AC = 4.5 செ.மீ"
        res2 = eg_v05.verify_canonical_record(r2)
        self.assertTrue(res2["overall_automated_pass"], f"Fraction/decimal equivalent failed: {res2['math_errors']} {res2['language_errors']}")

        # 4c. Equivalent fraction vs decimal on 2025 Q21: a = 17/2 == a = 8.5
        r3 = copy.deepcopy(self.canonical_by_id["tn-g10-2025-q21"])
        r3["final_answer_math_en"] = "a = 8.5"
        res3 = eg_v05.verify_canonical_record(r3)
        self.assertTrue(res3["automated_math_passed"], f"17/2 vs 8.5 equivalent failed: {res3['math_errors']}")

        # 4d. Equivalent LaTeX matrix vs plain [[...]] notation on 2025 Q19
        r4 = copy.deepcopy(self.canonical_by_id["tn-g10-2025-q19"])
        r4["final_answer_ta"] = r"AB = \begin{pmatrix} 5 & 3 \\ 5 & 9 \end{pmatrix}, BA = \begin{pmatrix} 4 & 2 \\ 5 & 10 \end{pmatrix}; AB \neq BA (சமமல்ல)"
        res4 = eg_v05.verify_canonical_record(r4)
        self.assertTrue(res4["overall_automated_pass"], f"LaTeX matrix equivalent failed: {res4['math_errors']} {res4['language_errors']}")

        # 4e. Equivalent polynomial LaTeX braces on 2026 Q42: x^{2} - 5x + 4 = 0
        r5 = copy.deepcopy(self.canonical_by_id["tn-g10-2026-q42"])
        r5["final_answer_math_en"] = "x^{2} - 5x + 4 = 0"
        res5 = eg_v05.verify_canonical_record(r5)
        self.assertTrue(res5["automated_math_passed"], f"Equivalent quadratic notation failed: {res5['math_errors']}")

    # ------------------------------------------------------------------
    # 5. Canonical Dataset Integrity, Scope Fixes & Drift Detection
    # ------------------------------------------------------------------

    def test_canonical_dataset_integrity_and_scope_fixes(self):
        self.assertEqual(len(self.canonical_list), 138)

        results = eg_v05.verify_canonical_dataset(self.canonical_list)
        self.assertEqual(sum(1 for r in results.values() if r["automated_math_status"] == "failed"), 0)
        self.assertEqual(sum(1 for r in results.values() if r["automated_language_check_status"] == "failed"), 0)
        self.assertEqual(sum(1 for r in results.values() if r["automated_math_status"] == "needs_human_geometry_review"), 9)
        self.assertEqual(sum(1 for r in results.values() if r["automated_language_check_status"] == "needs_review_incomplete_question_wording"), 57)

        q35 = self.canonical_by_id["tn-g10-2026-q35"]
        self.assertNotIn("c10-5-ex5-1-q5-ii", q35["referenced_triggle_ids"])
        self.assertEqual(q35["worked_example_provenance"]["worked_example_ref"], "Example 5.6")

        q15 = self.canonical_by_id["tn-g10-2025-q15"]
        self.assertTrue(q15["partial_scope_fix"]["applied"])
        self.assertNotIn("B × A", q15["final_answer_en"])
        self.assertIn("A × B", q15["final_answer_en"])

        q30 = self.canonical_by_id["tn-g10-2026-q30"]
        self.assertTrue(q30["partial_scope_fix"]["applied"])
        self.assertNotIn("(ii)", q30["question_en"])

        q36 = self.canonical_by_id["tn-g10-2026-q36"]
        self.assertTrue(q36["partial_scope_fix"]["applied"])
        self.assertNotIn("through B", q36["question_en"])
        self.assertNotIn("through C", q36["question_en"])

        for r in self.canonical_list:
            if r["source_type"] == "v0_3_answer_factory":
                self.assertEqual(r["question_ta"], "")
                self.assertEqual(r["question_ta_status"], "incomplete_pending_verified_source")
                self.assertTrue(bool(r["concept_ta"]))

    def test_patch_invalidation_detects_source_textbook_drift(self):
        drifted_live = copy.deepcopy(self.live)
        drifted_live["c10-1-ex1-1-q2"]["q_en"] = "DRIFTED SOURCE QUESTION TEXT"
        with self.assertRaises(bcd.PatchInvalidationError):
            bcd.build_canonical_records(live=drifted_live, verify_fingerprints=True)


if __name__ == "__main__":
    unittest.main(verbosity=2)
