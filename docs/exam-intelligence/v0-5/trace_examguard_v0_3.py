#!/usr/bin/env python3
"""
TRACE ExamGuard V0.3 — Canonical Bilingual Verification Engine (Project Exam Intelligence V0.5)
Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)

Repairs all five demonstrated V0.4 verification failure classes at the architectural level
(zero hardcoded rejection strings):
  1. Independent validation of EVERY displayed answer representation (final_answer_en,
     final_answer_math_en, final_answer_ta, final_answer_math_ta) plus cross-field agreement.
  2. Meaningful intermediate step validation: safe exact-Fraction arithmetic equality
     soundness, within-step eq/math agreement, and variable-binding consistency across steps
     (including quadratic formation x^2 - Sx + P = 0 consistency).
  3. Structured mathematical comparison preserving variable bindings (e.g., AB vs BA),
     matrix entry positions, ordered-pair order, signs, units, and inequality direction.
  4. Mathematical consistency checks on Quick Solution and Understand Deeply (EN & TA).
  5. Preservation and validation of Tamil-specific mathematical fields (eq_ta, math_ta,
     final_answer_ta, final_answer_math_ta) and honest "needs_review" reporting when
     verification or question wording is incomplete.
"""

from __future__ import annotations

from fractions import Fraction
import json
import math
from pathlib import Path
import re
import sys

REPO_ROOT = Path(__file__).resolve().parents[3]
V04_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-4"
V05_DIR = Path(__file__).resolve().parent

if str(V04_DIR) not in sys.path:
    sys.path.insert(0, str(V04_DIR))
if str(V05_DIR) not in sys.path:
    sys.path.insert(0, str(V05_DIR))

import trace_examguard_v0_2 as eg2  # noqa: E402
import build_canonical_dataset as bcd  # noqa: E402


PEDAGOGICAL_CONSTANTS = {
    Fraction(x) for x in (0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 30, 45, 60, 90, 100, 180, 360)
}

PROSE_ONLY_MATH_FIELD_ERRORS = (
    "missing_or_wrong_unit",
    "expected_unit_",
    "missing_mcq_option",
    "mcq_option_mismatch",
)


# ---------------------------------------------------------------------------
# Safe Exact-Fraction Recursive-Descent Arithmetic Evaluator (No eval)
# ---------------------------------------------------------------------------

_TOKEN_RE = re.compile(r"\s*(\d+(?:\.\d+)?|[+\-*/^()])\s*")


def _safe_eval_pure_arithmetic(expr: str) -> Fraction | None:
    """Safely evaluate a pure numeric arithmetic expression using exact Fraction arithmetic."""
    s = expr.strip()
    if not s or len(s) > 80:
        return None
    if re.search(r"[A-Za-z\u0B80-\u0BFF,]|(?:\.\.)|!|<|>|~|%", s):
        return None
    if not re.fullmatch(r"[0-9\s\+\-\*/\^\.\(\)]+", s):
        return None

    # Insert explicit '*' for implicit multiplication like 2(3) or (2)(3)
    s = re.sub(r"(\d)\s*\(", r"\1*(", s)
    s = re.sub(r"\)\s*(\d)", r")*\1", s)
    s = re.sub(r"\)\s*\(", r")*(", s)

    tokens = []
    pos = 0
    while pos < len(s):
        m = _TOKEN_RE.match(s, pos)
        if not m:
            return None
        tokens.append(m.group(1))
        pos = m.end()
    if not tokens:
        return None

    idx = [0]

    def peek():
        return tokens[idx[0]] if idx[0] < len(tokens) else None

    def consume():
        t = tokens[idx[0]]
        idx[0] += 1
        return t

    def parse_expr() -> Fraction:
        val = parse_term()
        while peek() in ("+", "-"):
            op = consume()
            rhs = parse_term()
            val = val + rhs if op == "+" else val - rhs
        return val

    def parse_term() -> Fraction:
        val = parse_power()
        while peek() in ("*", "/"):
            op = consume()
            rhs = parse_power()
            if op == "*":
                val = val * rhs
            else:
                if rhs == 0:
                    raise ZeroDivisionError()
                val = val / rhs
        return val

    def parse_power() -> Fraction:
        base = parse_unary()
        if peek() == "^":
            consume()
            exp = parse_power()
            if exp.denominator != 1 or abs(exp.numerator) > 12:
                raise ValueError("exponent out of bounds")
            return base ** exp.numerator
        return base

    def parse_unary() -> Fraction:
        if peek() == "+":
            consume()
            return parse_unary()
        if peek() == "-":
            consume()
            return -parse_unary()
        return parse_atom()

    def parse_atom() -> Fraction:
        t = peek()
        if t == "(":
            consume()
            val = parse_expr()
            if peek() != ")":
                raise ValueError("unmatched paren")
            consume()
            return val
        if t is not None and re.fullmatch(r"\d+(?:\.\d+)?", t):
            consume()
            return Fraction(t)
        raise ValueError(f"unexpected token {t}")

    try:
        res = parse_expr()
        if idx[0] != len(tokens):
            return None
        return res
    except Exception:
        return None


