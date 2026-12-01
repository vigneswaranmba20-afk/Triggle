#!/usr/bin/env python3
"""
Tamil Parity Engine V1.0 — Comprehensive 15-Dimension Bilingual Audit (Exam Intelligence V0.6)
Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)

Audits all 138 Grade 10 SSLC examination sub-items deterministically across 15 dimensions:
  1. Mathematical meaning preservation     9. Question scope
  2. Numerical parity                     10. Mathematical terminology
  3. Variable names and bindings          11. Tamil grammar and sentence clarity
  4. Mathematical notation                12. Textbook-appropriate language
  5. Units and dimensions                 13. Quick & Understand Deeply consistency
  6. Positive and negative signs          14. Final answer consistency
  7. Inequalities                         15. Mark allocation parity
  8. Matrix ordering

Classifies every item into:
  - pass
  - needs_correction
  - needs_source_verification
  - needs_human_semantic_review

Automated language checks are NEVER represented as human teacher approval.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[3]
V04_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-4"
V05_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-5"

for d in (str(V04_DIR), str(V05_DIR)):
    if d not in sys.path:
        sys.path.insert(0, d)

import trace_examguard_v0_2 as eg2  # noqa: E402
import trace_examguard_v0_3 as eg3  # noqa: E402

# Raw English prose words that should not leak into textbook-grade Tamil sentences
# (Excludes valid mathematical symbols/function names: sin, cos, tan, cot, sec, cosec, log, cm, km, sq, cu, hr, min, AP, GP, HCF, LCM, LHS, RHS, QED, Option)
UNNECESSARY_ENGLISH_PROSE_RE = re.compile(
    r"\b(?:therefore|hence|because|where|since|find|prove|show|calculate|determine|substitute|simplify|solution|answer|step|given|required|thus|clearly)\b",
    re.I,
)

COLLOQUIAL_OR_BROKEN_TA_RE = re.compile(
    r"(?:Tamil review pending|pending translation|TODO|TBD|FIXME|\[translation\])",
    re.I,
)

# Valid SSLC mark bands by Part
PART_MARKS = {
    "Part I": 1,
    "Part II": 2,
    "Part III": 5,
    "Part IV": 8,
}


def _check_balanced_delimiters(text: str) -> bool:
    if not text:
        return True
    pairs = {"(": ")", "[": "]", "{": "}"}
    stack = []
    for ch in text:
        if ch in pairs:
            stack.append(pairs[ch])
        elif ch in ")]}":
            if not stack or stack[-1] != ch:
                return False
            stack.pop()
    return len(stack) == 0


def audit_bilingual_record(rec: dict, eg_result: dict) -> dict:
    """Run all 15 deterministic Tamil Parity Engine V1.0 checks on a single V0.6 record."""
    eid = rec["exam_question_id"]
    lang_errors = list(eg_result.get("language_errors", []))
    math_errors = list(eg_result.get("math_errors", []))

    ans_en = rec.get("final_answer_en", "")
    ans_ta = rec.get("final_answer_ta", "")
    ans_math_en = rec.get("final_answer_math_en", "")
    ans_math_ta = rec.get("final_answer_math_ta", "")
    steps = rec.get("steps") or []

    # Active Tamil wording (verified textbook question OR original practice-question paraphrase)
    orig_q = rec.get("original_question_wording") or {}
    paraphrase = rec.get("practice_question_paraphrase") or {}
    active_q_ta = orig_q.get("ta") or paraphrase.get("ta") or rec.get("question_ta", "")
    has_verbatim_q_ta = bool(orig_q.get("ta")) and orig_q.get("ta_status") not in (
        "withheld_pending_dge_permission",
        "incomplete_pending_verified_source",
    )

    all_ta_prose = [
        active_q_ta,
        rec.get("quick_solution_ta", ""),
        rec.get("understand_deeply_ta", ""),
        ans_ta,
    ] + [st.get("ta", "") for st in steps]
    joined_ta = " ".join(x for x in all_ta_prose if x)

    # Check 1: Mathematical meaning preservation (polarity reversals)
    polarity_issues = [e for e in lang_errors if "semantic_reversal" in e or "orientation_reversal" in e]

    # Check 2: Numerical parity
    num_issues = [e for e in lang_errors if "number_mismatch" in e or "numeric_value_disagreement" in e]

    # Check 3: Variable names and bindings
    binding_issues = [e for e in lang_errors if "binding_mismatch" in e or "ordered_pair_mismatch" in e]

    # Check 4: Mathematical notation (math_en vs math_ta, eq_en vs eq_ta)
    notation_issues = []
    for idx, st in enumerate(steps, 1):
        if st.get("math_en") and not st.get("math_ta"):
            notation_issues.append(f"step_{idx}_missing_math_ta")
        if st.get("eq_en") and not st.get("eq_ta"):
            notation_issues.append(f"step_{idx}_missing_eq_ta")

    # Check 5: Units and dimensions
    unit_issues = [e for e in lang_errors if "unit_mismatch" in e]

    # Check 6: Positive and negative signs
    sign_issues = []
    if ans_en and ans_ta:
        en_negs = [n for n in eg3.extract_numbers_normalized(ans_en) if n < 0]
        ta_negs = [n for n in eg3.extract_numbers_normalized(ans_ta) if n < 0]
        if bool(en_negs) != bool(ta_negs):
            sign_issues.append(f"sign_parity_mismatch:en_negs={en_negs},ta_negs={ta_negs}")

    # Check 7: Inequalities
    ineq_issues = [e for e in lang_errors if "inequality" in e]

    # Check 8: Matrix ordering
    matrix_issues = [e for e in lang_errors if "matrix" in e]

    # Check 9: Question scope
    scope_issues = []
    if eid == "tn-g10-2025-q15":
        if "B × A" in active_q_ta or "B × A" in ans_ta:
            scope_issues.append("partial_scope_leak_2025_q15_BxA")
    elif eid == "tn-g10-2026-q30":
        if "(ii)" in active_q_ta:
            scope_issues.append("partial_scope_leak_2026_q30_subpart_ii")
    elif eid == "tn-g10-2026-q36":
        if "B வழியே" in active_q_ta or "C வழியே" in active_q_ta:
            scope_issues.append("partial_scope_leak_2026_q36_altitudes_BC")

    # Check 10: Mathematical terminology & English prose leakage in Tamil
    english_leaks = sorted(set(m.group(0).lower() for m in UNNECESSARY_ENGLISH_PROSE_RE.finditer(joined_ta)))
    terminology_issues = [f"unnecessary_english_prose_in_tamil:{w}" for w in english_leaks]

    # Check 11: Tamil grammar & sentence clarity (non-empty Tamil, no placeholders, balanced delimiters in question)
    grammar_issues = []
    if not eg2.has_real_tamil(active_q_ta):
        grammar_issues.append("missing_tamil_question_or_paraphrase")
    if COLLOQUIAL_OR_BROKEN_TA_RE.search(joined_ta):
        grammar_issues.append("placeholder_or_pending_marker_in_tamil")
    if any(not eg2.has_real_tamil(st.get("ta", "")) for st in steps):
        grammar_issues.append("missing_tamil_step_explanation")
    if not _check_balanced_delimiters(active_q_ta):
        grammar_issues.append("unbalanced_delimiters_in_tamil_question")

    # Check 12: Textbook-appropriate language register (combining English leakage + placeholder checks)
    register_issues = list(terminology_issues) + [g for g in grammar_issues if "placeholder" in g]

    # Check 13: Quick Solution & Understand Deeply consistency
    summary_issues = [e for e in lang_errors if "quick_solution_ta" in e or "understand_deeply_ta" in e]

    # Check 14: Final answer consistency
    answer_issues = [
        e for e in lang_errors
        if any(k in e for k in ("final_answer", "mcq_option", "tamil_answer"))
    ]

    # Check 15: Mark allocation parity
    mark_issues = []
    expected_m = PART_MARKS.get(rec.get("part", ""))
    if expected_m is not None and rec.get("marks") != expected_m:
        mark_issues.append(f"mark_part_mismatch:part={rec.get('part')},marks={rec.get('marks')},expected={expected_m}")

    dimensions = {
        "1_mathematical_meaning_preservation": len(polarity_issues) == 0,
        "2_numerical_parity": len(num_issues) == 0,
        "3_variable_names_and_bindings": len(binding_issues) == 0,
        "4_mathematical_notation": len(notation_issues) == 0,
        "5_units_and_dimensions": len(unit_issues) == 0,
        "6_positive_and_negative_signs": len(sign_issues) == 0,
        "7_inequalities": len(ineq_issues) == 0,
        "8_matrix_ordering": len(matrix_issues) == 0,
        "9_question_scope": len(scope_issues) == 0,
        "10_mathematical_terminology": len(terminology_issues) == 0,
        "11_tamil_grammar_and_clarity": len(grammar_issues) == 0,
        "12_textbook_appropriate_language": len(register_issues) == 0,
        "13_quick_and_deeply_consistency": len(summary_issues) == 0,
        "14_final_answer_consistency": len(answer_issues) == 0,
        "15_mark_allocation": len(mark_issues) == 0,
    }

    hard_defects = (
        polarity_issues
        + num_issues
        + binding_issues
        + notation_issues
        + unit_issues
        + sign_issues
        + ineq_issues
        + matrix_issues
        + scope_issues
        + grammar_issues
        + summary_issues
        + answer_issues
        + mark_issues
    )

    unresolved_notes = []
    if hard_defects:
        audit_status = "needs_correction"
        unresolved_notes.extend(hard_defects)
    elif not has_verbatim_q_ta:
        audit_status = "needs_source_verification"
        unresolved_notes.append(
            "Verbatim DGE Tamil question wording withheld pending written DGE permission; original bilingual practice paraphrase passed automated parity checks."
        )
    elif rec.get("geometry_review", {}).get("required") or bool(rec.get("patches_applied")) or bool(terminology_issues):
        audit_status = "needs_human_semantic_review"
        if rec.get("geometry_review", {}).get("required"):
            unresolved_notes.append("Geometry proof/construction Tamil wording requires human mathematics teacher review.")
        if rec.get("patches_applied"):
            unresolved_notes.append("V0.4 isolated Tamil remediation / partial-scope patch requires human Tamil teacher sign-off.")
        if terminology_issues:
            unresolved_notes.extend(terminology_issues)
    else:
        audit_status = "pass"

    return {
        "exam_question_id": eid,
        "audit_status": audit_status,
        "automated_parity_passed": len(hard_defects) == 0,
        "dimensions_passed_count": sum(1 for v in dimensions.values() if v),
        "dimensions_total": len(dimensions),
        "dimensions": dimensions,
        "hard_defects": hard_defects,
        "terminology_warnings": terminology_issues,
        "unresolved_issues": unresolved_notes,
        "automated_check_is_human_approval": False,
        "human_tamil_teacher_approval": False,
    }
