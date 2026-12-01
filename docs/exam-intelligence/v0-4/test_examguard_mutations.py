#!/usr/bin/env python3
"""
TRACE ExamGuard V0.2 — Executable Mutation Test Suite (Positive & Negative Controls)
Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)
Project: Exam Intelligence V0.4

Runs executable mutations directly against REAL loaded Grade 10 examination solution records
(both reused live textbook solutions and newly authored V0.3 solutions) across all 12 required
corruption categories. Reports exact mutation detection coverage and any surviving mutations.

Usage:
    python3 -m unittest docs/exam-intelligence/v0-4/test_examguard_mutations.py -v
    python3 docs/exam-intelligence/v0-4/test_examguard_mutations.py
"""

import copy
import json
from pathlib import Path
import sys
import unittest

THIS_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(THIS_DIR))

from trace_examguard_v0_2 import (
    load_all_138_exam_records,
    verify_exam_record,
)


def _clone(rec):
    return copy.deepcopy(rec)


def build_mutation_catalog(records):
    """
    24 executable mutations across all 12 required corruption categories,
    targeting both reused live textbook records and newly authored V0.3 records.
    Each entry returns (mutation_id, category, target_eid, mutated_record, expected_rejection_channel).
    """
    muts = []

    # 1. Incorrect final answers
    r = _clone(records["tn-g10-2024-q31"])
    r["final_answer_en"] = "52064"
    r["final_answer_math"] = "52064"
    muts.append(("mut_01_wrong_final_answer_authored", "incorrect_final_answer", "tn-g10-2024-q31", r, "math"))

    r = _clone(records["tn-g10-2024-q03"])
    r["final_answer_en"] = "Option D: 5040."
    muts.append(("mut_02_wrong_final_answer_reused", "incorrect_final_answer", "tn-g10-2024-q03", r, "math"))

    # 2. Incorrect intermediate calculations (right final answer, invalid derivation!)
    r = _clone(records["tn-g10-2026-q42"])
    r["steps"][1]["eq"] = "S = 1"
    r["steps"][1]["math"] = "S = 1"
    r["steps"][1]["en"] = "Erroneously compute S = 1 while jumping to the right final equation."
    muts.append(("mut_03_wrong_intermediate_right_answer_q42", "incorrect_intermediate_calculation", "tn-g10-2026-q42", r, "math"))

    r = _clone(records["tn-g10-2024-q37"])
    r["steps"][3]["eq"] = "CD = 200*(sqrt(3) - 1) = 146.4 m"
    r["steps"][3]["math"] = "CD = 200(\\sqrt{3} - 1)"
    muts.append(("mut_04_wrong_intermediate_same_side_lighthouse", "incorrect_intermediate_calculation", "tn-g10-2024-q37", r, "math"))

    # 3. Changed mathematical operators
    r = _clone(records["tn-g10-2024-q10"])
    r["final_answer_en"] = "(A) y²/b² + x²/a² = 1"
    r["final_answer_math"] = "(A) \\dfrac{y^2}{b^2} + \\dfrac{x^2}{a^2} = 1"
    muts.append(("mut_05_changed_operator_trig_plus", "changed_mathematical_operator", "tn-g10-2024-q10", r, "math"))

    r = _clone(records["tn-g10-2024-q22"])
    r["final_answer_en"] = "5x − 4y − 3 = 0"
    r["final_answer_math"] = "5x - 4y - 3 = 0"
    muts.append(("mut_06_changed_operator_linear_eq", "changed_mathematical_operator", "tn-g10-2024-q22", r, "math"))

    # 4. Reversed inequalities
    r = _clone(records["tn-g10-2025-q03"])
    r["final_answer_en"] = "Option C: 0<r≤b."
    r["steps"][0]["eq"] = "0<r≤b"
    r["steps"][0]["math"] = "0 < r \\le b"
    muts.append(("mut_07_reversed_inequality_euclid", "reversed_inequality", "tn-g10-2025-q03", r, "math"))

    r = _clone(records["tn-g10-2025-q42"])
    r["final_answer_en"] = "No real roots (Delta = -24 > 0)"
    r["final_answer_math"] = "\\Delta = -24 > 0"
    muts.append(("mut_08_reversed_inequality_discriminant", "reversed_inequality", "tn-g10-2025-q42", r, "math"))

    # 5. Incorrect units
    r = _clone(records["tn-g10-2024-q38"])
    r["final_answer_en"] = "48510 cm^2"
    r["final_answer_math"] = "48510\\text{ cm}^2"
    muts.append(("mut_09_incorrect_unit_cm2_for_volume", "incorrect_units", "tn-g10-2024-q38", r, "math"))

    r = _clone(records["tn-g10-2024-q24"])
    r["final_answer_en"] = "4158 cu. m"
    r["final_answer_math"] = "4158\\text{ m}^3"
    muts.append(("mut_10_incorrect_unit_cum_for_area", "incorrect_units", "tn-g10-2024-q24", r, "math"))

    # 6. Changed signs
    r = _clone(records["tn-g10-2024-q16"])
    r["final_answer_en"] = "k = 1"
    r["final_answer_math"] = "k = 1"
    muts.append(("mut_11_changed_sign_k_positive", "changed_signs", "tn-g10-2024-q16", r, "math"))

    r = _clone(records["tn-g10-2025-q35"])
    r["final_answer_en"] = "k = 5"
    r["final_answer_math"] = "k = 5"
    muts.append(("mut_12_changed_sign_reused_k_positive", "changed_signs", "tn-g10-2025-q35", r, "math"))

    # 7. Invalid fractions
    r = _clone(records["tn-g10-2026-q18"])
    r["final_answer_en"] = "27/4 (or 6.75)"
    r["final_answer_math"] = "\\dfrac{27}{4}"
    muts.append(("mut_13_invalid_fraction_gp", "invalid_fractions", "tn-g10-2026-q18", r, "math"))

    r = _clone(records["tn-g10-2024-q41"])
    r["final_answer_en"] = "5/12"
    r["final_answer_math"] = "\\dfrac{5}{12}"
    muts.append(("mut_14_invalid_fraction_probability", "invalid_fractions", "tn-g10-2024-q41", r, "math"))

    # 8. Incorrect matrix entries
    r = _clone(records["tn-g10-2025-q19"])
    r["final_answer_en"] = "AB = [[5, 4], [5, 9]], BA = [[4, 2], [5, 10]]; AB != BA (not equal)"
    r["final_answer_math"] = "AB = \\begin{bmatrix}5&4\\\\5&9\\end{bmatrix},\\; BA = \\begin{bmatrix}4&2\\\\5&10\\end{bmatrix}"
    muts.append(("mut_15_incorrect_matrix_entry_authored", "incorrect_matrix_entries", "tn-g10-2025-q19", r, "math"))

    r = _clone(records["tn-g10-2026-q21"])
    r["final_answer_en"] = "A=[1, 3, 5; 0, 2, 4; 1, 2, 3]"
    r["final_answer_math"] = "\\begin{bmatrix}1&3&5\\\\0&2&4\\\\1&2&3\\end{bmatrix}"
    muts.append(("mut_16_incorrect_matrix_entry_reused", "incorrect_matrix_entries", "tn-g10-2026-q21", r, "math"))

    # 9. Wrong domain restrictions
    r = _clone(records["tn-g10-2024-q29"])
    r["steps"][0]["eq"] = "A = {2, 3}, B = {1}, C = {1, 2}"
    r["steps"][0]["math"] = "A=\\{2,3\\}, B=\\{1\\}, C=\\{1,2\\}"
    muts.append(("mut_17_wrong_domain_N_vs_W", "wrong_domain_restrictions", "tn-g10-2024-q29", r, "math"))

    r = _clone(records["tn-g10-2025-q26"])
    r["steps"][1]["eq"] = "Range = 28 - 16 = 12 years"
    r["final_answer_en"] = "12 years"
    r["final_answer_math"] = "12\\text{ years}"
    muts.append(("mut_18_wrong_domain_zero_freq_class", "wrong_domain_restrictions", "tn-g10-2025-q26", r, "math"))

    # 10. Missing mathematical steps
    r = _clone(records["tn-g10-2024-q28"])
    r["steps"] = r["steps"][:1]
    muts.append(("mut_19_missing_euclid_steps", "missing_mathematical_steps", "tn-g10-2024-q28", r, "math"))

    r = _clone(records["tn-g10-2025-q42"])
    r["steps"] = r["steps"][:1]
    muts.append(("mut_20_missing_discriminant_steps", "missing_mathematical_steps", "tn-g10-2025-q42", r, "math"))

    # 11. Tamil explanations with reversed mathematical meaning
    r = _clone(records["tn-g10-2026-q16"])
    r["final_answer_ta"] = "ஆம், R என்பது X-இலிருந்து Y-க்கு ஒரு சார்பு ஆகும் (4-க்கு நிழல் உரு உண்டு)."
    muts.append(("mut_21_tamil_reversed_function_polarity", "tamil_reversed_mathematical_meaning", "tn-g10-2026-q16", r, "tamil_semantic"))

    r = _clone(records["tn-g10-2025-q22"])
    r["final_answer_ta"] = "நிரூபிக்கப்பட்டது: m1 * m2 = -1 என்பதால் இரு நேர்க்கோடுகளும் இணையானவை."
    muts.append(("mut_22_tamil_reversed_parallel_vs_perp", "tamil_reversed_mathematical_meaning", "tn-g10-2025-q22", r, "tamil_semantic"))

    # 12. Identical numerical values attached to different mathematical conclusions
    r = _clone(records["tn-g10-2025-q42"])
    r["final_answer_ta"] = "மெய் மூலங்கள் உண்டு (Delta = -24 < 0)"
    muts.append(("mut_23_same_numbers_different_conclusion_roots", "identical_numbers_different_conclusion", "tn-g10-2025-q42", r, "tamil_semantic"))

    r = _clone(records["tn-g10-2025-q19"])
    r["final_answer_ta"] = "AB = [[5, 3], [5, 9]], BA = [[4, 2], [5, 10]]; AB = BA (சமம்)"
    muts.append(("mut_24_same_numbers_different_conclusion_matrix_eq", "identical_numbers_different_conclusion", "tn-g10-2025-q19", r, "tamil_semantic"))

    return muts