# ---------------------------------------------------------------------------
# Structured Mathematical Parsers (Named Matrices, Variable Bindings, Pairs)
# ---------------------------------------------------------------------------

def _normalize_for_parsing(text: str) -> str:
    """Normalize commas in large numbers (52,065 -> 52065), \\text{...}, and LaTeX/Unicode math."""
    if not text:
        return ""
    s = str(text)
    s = re.sub(r"\\text\{([^{}]*)\}", r"\1", s)
    # Remove thousands commas ONLY outside set braces {...} (so {4,9,25,49,121} stays intact)
    if "{" not in s or "\\frac" in s or "\\dfrac" in s or "\\begin" in s:
        if not re.search(r"\\?\{[^{}]*,[^{}]*\}", s):
            s = re.sub(r"(?<=\d),(?=\d{3}(?:\D|$))", "", s)
    s = eg2.normalize_math(s)
    s = re.sub(r"\^\{([0-9A-Za-z]+)\}", r"^\1", s)
    s = re.sub(r"\(\s*([+-]?\d+(?:\.\d+)?)\s*\)\s*/\s*\(\s*([+-]?\d+(?:\.\d+)?)\s*\)", r"\1/\2 ", s)
    return s


def extract_numbers_normalized(text: str) -> list[Fraction]:
    return eg2.extract_fractions_and_numbers(_normalize_for_parsing(text))


def extract_named_matrices(text: str) -> dict[str, list[list[Fraction]]]:
    """Extract named 2D matrices preserving variable bindings (e.g., AB vs BA)."""
    if not text:
        return {}
    s = _normalize_for_parsing(text)
    named = {}

    for m in re.finditer(r"\b([A-Za-z][A-Za-z0-9']{0,4})\s*=\s*(\[\s*\[.*?\]\s*\])", s, re.S):
        name = m.group(1)
        mats = eg2.extract_matrices(m.group(2))
        if mats:
            named[name] = [[Fraction(v) for v in row] for row in mats[0]]

    for m in re.finditer(
        r"\b([A-Za-z][A-Za-z0-9']{0,4})\s*=\s*\\begin\{[pb]matrix\}(.*?)\\end\{[pb]matrix\}",
        s,
        re.S,
    ):
        name = m.group(1)
        rows = []
        for row_str in re.split(r"\\\\", m.group(2)):
            row_str = row_str.strip()
            if not row_str:
                continue
            row_vals = []
            for c in row_str.split("&"):
                nums = extract_numbers_normalized(c)
                if len(nums) == 1:
                    row_vals.append(nums[0])
            if row_vals:
                rows.append(row_vals)
        if rows:
            named[name] = rows

    return named


def extract_all_matrices_ordered(text: str) -> list[list[list[Fraction]]]:
    if not text:
        return []
    s = _normalize_for_parsing(text)
    mats = [[[Fraction(v) for v in row] for row in m] for m in eg2.extract_matrices(s)]
    if not mats:
        for m in re.finditer(r"\\begin\{[pb]matrix\}(.*?)\\end\{[pb]matrix\}", s, re.S):
            rows = []
            for row_str in re.split(r"\\\\", m.group(1)):
                row_str = row_str.strip()
                if not row_str:
                    continue
                row_vals = []
                for c in row_str.split("&"):
                    nums = extract_numbers_normalized(c)
                    if len(nums) == 1:
                        row_vals.append(nums[0])
                if row_vals:
                    rows.append(row_vals)
            if rows:
                mats.append(rows)
    return mats


def extract_ordered_pairs_preserved(text: str) -> list[tuple[Fraction, Fraction]]:
    """Extract ordered pairs (x, y) preserving coordinate order (x, y) != (y, x)."""
    if not text:
        return []
    s = _normalize_for_parsing(text)
    pairs = []
    num_pat = r"[+-]?\d+(?:\.\d+)?(?:/\d+)?"
    for m in re.finditer(rf"\(\s*({num_pat})\s*,\s*({num_pat})\s*\)", s):
        try:
            pairs.append((Fraction(m.group(1)), Fraction(m.group(2))))
        except Exception:
            continue
    return pairs


