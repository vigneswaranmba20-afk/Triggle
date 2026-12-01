#!/usr/bin/env python3
"""
TRACE ExamGuard V0.4 Expanded Regression & 44-Mutation Suite
Project Exam Intelligence V0.6 | VER labs | Samacheer Maths

Adds 44 new meaningful mutation tests across all 10 required corruption categories
+ 10 valid equivalent-answer controls + V0.6 canonical/bilingual/frequency integrity checks,
while preserving all V0.4 (24 mutations + 12 positive) and V0.5 (A–E + generalized) tests.
"""

import copy
import json
from pathlib import Path
import sys
import unittest

REPO_ROOT = Path(__file__).resolve().parents[3]
V05_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-5"
V06_DIR = Path(__file__).resolve().parent

for d in (str(V05_DIR), str(V06_DIR)):
    if d not in sys.path:
        sys.path.insert(0, d)

import build_canonical_dataset as bcd  # noqa: E402
import tamil_parity_engine_v1 as tpe  # noqa: E402
import trace_examguard_v0_4 as eg4  # noqa: E402


class TestExamGuardV04MutationSuite(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dataset = json.loads((V06_DIR / "canonical-exam-dataset-g10-v0-6.json").read_text())
        cls.by_id = {r["exam_question_id"]: r for r in cls.dataset["records"]}
        cls.live = bcd.load_live_g10_rich()

    def _rec(self, eid):
        r = copy.deepcopy(self.by_id[eid])
        # Drop stored fingerprint unless testing fingerprint staleness explicitly
        r.pop("record_fingerprint_sha256", None)
        return r

    def _assert_rejected(self, rec, label):
        res = eg4.verify_v06_record(rec)
        bi = tpe.audit_bilingual_record(rec, res)
        rejected = (not res["overall_automated_pass"]) or (bi["audit_status"] == "needs_correction")
        self.assertTrue(
            rejected,
            f"SURVIVING MUTATION [{label}] on {rec['exam_question_id']}: "
            f"math_errors={res['math_errors']}, lang_errors={res['language_errors']}, bi={bi['hard_defects']}",
        )

    # ------------------------------------------------------------------
    # Category 1: Incorrect Intermediate Calculations (5 mutations)
    # ------------------------------------------------------------------
    def test_cat01_incorrect_intermediate_calculations(self):
        # M01: 2026 Q42 S = 8 instead of 5
        r = self._rec("tn-g10-2026-q42")
        r["steps"][1]["eq_en"] = "S = 8"
        r["steps"][1]["math_en"] = "S = 8"
        self._assert_rejected(r, "M01_2026_q42_S_equals_8")

        # M02: 2026 Q42 P = 9 instead of 4
        r = self._rec("tn-g10-2026-q42")
        r["steps"][2]["eq_en"] = "P = 9"
        r["steps"][2]["math_en"] = "P = 9"
        self._assert_rejected(r, "M02_2026_q42_P_equals_9")

        # M03: 2024 Q31 false pure arithmetic equality in step 3
        r = self._rec("tn-g10-2024-q31")
        r["steps"][-1]["eq_en"] = "53361 - 1296 = 52000"
        self._assert_rejected(r, "M03_2024_q31_false_subtraction")

        # M04: 2025 Q39 volume ratio arithmetic corrupted
        r = self._rec("tn-g10-2025-q39")
        r["steps"][-1]["eq_en"] = "16^3 / 2^3 = 256"
        self._assert_rejected(r, "M04_2025_q39_false_cube_ratio")

        # M05: 2026 Q38 roller area arithmetic corrupted
        r = self._rec("tn-g10-2026-q38")
        r["steps"][-1]["eq_en"] = "8 * 26.4 = 200"
        self._assert_rejected(r, "M05_2026_q38_false_product")

    # ------------------------------------------------------------------
    # Category 2: Reversed Inequalities (4 mutations)
    # ------------------------------------------------------------------
    def test_cat02_reversed_inequalities(self):
        # M06: 2025 Q03 Euclid remainder inequality reversed in EN
        r = self._rec("tn-g10-2025-q03")
        r["final_answer_en"] = r["final_answer_en"].replace("0≤r<b", "0>r>b").replace("0 ≤ r < b", "0 > r > b")
        self._assert_rejected(r, "M06_2025_q03_reversed_ineq_en")

        # M07: 2025 Q03 Euclid remainder inequality reversed in TA
        r = self._rec("tn-g10-2025-q03")
        r["final_answer_ta"] = "(இ) 0 ≥ r > b"
        self._assert_rejected(r, "M07_2025_q03_reversed_ineq_ta")

        # M08: 2025 Q42 discriminant Delta < 0 reversed to Delta > 0 in EN
        r = self._rec("tn-g10-2025-q42")
        r["final_answer_en"] = "No real roots (Delta = -24 > 0)"
        self._assert_rejected(r, "M08_2025_q42_reversed_delta_en")

        # M09: 2025 Q42 discriminant Delta < 0 reversed to Delta > 0 in TA
        r = self._rec("tn-g10-2025-q42")
        r["final_answer_ta"] = "மெய் மூலங்கள் இல்லை (Delta = -24 > 0)"
        self._assert_rejected(r, "M09_2025_q42_reversed_delta_ta")

    # ------------------------------------------------------------------
    # Category 3: Incorrect Units (5 mutations)
    # ------------------------------------------------------------------
    def test_cat03_incorrect_units(self):
        # M10: 2024 Q24 sq. m -> cu. m in EN
        r = self._rec("tn-g10-2024-q24")
        r["final_answer_en"] = "4158 cu. m"
        self._assert_rejected(r, "M10_2024_q24_wrong_unit_en")

        # M11: 2024 Q24 ச.மீ -> க.மீ in TA
        r = self._rec("tn-g10-2024-q24")
        r["final_answer_ta"] = "4158 க.மீ"
        self._assert_rejected(r, "M11_2024_q24_wrong_unit_ta")

        # M12: 2024 Q38 cm^3 -> cm^2 in EN
        r = self._rec("tn-g10-2024-q38")
        r["final_answer_en"] = "48510 sq. cm"
        self._assert_rejected(r, "M12_2024_q38_wrong_unit_en")

        # M13: 2025 Q20 cm -> sq. cm in TA
        r = self._rec("tn-g10-2025-q20")
        r["final_answer_ta"] = "AC = 4.5 க.செ.மீ"
        self._assert_rejected(r, "M13_2025_q20_wrong_unit_ta")

        # M14: 2026 Q35 sq. units -> cu. units in EN
        r = self._rec("tn-g10-2026-q35")
        r["final_answer_en"] = "79 cu. units"
        self._assert_rejected(r, "M14_2026_q35_wrong_unit_en")

    # ------------------------------------------------------------------
    # Category 4: Incorrect Matrix Ordering (4 mutations)
    # ------------------------------------------------------------------
    def test_cat04_incorrect_matrix_ordering(self):
        # M15: 2025 Q19 swap AB and BA in TA
        r = self._rec("tn-g10-2025-q19")
        r["final_answer_ta"] = "AB = [[4, 2], [5, 10]], BA = [[5, 3], [5, 9]]; AB != BA (சமமல்ல)"
        self._assert_rejected(r, "M15_2025_q19_swapped_AB_BA_ta")

        # M16: 2025 Q19 swap entries inside row 1 of AB in TA
        r = self._rec("tn-g10-2025-q19")
        r["final_answer_ta"] = "AB = [[3, 5], [5, 9]], BA = [[4, 2], [5, 10]]; AB != BA (சமமல்ல)"
        self._assert_rejected(r, "M16_2025_q19_swapped_row_entries_ta")

        # M17: 2025 Q19 swap rows of BA in EN math
        r = self._rec("tn-g10-2025-q19")
        r["final_answer_math_en"] = r"AB = \begin{pmatrix} 5 & 3 \\ 5 & 9 \end{pmatrix},\; BA = \begin{pmatrix} 5 & 10 \\ 4 & 2 \end{pmatrix},\; AB \neq BA"
        self._assert_rejected(r, "M17_2025_q19_swapped_rows_en_math")

        # M18: 2025 Q33 wrong entry in transpose matrix result
        r = self._rec("tn-g10-2025-q33")
        r["final_answer_en"] = "Verified: (AB)^T = B^T A^T = [[0, 5], [7, -4]] (wrong)"
        r["final_answer_math_en"] = r"(AB)^T = B^T A^T = \begin{pmatrix} 0 & 5 \\ 7 & -4 \end{pmatrix}"
        self._assert_rejected(r, "M18_2025_q33_wrong_transpose_entry")

    # ------------------------------------------------------------------
    # Category 5: Incorrect Signs (5 mutations)
    # ------------------------------------------------------------------
    def test_cat05_incorrect_signs(self):
        # M19: 2024 Q19 product of roots -65 -> +65
        r = self._rec("tn-g10-2024-q19")
        r["final_answer_en"] = "Sum = -8, Product = 65"
        self._assert_rejected(r, "M19_2024_q19_flipped_product_sign")

        # M20: 2026 Q20 -1/5 -> +1/5 in EN
        r = self._rec("tn-g10-2026-q20")
        r["final_answer_en"] = "5, 1/5"
        self._assert_rejected(r, "M20_2026_q20_flipped_fraction_sign_en")

        # M21: 2025 Q35 k = -5 -> k = 5 in EN
        r = self._rec("tn-g10-2025-q35")
        r["final_answer_en"] = "k = 5"
        self._assert_rejected(r, "M21_2025_q35_flipped_k_sign")

        # M22: 2026 Q35 negative area -79 sq. units
        r = self._rec("tn-g10-2026-q35")
        r["final_answer_en"] = "-79 sq. units"
        self._assert_rejected(r, "M22_2026_q35_negative_area")

        # M23: 2026 Q27 negative probability -1/4
        r = self._rec("tn-g10-2026-q27")
        r["final_answer_en"] = "-1/4"
        self._assert_rejected(r, "M23_2026_q27_negative_probability")

    # ------------------------------------------------------------------
    # Category 6: Contradictory Tamil Explanations (5 mutations)
    # ------------------------------------------------------------------
    def test_cat06_contradictory_tamil_explanations(self):
        # M24: 2024 Q31 Tamil quick/deeply replaced with கூடுதல் = 999
        r = self._rec("tn-g10-2024-q31")
        r["quick_solution_ta"] = "கூடுதல் = 999"
        r["understand_deeply_ta"] = "கூடுதல் = 999"
        self._assert_rejected(r, "M24_2024_q31_tamil_summary_999")

        # M25: 2026 Q16 Tamil says சார்பு ஆகும் when EN says Not a function
        r = self._rec("tn-g10-2026-q16")
        r["final_answer_ta"] = "ஆம், R என்பது X-இலிருந்து Y-க்கான சார்பு ஆகும்."
        self._assert_rejected(r, "M25_2026_q16_tamil_function_reversal")

        # M26: 2025 Q22 Tamil says இணையானவை when EN says perpendicular
        r = self._rec("tn-g10-2025-q22")
        r["final_answer_ta"] = "இரு நேர்க்கோடுகளும் இணையானவை."
        self._assert_rejected(r, "M26_2025_q22_tamil_parallel_reversal")

        # M27: 2025 Q42 Tamil says மெய் மூலங்கள் உள்ளன when EN says No real roots
        r = self._rec("tn-g10-2025-q42")
        r["final_answer_ta"] = "இரு சமமற்ற மெய் மூலங்கள் உள்ளன (Delta = -24 < 0)"
        self._assert_rejected(r, "M27_2025_q42_tamil_roots_reversal")

        # M28: 2026 Q23 Tamil says சாய்வு 0 when EN says undefined
        r = self._rec("tn-g10-2026-q23")
        r["final_answer_ta"] = "சாய்வு வரையறுக்கப்பட்டுள்ளது (0)."
        self._assert_rejected(r, "M28_2026_q23_tamil_slope_reversal")

    # ------------------------------------------------------------------
    # Category 7: Incorrect Final Answers (EN text, EN math, TA text, TA math) (5 mutations)
    # ------------------------------------------------------------------
    def test_cat07_incorrect_final_answers(self):
        # M29: 2024 Q31 EN & TA text 52064, math still 52065
        r = self._rec("tn-g10-2024-q31")
        r["final_answer_en"] = "52064"
        r["final_answer_ta"] = "52064"
        self._assert_rejected(r, "M29_2024_q31_wrong_text_ans")

        # M30: 2024 Q31 EN math 52064, text still 52065
        r = self._rec("tn-g10-2024-q31")
        r["final_answer_math_en"] = "52064"
        self._assert_rejected(r, "M30_2024_q31_wrong_en_math_ans")

        # M31: 2024 Q31 TA math 52064, EN still 52065
        r = self._rec("tn-g10-2024-q31")
        r["final_answer_math_ta"] = "52064"
        self._assert_rejected(r, "M31_2024_q31_wrong_ta_math_ans")

        # M32: 2026 Q31 AP sum 19264 -> 19260 in TA
        r = self._rec("tn-g10-2026-q31")
        r["final_answer_ta"] = "19260"
        self._assert_rejected(r, "M32_2026_q31_wrong_ta_text_ans")

        # M33: 2026 Q41 probability 2/9 -> 5/4 (out of bounds > 1)
        r = self._rec("tn-g10-2026-q41")
        r["final_answer_en"] = "5/4"
        self._assert_rejected(r, "M33_2026_q41_prob_gt_1")

    # ------------------------------------------------------------------
    # Category 8: Missing Subparts / Missing Steps (4 mutations)
    # ------------------------------------------------------------------
    def test_cat08_missing_subparts_and_steps(self):
        # M34: 2024 Q31 truncated to 1 step
        r = self._rec("tn-g10-2024-q31")
        r["steps"] = r["steps"][:1]
        self._assert_rejected(r, "M34_2024_q31_truncated_steps")

        # M35: 2025 Q44b missing subpart (iii) 6 hours
        r = self._rec("tn-g10-2025-q44b")
        r["final_answer_en"] = "(i) k = 50 km/hr; (ii) 75 km"
        self._assert_rejected(r, "M35_2025_q44b_missing_subpart_iii")

        # M36: 2024 Q30 missing ordered pair (3, 7)
        r = self._rec("tn-g10-2024-q30")
        r["final_answer_en"] = "{(0,1), (1,3), (2,5)}"
        self._assert_rejected(r, "M36_2024_q30_missing_ordered_pair")

        # M37: 2026 Q42 missing Tamil explanation on step 2
        r = self._rec("tn-g10-2026-q42")
        r["steps"][1]["ta"] = ""
        self._assert_rejected(r, "M37_2026_q42_missing_tamil_step")

    # ------------------------------------------------------------------
    # Category 9: Incorrect Question Attribution & Scope Leaks (4 mutations)
    # ------------------------------------------------------------------
    def test_cat09_incorrect_attribution_and_scope(self):
        # M38: 2026 Q35 erroneously re-attributed to c10-5-ex5-1-q5-ii
        r = self._rec("tn-g10-2026-q35")
        r["referenced_triggle_ids"] = ["c10-5-ex5-1-q5-ii"]
        self._assert_rejected(r, "M38_2026_q35_bad_triggle_attribution")

        # M39: Year mismatch between examination_year and exam_question_id
        r = self._rec("tn-g10-2024-q31")
        r["examination_year"] = 2025
        self._assert_rejected(r, "M39_year_id_mismatch")

        # M40: Partial-scope violation on 2025 Q15 (leaking B × A)
        r = self._rec("tn-g10-2025-q15")
        r["question_en"] = r["question_en"] + " Also find B × A."
        self._assert_rejected(r, "M40_2025_q15_partial_scope_leak")

        # M41: Partial-scope violation on 2026 Q30 (leaking subpart (ii))
        r = self._rec("tn-g10-2026-q30")
        r["question_en"] = r["question_en"] + " (ii) second subpart"
        self._assert_rejected(r, "M41_2026_q30_partial_scope_leak")

    # ------------------------------------------------------------------
    # Category 10: Stale Fingerprints & Drift Detection (3 mutations)
    # ------------------------------------------------------------------
    def test_cat10_stale_fingerprints_and_drift(self):
        # M42: Stale per-record SHA-256 fingerprint detected by ExamGuard V0.4
        r = copy.deepcopy(self.by_id["tn-g10-2024-q31"])
        r["final_answer_en"] = "52,065"  # material content change without refreshing record_fingerprint_sha256
        res = eg4.verify_v06_record(r)
        self.assertTrue(any("stale_record_fingerprint" in e for e in res["math_errors"]), "Failed to detect stale record fingerprint")

        # M43: Upstream live textbook question drift triggers PatchInvalidationError
        drifted = copy.deepcopy(self.live)
        drifted["c10-5-ex5-4-q7"]["q_en"] = "MODIFIED UPSTREAM TEXTBOOK QUESTION"
        with self.assertRaises(bcd.PatchInvalidationError):
            bcd.build_canonical_records(live=drifted, verify_fingerprints=True)

        # M44: Upstream live textbook step count drift triggers PatchInvalidationError or StepLengthMismatchError
        drifted2 = copy.deepcopy(self.live)
        drifted2["c10-2-ex2-10-q1"]["steps"].append({"en": "extra", "ta": "", "eq": "", "math": None})
        with self.assertRaises((bcd.PatchInvalidationError, bcd.StepLengthMismatchError)):
            bcd.build_canonical_records(live=drifted2, verify_fingerprints=True)

    # ------------------------------------------------------------------
    # Valid Equivalent-Answer Controls (10 controls — must NOT be falsely rejected)
    # ------------------------------------------------------------------
    def test_valid_equivalent_answer_controls_10(self):
        # C01: Comma formatting 52,065 == 52065
        r = self._rec("tn-g10-2024-q31")
        r["final_answer_en"] = "52,065"
        self.assertTrue(eg4.verify_v06_record(r)["automated_math_passed"])

        # C02: Fraction vs decimal 9/2 cm == 4.5 cm
        r = self._rec("tn-g10-2025-q20")
        r["final_answer_en"] = "AC = 9/2 cm"
        r["final_answer_math_en"] = r"AC = \dfrac{9}{2}\text{ cm}"
        self.assertTrue(eg4.verify_v06_record(r)["overall_automated_pass"])

        # C03: 17/2 == 8.5 on 2025 Q21
        r = self._rec("tn-g10-2025-q21")
        r["final_answer_math_en"] = "a = 8.5"
        self.assertTrue(eg4.verify_v06_record(r)["automated_math_passed"])

        # C04: LaTeX pmatrix vs plain [[...]] on 2025 Q19 TA
        r = self._rec("tn-g10-2025-q19")
        r["final_answer_ta"] = r"AB = \begin{pmatrix} 5 & 3 \\ 5 & 9 \end{pmatrix}, BA = \begin{pmatrix} 4 & 2 \\ 5 & 10 \end{pmatrix}; AB \neq BA (சமமல்ல)"
        self.assertTrue(eg4.verify_v06_record(r)["overall_automated_pass"])

        # C05: LaTeX bmatrix vs pmatrix on 2025 Q19 EN math
        r = self._rec("tn-g10-2025-q19")
        r["final_answer_math_en"] = r"AB = \begin{bmatrix} 5 & 3 \\ 5 & 9 \end{bmatrix},\; BA = \begin{bmatrix} 4 & 2 \\ 5 & 10 \end{bmatrix},\; AB \neq BA"
        self.assertTrue(eg4.verify_v06_record(r)["automated_math_passed"])

        # C06: Braced exponent x^{2} - 5x + 4 = 0 on 2026 Q42
        r = self._rec("tn-g10-2026-q42")
        r["final_answer_math_en"] = "x^{2} - 5x + 4 = 0"
        self.assertTrue(eg4.verify_v06_record(r)["automated_math_passed"])

        # C07: Equivalent decimal probability 0.25 == 1/4 on 2026 Q27
        r = self._rec("tn-g10-2026-q27")
        r["final_answer_math_en"] = "0.25"
        self.assertTrue(eg4.verify_v06_record(r)["automated_math_passed"])

        # C08: Equivalent decimal 13.5 == 27/2 on 2026 Q18
        r = self._rec("tn-g10-2026-q18")
        r["final_answer_math_en"] = "13.5"
        self.assertTrue(eg4.verify_v06_record(r)["automated_math_passed"])

        # C09: Equivalent spacing in negative fraction on 2026 Q20
        r = self._rec("tn-g10-2026-q20")
        r["final_answer_math_en"] = r"5, -\frac{1}{5}"
        self.assertTrue(eg4.verify_v06_record(r)["automated_math_passed"])

        # C10: Geometry item stays needs_human_geometry_review even when computation passes
        r = self._rec("tn-g10-2024-q43b")
        res = eg4.verify_v06_record(r)
        self.assertTrue(res["automated_math_passed"])
        self.assertEqual(res["automated_math_status"], "needs_human_geometry_review")
        self.assertTrue(res["requires_human_geometry_review"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