def run_mutation_audit(records=None):
    if records is None:
        records = load_all_138_exam_records()
    muts = build_mutation_catalog(records)
    results = []
    killed = 0
    survived = []
    for mid, cat, eid, mrec, channel in muts:
        out = verify_exam_record(mrec)
        if channel == "math":
            caught = not out["computational_checks_passed"]
            reason = out["math_errors"]
        else:
            caught = not out["tamil_parity"]["semantic_parity_ok"]
            reason = out["tamil_parity"]["issues"]
        if caught:
            killed += 1
        else:
            survived.append(mid)
        results.append({
            "mutation_id": mid,
            "category": cat,
            "target_exam_question_id": eid,
            "expected_rejection_channel": channel,
            "mutation_killed": caught,
            "rejection_reasons": reason,
        })
    return {
        "total_mutations": len(muts),
        "mutations_killed": killed,
        "surviving_mutations_count": len(survived),
        "surviving_mutations": survived,
        "detection_coverage_pct": round(100.0 * killed / len(muts), 2) if muts else 0.0,
        "results": results,
    }


class TestExamGuardMutations(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = load_all_138_exam_records()

    def test_positive_controls_unmutated_records_pass(self):
        """Positive controls: real unmutated authored and reused records must pass."""
        positive_ids = [
            "tn-g10-2024-q31", "tn-g10-2026-q42", "tn-g10-2024-q37",
            "tn-g10-2024-q38", "tn-g10-2024-q16", "tn-g10-2025-q19",
            "tn-g10-2024-q29", "tn-g10-2025-q42", "tn-g10-2026-q16",
            "tn-g10-2025-q22", "tn-g10-2024-q41", "tn-g10-2026-q21",
        ]
        for eid in positive_ids:
            with self.subTest(positive_control=eid):
                res = verify_exam_record(self.records[eid])
                self.assertTrue(res["computational_checks_passed"], f"Positive control {eid} failed math: {res['math_errors']}")
                if res["tamil_parity"]["structural_parity_ok"]:
                    self.assertTrue(res["tamil_parity"]["semantic_parity_ok"], f"Positive control {eid} failed Tamil semantic: {res['tamil_parity']['issues']}")

    def test_negative_controls_all_24_mutations_killed(self):
        """Negative controls: all 24 real-record mutations across 12 categories must be rejected."""
        audit = run_mutation_audit(self.records)
        for item in audit["results"]:
            with self.subTest(mutation=item["mutation_id"], category=item["category"]):
                self.assertTrue(
                    item["mutation_killed"],
                    f"SURVIVING MUTATION {item['mutation_id']} ({item['category']}) on {item['target_exam_question_id']}!",
                )
        self.assertEqual(audit["surviving_mutations_count"], 0)
        self.assertEqual(audit["mutations_killed"], 24)


if __name__ == "__main__":
    audit = run_mutation_audit()
    print(f"Mutation Audit: {audit['mutations_killed']}/{audit['total_mutations']} killed "
          f"({audit['detection_coverage_pct']}% coverage), surviving={audit['surviving_mutations']}")
    unittest.main(verbosity=2)