def _split_equation_clauses(raw_text: str) -> list[str]:
    """Split multi-equation strings on commas (outside parens/brackets), semicolons, line breaks, \\quad, and \\implies."""
    if not raw_text:
        return []
    s = re.sub(r"\\implies|=>|⇒|\\q?quad|\\\\|;|\n", " || ", str(raw_text))
    clauses = []
    for chunk in s.split(" || "):
        depth = 0
        buf = []
        for ch in chunk:
            if ch in "([{":
                depth += 1
            elif ch in ")]}":
                depth = max(0, depth - 1)
            if ch == "," and depth == 0:
                clauses.append("".join(buf).strip())
                buf = []
            else:
                buf.append(ch)
        if buf:
            clauses.append("".join(buf).strip())
    return [c for c in clauses if c]


def extract_scalar_variable_bindings(text: str) -> list[tuple[str, Fraction]]:
    """
    Extract explicit pure numeric variable bindings like `S = 5`, `P = 4`, or the final
    numeric value of an equality chain `S = (alpha^2 + beta^2)/(alpha*beta)^2 = ... = 5`.
    """
    if not text:
        return []
    bindings = []
    for clause in _split_equation_clauses(text):
        norm = _normalize_for_parsing(clause)
        if any(op in norm for op in ("!=", "<=", ">=", "~=", "===")):
            continue
        if "=" not in norm:
            continue
        parts = [p.strip() for p in norm.split("=")]
        if len(parts) < 2:
            continue
        lhs = parts[0]
        rhs = parts[-1]
        m_var = re.fullmatch(r"([A-Za-z](?:_[0-9a-zA-Z]+|[0-9])?)", lhs)
        if not m_var:
            continue
        var = m_var.group(1)
        rhs_clean = re.sub(
            r"\s*(?:cm|m|km|sq\.?\s*units?|cu\.?\s*units?|units?|deg|hrs?|years?|days?)\s*\.?$",
            "",
            rhs,
            flags=re.I,
        ).strip()
        val = _safe_eval_pure_arithmetic(rhs_clean)
        if val is not None:
            bindings.append((var, val))
    return bindings


# ---------------------------------------------------------------------------
# Intermediate Step Arithmetic Soundness & Variable Binding Checks (Fixes C)
# ---------------------------------------------------------------------------

def check_step_arithmetic_equalities(rec: dict) -> list[str]:
    """
    Validate every step's eq_en, math_en, eq_ta, math_ta for:
      1. False pure-arithmetic equalities (e.g., `2 + 3 = 6`).
      2. Within-step scalar binding disagreement between eq and math, or EN and TA.
      3. General quadratic formation consistency: if steps bind S and P and the final
         answer is a monic quadratic x^2 + bx + c = 0, then S must equal -b and P must equal c!
    """
    errors = []
    step_bindings = {}

    for idx, st in enumerate(rec.get("steps") or [], 1):
        fields = {
            "eq_en": st.get("eq_en") or st.get("eq") or "",
            "math_en": st.get("math_en") or (st.get("math") if isinstance(st.get("math"), str) else ""),
            "eq_ta": st.get("eq_ta") or "",
            "math_ta": st.get("math_ta") or "",
        }
        # 1. Pure arithmetic equality check on each field
        for fname, raw in fields.items():
            if not raw:
                continue
            for clause in _split_equation_clauses(raw):
                norm = _normalize_for_parsing(clause)
                if any(op in norm for op in ("!=", "<=", ">=", "~=", "===", "=>", "->")):
                    continue
                if "=" not in norm:
                    continue
                parts = [p.strip() for p in norm.split("=")]
                evaluated = []
                for p in parts:
                    v = _safe_eval_pure_arithmetic(p)
                    if v is not None:
                        evaluated.append((p, v))
                if len(evaluated) >= 2:
                    base_p, base_v = evaluated[0]
                    for other_p, other_v in evaluated[1:]:
                        if base_v != other_v:
                            errors.append(
                                f"step_{idx}_{fname}_false_arithmetic_equality:{base_p}={base_v}!=({other_p}={other_v})"
                            )

            for var, val in extract_scalar_variable_bindings(raw):
                step_bindings.setdefault(var, []).append((idx, fname, val))

        # 2. Within-step scalar binding agreement between eq_en/math_en, eq_ta/math_ta, eq_en/eq_ta
        for pair_a, pair_b in (("eq_en", "math_en"), ("eq_ta", "math_ta"), ("eq_en", "eq_ta")):
            va = fields[pair_a]
            vb = fields[pair_b]
            if not va or not vb:
                continue
            ba = dict(extract_scalar_variable_bindings(va))
            bb = dict(extract_scalar_variable_bindings(vb))
            for var in set(ba) & set(bb):
                if ba[var] != bb[var]:
                    errors.append(
                        f"step_{idx}_binding_disagreement_{pair_a}_vs_{pair_b}:{var}={ba[var]}!={bb[var]}"
                    )

    # 3. General quadratic-formation consistency: if steps bind S (sum of roots) or P (product of roots)
    #    and final_answer_en is a monic quadratic x^2 + bx + c = 0, then S == -b and P == c!
    ans_norm = _normalize_for_parsing(rec.get("final_answer_en", "")).replace(" ", "")
    m_quad = re.search(r"x\^2([+-]\d*)x([+-]\d+)=0", ans_norm)
    if m_quad and ("S" in step_bindings or "P" in step_bindings):
        b_raw = m_quad.group(1)
        b_val = Fraction(1) if b_raw == "+" else (Fraction(-1) if b_raw == "-" else Fraction(b_raw))
        c_val = Fraction(m_quad.group(2))
        expected_S = -b_val
        expected_P = c_val
        for idx, fname, val in step_bindings.get("S", []):
            if val != expected_S:
                errors.append(
                    f"step_{idx}_{fname}_quadratic_sum_binding_inconsistency:S={val},expected={expected_S}"
                )
        for idx, fname, val in step_bindings.get("P", []):
            if val != expected_P:
                errors.append(
                    f"step_{idx}_{fname}_quadratic_product_binding_inconsistency:P={val},expected={expected_P}"
                )

    return errors


# ---------------------------------------------------------------------------
# Cross-Field Answer Representation Agreement (Fixes A, B, D)
# ---------------------------------------------------------------------------

def _to_v02_view(rec: dict, ans_en_override=None, ans_math_override=None) -> dict:
    steps_v2 = []
    for st in rec.get("steps") or []:
        steps_v2.append({
            "en": st.get("en", ""),
            "ta": st.get("ta", ""),
            "eq": st.get("eq_en") if "eq_en" in st else st.get("eq", ""),
            "math": st.get("math_en") if "math_en" in st else st.get("math", ""),
        })
    return {
        "exam_question_id": rec["exam_question_id"],
        "source_type": rec.get("source_type", ""),
        "classification": rec.get("classification", ""),
        "referenced_triggle_ids": rec.get("referenced_triggle_ids", []),
        "reuse_scope": rec.get("reuse_scope", ""),
        "question_en": rec.get("question_en") or rec.get("analytical_descriptor_en") or "",
        "question_ta": rec.get("question_ta", ""),
        "quick_solution_en": rec.get("quick_solution_en", ""),
        "quick_solution_ta": rec.get("quick_solution_ta", ""),
        "understand_deeply_en": rec.get("understand_deeply_en", ""),
        "understand_deeply_ta": rec.get("understand_deeply_ta", ""),
        "steps": steps_v2,
        "final_answer_en": rec.get("final_answer_en", "") if ans_en_override is None else ans_en_override,
        "final_answer_ta": rec.get("final_answer_ta", ""),
        "final_answer_math": (
            (rec.get("final_answer_math_en") if "final_answer_math_en" in rec else rec.get("final_answer_math", ""))
            if ans_math_override is None
            else ans_math_override
        ),
        "final_answer_math_ta": rec.get("final_answer_math_ta", ""),
    }


def _extract_primary_answer_signature(text: str) -> dict:
    norm = _normalize_for_parsing(text)
    return {
        "norm": norm,
        "has_symbolic_var": bool(re.search(r"\b[nxy]\b|\^n", norm)),
        "nums": extract_numbers_normalized(text),
        "named_matrices": extract_named_matrices(text),
        "matrices": extract_all_matrices_ordered(text),
        "ordered_pairs": extract_ordered_pairs_preserved(text),
        "scalar_bindings": extract_scalar_variable_bindings(text),
        "inequalities": eg2._extract_inequalities(text),
    }


def _check_structured_agreement(sig_a: dict, sig_b: dict, label_a: str, label_b: str) -> list[str]:
    """Compare two answer signatures preserving bindings, matrix positions, pair order, inequalities."""
    errors = []

    # 1. Named matrix bindings (e.g., AB vs BA)
    if sig_a["named_matrices"] and sig_b["named_matrices"]:
        for name, mat_a in sig_a["named_matrices"].items():
            if name in sig_b["named_matrices"] and sig_b["named_matrices"][name] != mat_a:
                errors.append(f"named_matrix_binding_mismatch:{label_a}_vs_{label_b}:{name}")
    elif sig_a["matrices"] and sig_b["matrices"]:
        if sig_a["matrices"] != sig_b["matrices"]:
            errors.append(f"matrix_position_or_order_mismatch:{label_a}_vs_{label_b}")

    # 2. Ordered pairs (coordinate order preserved)
    if sig_a["ordered_pairs"] and sig_b["ordered_pairs"]:
        if set(sig_a["ordered_pairs"]) != set(sig_b["ordered_pairs"]):
            errors.append(f"ordered_pair_mismatch:{label_a}_vs_{label_b}")

    # 3. Named scalar bindings (e.g., x = 3, y = 5 vs x = 5, y = 3)
    if sig_a["scalar_bindings"] and sig_b["scalar_bindings"]:
        map_a = {}
        for k, v in sig_a["scalar_bindings"]:
            map_a.setdefault(k, set()).add(v)
        map_b = {}
        for k, v in sig_b["scalar_bindings"]:
            map_b.setdefault(k, set()).add(v)
        for k in set(map_a) & set(map_b):
            if map_a[k] != map_b[k]:
                errors.append(f"scalar_binding_mismatch:{label_a}_vs_{label_b}:{k}")

    # 4. Inequality direction
    if sig_a["inequalities"] and sig_b["inequalities"]:
        if sig_a["inequalities"] != sig_b["inequalities"]:
            errors.append(
                f"inequality_direction_mismatch:{label_a}={sig_a['inequalities']},{label_b}={sig_b['inequalities']}"
            )

    # 5. Numeric set agreement for non-symbolic, non-matrix, non-pair scalar answers
    if (
        sig_a["nums"]
        and sig_b["nums"]
        and not sig_a["matrices"]
        and not sig_b["matrices"]
        and not sig_a["ordered_pairs"]
        and not sig_b["ordered_pairs"]
        and not (sig_a["has_symbolic_var"] and sig_b["has_symbolic_var"])
    ):
        set_a = set(sig_a["nums"])
        set_b = set(sig_b["nums"])
        if set_a != set_b:
            diff_a = set_a - set_b
            diff_b = set_b - set_a
            if diff_a and diff_b:
                errors.append(
                    f"numeric_value_disagreement:{label_a}={[str(x) for x in sorted(set_a)]},{label_b}={[str(x) for x in sorted(set_b)]}"
                )

    return errors


# ---------------------------------------------------------------------------
# Quick Solution & Understand Deeply Mathematical Consistency (Fixes E)
# ---------------------------------------------------------------------------

def check_summary_math_consistency(rec: dict) -> list[str]:
    """
    Check quick_solution_en, quick_solution_ta, understand_deeply_en, understand_deeply_ta
    for mathematical consistency against the verified solution vocabulary.
    """
    errors = []

    vocab_sources = [
        rec.get("question_en", ""),
        rec.get("analytical_descriptor_en", ""),
        rec.get("final_answer_en", ""),
        rec.get("final_answer_math_en") or rec.get("final_answer_math", ""),
    ]
    for st in rec.get("steps") or []:
        vocab_sources.append(st.get("en", ""))
        vocab_sources.append(st.get("eq_en") or st.get("eq", ""))
        m = st.get("math_en") if "math_en" in st else st.get("math", "")
        if isinstance(m, str):
            vocab_sources.append(m)

    verified_nums = set(PEDAGOGICAL_CONSTANTS)
    for src in vocab_sources:
        for n in extract_numbers_normalized(src):
            verified_nums.add(n)
            verified_nums.add(-n)

    en_summary_nums = {
        "quick": set(extract_numbers_normalized(rec.get("quick_solution_en", ""))),
        "deeply": set(extract_numbers_normalized(rec.get("understand_deeply_en", ""))),
    }

    for field, kind, is_ta in (
        ("quick_solution_en", "quick", False),
        ("quick_solution_ta", "quick", True),
        ("understand_deeply_en", "deeply", False),
        ("understand_deeply_ta", "deeply", True),
    ):
        text = rec.get(field, "")
        if not text or not str(text).strip():
            errors.append(f"missing_{field}")
            continue
        if is_ta and not eg2.has_real_tamil(text):
            has_english_words = bool(re.search(r"\b[A-Za-z]{3,}\b", text))
            if has_english_words or "=" not in text:
                errors.append(f"non_tamil_{field}")

        norm = _normalize_for_parsing(text)
        allowed = (verified_nums | en_summary_nums[kind]) if is_ta else verified_nums

        # 1. Explicit scalar `= <number>` assignment (exclude variable coefficients, /0, and compound RHS like = 267 * 195)
        for m in re.finditer(r"=\s*([+-]?\d+(?:\.\d+)?(?:/\d+)?)(?!\d|\.\d|/|(?:\s*[A-Za-z])|(?:\s*[\+\-\*])|(?:\s*/\s*0\b))", norm):
            try:
                val = Fraction(m.group(1))
            except Exception:
                continue
            matched = (val in allowed) or any(
                abs(float(val) - float(v)) <= 0.11 for v in allowed if v not in PEDAGOGICAL_CONSTANTS
            )
            if not matched:
                prefix = norm[:m.start()]
                lhs_chunk = re.split(r"[,;:\n=]|=>|->", prefix)[-1].strip()
                m_arith = re.search(r"([0-9\(\)][0-9\s\+\-\*/\^\.\(\)]*)$", lhs_chunk)
                if m_arith:
                    lhs_val = _safe_eval_pure_arithmetic(m_arith.group(1))
                    if lhs_val is not None and abs(float(lhs_val) - float(val)) <= 0.11:
                        matched = True
                if not matched:
                    # Also handle a * sqrt(b) = approx_val (e.g. 200*sqrt(3) = 346.4)
                    m_rad = re.search(r"(\d+(?:\.\d+)?)\s*\*\s*sqrt\s*\(\s*(\d+(?:\.\d+)?)\s*\)$", lhs_chunk)
                    if m_rad:
                        rad_val = float(m_rad.group(1)) * math.sqrt(float(m_rad.group(2)))
                        if abs(rad_val - float(val)) <= 0.11:
                            matched = True
            if not matched:
                errors.append(f"{field}_contradictory_assignment:={val}")

        # 2. Any non-trivial number in TA summary not present in verified vocab or EN summary
        if is_ta:
            cleaned_for_ordinals = re.sub(r"\b\d+\s*-\s*வது", "", text)
            for n in extract_numbers_normalized(cleaned_for_ordinals):
                if n in allowed:
                    continue
                if any(abs(float(n) - float(v)) <= 0.11 for v in allowed if v not in PEDAGOGICAL_CONSTANTS):
                    continue
                if re.search(rf"{re.escape(str(n))}\s*/\s*0\b", norm):
                    continue
                if abs(n) > 10 or n.denominator != 1:
                    errors.append(f"{field}_unexplained_number:{n}")

    return errors


# ---------------------------------------------------------------------------
# Main V0.3 Verification Entrypoint
# ---------------------------------------------------------------------------

def verify_canonical_record(rec: dict) -> dict:
    """
    Verify a single canonical Grade 10 exam record with TRACE ExamGuard V0.3.
    Separates automated math checks, automated language checks, question wording completeness,
    geometry human review requirement, human editorial approval, and publication clearance.
    """
    eid = rec["exam_question_id"]
    verifier = eg2.VERIFIERS.get(eid)
    if verifier is None:
        return {
            "exam_question_id": eid,
            "automated_math_status": "failed",
            "automated_language_check_status": "failed",
            "math_errors": ["no_independent_verifier_registered"],
            "language_errors": ["verifier_missing"],
            "overall_automated_pass": False,
            "needs_review": True,
            "human_editorial_approval": False,
            "publication_cleared": False,
        }

    math_errors = []
    language_errors = []

    ans_en = rec.get("final_answer_en", "")
    ans_math_en = rec.get("final_answer_math_en") if "final_answer_math_en" in rec else rec.get("final_answer_math", "")
    ans_ta = rec.get("final_answer_ta", "")
    ans_math_ta = rec.get("final_answer_math_ta", "")

    # 1. Validate final_answer_en INDEPENDENTLY (never concatenated with final_answer_math)
    ans_en_norm = _normalize_for_parsing(ans_en)
    view_en_text = _to_v02_view(rec, ans_en_override=ans_en_norm, ans_math_override="")
    try:
        res_en = verifier(view_en_text)
    except Exception as exc:
        res_en = {"expected": None, "exactness": "error", "unit": "none", "errors": [f"verifier_exception:{exc}"]}

    requires_geom_human = bool(res_en.get("requires_human_geometry_review", False))
    expected_unit = res_en.get("unit", "none")

    for err in res_en.get("errors", []):
        math_errors.append(f"en_text:{err}")

    # 2. Validate final_answer_math_en INDEPENDENTLY when non-empty
    if ans_math_en and str(ans_math_en).strip():
        ans_math_norm = _normalize_for_parsing(ans_math_en)
        sig_en = _extract_primary_answer_signature(ans_en)
        sig_math_en = _extract_primary_answer_signature(ans_math_en)

        # Run verifier on normalized math field unless it is a pure symbolic relation omitting parenthetical proof ratio
        # (e.g., `DE \parallel BC` when ans_en is `Proved: DE || BC (since AD/DB = AE/EC = 1/3)`)
        pure_symbolic_relation_without_nums = (
            not sig_math_en["nums"]
            and not sig_math_en["matrices"]
            and not sig_math_en["ordered_pairs"]
            and ("||" in sig_math_en["norm"] or "perp" in sig_math_en["norm"])
        )
        if not pure_symbolic_relation_without_nums:
            view_en_math = _to_v02_view(rec, ans_en_override=ans_math_norm, ans_math_override="")
            try:
                res_math = verifier(view_en_math)
            except Exception as exc:
                res_math = {"errors": [f"verifier_exception:{exc}"]}
            for err in res_math.get("errors", []):
                if any(err.startswith(p) for p in PROSE_ONLY_MATH_FIELD_ERRORS):
                    continue
                if err in ("missing_conclusion_text", "missing_word_conclusion") and not re.search(r"[a-z]{4,}", ans_math_norm, re.I):
                    continue
                math_errors.append(f"en_math:{err}")

        # Cross-field agreement between final_answer_en and final_answer_math_en
        for err in _check_structured_agreement(sig_en, sig_math_en, "final_answer_en", "final_answer_math_en"):
            math_errors.append(err)

    # 3. Validate final_answer_math_ta INDEPENDENTLY when non-empty
    if ans_math_ta and str(ans_math_ta).strip():
        sig_en = _extract_primary_answer_signature(ans_en)
        sig_math_ta = _extract_primary_answer_signature(ans_math_ta)
        for err in _check_structured_agreement(sig_en, sig_math_ta, "final_answer_en", "final_answer_math_ta"):
            language_errors.append(err)

    # 4. Step-level arithmetic soundness + within-step eq/math agreement + quadratic/derivation binding checks
    math_errors.extend(check_step_arithmetic_equalities(rec))

    # 5. Structured Tamil answer validation (preserving matrix bindings, ordered pairs, signs, units, inequalities)
    effective_ta_ans = ans_ta or ans_math_ta
    if effective_ta_ans:
        sig_en = _extract_primary_answer_signature(ans_en)
        sig_ta = _extract_primary_answer_signature(effective_ta_ans)
        for err in _check_structured_agreement(sig_en, sig_ta, "final_answer_en", "final_answer_ta"):
            language_errors.append(err)

        if ans_math_en:
            sig_m = _extract_primary_answer_signature(ans_math_en)
            if sig_m["named_matrices"] and sig_ta["named_matrices"]:
                for name, mat_m in sig_m["named_matrices"].items():
                    if name in sig_ta["named_matrices"] and sig_ta["named_matrices"][name] != mat_m:
                        msg = f"named_matrix_binding_mismatch:final_answer_math_en_vs_final_answer_ta:{name}"
                        if msg not in language_errors:
                            language_errors.append(msg)

    # 6. Run V0.4 Tamil polarity / option / unit / step checks
    v02_full = _to_v02_view(rec)
    ta_v02 = eg2.check_tamil_semantic_parity(v02_full, expected_unit=expected_unit)
    for issue in ta_v02["issues"]:
        if issue == "missing_tamil_question":
            continue
        if issue not in language_errors:
            language_errors.append(issue)

    # 7. Quick Solution & Understand Deeply mathematical consistency (EN & TA)
    for err in check_summary_math_consistency(rec):
        if "_ta" in err:
            language_errors.append(err)
        else:
            math_errors.append(err)

    # 8. Step-level presence checks (both EN and TA)
    steps = rec.get("steps") or []
    for idx, st in enumerate(steps, 1):
        if not st.get("en"):
            math_errors.append(f"step_{idx}_missing_en")
        if not eg2.has_real_tamil(st.get("ta", "")):
            language_errors.append(f"step_{idx}_missing_tamil_explanation")

    # 9. Honest Question Wording Status (a Tamil concept title is NOT a translated question)
    q_en_status = rec.get("question_en_status") or (
        "verified_textbook_source" if rec.get("question_en") else "incomplete_descriptor_only"
    )
    q_ta_status = rec.get("question_ta_status") or (
        "verified_textbook_source" if eg2.has_real_tamil(rec.get("question_ta", "")) else "incomplete_pending_verified_source"
    )
    q_en_complete = bool(rec.get("question_en")) and not str(q_en_status).startswith("incomplete")
    q_ta_complete = eg2.has_real_tamil(rec.get("question_ta", "")) and not str(q_ta_status).startswith("incomplete")

    if math_errors:
        auto_math_status = "failed"
    elif requires_geom_human:
        auto_math_status = "needs_human_geometry_review"
    else:
        auto_math_status = "passed"

    if language_errors:
        auto_lang_status = "failed"
    elif not q_ta_complete or not q_en_complete:
        auto_lang_status = "needs_review_incomplete_question_wording"
    else:
        auto_lang_status = "passed_automated_checks"

    review_reasons = []
    if requires_geom_human:
        review_reasons.append("geometry_proof_or_construction_requires_human_teacher_review")
    if not q_en_complete or not q_ta_complete:
        review_reasons.append("verified_verbatim_question_wording_incomplete")
    if rec.get("patches_applied"):
        review_reasons.append("v0_4_isolated_patch_pending_human_editorial_sign_off")
    review_reasons.append("human_editorial_approval_pending")
    review_reasons.append("dge_permission_pending")

    overall_automated_pass = (len(math_errors) == 0) and (len(language_errors) == 0)

    return {
        "exam_question_id": eid,
        "expected_result": res_en.get("expected"),
        "exactness_class": res_en.get("exactness"),
        "expected_unit": expected_unit,
        "automated_math_status": auto_math_status,
        "automated_math_passed": len(math_errors) == 0,
        "automated_language_check_status": auto_lang_status,
        "automated_language_checks_passed": len(language_errors) == 0,
        "automated_language_check_scope_note": "Automated structural, numerical, binding, polarity, and consistency checks only — NOT full Tamil semantic review.",
        "question_wording_status": {
            "en_status": q_en_status,
            "ta_status": q_ta_status,
            "en_complete": q_en_complete,
            "ta_complete": q_ta_complete,
        },
        "requires_human_geometry_review": requires_geom_human,
        "computational_verification_replaces_human_proof_review": False,
        "math_errors": math_errors,
        "language_errors": language_errors,
        "overall_automated_pass": overall_automated_pass,
        "needs_review": True,
        "review_reasons": review_reasons,
        "human_editorial_approval": False,
        "publication_cleared": False,
        "publication_status": "blocked_pending_teacher_and_dge",
    }


def verify_canonical_dataset(records: list[dict]) -> dict[str, dict]:
    assert len(records) == 138, f"Expected 138 canonical records, got {len(records)}"
    return {rec["exam_question_id"]: verify_canonical_record(rec) for rec in records}


if __name__ == "__main__":
    records, patch_audit, _ = bcd.build_canonical_records(verify_fingerprints=True)
    payload_sha256 = bcd.compute_records_sha256(records)
    results = verify_canonical_dataset(records)

    math_pass = sum(1 for r in results.values() if r["automated_math_status"] == "passed")
    math_geom = sum(1 for r in results.values() if r["automated_math_status"] == "needs_human_geometry_review")
    math_fail = [eid for eid, r in results.items() if r["automated_math_status"] == "failed"]

    lang_pass = sum(1 for r in results.values() if r["automated_language_check_status"] == "passed_automated_checks")
    lang_inc = sum(1 for r in results.values() if r["automated_language_check_status"] == "needs_review_incomplete_question_wording")
    lang_fail = [eid for eid, r in results.items() if r["automated_language_check_status"] == "failed"]

    print(f"TRACE ExamGuard V0.3 — Canonical Payload SHA-256: {payload_sha256}")
    print(f"  Total records verified: {len(results)}")
    print(f"  Automated Math: passed={math_pass}, needs_human_geometry_review={math_geom}, failed={len(math_fail)}")
    print(f"  Automated Language Checks: passed={lang_pass}, needs_review_incomplete_wording={lang_inc}, failed={len(lang_fail)}")
    for eid in math_fail:
        print(f"    MATH FAIL {eid}: {results[eid]['math_errors']}")
    for eid in lang_fail:
        print(f"    LANG FAIL {eid}: {results[eid]['language_errors']}")
    sys.exit(1 if (math_fail or lang_fail) else 0)
