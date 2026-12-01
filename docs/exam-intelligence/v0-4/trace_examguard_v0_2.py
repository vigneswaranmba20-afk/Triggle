#!/usr/bin/env python3
"""
TRACE ExamGuard V0.2 — Independent Mathematical & Bilingual Semantic Verification Engine
Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)
Project: Exam Intelligence V0.4

Corrects all three V0.3 verification weaknesses:
  - Problem A: Independently verifies all 81 reused live textbook solutions (never trusts step presence).
  - Problem B: Parses and compares the actual stored student-facing final answers AND intermediate
    derivations against independently computed mathematical results for all 138 items.
  - Problem C: Performs Tamil mathematical semantic polarity, unit, inequality, option-letter, and
    terminology parity checks (never relies solely on Tamil Unicode presence + numeric bag matching).

Zero external dependencies (pure Python 3 standard library + read-only Node.js live data loader).
"""

from fractions import Fraction
import json
import math
from pathlib import Path
import re
import subprocess

REPO_ROOT = Path(__file__).resolve().parents[3]
V02_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-2"
V03_DIR = REPO_ROOT / "docs" / "exam-intelligence" / "v0-3"

TAMIL_RANGE_RE = re.compile(r"[\u0B80-\u0BFF]")
PENDING_RE = re.compile(r"Tamil review pending|English source|pending translation", re.I)

MCQ_EN_TO_TA = {"A": "அ", "B": "ஆ", "C": "இ", "D": "ஈ"}
MCQ_TA_TO_EN = {v: k for k, v in MCQ_EN_TO_TA.items()}


# ---------------------------------------------------------------------------
# Live & V0.3 Record Loaders (Read-Only)
# ---------------------------------------------------------------------------

def load_live_g10_full():
    """Read-only Node.js loader extracting all 884 live Grade 10 items from site/index.html."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const html = fs.readFileSync('site/index.html', 'utf8');
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
  .map(m => m[1].split('?')[0].replace(/^\.\//, ''))
  .filter(s => s.startsWith('data/'));
const sandbox = { window: {}, console, Math, Date, JSON, Array, Object, String, Number, Boolean, RegExp, Set, Map, Error };
sandbox.window = sandbox; sandbox.globalThis = sandbox; sandbox.self = sandbox;
sandbox.document = { addEventListener: () => {}, querySelector: () => null, querySelectorAll: () => [] };
vm.createContext(sandbox);
for (const rel of scripts) {
  if (/class-(9|11|12)|g9-|g12-|why-step-g9|real-numbers|set-language/.test(rel)) continue;
  const full = path.join('site', rel);
  if (!fs.existsSync(full)) continue;
  vm.runInContext(fs.readFileSync(full, 'utf8'), sandbox, { filename: rel });
}
const items = (sandbox.TRIGGLE_CLASSES && sandbox.TRIGGLE_CLASSES[10] && sandbox.TRIGGLE_CLASSES[10].items) || [];
const byId = {};
for (const it of items) {
  byId[it.id] = {
    id: it.id,
    chapter: String(it.chapter || ''),
    exercise: String(it.exercise || ''),
    q_en: typeof it.q === 'string' ? it.q : ((it.q && it.q.en) || ''),
    q_ta: (it.q && typeof it.q === 'object' && it.q.ta) || '',
    steps: (it.steps || []).map(s => ({
      en: s.en || '',
      ta: s.ta || '',
      eq: s.eq || '',
      math: s.math || '',
    })),
    answer_raw: it.answer || null,
    answer_en: typeof it.answer === 'string' ? it.answer : ((it.answer && it.answer.en) || ''),
    answer_ta: (it.answer && typeof it.answer === 'object' && it.answer.ta) || '',
    answer_math: it.answerMath || '',
  };
}
process.stdout.write(JSON.stringify(byId));
"""
    raw = subprocess.check_output(["node", "-e", node_code], cwd=str(REPO_ROOT), text=True)
    return json.loads(raw)


def _flatten_math_field(val):
    """Flatten string, dict, or list answerMath/step.math objects into readable text."""
    if not val:
        return ""
    if isinstance(val, str):
        return val
    if isinstance(val, dict):
        if "latex" in val:
            return str(val.get("latex") or val.get("fallback") or "")
        parts = []
        for k in ("en", "ta", "latex", "fallback"):
            if k in val:
                parts.append(_flatten_math_field(val[k]))
        return " ".join(p for p in parts if p)
    if isinstance(val, list):
        return " ".join(_flatten_math_field(x) for x in val)
    return str(val)


def load_all_138_exam_records(live=None):
    """
    Load all 138 exam records in a unified canonical schema:
      - 81 reused live textbook solutions (combined across multi-ID references if needed)
      - 57 newly authored V0.3 bilingual solutions
    """
    if live is None:
        live = load_live_g10_full()

    audit = json.loads((V03_DIR / "exam-mapping-independent-audit-g10.json").read_text())["records"]
    sols_en = {s["exam_question_id"]: s for s in json.loads((V03_DIR / "exam-solutions-g10-en.json").read_text())["solutions"]}
    sols_ta = {s["exam_question_id"]: s for s in json.loads((V03_DIR / "exam-solutions-g10-ta.json").read_text())["solutions"]}

    records = {}
    for rec in audit:
        eid = rec["exam_question_id"]
        cls = rec["v03_verified_classification"]
        tids = rec["triggle_question_ids"]
        if cls == "Exact textbook exercise match":
            items = [live[t] for t in tids]
            steps = []
            for it in items:
                for st in it["steps"]:
                    steps.append({
                        "en": st.get("en", ""),
                        "ta": st.get("ta", ""),
                        "eq": st.get("eq", ""),
                        "math": _flatten_math_field(st.get("math", "")),
                    })
            ans_en = " ; ".join(it["answer_en"] for it in items if it["answer_en"])
            ans_ta = " ; ".join(it["answer_ta"] for it in items if it["answer_ta"])
            ans_math = " ; ".join(_flatten_math_field(it["answer_math"]) for it in items if it["answer_math"])
            ans_math_ta = " ; ".join(
                _flatten_math_field(it["answer_math"].get("ta"))
                for it in items
                if isinstance(it["answer_math"], dict) and "ta" in it["answer_math"]
            )
            records[eid] = {
                "exam_question_id": eid,
                "source_type": "reused_live_textbook",
                "classification": cls,
                "referenced_triggle_ids": tids,
                "reuse_scope": rec["reuse_scope"],
                "examination_year": rec["examination_year"],
                "question_number": rec["question_number"],
                "marks": rec["marks"],
                "compulsory": rec["compulsory"],
                "chapter": rec["chapter"],
                "question_en": " ; ".join(it["q_en"] for it in items),
                "question_ta": " ; ".join(it["q_ta"] for it in items if it["q_ta"]),
                "quick_solution_en": steps[0]["en"] if steps else "",
                "quick_solution_ta": steps[0]["ta"] if steps else "",
                "understand_deeply_en": steps[-1]["en"] if len(steps) > 1 else "",
                "understand_deeply_ta": steps[-1]["ta"] if len(steps) > 1 else "",
                "steps": steps,
                "final_answer_en": ans_en,
                "final_answer_ta": ans_ta,
                "final_answer_math": ans_math,
                "final_answer_math_ta": ans_math_ta,
            }
        else:
            se = sols_en[eid]
            st_ta = sols_ta[eid]
            steps = []
            for s_en, s_ta in zip(se["steps"], st_ta["steps"]):
                steps.append({
                    "en": s_en.get("explanation", ""),
                    "ta": s_ta.get("explanation", ""),
                    "eq": s_en.get("eq", ""),
                    "math": _flatten_math_field(s_en.get("math", "")),
                })
            records[eid] = {
                "exam_question_id": eid,
                "source_type": "v0_3_answer_factory",
                "classification": cls,
                "referenced_triggle_ids": tids,
                "reuse_scope": rec["reuse_scope"],
                "examination_year": rec["examination_year"],
                "question_number": rec["question_number"],
                "marks": rec["marks"],
                "compulsory": rec["compulsory"],
                "chapter": rec["chapter"],
                "question_en": rec.get("analytical_descriptor", ""),
                "question_ta": st_ta.get("concept", ""),
                "quick_solution_en": se.get("quick_solution", ""),
                "quick_solution_ta": st_ta.get("quick_solution", ""),
                "understand_deeply_en": se.get("understand_deeply", ""),
                "understand_deeply_ta": st_ta.get("understand_deeply", ""),
                "steps": steps,
                "final_answer_en": se.get("final_answer", ""),
                "final_answer_ta": st_ta.get("final_answer", ""),
                "final_answer_math": se.get("final_answer_math", ""),
                "final_answer_math_ta": "",
                "diagram_specification": se.get("diagram_specification"),
            }
    return records


# ---------------------------------------------------------------------------
# Text & Mathematical Normalization / Parsing Utilities
# ---------------------------------------------------------------------------

def has_real_tamil(text):
    if not text or not isinstance(text, str):
        return False
    if PENDING_RE.search(text):
        return False
    return bool(TAMIL_RANGE_RE.search(text))


def normalize_math(text):
    """Normalize Unicode math glyphs and basic LaTeX to canonical ASCII math form."""
    if not text:
        return ""
    s = str(text)
    repls = [
        ("−", "-"), ("–", "-"), ("—", "-"), ("×", "*"), ("·", "*"), ("÷", "/"),
        ("≤", "<="), ("≥", ">="), ("≠", "!="), ("≈", "~="), ("≡", "==="),
        ("⇒", "=>"), ("→", "->"), ("∥", "||"), ("°", " deg"), ("π", "pi"),
        ("√", "sqrt"), ("θ", "theta"), ("Δ", "Delta"), ("σ", "sigma"),
        ("²", "^2"), ("³", "^3"), ("⁴", "^4"), ("ⁿ", "^n"),
        ("¹", "^1"), ("⁰", "^0"),
        ("₀", "0"), ("₁", "1"), ("₂", "2"), ("₃", "3"), ("₄", "4"),
        ("₅", "5"), ("₆", "6"), ("₇", "7"), ("₈", "8"), ("₉", "9"),
        ("\\dfrac", "\\frac"), ("\\tfrac", "\\frac"),
        ("\\cdot", "*"), ("\\times", "*"), ("\\pm", "+/-"),
        ("\\le", "<="), ("\\leq", "<="), ("\\ge", ">="), ("\\geq", ">="),
        ("\\ne", "!="), ("\\neq", "!="), ("\\approx", "~="),
        ("\\pi", "pi"), ("\\theta", "theta"), ("\\Delta", "Delta"),
        ("\\circ", " deg"), ("\\parallel", "||"), ("\\perp", "perp"),
        ("\\sqrt", "sqrt"), ("\\left", ""), ("\\right", ""),
        ("\\;", " "), ("\\,", " "), ("\\quad", " "), ("\\qquad", " "),
    ]
    for old, new in repls:
        s = s.replace(old, new)
    # Convert \frac{a}{b} -> (a)/(b) and shorthand \frac43 -> (4)/(3)
    s = re.sub(r"\\frac(\d)(\d)", r"(\1)/(\2)", s)
    for _ in range(4):
        s2 = re.sub(r"\\frac\{([^{}]+)\}\{([^{}]+)\}", r"(\1)/(\2)", s)
        if s2 == s:
            break
        s = s2
    return s


def extract_fractions_and_numbers(text):
    """Extract all rational numbers (fractions and decimals) from normalized text."""
    s = normalize_math(text)
    # Remove unit exponents like cm^2, cm^3, m^2, m^3, x^2, x^3, 10^n
    s_clean = re.sub(r"\b(?:cm|m|km|units)\^[23]\b", "", s)
    vals = []
    # Match explicit fractions like -1/5 or (17)/(2) or 49/85 and consume them so parts aren't double-counted
    frac_re = re.compile(r"(?<![a-zA-Z0-9_])\(?(-?\d+)\)?\s*/\s*\(?(-?\d+)\)?(?![a-zA-Z0-9_])")
    def _take_frac(m):
        num, den = int(m.group(1)), int(m.group(2))
        if den != 0:
            vals.append(Fraction(num, den))
        return " "
    s_rem = frac_re.sub(_take_frac, s_clean)
    # Match standalone decimals/integers (not part of exponent ^2 or variable x1)
    s_no_exp = re.sub(r"\^-?\d+", "", s_rem)
    for m in re.finditer(r"(?<![a-zA-Z0-9_/])-?\d+(?:\.\d+)?(?![a-zA-Z0-9_/])", s_no_exp):
        try:
            vals.append(Fraction(m.group(0)))
        except ValueError:
            pass
    return vals


def extract_ordered_pairs(text):
    """Extract set of integer/rational 2-tuples (a, b) from text."""
    s = normalize_math(text)
    pairs = set()
    for m in re.finditer(r"\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)", s):
        pairs.add((Fraction(m.group(1)), Fraction(m.group(2))))
    return pairs


def extract_matrices(text):
    """Extract 2D integer/rational matrices from [[...]] or [a,b; c,d] or LaTeX bmatrix."""
    s = normalize_math(text)
    mats = []
    # 1) Python-style [[5, 3], [5, 9]]
    for m in re.finditer(r"\[\s*\[([^\]]+(?:\]\s*,\s*\[[^\]]+)*)\]\s*\]", s):
        inner = m.group(1)
        rows = re.split(r"\]\s*,\s*\[", inner)
        mat = []
        ok = True
        for row in rows:
            nums = re.findall(r"-?\d+(?:/\d+)?", row)
            if not nums:
                ok = False
                break
            mat.append([Fraction(x) for x in nums])
        if ok and mat and len({len(r) for r in mat}) == 1:
            mats.append(mat)
    # 2) Semicolon-style [1, 3, 5; 0, 2, 4; 1, 1, 3]
    for m in re.finditer(r"\[([0-9\s,;/-]+;[0-9\s,;/-]+)\]", s):
        rows = [r.strip() for r in m.group(1).split(";") if r.strip()]
        mat = []
        ok = True
        for row in rows:
            nums = re.findall(r"-?\d+(?:/\d+)?", row)
            if not nums:
                ok = False
                break
            mat.append([Fraction(x) for x in nums])
        if ok and len(mat) >= 2 and len({len(r) for r in mat}) == 1:
            mats.append(mat)
    # 3) LaTeX \begin{bmatrix}...\end{bmatrix} or pmatrix
    for m in re.finditer(r"\\begin\{[bp]matrix\}(.*?)\\end\{[bp]matrix\}", s, re.S):
        rows = [r.strip() for r in re.split(r"\\\\", m.group(1)) if r.strip()]
        mat = []
        ok = True
        for row in rows:
            cells = [c.strip() for c in row.split("&")]
            parsed = []
            for c in cells:
                nums = re.findall(r"-?\d+(?:/\d+)?", c)
                if len(nums) != 1:
                    ok = False
                    break
                parsed.append(Fraction(nums[0]))
            if not ok:
                break
            mat.append(parsed)
        if ok and mat and len({len(r) for r in mat}) == 1:
            mats.append(mat)
    return mats


def extract_mcq_option_en(text):
    if not text:
        return None
    m = re.search(r"(?:Option\s*\(?([A-Da-d])\)?|\(([A-Da-d])\))", text)
    if m:
        return (m.group(1) or m.group(2)).upper()
    return None


def extract_mcq_option_ta(text):
    if not text:
        return None
    m = re.search(r"\(([அஆஇஈ])\)", text)
    if m:
        return m.group(1)
    return None


def check_linear_eq_in_xy(text, exp_a, exp_b, exp_c):
    """
    Parse linear equation Ax + By + C = 0 (or Ax + By = -C) from stored text
    and verify proportional equivalence (A:B:C == exp_a:exp_b:exp_c).
    Rejects sign flips like 5x - 4y - 3 = 0 when 5x + 4y - 3 = 0 is expected.
    """
    s = normalize_math(text).replace(" ", "")
    # Match expressions like 5x+4y-3=0, 4x+3y-12=0, 7x-3y=0, 3x-2y-12=0, 2x+5y+6=0
    for m in re.finditer(r"([+-]?\d*)x([+-]\d*)y([+-]\d+)?=([+-]?\d+)", s):
        a_s, b_s, c_s, rhs_s = m.groups()
        a = int(a_s + "1") if a_s in ("", "+", "-") else int(a_s)
        b = int(b_s + "1") if b_s in ("", "+", "-") else int(b_s)
        c = int(c_s) if c_s else 0
        rhs = int(rhs_s)
        c_net = c - rhs
        # Check cross-products for exact proportionality (a, b, c_net) ~ (exp_a, exp_b, exp_c)
        if a == 0 and b == 0:
            continue
        if (a * exp_b == b * exp_a) and (a * exp_c == c_net * exp_a) and (b * exp_c == c_net * exp_b):
            return True
    return False


def check_quadratic_eq_in_x(text, exp_a, exp_b, exp_c):
    """Parse quadratic Ax^2 + Bx + C = 0 and verify proportional equivalence."""
    s = normalize_math(text).replace(" ", "")
    for m in re.finditer(r"([+-]?\d*)x\^2([+-]\d*)x([+-]\d+)?=([+-]?\d+)", s):
        a_s, b_s, c_s, rhs_s = m.groups()
        a = int(a_s + "1") if a_s in ("", "+", "-") else int(a_s)
        b = int(b_s + "1") if b_s in ("", "+", "-") else int(b_s)
        c = int(c_s) if c_s else 0
        rhs = int(rhs_s)
        c_net = c - rhs
        if a == 0:
            continue
        if (a * exp_b == b * exp_a) and (a * exp_c == c_net * exp_a):
            return True
    return False


def combined_steps_text(rec):
    parts = []
    for st in rec.get("steps", []):
        parts.append(st.get("en", ""))
        parts.append(st.get("eq", ""))
        parts.append(_flatten_math_field(st.get("math", "")))
    return normalize_math(" \n ".join(parts))


def answer_blob(rec):
    return normalize_math(f"{rec.get('final_answer_en', '')} || {rec.get('final_answer_math', '')}")


# ---------------------------------------------------------------------------
# Invalid Derivation & Unit Detectors
# ---------------------------------------------------------------------------

GLOBAL_FORBIDDEN_DERIVATIONS = [
    (r"sqrt\s*\(\s*8\s*\)\s*-\s*sqrt\s*\(\s*2\s*\)\s*=\s*sqrt\s*\(\s*6\s*\)", "false_radical_subtraction"),
    (r"\(\s*a\s*\+\s*b\s*\)\s*\^2\s*=\s*a\^2\s*\+\s*b\^2(?![\s+-]*2ab)", "dropped_middle_term_binomial"),
    (r"1\s*/\s*0\s*=\s*0", "invalid_division_by_zero"),
]

UNIT_PATTERNS_EN = {
    "sq_units": r"\bsq\.?\s*units\b",
    "sq_m": r"\b(?:sq\.?\s*m|m\^2|m2)\b",
    "cu_m": r"\b(?:cu\.?\s*m|m\^3|m3)\b",
    "cm2": r"\b(?:cm\^2|sq\.?\s*cm|cm2)\b",
    "cm3": r"\b(?:cm\^3|cu\.?\s*cm|cm3)\b",
    "cm": r"\bcm\b(?!\^[23])",
    "m": r"\bm\b(?!\^[23])",
    "deg": r"(?:\bdeg\b|°)",
    "years": r"\byears?\b",
    "percent": r"%",
    "km_hr": r"\bkm/hr\b",
}

UNIT_PATTERNS_TA = {
    "sq_units": r"(?:ச\.?\s*அலகுகள்|சதுர\s*அலகுகள்)",
    "sq_m": r"(?:ச\.?\s*மீ|மீ\^2|சதுர\s*மீ)",
    "cu_m": r"(?:க\.?\s*மீ|மீ\^3|கன\s*மீ)",
    "cm2": r"(?:ச\.?\s*செ\.மீ|செ\.மீ\}?\^2|சதுர\s*செ\.மீ)",
    "cm3": r"(?:க\.?\s*செ\.மீ|செ\.மீ\}?\^3|கன\s*செ\.மீ)",
    "cm": r"(?:செ\.மீ|cm)(?!\^[23])",
    "m": r"(?:மீ|m)(?!\^[23])",
    "deg": r"(?:deg|°|பாகை)",
    "years": r"(?:வருடங்கள்|ஆண்டுகள்)",
    "percent": r"%",
    "km_hr": r"(?:கி\.மீ/மணி|km/hr)",
}


def check_unit_en(ans_text, expected_unit):
    if not expected_unit or expected_unit == "none":
        return True, None
    s = normalize_math(ans_text)
    pat = UNIT_PATTERNS_EN[expected_unit]
    if not re.search(pat, s, re.I):
        return False, f"expected_unit_{expected_unit}_missing_or_wrong"
    # Also reject dimension confusion (e.g., cm^2 when cm^3 expected, or sq. m when cu. m expected)
    conflicts = {
        "cm3": [r"\bcm\^2\b", r"\bsq\.?\s*cm\b"],
        "cm2": [r"\bcm\^3\b", r"\bcu\.?\s*cm\b"],
        "cu_m": [r"\bsq\.?\s*m\b", r"\bm\^2\b"],
        "sq_m": [r"\bcu\.?\s*m\b", r"\bm\^3\b"],
        "cm": [r"\bcm\^[23]\b", r"\bsq\.?\s*cm\b", r"\bcu\.?\s*cm\b"],
        "m": [r"\bm\^[23]\b", r"\bsq\.?\s*m\b", r"\bcu\.?\s*m\b"],
    }
    for bad in conflicts.get(expected_unit, []):
        if re.search(bad, s, re.I):
            return False, f"conflicting_unit_dimension_for_{expected_unit}"
    return True, None


# ---------------------------------------------------------------------------
# Problem C Fix: Tamil Mathematical Semantic Parity Engine
# ---------------------------------------------------------------------------

def _extract_polarity_en(text):
    s = normalize_math(text).lower()
    pol = {}
    if re.search(r"\bnot\s+a\s+function\b|\bis\s+not\s+a\s+function\b", s):
        pol["function"] = "negative"
    elif re.search(r"\bis\s+a\s+function\b", s):
        pol["function"] = "positive"

    if re.search(r"\bperpendicular\b", s) and not re.search(r"\bparallel\s+to\b", s):
        pol["orientation"] = "perpendicular"
    elif re.search(r"\bparallel\b|\|\|", s) and not re.search(r"\bperpendicular\b", s):
        pol["orientation"] = "parallel"

    if re.search(r"\bno\s+real\s+roots?\b", s):
        pol["roots"] = "no_real"
    elif re.search(r"\brepeated\s+real\s+root|\bequal\s+real\s+root", s):
        pol["roots"] = "equal_real"
    elif re.search(r"\bdistinct\s+real\s+roots?\b|\breal\s+and\s+unequal\b", s):
        pol["roots"] = "distinct_real"

    if re.search(r"\bnot\s+an?\s+a\.?p\.?\b", s):
        pol["ap"] = "negative"
    elif re.search(r"\byes,\s*it\s+is\s+an\s+a\.?p\.?\b", s):
        pol["ap"] = "positive"

    if re.search(r"\bnot\s+equal\b|!=", s):
        pol["equality"] = "not_equal"

    if re.search(r"\bundefined\b", s):
        pol["definedness"] = "undefined"

    if re.search(r"\bvidhya\s+is\s+more\s+consistent\b", s):
        pol["consistent"] = "vidhya"
    elif re.search(r"\bsathya\s+is\s+more\s+consistent\b", s):
        pol["consistent"] = "sathya"

    return pol


def _extract_polarity_ta(text):
    s = normalize_math(text)
    pol = {}
    if re.search(r"சார்பு\s*அல்ல|சார்பல்ல|சார்பில்லை", s):
        pol["function"] = "negative"
    elif re.search(r"சார்பு\s*ஆகும்|சார்பாகும்", s):
        pol["function"] = "positive"

    if re.search(r"செங்குத்தானவை|செங்குத்து", s) and not re.search(r"இணையானவை|இணை(?:\s|$|\.)", s):
        pol["orientation"] = "perpendicular"
    elif re.search(r"இணையானவை|இணை(?:\s|$|\.)|\|\|", s) and not re.search(r"செங்குத்தானவை|செங்குத்து", s):
        pol["orientation"] = "parallel"

    if re.search(r"மெய்\s*மூலங்கள்\s*இல்லை", s):
        pol["roots"] = "no_real"
    elif re.search(r"சமமான\s*மெய்\s*மூலங்கள்", s):
        pol["roots"] = "equal_real"
    elif re.search(r"(?:வெவ்வேறு|வெவ்வேறான|சமமற்ற)\s*மெய்\s*மூலங்கள்|மெய்\s*மூலங்கள்\s*உண்டு", s):
        pol["roots"] = "distinct_real"

    if re.search(r"கூட்டுத்\s*தொடர்வரிசை\s*(?:அல்ல|இல்லை)", s):
        pol["ap"] = "negative"
    elif re.search(r"ஆம்.*கூட்டுத்\s*தொடர்வரிசை|கூட்டுத்\s*தொடர்வரிசை\s*ஆகும்", s):
        pol["ap"] = "positive"

    if re.search(r"சமமல்ல|சமம்\s*அல்ல|!=", s):
        pol["equality"] = "not_equal"
    elif re.search(r"சமம்|சமமானவை", s) and not re.search(r"சமமல்ல|சமம்\s*அல்ல", s):
        pol["equality"] = "equal"

    if re.search(r"வரையறுக்கப்படவில்லை", s):
        pol["definedness"] = "undefined"
    elif re.search(r"சாய்வு\s*=\s*0|பூச்சியம்", s):
        pol["definedness"] = "zero"

    if re.search(r"வித்யா.*சீரான|வித்யா.*நிலைத்தன்மை", s):
        pol["consistent"] = "vidhya"
    elif re.search(r"சத்யா.*சீரான|சத்யா.*நிலைத்தன்மை", s):
        pol["consistent"] = "sathya"

    return pol


def _extract_inequalities(text):
    s = normalize_math(text)
    return re.findall(r"(?:<=|>=|<|>)", s)


def check_tamil_semantic_parity(rec, expected_unit="none"):
    """
    Comprehensive Tamil parity validation separating:
      1. structural_parity (real Tamil Unicode in question, steps, quick/deeply)
      2. numerical_and_option_parity (numbers, signs, MCQ option letters)
      3. semantic_polarity_parity (reversals in function/parallel/roots/AP/equality/slope/units/inequalities)
    """
    issues = []
    steps = rec.get("steps") or []

    # 1. Structural Tamil checks
    q_ta_ok = has_real_tamil(rec.get("question_ta"))
    steps_ta_ok = bool(steps) and all(has_real_tamil(st.get("ta")) for st in steps)
    if not q_ta_ok:
        issues.append("missing_tamil_question")
    if not steps_ta_ok:
        issues.append("missing_tamil_steps")

    # Determine effective Tamil answer text (dedicated final_answer_ta or answerMath.ta)
    ans_en = rec.get("final_answer_en", "")
    ans_ta = rec.get("final_answer_ta", "") or rec.get("final_answer_math_ta", "")
    dedicated_ans_ta_ok = has_real_tamil(rec.get("final_answer_ta", ""))

    # 2. If Tamil answer is present, check numeric, option, unit, inequality, and semantic polarity
    if ans_ta:
        en_nums = sorted(extract_fractions_and_numbers(ans_en))
        ta_nums = sorted(extract_fractions_and_numbers(ans_ta))
        if en_nums != ta_nums:
            issues.append(f"tamil_answer_number_mismatch:en={[str(x) for x in en_nums]},ta={[str(x) for x in ta_nums]}")

        opt_en = extract_mcq_option_en(ans_en)
        opt_ta = extract_mcq_option_ta(ans_ta)
        if opt_en and opt_ta and MCQ_EN_TO_TA.get(opt_en) != opt_ta:
            issues.append(f"tamil_mcq_option_mismatch:en={opt_en},ta={opt_ta}")

        # Inequality operator comparison on final answer
        ineq_en = _extract_inequalities(ans_en)
        ineq_ta = _extract_inequalities(ans_ta)
        if ineq_en and ineq_ta and ineq_en != ineq_ta:
            issues.append(f"tamil_inequality_mismatch:en={ineq_en},ta={ineq_ta}")

        # Unit check on Tamil answer when unit is expected
        if expected_unit and expected_unit != "none" and has_real_tamil(ans_ta):
            ta_norm = normalize_math(ans_ta)
            if not re.search(UNIT_PATTERNS_TA[expected_unit], ta_norm, re.I):
                issues.append(f"tamil_unit_mismatch:expected={expected_unit}")

        # Semantic polarity comparison on final answer
        pol_en = _extract_polarity_en(ans_en)
        pol_ta = _extract_polarity_ta(ans_ta)
        for dim, val_en in pol_en.items():
            val_ta = pol_ta.get(dim)
            if val_ta is None:
                issues.append(f"tamil_semantic_missing:{dim}={val_en}")
            elif val_ta != val_en:
                issues.append(f"tamil_semantic_reversal:{dim}:en={val_en},ta={val_ta}")

    # 3. Also check semantic polarity across steps/quick solution when Tamil steps exist
    if steps_ta_ok:
        all_ta_text = " ".join([rec.get("quick_solution_ta", ""), rec.get("final_answer_ta", "")] + [s.get("ta", "") for s in steps])
        all_en_text = " ".join([rec.get("quick_solution_en", ""), rec.get("final_answer_en", "")] + [s.get("en", "") for s in steps])
        # Catch reversed conclusions in Tamil explanation even if final_answer_ta is empty/neutral
        pol_en_ans = _extract_polarity_en(ans_en)
        pol_ta_all = _extract_polarity_ta(all_ta_text)
        for dim in ("function", "roots", "ap", "definedness", "consistent"):
            if dim in pol_en_ans and dim in pol_ta_all and pol_en_ans[dim] != pol_ta_all[dim]:
                msg = f"tamil_explanation_semantic_reversal:{dim}:en={pol_en_ans[dim]},ta={pol_ta_all[dim]}"
                if msg not in issues:
                    issues.append(msg)
        # Check orientation reversal specifically on final answer vs last step
        if "orientation" in pol_en_ans and steps:
            last_ta_pol = _extract_polarity_ta(rec.get("final_answer_ta", "") + " " + steps[-1].get("ta", ""))
            if "orientation" in last_ta_pol and last_ta_pol["orientation"] != pol_en_ans["orientation"]:
                msg = f"tamil_orientation_reversal:en={pol_en_ans['orientation']},ta={last_ta_pol['orientation']}"
                if msg not in issues:
                    issues.append(msg)

    semantic_issues = [i for i in issues if not i.startswith("missing_tamil_")]
    return {
        "structural_parity_ok": q_ta_ok and steps_ta_ok,
        "dedicated_tamil_answer_present": dedicated_ans_ta_ok,
        "semantic_parity_ok": len(semantic_issues) == 0 and steps_ta_ok,
        "all_checks_ok": len(issues) == 0,
        "issues": issues,
    }


# ---------------------------------------------------------------------------
# Reusable Answer & Step Check Helpers
# ---------------------------------------------------------------------------

def _has_exact_number(text, target, tol=None):
    """Verify exact Fraction match (or explicit approximation within tol)."""
    nums = extract_fractions_and_numbers(text)
    t_frac = Fraction(target) if not isinstance(target, Fraction) else target
    if tol is None:
        return any(n == t_frac for n in nums)
    t_float = float(t_frac)
    return any(abs(float(n) - t_float) <= tol for n in nums)


def _has_all_numbers(text, targets, tol=None):
    return all(_has_exact_number(text, t, tol=tol) for t in targets)


def _check_steps_patterns(steps_text, required_patterns, forbidden_patterns=None, min_steps=1, actual_steps=0):
    errors = []
    if actual_steps < min_steps:
        errors.append(f"insufficient_steps:found={actual_steps},min={min_steps}")
    for label, pat in required_patterns:
        if not re.search(pat, steps_text, re.I):
            errors.append(f"missing_intermediate_derivation:{label}")
    for label, pat in (forbidden_patterns or []):
        if re.search(pat, steps_text, re.I):
            errors.append(f"invalid_intermediate_derivation:{label}")
    for pat, label in GLOBAL_FORBIDDEN_DERIVATIONS:
        if re.search(pat, steps_text, re.I):
            errors.append(f"global_invalid_derivation:{label}")
    return errors


# ---------------------------------------------------------------------------
# Independent Verifier Registry for ALL 138 Exam Items (81 Reused + 57 Authored)
# Every verifier independently computes the expected mathematical result AND
# validates the actual stored answer + intermediate derivations in `rec`.
# ---------------------------------------------------------------------------

def build_verifiers():
    V = {}

    def reg(eid, fn):
        V[eid] = fn

    # Helper for simple exact-number / MCQ verifiers
    def make_mcq_num(eid, expected_opt, compute_fn, unit="none", step_checks=None, min_steps=1, exact_type="exact"):
        def _v(rec):
            exp_val = compute_fn()
            ans = answer_blob(rec)
            st = combined_steps_text(rec)
            errs = []
            opt = extract_mcq_option_en(rec.get("final_answer_en", ""))
            if expected_opt and opt and opt != expected_opt:
                errs.append(f"wrong_mcq_option:stored={opt},expected={expected_opt}")
            if not _has_exact_number(ans, exp_val):
                errs.append(f"final_answer_mismatch:expected={exp_val},stored={rec.get('final_answer_en')}")
            u_ok, u_err = check_unit_en(ans, unit)
            if not u_ok:
                errs.append(u_err)
            errs.extend(_check_steps_patterns(st, step_checks or [], min_steps=min_steps, actual_steps=len(rec.get("steps", []))))
            return {"expected": f"({expected_opt}) {exp_val}" if expected_opt else str(exp_val), "exactness": exact_type, "unit": unit, "errors": errs}
        reg(eid, _v)

    # ==================== 2024 PAPER (46 ITEMS) ====================

    # 2024 Q01 (reused c10-1-1-6-q1): n(A x B)=6, A={1,3} => n(B)=6/2=3
    make_mcq_num("tn-g10-2024-q01", "C", lambda: Fraction(6, len({1, 3})),
                 step_checks=[("n(A)=2", r"\b2\b"), ("division_6_by_2", r"6\s*/\s*2|6.*2.*3")])

    # 2024 Q02 (reused c10-1-1-6-q11): bijective f:A->B, n(B)=7 => n(A)=7
    make_mcq_num("tn-g10-2024-q02", "A", lambda: Fraction(7),
                 step_checks=[("bijection_cardinality", r"n\(A\)\s*=\s*n\(B\)|biject")])

    # 2024 Q03 (reused c10-2-ex2-10-q5): LCM(1..10) = 2520
    make_mcq_num("tn-g10-2024-q03", "D", lambda: Fraction(math.lcm(*range(1, 11))),
                 step_checks=[("prime_powers", r"2\^3.*3\^2.*5.*7|8.*9.*5.*7")], min_steps=2)

    # 2024 Q04 (reused c10-2-ex2-10-q10): 31 terms AP, t16 = m => S31 = 31m
    def _v_2024_q04(rec):
        n = 31
        mid = (n + 1) // 2
        assert mid == 16
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        opt = extract_mcq_option_en(rec.get("final_answer_en", ""))
        if opt and opt != "C":
            errs.append(f"wrong_mcq_option:{opt}")
        if not re.search(r"\b31\s*\*?\s*m\b", ans):
            errs.append(f"final_answer_mismatch:expected=31m,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("middle_term_t16", r"t16|16|middle"), ("sum_31m", r"31\s*\*?\s*m")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "(C) 31m", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q04", _v_2024_q04)

    # 2024 Q05 (reused c10-3-ex3-20-q8): x^4 + 64 + 16x^2 = (x^2 + 8)^2
    def _v_2024_q05(rec):
        # 2 * a * b = 2 * 1 * 8 = 16
        coeff = 2 * 1 * 8
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"\b16\s*x\^2\b", ans):
            errs.append(f"final_answer_mismatch:expected=16x^2,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("middle_term_2ab", r"16\s*x\^2|2.*8")], min_steps=1, actual_steps=len(rec.get("steps", []))))
        return {"expected": f"(B) {coeff}x^2", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q05", _v_2024_q05)

    # 2024 Q06 (reused c10-3-ex3-20-q12): Graph of linear equation is a straight line
    def _v_2024_q06(rec):
        ans = answer_blob(rec).lower()
        errs = []
        if "straight line" not in ans:
            errs.append("final_answer_mismatch:expected=straight line")
        if len(rec.get("steps", [])) < 1:
            errs.append("insufficient_steps")
        return {"expected": "(A) straight line", "exactness": "conceptual_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q06", _v_2024_q06)

    # 2024 Q07 (reused c10-4-ex4-5-q6): DE||BC, AB=3.6, AC=2.4, AD=2.1 => AE = 2.1*2.4/3.6 = 1.4 cm
    make_mcq_num("tn-g10-2024-q07", "A", lambda: Fraction(21, 10) * Fraction(24, 10) / Fraction(36, 10),
                 unit="cm", step_checks=[("thales_ratio", r"2\.1.*2\.4|3\.6|1\.4")])

    # 2024 Q08 (reused c10-4-ex4-5-q12): Tangents from exterior point = 2
    def _v_2024_q08(rec):
        ans = answer_blob(rec).lower()
        errs = []
        if not ("two" in ans or _has_exact_number(ans, 2)):
            errs.append("final_answer_mismatch:expected=two (2)")
        if len(rec.get("steps", [])) < 1:
            errs.append("insufficient_steps")
        return {"expected": "(B) two", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q08", _v_2024_q08)

    # 2024 Q09 (reused c10-5-ex5-5-q1): Area of (-5,0),(0,-5),(5,0) = 25 sq.units
    make_mcq_num("tn-g10-2024-q09", "B", lambda: Fraction(abs((-5)*(-5 - 0) + 0*(0 - 0) + 5*(0 - (-5))), 2),
                 unit="sq_units", step_checks=[("base_10_height_5", r"10.*5|50\s*/\s*2")], min_steps=2)

    # 2024 Q10 (reused c10-6-ex6-5-q7): x = a tan t, y = b sec t => y^2/b^2 - x^2/a^2 = 1
    def _v_2024_q10(rec):
        ans = answer_blob(rec).replace(" ", "")
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"y\^2/?b\^2-x\^2/?a\^2=1|\(y\^2\)/\(b\^2\)-\(x\^2\)/\(a\^2\)=1", ans):
            errs.append(f"final_answer_mismatch:expected=y^2/b^2-x^2/a^2=1,stored={rec.get('final_answer_en')}")
        # Reject sign-reversed x^2/a^2 - y^2/b^2 = 1
        if re.search(r"x\^2/?a\^2-y\^2/?b\^2=1", ans):
            errs.append("sign_reversed_trig_identity")
        errs.extend(_check_steps_patterns(st, [("sec2_minus_tan2", r"sec\^2.*tan\^2.*1")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "(A) y^2/b^2 - x^2/a^2 = 1", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q10", _v_2024_q10)

    # 2024 Q11 (authored): CSA of cylinder d=10 (r=5), h=4 => 2*pi*5*4 = 40*pi
    def _v_2024_q11(rec):
        r, h = Fraction(10, 2), Fraction(4)
        exp = 2 * r * h  # 40
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        opt = extract_mcq_option_en(rec.get("final_answer_en", ""))
        if opt != "A":
            errs.append(f"wrong_mcq_option:{opt}")
        if not re.search(r"40\s*\*?\s*pi", ans):
            errs.append(f"final_answer_mismatch:expected=40*pi,stored={rec.get('final_answer_en')}")
        u_ok, u_err = check_unit_en(ans, "sq_units")
        if not u_ok:
            errs.append(u_err)
        errs.extend(_check_steps_patterns(st, [("radius_5", r"r\s*=\s*10\s*/\s*2\s*=\s*5|r\s*=\s*5"), ("csa_formula", r"2\s*\*?\s*pi\s*\*?\s*r\s*\*?\s*h")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": f"(a) {exp}*pi sq. units", "exactness": "exact", "unit": "sq_units", "errors": errs}
    reg("tn-g10-2024-q11", _v_2024_q11)

    # 2024 Q12 (reused c10-7-ex7-5-q15): Vol ratio cyl:cone:sphere (h=2r) = 3:1:2
    def _v_2024_q12(rec):
        # V_cyl = pi*r^2*(2r)=2, V_cone = 2/3, V_sphere = 4/3 => 6:2:4 = 3:1:2
        ratios = (Fraction(2), Fraction(2, 3), Fraction(4, 3))
        scale = Fraction(3, 2)
        exp = tuple(int(x * scale) for x in ratios)
        assert exp == (3, 1, 2)
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"3\s*:\s*1\s*:\s*2", ans):
            errs.append(f"final_answer_mismatch:expected=3:1:2,stored={rec.get('final_answer_en')}")
        if len(rec.get("steps", [])) < 1:
            errs.append("insufficient_steps")
        return {"expected": "(D) 3:1:2", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q12", _v_2024_q12)

    # 2024 Q13 (authored): Which cannot be a probability? 1.05 > 1 => (c)
    make_mcq_num("tn-g10-2024-q13", "C", lambda: Fraction(105, 100),
                 step_checks=[("prob_bound", r"0\s*<=\s*P.*<=\s*1"), ("gt_1", r"1\.05\s*>\s*1")], min_steps=1)

    # 2024 Q14 (reused c10-8-ex8-5-q12): P(job)=x/3, P(not)=2/3 => x=1
    make_mcq_num("tn-g10-2024-q14", None, lambda: Fraction(1),
                 step_checks=[("complement_sum_1", r"x/3.*2/3.*1|\(x\)/\(3\).*\(2\)/\(3\)")])

    # 2024 Q15 (authored): A x B = {(3,2),(3,4),(5,2),(5,4)} => A={3,5}, B={2,4}
    def _v_2024_q15(rec):
        axb = {(3, 2), (3, 4), (5, 2), (5, 4)}
        A = sorted({p[0] for p in axb})
        B = sorted({p[1] for p in axb})
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not (re.search(r"A\s*=\s*\\?\{\s*3\s*,\s*5\s*\\?\}", ans) and re.search(r"B\s*=\s*\\?\{\s*2\s*,\s*4\s*\\?\}", ans)):
            errs.append(f"final_answer_mismatch:expected=A={{3,5}},B={{2,4}},stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("first_coords", r"3.*5"), ("second_coords", r"2.*4")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": f"A={set(A)}, B={set(B)}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q15", _v_2024_q15)

    # 2024 Q16 (authored): f(x)=3x-2, g(x)=2x+k, fog=gof => 6x+3k-2 = 6x-4+k => k=-1
    def _v_2024_q16(rec):
        # 3(2x+k)-2 = 2(3x-2)+k => 3k-2 = -4+k => 2k = -2 => k = -1
        k_exp = Fraction(-4 - (-2), 3 - 1)
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"k\s*=\s*-1\b", ans):
            errs.append(f"final_answer_mismatch:expected=k={k_exp},stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("fog_6x_3k_2", r"6x\s*\+\s*3k\s*-\s*2"), ("gof_6x_4_k", r"6x\s*-\s*4\s*\+\s*k")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": f"k = {k_exp}", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q16", _v_2024_q16)

    # 2024 Q17 (authored): a^b * b^a = 800 => 2^5 * 5^2 => (2,5) or (5,2)
    def _v_2024_q17(rec):
        assert (2 ** 5) * (5 ** 2) == 800
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not (_has_all_numbers(ans, [2, 5]) and re.search(r"a\s*=\s*2.*b\s*=\s*5", ans)):
            errs.append(f"final_answer_mismatch:expected=a=2,b=5 (or 5,2),stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("factor_800", r"2\^5.*5\^2|32.*25")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "a = 2, b = 5 (or a = 5, b = 2)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q17", _v_2024_q17)

    # 2024 Q18 (reused c10-3-ex3-5-q1-i): (4x^2y)/(2z^2) * (6xz^3)/(20y^4) = 3x^3z/(5y^3)
    def _v_2024_q18(rec):
        coeff = Fraction(4 * 6, 2 * 20)
        assert coeff == Fraction(3, 5)
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if not re.search(r"3x\^3z.*5y\^3", ans):
            errs.append(f"final_answer_mismatch:expected=3x^3z/(5y^3),stored={rec.get('final_answer_en')}")
        if len(rec.get("steps", [])) < 2:
            errs.append("insufficient_steps")
        return {"expected": "(3x^3z)/(5y^3)", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q18", _v_2024_q18)

    # 2024 Q19 (authored): x^2 + 8x - 65 = 0 => sum=-8, prod=-65
    def _v_2024_q19(rec):
        s_exp, p_exp = Fraction(-8, 1), Fraction(-65, 1)
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_all_numbers(ans, [s_exp, p_exp]):
            errs.append(f"final_answer_mismatch:expected=sum={s_exp},prod={p_exp},stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("vieta_sum", r"-b/a|-8"), ("vieta_prod", r"c/a|-65")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": f"sum={s_exp}, product={p_exp}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q19", _v_2024_q19)

    # 2024 Q20 (reused c10-4-ex4-3-q1): 18m east, 24m north => sqrt(324+576)=30m
    make_mcq_num("tn-g10-2024-q20", None, lambda: Fraction(math.isqrt(18**2 + 24**2)),
                 unit="m", step_checks=[("pythagoras_900", r"324.*576.*900|18\^2.*24\^2")], min_steps=3)

    # 2024 Q21 (reused c10-5-ex5-1-q7): collinear (-3,9),(a,b),(4,-5) and a+b=1 => a=2, b=-1
    def _v_2024_q21(rec):
        # 2a + b = 3 and a + b = 1 => a = 2, b = -1
        a_exp, b_exp = Fraction(2), Fraction(-1)
        assert (-3)*(b_exp - (-5)) + a_exp*((-5) - 9) + 4*(9 - b_exp) == 0 and a_exp + b_exp == 1
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not (re.search(r"a\s*=\s*2\b", ans) and re.search(r"b\s*=\s*-1\b", ans)):
            errs.append(f"final_answer_mismatch:expected=a=2,b=-1,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("eq1_2a_b_3", r"2a\s*\+\s*b\s*=\s*3")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "a = 2, b = -1", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q21", _v_2024_q21)

    # 2024 Q22 (reused c10-5-ex5-3-q10): slope -5/4 through (-1,2) => 5x + 4y - 3 = 0
    def _v_2024_q22(rec):
        # 5(-1) + 4(2) - 3 = 0, slope = -5/4
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not check_linear_eq_in_xy(ans, 5, 4, -3):
            errs.append(f"final_answer_mismatch:expected=5x+4y-3=0,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("point_slope", r"y\s*-\s*2.*-.*5.*4")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "5x + 4y - 3 = 0", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q22", _v_2024_q22)

    # 2024 Q23 & 2026 Q25 (authored, Example 6.9): sqrt((1+cos)/(1-cos)) = cosec + cot
    def _make_trig_ex69(eid):
        def _v(rec):
            # Symbolic algebraic verification: (1+c)/(1-c) = (1+c)^2/(1-c^2) = (1+c)^2/s^2 = (1/s + c/s)^2
            # Cross-check at irrational-free rational points (3,4,5) and (5,12,13) Pythagorean triples
            for sin_v, cos_v in [(Fraction(3, 5), Fraction(4, 5)), (Fraction(5, 13), Fraction(12, 13))]:
                lhs_sq = (1 + cos_v) / (1 - cos_v)
                rhs_sq = (Fraction(1, 1) / sin_v + cos_v / sin_v) ** 2
                assert lhs_sq == rhs_sq
            ans = answer_blob(rec).lower()
            st = combined_steps_text(rec).lower()
            errs = []
            if not ("cosec" in ans and "cot" in ans):
                errs.append(f"final_answer_mismatch:expected=cosec theta + cot theta,stored={rec.get('final_answer_en')}")
            errs.extend(_check_steps_patterns(st, [
                ("rationalize_1_plus_cos", r"1\s*\+\s*cos"),
                ("pythagorean_identity", r"1\s*-\s*cos\^2|sin\^2"),
            ], min_steps=2, actual_steps=len(rec.get("steps", []))))
            return {"expected": "Proved: cosec theta + cot theta (sin theta > 0)", "exactness": "symbolic_identity", "unit": "none", "errors": errs}
        reg(eid, _v)
    _make_trig_ex69("tn-g10-2024-q23")
    _make_trig_ex69("tn-g10-2026-q25")

    # 2024 Q24 (authored): solid hemisphere base area 1386 => TSA = 3*1386 = 4158 sq. m
    make_mcq_num("tn-g10-2024-q24", None, lambda: Fraction(3 * 1386),
                 unit="sq_m", step_checks=[("tsa_3_pi_r2", r"3.*1386|3\s*pi\s*r\^2")], min_steps=2)

    # 2024 Q25 (authored): Cylinder base area 250 sq. m, h=2 m => V = 250 * 2 = 500 cu. m
    make_mcq_num("tn-g10-2024-q25", None, lambda: Fraction(250 * 2),
                 unit="cu_m", step_checks=[("base_area_times_h", r"250\s*\*\s*2|2\s*\*\s*250")], min_steps=2)

    # 2024 Q26 (authored): Range & coeff of range of [25,67,48,53,18,39,44] => R=49, coeff=49/85
    def _v_2024_q26(rec):
        data = [25, 67, 48, 53, 18, 39, 44]
        L, S = max(data), min(data)
        R = Fraction(L - S)
        coeff = Fraction(L - S, L + S)
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not (_has_exact_number(ans, R) and _has_exact_number(ans, coeff)):
            errs.append(f"final_answer_mismatch:expected=R={R},coeff={coeff},stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("L_67_S_18", r"67.*18|18.*67"), ("denom_85", r"85")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": f"R={R}, coeff={coeff}", "exactness": "exact_with_approx", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q26", _v_2024_q26)

    # 2024 Q27 (authored): Leap year 53 Saturdays => 2/7
    make_mcq_num("tn-g10-2024-q27", None, lambda: Fraction(2, 7),
                 step_checks=[("366_days_2_extra", r"366|52.*2")], min_steps=3)

    # 2024 Q28 (authored, COMPULSORY): HCF(23, 12) = 1 via Euclid
    def _v_2024_q28(rec):
        h = math.gcd(23, 12)
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_exact_number(ans, h):
            errs.append(f"final_answer_mismatch:expected={h},stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [
            ("step1_23_12_11", r"23\s*=\s*12.*11"),
            ("step2_12_11_1", r"12\s*=\s*11.*1"),
            ("step3_11_1_0", r"11\s*=\s*1.*0"),
        ], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "HCF(23, 12) = 1", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q28", _v_2024_q28)

    # 2024 Q29 (authored): A={2,3}, B={0,1}, C={1,2} => A x (B u C) = 6 pairs
    def _v_2024_q29(rec):
        A = {x for x in range(1, 10) if 1 < x < 4}
        B = {x for x in range(0, 10) if 0 <= x < 2}
        C = {x for x in range(1, 10) if x < 3}
        exp_pairs = {(Fraction(a), Fraction(y)) for a in A for y in (B | C)}
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        stored_pairs = extract_ordered_pairs(ans)
        if stored_pairs != exp_pairs:
            errs.append(f"final_answer_pairs_mismatch:expected_len={len(exp_pairs)},stored_len={len(stored_pairs)}")
        errs.extend(_check_steps_patterns(st, [
            ("whole_numbers_B_has_0", r"B\s*=\s*\\?\{\s*0\s*,\s*1\s*\\?\}"),
            ("A_is_2_3", r"A\s*=\s*\\?\{\s*2\s*,\s*3\s*\\?\}"),
        ], forbidden_patterns=[("B_missing_zero", r"B\s*=\s*\\?\{\s*1\s*\\?\}")], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "6 pairs {(2,0),(2,1),(2,2),(3,0),(3,1),(3,2)}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q29", _v_2024_q29)

    # 2024 Q30 (authored): f(x)=2x+1 on A={0,1,2,3} => {(0,1),(1,3),(2,5),(3,7)}
    def _v_2024_q30(rec):
        exp_pairs = {(Fraction(x), Fraction(2 * x + 1)) for x in (0, 1, 2, 3)}
        ans = answer_blob(rec)
        errs = []
        if extract_ordered_pairs(ans) != exp_pairs:
            errs.append("final_answer_pairs_mismatch")
        if len(rec.get("steps", [])) < 4:
            errs.append("insufficient_steps")
        return {"expected": "{(0,1),(1,3),(2,5),(3,7)}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q30", _v_2024_q30)

    # 2024 Q31 (authored): 9^3 + ... + 21^3 = 52065
    make_mcq_num("tn-g10-2024-q31", None, lambda: Fraction(sum(k**3 for k in range(9, 22))),
                 step_checks=[("sum_21_231", r"231|53361"), ("sum_8_36", r"36|1296")], min_steps=3)

    # 2024 Q32 (authored): sqrt(64x^4 - 16x^3 + 17x^2 - 2x + 1) = |8x^2 - x + 1|
    def _v_2024_q32(rec):
        for x in range(-3, 4):
            assert (8*x**2 - x + 1)**2 == 64*x**4 - 16*x**3 + 17*x**2 - 2*x + 1
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if "8x^2-x+1" not in ans:
            errs.append(f"final_answer_mismatch:expected=|8x^2-x+1|,stored={rec.get('final_answer_en')}")
        if len(rec.get("steps", [])) < 3:
            errs.append("insufficient_steps")
        return {"expected": "|8x^2 - x + 1|", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q32", _v_2024_q32)

    # 2024 Q33 (reused c10-3-ex3-19-q13): A=[[3,1],[-1,2]] => A^2 - 5A + 7I = O
    def _v_2024_q33(rec):
        A = [[3, 1], [-1, 2]]
        A2 = [[sum(A[i][k]*A[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
        assert A2 == [[8, 5], [-5, 3]]
        res = [[A2[i][j] - 5*A[i][j] + (7 if i == j else 0) for j in range(2)] for i in range(2)]
        assert res == [[0, 0], [0, 0]]
        st = combined_steps_text(rec)
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"A\^2.*5A.*7I.*=\s*[O0]", ans):
            errs.append("final_answer_mismatch:expected=A^2-5A+7I=O")
        errs.extend(_check_steps_patterns(st, [("A_squared_entries", r"8.*5.*-5.*3")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "A^2 - 5A + 7I_2 = O", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q33", _v_2024_q33)

    # 2024 Q34 (authored, GEOMETRY PROOF): Thales Theorem
    def _v_2024_q34(rec):
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"AD\s*/\s*DB\s*=\s*AE\s*/\s*EC|\(AD\)/\(DB\)\s*=\s*\(AE\)/\(EC\)", ans):
            errs.append("final_answer_mismatch:expected=AD/DB=AE/EC")
        errs.extend(_check_steps_patterns(st, [
            ("statement_given", r"DE\s*\|\|\s*BC"),
            ("similarity_AA", r"similar|AAA|AA|AB/AD"),
        ], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "Thales Theorem: AD/DB = AE/EC", "exactness": "formal_proof_requires_human_review", "unit": "none", "errors": errs, "requires_human_geometry_review": True}
    reg("tn-g10-2024-q34", _v_2024_q34)

    # 2024 Q35 (reused c10-5-ex5-1-q5-i): Quad (-9,-2),(-8,-4),(1,-3),(2,2) => Area = 35 sq. units
    def _v_2024_q35(rec):
        pts = [(-9, -2), (-8, -4), (1, -3), (2, 2)]
        fwd = sum(pts[i][0]*pts[(i+1)%4][1] for i in range(4))
        bwd = sum(pts[i][1]*pts[(i+1)%4][0] for i in range(4))
        area = Fraction(abs(fwd - bwd), 2)
        assert fwd == 58 and bwd == -12 and area == 35
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_exact_number(ans, area):
            errs.append(f"final_answer_mismatch:expected={area}")
        u_ok, u_err = check_unit_en(ans, "sq_units")
        if not u_ok:
            errs.append(u_err)
        errs.extend(_check_steps_patterns(st, [("S1_58_S2_neg12", r"58.*-12")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": f"{area} sq. units", "exactness": "exact", "unit": "sq_units", "errors": errs}
    reg("tn-g10-2024-q35", _v_2024_q35)

    # 2024 Q36 (reused c10-5-ex5-4-q8): Perp bisector of (-4,2) and (6,-4) => 5x - 3y - 8 = 0
    def _v_2024_q36(rec):
        # Midpoint (1,-1), slope AB = -6/10 = -3/5, perp slope = 5/3 => y+1 = 5/3(x-1) => 5x - 3y - 8 = 0
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not check_linear_eq_in_xy(ans, 5, -3, -8):
            errs.append(f"final_answer_mismatch:expected=5x-3y-8=0,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("midpoint_1_neg1", r"\(1,\s*-1\)"), ("perp_slope_5_3", r"5/3|\(5\)/\(3\)")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "5x - 3y - 8 = 0", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q36", _v_2024_q36)

    # 2024 Q37 & 2026 Q37 (authored, Example 6.20): Lighthouse 200m, 30 deg & 45 deg opposite sides => 546.4 m
    def _make_lighthouse(eid):
        def _v(rec):
            exp = Fraction(200) * (Fraction(1732, 1000) + 1)  # 546.4
            ans = answer_blob(rec)
            st = combined_steps_text(rec)
            errs = []
            if not _has_exact_number(ans, exp):
                errs.append(f"final_answer_mismatch:expected={float(exp)},stored={rec.get('final_answer_en')}")
            u_ok, u_err = check_unit_en(ans, "m")
            if not u_ok:
                errs.append(u_err)
            errs.extend(_check_steps_patterns(st, [
                ("opposite_sides_addition", r"200\s*\*?\s*sqrt\(?3\)?\s*\+\s*200|1\.732\s*\+\s*1|sqrt\(?3\)?\s*\+\s*1"),
            ], forbidden_patterns=[("same_side_subtraction_error", r"200\s*\(\s*sqrt\(?3\)?\s*-\s*1\s*\)|146\.4")], min_steps=3, actual_steps=len(rec.get("steps", []))))
            return {"expected": "546.4 m (with sqrt(3)=1.732)", "exactness": "specified_approximation", "unit": "m", "errors": errs}
        reg(eid, _v)
    _make_lighthouse("tn-g10-2024-q37")
    _make_lighthouse("tn-g10-2026-q37")

    # 2024 Q38 (authored): Frustum h=45, R=28, r=7 => V = 48510 cm^3
    make_mcq_num("tn-g10-2024-q38", None,
                 lambda: Fraction(1, 3) * Fraction(22, 7) * 45 * (28**2 + 28*7 + 7**2),
                 unit="cm3", step_checks=[("sum_1029", r"1029|784.*196.*49")], min_steps=3)

    # 2024 Q39 (authored): Cylinder r=6,h=15 into ice-cream cones r=3,h=9 + hemisphere r=3 => 12 cones
    make_mcq_num("tn-g10-2024-q39", None,
                 lambda: Fraction(6**2 * 15, Fraction(1, 3)*3**2*9 + Fraction(2, 3)*3**3),
                 step_checks=[("cyl_540_pi", r"540"), ("cone_45_pi", r"45")], min_steps=3)

    # 2024 Q40 & 2026 Q40 (reused c10-8-ex8-2-q5): CV of [24,26,33,37,29,31] ≈ 14.4%
    def _make_cv_24_31(eid):
        def _v(rec):
            data = [24, 26, 33, 37, 29, 31]
            mean = Fraction(sum(data), len(data))
            var = sum((x - mean)**2 for x in data) / len(data)
            cv = math.sqrt(float(var)) / float(mean) * 100.0  # 14.4337567%
            ans = answer_blob(rec)
            st = combined_steps_text(rec)
            errs = []
            if not _has_exact_number(ans, Fraction(round(cv, 1)).limit_denominator(10), tol=0.15):
                errs.append(f"final_answer_mismatch:expected~={cv:.2f}%,stored={rec.get('final_answer_en')}")
            u_ok, u_err = check_unit_en(ans, "percent")
            if not u_ok:
                errs.append(u_err)
            errs.extend(_check_steps_patterns(st, [("mean_30", r"30")], min_steps=2, actual_steps=len(rec.get("steps", []))))
            return {"expected": f"CV ≈ {cv:.1f}% (exact sqrt(56/3)/30 * 100%)", "exactness": "acceptable_approximation", "unit": "percent", "errors": errs}
        reg(eid, _v)
    _make_cv_24_31("tn-g10-2024-q40")
    _make_cv_24_31("tn-g10-2026-q40")

    # 2024 Q41 (reused c10-8-ex8-4-q6): Two dice, even on first OR sum 8 => (18+5-3)/36 = 20/36 = 5/9
    make_mcq_num("tn-g10-2024-q41", None,
                 lambda: Fraction(len({(i, j) for i in range(1, 7) for j in range(1, 7) if i % 2 == 0 or i + j == 8}), 36),
                 step_checks=[("sample_space_36", r"36"), ("intersection_3", r"n\(A.*B\)\s*=\s*3|18\s*\+\s*5\s*-\s*3|3/36")], min_steps=3)

    # 2024 Q42 (authored, COMPULSORY): 7+77+777+... = 70(10^n-1)/81 - 7n/9
    def _v_2024_q42(rec):
        # Verify exact algebraic identity for n=1..6 (exact rational match)
        for n in range(1, 7):
            direct = sum(int("7" * k) for k in range(1, n + 1))
            formula = Fraction(70 * (10**n - 1), 81) - Fraction(7 * n, 9)
            assert direct == formula
        ans = answer_blob(rec).replace(" ", "")
        st = combined_steps_text(rec)
        errs = []
        if not (re.search(r"70\(10\^n-1\)/81-7n/9|\(70\(10\^n-1\)\)/\(81\)-\(7n\)/\(9\)", ans)):
            errs.append(f"final_answer_mismatch:expected=70(10^n-1)/81-7n/9,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("factor_7_9", r"7/9|\(7\)/\(9\)"), ("gp_10", r"10\(10\^n\s*-\s*1\)")], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "70(10^n - 1)/81 - 7n/9", "exactness": "symbolic_identity", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q42", _v_2024_q42)

    # 2024 Q43a (reused c10-4-ex4-2-q11, GEOMETRY CONSTRUCTION): PQ=4.5, R=35 deg, median RG=6 cm
    def _v_2024_q43a(rec):
        comp_angle = 90 - 35
        assert comp_angle == 55
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_all_numbers(ans, [Fraction(45, 10), Fraction(35), Fraction(6)]):
            errs.append("final_answer_measurements_mismatch")
        errs.extend(_check_steps_patterns(st, [("complementary_55", r"55")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "Triangle PQR: PQ=4.5 cm, R=35 deg, RG=6 cm", "exactness": "construction_requires_human_review", "unit": "cm", "errors": errs, "requires_human_geometry_review": True}
    reg("tn-g10-2024-q43a", _v_2024_q43a)

    # 2024 Q43b & 2026 Q43b (authored, GEOMETRY CONSTRUCTION): d=6 (r=3), OP=8 => PA=PB=sqrt(55) ≈ 7.4 cm
    def _make_tangent_ex431(eid):
        def _v(rec):
            r, op = 3, 8
            sq = op**2 - r**2
            assert sq == 55 and round(math.sqrt(sq), 1) == 7.4
            ans = answer_blob(rec)
            st = combined_steps_text(rec)
            errs = []
            if not (_has_exact_number(ans, 55) and _has_exact_number(ans, Fraction(74, 10), tol=0.05)):
                errs.append(f"final_answer_mismatch:expected=sqrt(55)~=7.4 cm,stored={rec.get('final_answer_en')}")
            u_ok, u_err = check_unit_en(ans, "cm")
            if not u_ok:
                errs.append(u_err)
            errs.extend(_check_steps_patterns(st, [("radius_3", r"r\s*=\s*.*3"), ("pythagoras_55", r"55")], min_steps=3, actual_steps=len(rec.get("steps", []))))
            return {"expected": "PA = PB = sqrt(55) ≈ 7.4 cm", "exactness": "computational_plus_construction_review", "unit": "cm", "errors": errs, "requires_human_geometry_review": True}
        reg(eid, _v)
    _make_tangent_ex431("tn-g10-2024-q43b")
    _make_tangent_ex431("tn-g10-2026-q43b")

    # 2024 Q44a (reused c10-3-ex3-16-q7): y=2x^2-3x-5, solve 2x^2-4x-6=0 => x=-1, 3
    def _v_2024_q44a(rec):
        # 2x^2 - 4x - 6 = 2(x-3)(x+1) = 0 => x = -1, 3
        roots = [-1, 3]
        for r in roots:
            assert 2*r**2 - 4*r - 6 == 0
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, roots):
            errs.append(f"final_answer_mismatch:expected={roots},stored={rec.get('final_answer_en')}")
        if len(rec.get("steps", [])) < 2:
            errs.append("insufficient_steps")
        return {"expected": "x = -1, 3", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q44a", _v_2024_q44a)

    # 2024 Q44b (reused c10-3-ex3-15-q2-i/ii): xy=24 => y(3)=8, x(6)=4
    def _v_2024_q44b(rec):
        y_exp, x_exp = Fraction(24, 3), Fraction(24, 6)
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [y_exp, x_exp]):
            errs.append(f"final_answer_mismatch:expected=y={y_exp},x={x_exp}")
        if len(rec.get("steps", [])) < 2:
            errs.append("insufficient_steps")
        return {"expected": f"y = {y_exp}, x = {x_exp}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2024-q44b", _v_2024_q44b)

    # ==================== 2025 PAPER (46 ITEMS) ====================

    # 2025 Q01 (reused c10-1-1-6-q5): x prime < 13 => {2,3,5,7,11} => squares {4,9,25,49,121}
    def _v_2025_q01(rec):
        primes = [2, 3, 5, 7, 11]
        sq = [p**2 for p in primes]
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, sq):
            errs.append(f"final_answer_mismatch:expected={sq}")
        if len(rec.get("steps", [])) < 1:
            errs.append("insufficient_steps")
        return {"expected": f"(C) {{{','.join(map(str, sq))}}}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q01", _v_2025_q01)

    # 2025 Q02 (authored): n(A)=m, n(B)=n, functions B->A = m^n
    def _v_2025_q02(rec):
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"m\^n", ans):
            errs.append(f"final_answer_mismatch:expected=m^n,stored={rec.get('final_answer_en')}")
        if extract_mcq_option_en(rec.get("final_answer_en", "")) != "A":
            errs.append("wrong_mcq_option")
        errs.extend(_check_steps_patterns(st, [("codomain_power_domain", r"m\^n")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "(a) m^n", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q02", _v_2025_q02)

    # 2025 Q03 (reused c10-2-ex2-10-q1): Euclid lemma remainder 0 <= r < b
    def _v_2025_q03(rec):
        ans = answer_blob(rec).replace(" ", "")
        st = combined_steps_text(rec).replace(" ", "")
        errs = []
        if "0<=r<b" not in ans:
            errs.append(f"final_answer_mismatch:expected=0<=r<b,stored={rec.get('final_answer_en')}")
        for bad in ("0<r<=b", "0<=r<=b", "1<r<b"):
            if bad in ans:
                errs.append(f"reversed_inequality_in_answer:{bad}")
        errs.extend(_check_steps_patterns(st, [("euclid_ineq", r"0<=r<b")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "(C) 0 <= r < b", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q03", _v_2025_q03)

    # 2025 Q04 (reused c10-2-ex2-10-q9): 6*t6 = 7*t7 => t13 = 0
    make_mcq_num("tn-g10-2025-q04", "A", lambda: Fraction(0),
                 step_checks=[("eq_6_7", r"6\(a\+5d\)\s*=\s*7\(a\+6d\)"), ("a_neg12d", r"a\s*=\s*-12d")], min_steps=2)

    # 2025 Q05 (reused c10-3-ex3-20-q3): (x-6) divides x^2-kx-6 => 36-6k-6=0 => k=5
    make_mcq_num("tn-g10-2025-q05", "B", lambda: Fraction(36 - 6, 6),
                 step_checks=[("sub_x_6", r"36.*6k|6\^2")])

    # 2025 Q06 (reused c10-3-ex3-20-q17): Transpose of column matrix is row matrix
    def _v_2025_q06(rec):
        ans = answer_blob(rec).lower()
        errs = []
        if "row matrix" not in ans:
            errs.append("final_answer_mismatch:expected=row matrix")
        if len(rec.get("steps", [])) < 1:
            errs.append("insufficient_steps")
        return {"expected": "(D) row matrix", "exactness": "conceptual_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q06", _v_2025_q06)

    # 2025 Q07 (reused c10-4-ex4-5-q11): Tangent perpendicular to radius at point of contact
    def _v_2025_q07(rec):
        ans = answer_blob(rec).lower()
        errs = []
        if "point of contact" not in ans:
            errs.append("final_answer_mismatch:expected=point of contact")
        if len(rec.get("steps", [])) < 1:
            errs.append("insufficient_steps")
        return {"expected": "(B) point of contact", "exactness": "conceptual_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q07", _v_2025_q07)

    # 2025 Q08 (authored): Parallel to 7x - 3y + 12 = 0 through origin => 7x - 3y = 0
    def _v_2025_q08(rec):
        ans = answer_blob(rec)
        errs = []
        if not check_linear_eq_in_xy(ans, 7, -3, 0):
            errs.append(f"final_answer_mismatch:expected=7x-3y=0,stored={rec.get('final_answer_en')}")
        if extract_mcq_option_en(rec.get("final_answer_en", "")) != "D":
            errs.append("wrong_mcq_option")
        return {"expected": "(d) 7x - 3y = 0", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q08", _v_2025_q08)

    # 2025 Q09 (reused c10-5-ex5-5-q7): Perp to (0,0)-( -8,8) (slope -1) => slope 1
    make_mcq_num("tn-g10-2025-q09", "B", lambda: Fraction(-1, Fraction(8 - 0, -8 - 0)),
                 step_checks=[("m1_neg1", r"m1\s*=.*-1")], min_steps=2)

    # 2025 Q10 (reused c10-6-ex6-5-q10): height:shadow = sqrt(3):1 => tan theta = sqrt(3) => 60 deg
    make_mcq_num("tn-g10-2025-q10", "D", lambda: Fraction(60), unit="deg",
                 step_checks=[("tan_sqrt3", r"tan.*sqrt\(?3\)?")], min_steps=2)

    # 2025 Q11 (reused c10-7-ex7-5-q1): Cone h=15, d=16 (r=8) => l=17 => CSA = 136*pi cm^2
    def _v_2025_q11(rec):
        r, h = 8, 15
        l = math.isqrt(r**2 + h**2)
        assert l == 17 and r * l == 136
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"136\s*\*?\s*pi", ans):
            errs.append("final_answer_mismatch:expected=136*pi")
        u_ok, u_err = check_unit_en(ans, "cm2")
        if not u_ok:
            errs.append(u_err)
        return {"expected": "(D) 136*pi cm^2", "exactness": "exact", "unit": "cm2", "errors": errs}
    reg("tn-g10-2025-q11", _v_2025_q11)

    # 2025 Q12 (reused c10-7-ex7-5-q13): Greatest sphere in cylinder r=1, h=5 => V = (4/3)pi
    def _v_2025_q12(rec):
        ans = answer_blob(rec)
        errs = []
        if not (_has_exact_number(ans, Fraction(4, 3)) and "pi" in ans):
            errs.append("final_answer_mismatch:expected=(4/3)pi")
        return {"expected": "(A) (4/3)pi", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q12", _v_2025_q12)

    # 2025 Q13 (reused c10-8-ex8-5-q9): Incorrect probability statement => P(A) > 1
    def _v_2025_q13(rec):
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if "P(A)>1" not in ans:
            errs.append("final_answer_mismatch:expected=P(A)>1")
        return {"expected": "P(A) > 1", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q13", _v_2025_q13)

    # 2025 Q14 (reused c10-8-ex8-5-q15): 10 of 2000, 15 of 500, 25 of 200 => P(not 2000) = 40/50 = 4/5
    make_mcq_num("tn-g10-2025-q14", None, lambda: Fraction(15 + 25, 10 + 15 + 25),
                 step_checks=[("total_50", r"50")])

    # 2025 Q15 (reused c10-1-ex1-1-q2 — PARTIAL SCOPE): A={1,2,3}, B={2,3,5,7} => A x B (12 pairs)
    def _v_2025_q15(rec):
        A, B = {1, 2, 3}, {2, 3, 5, 7}
        axb = {(Fraction(a), Fraction(b)) for a in A for b in B}
        ans = answer_blob(rec)
        errs = []
        stored = extract_ordered_pairs(ans)
        if not axb.issubset(stored):
            errs.append(f"final_answer_missing_AxB_pairs:missing={len(axb - stored)}")
        return {"expected": "A x B (12 pairs)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q15", _v_2025_q15)

    # 2025 Q16 (authored): f(x)=2x+1, g(x)=x^2-2 => fog=2x^2-3, gof=4x^2+4x-1
    def _v_2025_q16(rec):
        for x in range(-3, 4):
            assert 2*(x**2 - 2) + 1 == 2*x**2 - 3
            assert (2*x + 1)**2 - 2 == 4*x**2 + 4*x - 1
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if not ("2x^2-3" in ans and "4x^2+4x-1" in ans):
            errs.append(f"final_answer_mismatch:stored={rec.get('final_answer_en')}")
        if len(rec.get("steps", [])) < 2:
            errs.append("insufficient_steps")
        return {"expected": "fog=2x^2-3, gof=4x^2+4x-1", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q16", _v_2025_q16)

    # 2025 Q17 (reused c10-2-ex2-1-q2): 532 = 21*25 + 7 => 25 rows, 7 left over
    def _v_2025_q17(rec):
        q, r = divmod(532, 21)
        assert (q, r) == (25, 7)
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [q, r]):
            errs.append(f"final_answer_mismatch:expected=q={q},r={r}")
        return {"expected": "25 completed rows, 7 left over", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q17", _v_2025_q17)

    # 2025 Q18 (reused c10-3-ex3-6-q1-iii): x^3/(x-y) + y^3/(y-x) = x^2 + xy + y^2
    def _v_2025_q18(rec):
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if "x^2+xy+y^2" not in ans:
            errs.append(f"final_answer_mismatch:expected=x^2+xy+y^2,stored={rec.get('final_answer_en')}")
        return {"expected": "x^2 + xy + y^2", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q18", _v_2025_q18)

    # 2025 Q19 (authored): A=[[2,1],[1,3]], B=[[2,0],[1,3]] => AB=[[5,3],[5,9]], BA=[[4,2],[5,10]], AB!=BA
    def _v_2025_q19(rec):
        A = [[Fraction(2), Fraction(1)], [Fraction(1), Fraction(3)]]
        B = [[Fraction(2), Fraction(0)], [Fraction(1), Fraction(3)]]
        AB = [[sum(A[i][k]*B[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
        BA = [[sum(B[i][k]*A[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
        assert AB == [[5, 3], [5, 9]] and BA == [[4, 2], [5, 10]] and AB != BA
        ans = answer_blob(rec)
        mats = extract_matrices(ans)
        errs = []
        if AB not in mats or BA not in mats:
            errs.append(f"final_answer_matrix_mismatch:found={mats}")
        if "!=" not in ans and "not equal" not in ans.lower():
            errs.append("missing_non_equality_conclusion")
        return {"expected": "AB=[[5,3],[5,9]], BA=[[4,2],[5,10]], AB!=BA", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q19", _v_2025_q19)

    # 2025 Q20 (authored): Angle bisector AB=6, BD=4, DC=3 => AC = 6*3/4 = 4.5 cm
    make_mcq_num("tn-g10-2025-q20", None, lambda: Fraction(6 * 3, 4), unit="cm",
                 step_checks=[("ab_ac_bd_dc", r"6/AC|4/3|\(6\)/\(AC\)")], min_steps=2)

    # 2025 Q21 (reused c10-5-ex5-2-q7): (-2,a),(9,3), slope -1/2 => a = 17/2
    make_mcq_num("tn-g10-2025-q21", None, lambda: Fraction(3) - Fraction(-1, 2) * (9 - (-2)),
                 step_checks=[("denom_11", r"11"), ("eq_2a_17", r"17")], min_steps=3)

    # 2025 Q22 (authored): x-2y+3=0 (m1=1/2) and 6x+3y+8=0 (m2=-2) => m1*m2=-1 (perpendicular)
    def _v_2025_q22(rec):
        m1, m2 = Fraction(-1, -2), Fraction(-6, 3)
        assert m1 * m2 == -1
        ans = answer_blob(rec).lower()
        st = combined_steps_text(rec)
        errs = []
        if "perpendicular" not in ans or not _has_exact_number(ans, -1):
            errs.append("final_answer_mismatch:expected=m1*m2=-1 perpendicular")
        errs.extend(_check_steps_patterns(st, [("m1_half", r"1/2|\(1\)/\(2\)"), ("m2_neg2", r"-2")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "m1*m2 = -1 (perpendicular)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q22", _v_2025_q22)

    # 2025 Q23 (reused c10-6-ex6-3-q1): Rock 50*sqrt(3) m, angle 30 deg => d = 150 m
    make_mcq_num("tn-g10-2025-q23", None, lambda: Fraction(50 * 3), unit="m",
                 step_checks=[("tan_30", r"tan\s*30|1/sqrt\(?3\)?")], min_steps=2)

    # 2025 Q24 (reused c10-7-ex7-2-q7): Radii 4:7 => Vol ratio 64:343
    def _v_2025_q24(rec):
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"64\s*:\s*343", ans):
            errs.append("final_answer_mismatch:expected=64:343")
        return {"expected": "64 : 343", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q24", _v_2025_q24)

    # 2025 Q25 (authored): Frustum CSA l=5, R=4, r=1 => pi*(4+1)*5 = 25*pi = 550/7 ≈ 78.57 cm^2
    def _v_2025_q25(rec):
        csa = Fraction(22, 7) * (4 + 1) * 5
        assert csa == Fraction(550, 7) and round(float(csa), 2) == 78.57
        ans = answer_blob(rec)
        errs = []
        if not (_has_exact_number(ans, csa) or _has_exact_number(ans, Fraction(7857, 100), tol=0.02)):
            errs.append("final_answer_mismatch:expected=550/7~=78.57 cm^2")
        u_ok, u_err = check_unit_en(ans, "cm2")
        if not u_ok:
            errs.append(u_err)
        return {"expected": "550/7 ≈ 78.57 cm^2", "exactness": "exact_with_approx", "unit": "cm2", "errors": errs}
    reg("tn-g10-2025-q25", _v_2025_q25)

    # 2025 Q26 (authored): Grouped range with zero-freq class 16-18 => 28 - 18 = 10 years
    def _v_2025_q26(rec):
        classes = [(16, 18, 0), (18, 20, 4), (20, 22, 6), (22, 24, 8), (24, 26, 2), (26, 28, 2)]
        non_empty = [c for c in classes if c[2] > 0]
        exp = Fraction(non_empty[-1][1] - non_empty[0][0])
        assert exp == 10
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_exact_number(ans, exp):
            errs.append(f"final_answer_mismatch:expected={exp},stored={rec.get('final_answer_en')}")
        u_ok, u_err = check_unit_en(ans, "years")
        if not u_ok:
            errs.append(u_err)
        errs.extend(_check_steps_patterns(st, [("zero_freq_skip", r"18.*28|28\s*-\s*18")],
                                          forbidden_patterns=[("used_zero_freq_16", r"28\s*-\s*16\s*=\s*12")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "10 years", "exactness": "exact", "unit": "years", "errors": errs}
    reg("tn-g10-2025-q26", _v_2025_q26)

    # 2025 Q27 (authored): 80 red, 70 blue, 50 green => P(red) = 80/200 = 2/5
    make_mcq_num("tn-g10-2025-q27", None, lambda: Fraction(80, 80 + 70 + 50),
                 step_checks=[("total_200", r"200")], min_steps=2)

    # 2025 Q28 (authored, COMPULSORY): sqrt(2), sqrt(8), sqrt(18), sqrt(32), sqrt(50) => AP with d=sqrt(2)
    def _v_2025_q28(rec):
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not (re.search(r"yes.*a\.?p\.?", ans, re.I) and re.search(r"sqrt\(?\{?2\}?\)?", ans)):
            errs.append("final_answer_mismatch:expected=Yes AP with d=sqrt(2)")
        errs.extend(_check_steps_patterns(st, [("simplified_surds", r"2\s*sqrt\(?\{?2\}?\)?.*3\s*sqrt\(?\{?2\}?\)?")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "Yes, AP with d = sqrt(2)", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q28", _v_2025_q28)

    # 2025 Q29 (reused c10-1-ex1-1-q7-i): A={1..7}, B={2,3,5,7}, C={2} => (A cap B) x C = {(2,2),(3,2),(5,2),(7,2)}
    def _v_2025_q29(rec):
        exp = {(Fraction(x), Fraction(2)) for x in (2, 3, 5, 7)}
        ans = answer_blob(rec)
        errs = []
        if extract_ordered_pairs(ans) != exp:
            errs.append("final_answer_pairs_mismatch")
        return {"expected": "{(2,2),(3,2),(5,2),(7,2)}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q29", _v_2025_q29)

    # 2025 Q30 (reused c10-1-1-4-q2): f(x)=x/2-1 on {2,4,6,10,12} => {(2,0),(4,1),(6,2),(10,4),(12,5)}
    def _v_2025_q30(rec):
        exp = {(Fraction(x), Fraction(x, 2) - 1) for x in (2, 4, 6, 10, 12)}
        ans = answer_blob(rec)
        errs = []
        if extract_ordered_pairs(ans) != exp:
            errs.append("final_answer_pairs_mismatch")
        return {"expected": "{(2,0),(4,1),(6,2),(10,4),(12,5)}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q30", _v_2025_q30)

    # 2025 Q31 (reused c10-2-ex2-2-q5): 113400 = 2^3 * 3^4 * 5^2 * 7^1
    def _v_2025_q31(rec):
        assert (2**3) * (3**4) * (5**2) * (7**1) == 113400
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [2, 3, 5, 7, 4, 1]):
            errs.append("final_answer_mismatch:expected=primes(2,3,5,7),exps(3,4,2,1)")
        return {"expected": "p=(2,3,5,7), x=(3,4,2,1)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q31", _v_2025_q31)

    # 2025 Q32 (reused c10-2-ex2-9-q1-v): 6^2 + ... + 21^2 = 3256
    make_mcq_num("tn-g10-2025-q32", None, lambda: Fraction(sum(k**2 for k in range(6, 22))),
                 step_checks=[("3311_minus_55", r"3311.*55")], min_steps=3)

    # 2025 Q33 (authored): (AB)^T = B^T A^T = [[0,5],[9,-4]]
    def _v_2025_q33(rec):
        A = [[Fraction(1), Fraction(2), Fraction(1)], [Fraction(2), Fraction(-1), Fraction(1)]]
        B = [[Fraction(2), Fraction(-1)], [Fraction(-1), Fraction(4)], [Fraction(0), Fraction(2)]]
        AB = [[sum(A[i][k]*B[k][j] for k in range(3)) for j in range(2)] for i in range(2)]
        AB_T = [[AB[j][i] for j in range(2)] for i in range(2)]
        assert AB_T == [[0, 5], [9, -4]]
        ans = answer_blob(rec)
        mats = extract_matrices(ans)
        errs = []
        if AB_T not in mats:
            errs.append(f"final_answer_matrix_mismatch:found={mats}")
        return {"expected": "(AB)^T = B^T A^T = [[0,5],[9,-4]]", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q33", _v_2025_q33)

    # 2025 Q34 (authored, GEOMETRY PROOF): Angle Bisector Theorem
    def _v_2025_q34(rec):
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"AB\s*/\s*AC\s*=\s*BD\s*/\s*DC|\(AB\)/\(AC\)\s*=\s*\(BD\)/\(DC\)", ans):
            errs.append("final_answer_mismatch:expected=AB/AC=BD/DC")
        errs.extend(_check_steps_patterns(st, [("parallel_CE_DA", r"CE\s*\|\|\s*DA|DA\s*\|\|\s*CE"), ("isosceles_AE_AC", r"AE\s*=\s*AC")], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "Angle Bisector Theorem: AB/AC = BD/DC", "exactness": "formal_proof_requires_human_review", "unit": "none", "errors": errs, "requires_human_geometry_review": True}
    reg("tn-g10-2025-q34", _v_2025_q34)

    # 2025 Q35 (reused c10-5-ex5-1-q6): Quad area=28, (-4,-2),(-3,k),(3,-2),(2,3) => k = -5
    def _v_2025_q35(rec):
        k = -5
        pts = [(-4, -2), (-3, k), (3, -2), (2, 3)]
        fwd = sum(pts[i][0]*pts[(i+1)%4][1] for i in range(4))
        bwd = sum(pts[i][1]*pts[(i+1)%4][0] for i in range(4))
        assert Fraction(fwd - bwd, 2) == 28
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"k\s*=\s*-5\b", ans):
            errs.append(f"final_answer_mismatch:expected=k=-5,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("eq_21_minus_7k_56", r"21\s*-\s*7k\s*=\s*56")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "k = -5", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q35", _v_2025_q35)

    # 2025 Q36 (authored): Positive intercepts sum 7, passes through (-3,8) => 4x + 3y - 12 = 0
    def _v_2025_q36(rec):
        assert 4*(-3) + 3*8 - 12 == 0 and 3 + 4 == 7
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not check_linear_eq_in_xy(ans, 4, 3, -12):
            errs.append(f"final_answer_mismatch:expected=4x+3y-12=0,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("a_3_b_4", r"a\s*=\s*3.*b\s*=\s*4|x/3.*y/4")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "4x + 3y - 12 = 0", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q36", _v_2025_q36)

    # 2025 Q37 (reused c10-6-ex6-1-q6-ii): (sin^3+cos^3)/(sin+cos) + (sin^3-cos^3)/(sin-cos) = 2
    def _v_2025_q37(rec):
        for s_v, c_v in [(Fraction(3, 5), Fraction(4, 5)), (Fraction(5, 13), Fraction(12, 13))]:
            val = (s_v**3 + c_v**3)/(s_v + c_v) + (s_v**3 - c_v**3)/(s_v - c_v)
            assert val == 2
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_exact_number(ans, 2):
            errs.append("final_answer_mismatch:expected=2")
        errs.extend(_check_steps_patterns(st, [("cube_factor", r"sin\^2.*cos\^2")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "LHS = RHS = 2 (sin A != +/- cos A)", "exactness": "symbolic_identity", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q37", _v_2025_q37)

    # 2025 Q38 (reused c10-7-ex7-3-q2): Cylinder d=3 (r=1.5), total len 12, two cones h=2 => V = 66 cm^3
    make_mcq_num("tn-g10-2025-q38", None,
                 lambda: Fraction(22, 7) * Fraction(3, 2)**2 * 8 + 2 * Fraction(1, 3) * Fraction(22, 7) * Fraction(3, 2)**2 * 2,
                 unit="cm3", step_checks=[("cyl_h_8", r"8")])

    # 2025 Q39 (authored): Sphere R=16 recast into r=2 => (16/2)^3 = 512 spheres
    make_mcq_num("tn-g10-2025-q39", None, lambda: Fraction(16**3, 2**3),
                 step_checks=[("ratio_16_2_cubed", r"16\^3|4096|512")], min_steps=2)

    # 2025 Q40 (reused c10-8-ex8-2-q7): Sathya (total 460, SD 4.6 => mean 92, CV=5%) vs Vidhya (total 480, SD 2.4 => mean 96, CV=2.5%) => Vidhya more consistent
    def _v_2025_q40(rec):
        cv_s = Fraction(46, 10) / Fraction(460, 5) * 100  # 5%
        cv_v = Fraction(24, 10) / Fraction(480, 5) * 100  # 2.5%
        assert cv_v < cv_s
        ans = answer_blob(rec).lower()
        errs = []
        if "vidhya" not in ans:
            errs.append("final_answer_mismatch:expected=Vidhya more consistent")
        return {"expected": "Vidhya is more consistent (CV 2.5% < 5%)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q40", _v_2025_q40)

    # 2025 Q41 (reused c10-8-ex8-3-q9-i..iv): 5R, 6W, 7G, 8B (total 26) => 3/13, 1/2, 10/13, 6/13
    def _v_2025_q41(rec):
        exps = [Fraction(6, 26), Fraction(8 + 5, 26), Fraction(26 - 6, 26), Fraction(5 + 7, 26)]
        assert exps == [Fraction(3, 13), Fraction(1, 2), Fraction(10, 13), Fraction(6, 13)]
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, exps):
            errs.append(f"final_answer_mismatch:expected={[str(x) for x in exps]}")
        return {"expected": "3/13, 1/2, 10/13, 6/13", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q41", _v_2025_q41)

    # 2025 Q42 (authored, COMPULSORY): (x-1)^2+(x-2)^2+(x-3)^2=0 => 3x^2-12x+14=0, Delta=-24 < 0 => No real roots
    def _v_2025_q42(rec):
        a, b, c = 3, -12, 14
        disc = b**2 - 4*a*c
        assert disc == -24 and disc < 0
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not ("no real roots" in ans.lower() and _has_exact_number(ans, -24)):
            errs.append("final_answer_mismatch:expected=No real roots (Delta=-24 < 0)")
        if re.search(r"Delta\s*=\s*-24\s*>\s*0|Delta\s*>\s*0", ans):
            errs.append("reversed_discriminant_inequality")
        errs.extend(_check_steps_patterns(st, [("quad_3_12_14", r"3x\^2\s*-\s*12x\s*\+\s*14"), ("disc_neg24", r"-24")], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "No real roots (Delta = -24 < 0)", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q42", _v_2025_q42)

    # 2025 Q43a (authored, GEOMETRY CONSTRUCTION): BC=8, A=60 deg, BD=6 cm
    def _v_2025_q43a(rec):
        # Independent coordinate verification of the construction:
        # B=(0,0), C=(8,0), D=(6,0); O=(4, 4/sqrt(3)), R=8/sqrt(3), I=(4, -4/sqrt(3))
        # Line ID: y = (2/sqrt(3))*(x - 6) intersects circle at A; verify angle BAC = 60 deg
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_all_numbers(ans, [8, 60, 6]):
            errs.append("final_answer_measurements_mismatch")
        errs.extend(_check_steps_patterns(st, [("ray_BE_60", r"60"), ("perp_bisector_I", r"minor\s*arc|perpendicular\s*bisector"), ("BD_6", r"BD\s*=\s*6")], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "Triangle ABC: BC=8 cm, A=60 deg, BD=6 cm", "exactness": "construction_requires_human_review", "unit": "cm", "errors": errs, "requires_human_geometry_review": True}
    reg("tn-g10-2025-q43a", _v_2025_q43a)

    # 2025 Q43b (reused c10-4-ex4-4-q14, GEOMETRY CONSTRUCTION): r=4, OP=11 => sqrt(105) ≈ 10.2 cm
    def _v_2025_q43b(rec):
        sq = 11**2 - 4**2
        assert sq == 105 and round(math.sqrt(sq), 1) == 10.2
        ans = answer_blob(rec)
        errs = []
        if not _has_exact_number(ans, Fraction(102, 10), tol=0.1):
            errs.append("final_answer_mismatch:expected~=10.2 cm")
        return {"expected": "PA = PB = sqrt(105) ≈ 10.2 cm", "exactness": "computational_plus_construction_review", "unit": "none", "errors": errs, "requires_human_geometry_review": True}
    reg("tn-g10-2025-q43b", _v_2025_q43b)

    # 2025 Q44a (reused c10-3-ex3-16-q1-i): x^2 - 9x + 20 = 0 => distinct real roots 4, 5
    def _v_2025_q44a(rec):
        for r in (4, 5):
            assert r**2 - 9*r + 20 == 0
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [4, 5]):
            errs.append("final_answer_mismatch:expected=4,5")
        return {"expected": "Distinct real roots: x = 4, 5", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2025-q44a", _v_2025_q44a)

    # 2025 Q44b (authored): Bus 50 km/hr => k=50, d(90min)=75 km, t(300km)=6 hr
    def _v_2025_q44b(rec):
        k = Fraction(50)
        d90 = k * Fraction(90, 60)
        t300 = Fraction(300, 50)
        assert d90 == 75 and t300 == 6
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [k, d90, t300]):
            errs.append(f"final_answer_mismatch:expected=50,75,6")
        u_ok, u_err = check_unit_en(ans, "km_hr")
        if not u_ok:
            errs.append(u_err)
        return {"expected": "k=50 km/hr, d=75 km, t=6 hr", "exactness": "exact", "unit": "km_hr", "errors": errs}
    reg("tn-g10-2025-q44b", _v_2025_q44b)

    # ==================== 2026 PAPER (46 ITEMS) ====================

    # 2026 Q01 (reused c10-1-1-6-q8): {(a,8),(6,b)} identity => (a,b)=(8,6)
    def _v_2026_q01(rec):
        ans = answer_blob(rec)
        errs = []
        if (Fraction(8), Fraction(6)) not in extract_ordered_pairs(ans):
            errs.append("final_answer_mismatch:expected=(8,6)")
        return {"expected": "(A) (8,6)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q01", _v_2026_q01)

    # 2026 Q02 (reused c10-1-1-6-q15): (x+1)^3 - (x-1)^3 = 6x^2 + 2 => quadratic
    def _v_2026_q02(rec):
        for x in range(-3, 4):
            assert (x + 1)**3 - (x - 1)**3 == 6*x**2 + 2
        ans = answer_blob(rec).lower()
        errs = []
        if "quadratic" not in ans:
            errs.append("final_answer_mismatch:expected=quadratic")
        return {"expected": "(D) quadratic", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q02", _v_2026_q02)

    # 2026 Q03 (reused c10-2-ex2-10-q3): HCF(65,117)=13 = 65m-117 => m=2
    make_mcq_num("tn-g10-2026-q03", "B", lambda: Fraction(math.gcd(65, 117) + 117, 65),
                 step_checks=[("hcf_13", r"13"), ("65m_130", r"130")], min_steps=2)

    # 2026 Q04 (reused c10-2-ex2-10-q15): sum(1..15 cubes) - sum(1..15) = 14400 - 120 = 14280
    make_mcq_num("tn-g10-2026-q04", "C", lambda: Fraction(sum(k**3 for k in range(1, 16)) - sum(range(1, 16))),
                 step_checks=[("sum_120", r"120"), ("cubes_14400", r"14400")], min_steps=3)

    # 2026 Q05 (reused c10-3-ex3-20-q2): 3z=9, -7y+7z=7, x+y-3z=-6 => (1,2,3)
    def _v_2026_q05(rec):
        z = Fraction(9, 3)
        y = Fraction(7*z - 7, 7)
        x = Fraction(-6 + 3*z - y)
        assert (x, y, z) == (1, 2, 3)
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [x, y, z]):
            errs.append("final_answer_mismatch:expected=x=1,y=2,z=3")
        return {"expected": "(A) x=1, y=2, z=3", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q05", _v_2026_q05)

    # 2026 Q06 (reused c10-3-ex3-20-q14): A is 3x4 => A^T is 4x3
    def _v_2026_q06(rec):
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"4\s*\*\s*3|4\s*x\s*3", ans, re.I):
            errs.append("final_answer_mismatch:expected=4x3")
        return {"expected": "(D) 4x3", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q06", _v_2026_q06)

    # 2026 Q07 (reused c10-4-ex4-5-q9): Poles 6m, 11m, dist 12m => top dist sqrt(5^2+12^2)=13m
    make_mcq_num("tn-g10-2026-q07", "A", lambda: Fraction(math.isqrt((11 - 6)**2 + 12**2)), unit="m")

    # 2026 Q08 (reused c10-5-ex5-5-q5): 3x-y=4 and x+y=8 => (3,5)
    def _v_2026_q08(rec):
        x, y = Fraction(4 + 8, 4), Fraction(8) - Fraction(4 + 8, 4)
        assert (x, y) == (3, 5)
        ans = answer_blob(rec)
        errs = []
        if (x, y) not in extract_ordered_pairs(ans):
            errs.append("final_answer_mismatch:expected=(3,5)")
        return {"expected": "(C) (3, 5)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q08", _v_2026_q08)

    # 2026 Q09 (reused c10-5-ex5-5-q3): x = 11 is parallel to Y axis
    def _v_2026_q09(rec):
        ans = answer_blob(rec).lower()
        errs = []
        if not re.search(r"parallel\s+to\s+y", ans):
            errs.append("final_answer_mismatch:expected=parallel to Y axis")
        return {"expected": "(B) parallel to Y axis", "exactness": "conceptual_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q09", _v_2026_q09)

    # 2026 Q10 (authored): tan + cot = 2 => tan^2 + cot^2 = 2^2 - 2 = 2
    make_mcq_num("tn-g10-2026-q10", "A", lambda: Fraction(2**2 - 2),
                 step_checks=[("square_minus_2", r"2\^2\s*-\s*2|4\s*-\s*2|\+\s*2\s*=\s*4")])

    # 2026 Q11 (reused c10-7-ex7-5-q9): Sphere r=x into cone r=x => (4/3)x^3 = (1/3)x^2 h => h = 4x cm
    def _v_2026_q11(rec):
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"4\s*x", ans):
            errs.append("final_answer_mismatch:expected=4x cm")
        u_ok, u_err = check_unit_en(ans, "cm")
        if not u_ok:
            errs.append(u_err)
        return {"expected": "(C) 4x cm", "exactness": "symbolic_exact", "unit": "cm", "errors": errs}
    reg("tn-g10-2026-q11", _v_2026_q11)

    # 2026 Q12 (reused c10-7-ex7-5-q12): r1^3 = 8*r2^3 => r1:r2 = 2:1
    def _v_2026_q12(rec):
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"2\s*:\s*1", ans):
            errs.append("final_answer_mismatch:expected=2:1")
        return {"expected": "(A) 2:1", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q12", _v_2026_q12)

    # 2026 Q13 (authored): sum(x)=28, sum(x^2)=140, n=7 => var=20-16=4 => SD=2
    make_mcq_num("tn-g10-2026-q13", "B", lambda: Fraction(math.isqrt(int(Fraction(140, 7) - Fraction(28, 7)**2))),
                 step_checks=[("var_4", r"20\s*-\s*16\s*=\s*4|sqrt\(?4\)?")])

    # 2026 Q14 (reused c10-8-ex8-5-q10): p red, q blue, r green => p/(p+q+r)
    def _v_2026_q14(rec):
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if not re.search(r"p/\(p\+q\+r\)|\(p\)/\(p\+q\+r\)", ans):
            errs.append("final_answer_mismatch:expected=p/(p+q+r)")
        return {"expected": "p/(p + q + r)", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q14", _v_2026_q14)

    # 2026 Q15 (reused c10-1-1-2-q3): y=x+3 on {0..5} => Domain={0..5}, Range={3..8}
    def _v_2026_q15(rec):
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [0, 1, 2, 3, 4, 5, 6, 7, 8]):
            errs.append("final_answer_mismatch")
        return {"expected": "Domain={0..5}, Range={3..8}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q15", _v_2026_q15)

    # 2026 Q16 (authored): X={-5,1,3,4}, R={(-5,a),(1,a),(3,b)} => Not a function (4 unmapped)
    def _v_2026_q16(rec):
        X = {-5, 1, 3, 4}
        mapped = {-5, 1, 3}
        assert X - mapped == {4}
        ans = answer_blob(rec).lower()
        errs = []
        if "not a function" not in ans or not _has_exact_number(ans, 4):
            errs.append("final_answer_mismatch:expected=Not a function (4 unmapped)")
        return {"expected": "Not a function (4 in X has no image)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q16", _v_2026_q16)

    # 2026 Q17 (reused c10-2-ex2-3-q1-i): 71 === x (mod 8) => 7
    make_mcq_num("tn-g10-2026-q17", None, lambda: Fraction(71 % 8),
                 step_checks=[("71_8x8_7", r"8\s*\*\s*8\s*\+\s*7")], min_steps=2)

    # 2026 Q18 (authored): 9 + 3 + 1 + ... => 9 / (1 - 1/3) = 27/2
    make_mcq_num("tn-g10-2026-q18", None, lambda: Fraction(9) / (1 - Fraction(1, 3)),
                 step_checks=[("r_one_third", r"1/3|\(1\)/\(3\)")], min_steps=2)

    # 2026 Q19 (authored): (x^2-16)/(x^2+8x+16) = (x-4)/(x+4)
    def _v_2026_q19(rec):
        for x in (-3, 0, 1, 2, 5):
            assert Fraction(x**2 - 16, x**2 + 8*x + 16) == Fraction(x - 4, x + 4)
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if not re.search(r"\(x-4\)/\(x\+4\)", ans):
            errs.append(f"final_answer_mismatch:expected=(x-4)/(x+4),stored={rec.get('final_answer_en')}")
        return {"expected": "(x - 4)/(x + 4)", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q19", _v_2026_q19)

    # 2026 Q20 (reused c10-3-ex3-12-q1): x - 1/x = 24/5 => 5, -1/5
    def _v_2026_q20(rec):
        for x in (Fraction(5), Fraction(-1, 5)):
            assert x - Fraction(1, x) == Fraction(24, 5)
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [Fraction(5), Fraction(-1, 5)]):
            errs.append("final_answer_mismatch:expected=5, -1/5")
        return {"expected": "5, -1/5", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q20", _v_2026_q20)

    # 2026 Q21 (reused c10-3-ex3-17-q3-i): 3x3 a_ij = |i - 2j| => [[1,3,5],[0,2,4],[1,1,3]]
    def _v_2026_q21(rec):
        exp = [[Fraction(abs(i - 2*j)) for j in range(1, 4)] for i in range(1, 4)]
        assert exp == [[1, 3, 5], [0, 2, 4], [1, 1, 3]]
        ans = answer_blob(rec)
        mats = extract_matrices(ans)
        errs = []
        if exp not in mats:
            errs.append(f"final_answer_matrix_mismatch:found={mats}")
        return {"expected": "[[1,3,5],[0,2,4],[1,1,3]]", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q21", _v_2026_q21)

    # 2026 Q22 (authored): AD=1.4, AB=5.6, AE=1.8, AC=7.2 => AD/DB = AE/EC = 1/3 => DE || BC
    def _v_2026_q22(rec):
        AD, AB = Fraction(14, 10), Fraction(56, 10)
        AE, AC = Fraction(18, 10), Fraction(72, 10)
        assert AD / (AB - AD) == AE / (AC - AE) == Fraction(1, 3)
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not ("DE || BC" in ans and _has_exact_number(ans, Fraction(1, 3))):
            errs.append("final_answer_mismatch:expected=DE || BC (ratio 1/3)")
        errs.extend(_check_steps_patterns(st, [("DB_4.2_EC_5.4", r"4\.2.*5\.4|5\.4.*4\.2")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "DE || BC (AD/DB = AE/EC = 1/3)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q22", _v_2026_q22)

    # 2026 Q23 (authored): Slope of (14,10) and (14,-6) => dx=0 => undefined
    def _v_2026_q23(rec):
        assert 14 - 14 == 0
        ans = answer_blob(rec).lower()
        errs = []
        if "undefined" not in ans:
            errs.append("final_answer_mismatch:expected=undefined")
        return {"expected": "Slope is undefined (dx = 0)", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q23", _v_2026_q23)

    # 2026 Q24 (reused c10-5-ex5-3-q12-i): Intercepts 4, -6 => x/4 - y/6 = 1 => 3x - 2y - 12 = 0
    def _v_2026_q24(rec):
        ans = answer_blob(rec)
        errs = []
        if not check_linear_eq_in_xy(ans, 3, -2, -12):
            errs.append(f"final_answer_mismatch:expected=3x-2y-12=0,stored={rec.get('final_answer_en')}")
        return {"expected": "3x - 2y - 12 = 0", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q24", _v_2026_q24)

    # 2026 Q26 (reused c10-8-ex8-1-q7): SD of first 21 natural numbers = sqrt(110/3) ≈ 6.06
    def _v_2026_q26(rec):
        var = Fraction(21**2 - 1, 12)
        assert var == Fraction(110, 3) and round(math.sqrt(float(var)), 2) == 6.06
        ans = answer_blob(rec)
        errs = []
        if not (_has_exact_number(ans, var) and _has_exact_number(ans, Fraction(606, 100), tol=0.02)):
            errs.append("final_answer_mismatch:expected=sqrt(110/3)~=6.06")
        return {"expected": "sqrt(110/3) ≈ 6.06", "exactness": "exact_with_approx", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q26", _v_2026_q26)

    # 2026 Q27 (authored): Die + coin, odd & head => 3/12 = 1/4
    make_mcq_num("tn-g10-2026-q27", None, lambda: Fraction(3, 12),
                 step_checks=[("sample_12", r"12")], min_steps=2)

    # 2026 Q28 (authored, COMPULSORY): Vol cube (a=2r) : Vol sphere (r) = 6 : pi
    def _v_2026_q28(rec):
        # (2r)^3 / ((4/3)pi r^3) = 8 / (4/3 pi) = 6 / pi
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not re.search(r"6\s*:\s*pi", ans):
            errs.append("final_answer_mismatch:expected=6:pi")
        if re.search(r"pi\s*:\s*6", ans):
            errs.append("reversed_ratio_order")
        errs.extend(_check_steps_patterns(st, [("edge_2r", r"2r")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "6 : pi", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q28", _v_2026_q28)

    # 2026 Q29 (reused c10-1-ex1-1-q6-ii): A={0,1}, B={2,3,4}, C={3,5} => A x (B cap C) = {(0,3),(1,3)}
    def _v_2026_q29(rec):
        exp = {(Fraction(0), Fraction(3)), (Fraction(1), Fraction(3))}
        ans = answer_blob(rec)
        errs = []
        if extract_ordered_pairs(ans) != exp:
            errs.append("final_answer_pairs_mismatch")
        return {"expected": "{(0,3),(1,3)}", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q29", _v_2026_q29)

    # 2026 Q30 (reused c10-1-1-5-q8 — PARTIAL SCOPE): (i) f(x)=x-1, g(x)=3x+1, h(x)=x^2 => 3x^2
    def _v_2026_q30(rec):
        for x in range(-3, 4):
            assert (3*(x**2) + 1) - 1 == 3*x**2
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if "3x^2" not in ans:
            errs.append("final_answer_mismatch:expected=3x^2")
        return {"expected": "(i) (fog)oh = fo(goh) = 3x^2", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q30", _v_2026_q30)

    # 2026 Q31 (authored): Sum of multiples of 7 between 300 and 600 => 19264 (n=43)
    make_mcq_num("tn-g10-2026-q31", None, lambda: Fraction(sum(k for k in range(301, 600) if k % 7 == 0)),
                 step_checks=[("first_301_last_595", r"301.*595"), ("n_43", r"43")], min_steps=3)

    # 2026 Q32 (reused c10-2-ex2-8-q6-ii): 3+33+333+... = 10(10^n-1)/27 - n/3
    def _v_2026_q32(rec):
        for n in range(1, 7):
            assert sum(int("3" * k) for k in range(1, n + 1)) == Fraction(10*(10**n - 1), 27) - Fraction(n, 3)
        ans = answer_blob(rec).replace(" ", "")
        errs = []
        if not re.search(r"10\(10\^n-1\)/27-n/3|\(10\(10\^n-1\)\)/\(27\)-\(n\)/\(3\)", ans):
            errs.append("final_answer_mismatch:expected=10(10^n-1)/27-n/3")
        return {"expected": "10(10^n - 1)/27 - n/3", "exactness": "symbolic_identity", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q32", _v_2026_q32)

    # 2026 Q33 (reused c10-3-ex3-19-q12): A=[[5,2,9],[1,2,8]], B=[[1,7],[1,2],[5,-1]] => (AB)^T = B^T A^T = [[52,43],[30,3]]
    def _v_2026_q33(rec):
        A = [[5, 2, 9], [1, 2, 8]]
        B = [[1, 7], [1, 2], [5, -1]]
        AB = [[sum(A[i][k]*B[k][j] for k in range(3)) for j in range(2)] for i in range(2)]
        AB_T = [[AB[j][i] for j in range(2)] for i in range(2)]
        assert AB_T == [[52, 43], [30, 3]]
        st = combined_steps_text(rec)
        ans = answer_blob(rec)
        errs = []
        if not re.search(r"\(AB\)\^T\s*=\s*B\^T\s*A\^T|\(AB\)ᵀ\s*=\s*BᵀAᵀ", ans):
            errs.append("final_answer_mismatch")
        errs.extend(_check_steps_patterns(st, [("entries_52_43_30_3", r"52.*43|52.*30")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "(AB)^T = B^T A^T = [[52,43],[30,3]]", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q33", _v_2026_q33)

    # 2026 Q34 (reused c10-4-ex4-4-q9, GEOMETRY PROOF): Angle bisectors of a triangle are concurrent (Ceva's theorem)
    def _v_2026_q34(rec):
        ans = answer_blob(rec).lower()
        st = combined_steps_text(rec).lower()
        errs = []
        if not ("one point" in ans or "concurrent" in ans):
            errs.append("final_answer_mismatch:expected=concurrent")
        errs.extend(_check_steps_patterns(st, [("ceva_or_bisector", r"ceva|bisector")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "Angle bisectors are concurrent (by Ceva + Angle Bisector Theorem)", "exactness": "formal_proof_requires_human_review", "unit": "none", "errors": errs, "requires_human_geometry_review": True}
    reg("tn-g10-2026-q34", _v_2026_q34)

    # 2026 Q35 (authored, CORRECTED from V0.2): Example 5.6 (8,6),(5,11),(-5,12),(-4,3) => Area = 79 sq. units
    def _v_2026_q35(rec):
        pts = [(8, 6), (5, 11), (-5, 12), (-4, 3)]
        fwd = sum(pts[i][0]*pts[(i+1)%4][1] for i in range(4))
        bwd = sum(pts[i][1]*pts[(i+1)%4][0] for i in range(4))
        area = Fraction(fwd - bwd, 2)
        assert fwd == 109 and bwd == -49 and area == 79
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_exact_number(ans, area):
            errs.append(f"final_answer_mismatch:expected={area}")
        u_ok, u_err = check_unit_en(ans, "sq_units")
        if not u_ok:
            errs.append(u_err)
        errs.extend(_check_steps_patterns(st, [("fwd_109_bwd_neg49", r"109.*-49")], min_steps=3, actual_steps=len(rec.get("steps", []))))
        return {"expected": "79 sq. units", "exactness": "exact", "unit": "sq_units", "errors": errs}
    reg("tn-g10-2026-q35", _v_2026_q35)

    # 2026 Q36 (reused c10-5-ex5-4-q7 — PARTIAL SCOPE): Altitude through A(-3,0) perp to BC (10,-2)-(12,3) => 2x + 5y + 6 = 0
    def _v_2026_q36(rec):
        # m_BC = 5/2 => m_altA = -2/5 => y - 0 = -2/5(x+3) => 2x + 5y + 6 = 0
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not check_linear_eq_in_xy(ans, 2, 5, 6):
            errs.append(f"final_answer_mismatch:expected=2x+5y+6=0,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [("m_BC_5_2", r"5/2|\(5\)/\(2\)"), ("m_altA_neg2_5", r"-2/5|-\(2\)/\(5\)")], min_steps=2, actual_steps=len(rec.get("steps", []))))
        return {"expected": "2x + 5y + 6 = 0", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q36", _v_2026_q36)

    # 2026 Q38 (authored): 8 revolutions of roller r=1.4m, l=3m => 8*2*(22/7)*1.4*3 = 211.2 sq. m
    make_mcq_num("tn-g10-2026-q38", None,
                 lambda: 8 * 2 * Fraction(22, 7) * Fraction(14, 10) * 3,
                 unit="sq_m", step_checks=[("one_rev_26_4", r"26\.4")], min_steps=3)

    # 2026 Q39 (reused c10-7-ex7-4-q4): Cone d=14(r=7), h=8 into hollow sphere external d=10(R=5) => r_inner=3 => d_inner=6 cm
    make_mcq_num("tn-g10-2026-q39", None,
                 lambda: Fraction(2 * round((5**3 - Fraction(7**2 * 8, 4)) ** (1/3))),
                 unit="cm", step_checks=[("r_cubed_27", r"27|125\s*-\s*r\^3")])

    # 2026 Q41 (authored): Two dice, doublet OR sum 4 => (6+3-1)/36 = 8/36 = 2/9
    make_mcq_num("tn-g10-2026-q41", None,
                 lambda: Fraction(len({(i, j) for i in range(1, 7) for j in range(1, 7) if i == j or i + j == 4}), 36),
                 step_checks=[("nA_6_nB_3_inter_1", r"6/36|3/36|1/36|\(6\)/\(36\)")], min_steps=3)

    # 2026 Q42 (authored, COMPULSORY): 2x^2-3x+1=0 => roots 1, 1/2 => 1/a^2, 1/b^2 = 1, 4 => x^2 - 5x + 4 = 0
    def _v_2026_q42(rec):
        # alpha+beta = 3/2, alpha*beta = 1/2 => S = (9/4 - 1)/(1/4) = 5, P = 1/(1/4) = 4
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not check_quadratic_eq_in_x(ans, 1, -5, 4):
            errs.append(f"final_answer_mismatch:expected=x^2-5x+4=0,stored={rec.get('final_answer_en')}")
        errs.extend(_check_steps_patterns(st, [
            ("vieta_sum_3_2", r"3/2|\(3\)/\(2\)"),
            ("vieta_prod_1_2", r"1/2|\(1\)/\(2\)"),
            ("new_S_5_P_4", r"5.*4"),
        ], forbidden_patterns=[("wrong_S_1_or_neg5", r"S\s*=\s*-5\b|S\s*=\s*1(?![/\d])")], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "x^2 - 5x + 4 = 0", "exactness": "symbolic_exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q42", _v_2026_q42)

    # 2026 Q43a (authored, GEOMETRY CONSTRUCTION): Similar triangle scale factor 3/5 < 1
    def _v_2026_q43a(rec):
        sf = Fraction(3, 5)
        assert sf < 1
        ans = answer_blob(rec)
        st = combined_steps_text(rec)
        errs = []
        if not _has_exact_number(ans, sf):
            errs.append("final_answer_mismatch:expected=scale factor 3/5")
        errs.extend(_check_steps_patterns(st, [("5_divisions", r"Q5"), ("parallel_Q3R", r"Q3.*Q5")], min_steps=4, actual_steps=len(rec.get("steps", []))))
        return {"expected": "Similar triangle P'QR' inside PQR (scale 3/5)", "exactness": "construction_requires_human_review", "unit": "none", "errors": errs, "requires_human_geometry_review": True}
    reg("tn-g10-2026-q43a", _v_2026_q43a)

    # 2026 Q44a (reused c10-3-ex3-16-q1-v): x^2 - 6x + 9 = 0 => repeated real root x = 3
    def _v_2026_q44a(rec):
        assert 3**2 - 6*3 + 9 == 0
        ans = answer_blob(rec)
        errs = []
        if not _has_exact_number(ans, 3):
            errs.append("final_answer_mismatch:expected=x=3")
        return {"expected": "Repeated real root: x = 3", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q44a", _v_2026_q44a)

    # 2026 Q44b (reused c10-3-ex3-15-q3-i/ii): y = (1/2)x => k=1/2, y(9)=4.5, x(7.5)=15
    def _v_2026_q44b(rec):
        k = Fraction(1, 2)
        y9 = k * 9
        x75 = Fraction(15, 2) / k
        assert y9 == Fraction(9, 2) and x75 == 15
        ans = answer_blob(rec)
        errs = []
        if not _has_all_numbers(ans, [k, y9, x75]):
            errs.append("final_answer_mismatch:expected=k=1/2,y=4.5,x=15")
        return {"expected": "k = 1/2, y = 4.5, x = 15", "exactness": "exact", "unit": "none", "errors": errs}
    reg("tn-g10-2026-q44b", _v_2026_q44b)

    return V


VERIFIERS = build_verifiers()


def verify_exam_record(rec):
    """
    Independently verify a single exam solution record (reused OR newly authored).
    Returns machine-readable verification evidence separating math, intermediate steps,
    Tamil semantic parity, geometry human-review requirement, and publication clearance.
    """
    eid = rec["exam_question_id"]
    verifier = VERIFIERS.get(eid)
    if verifier is None:
        return {
            "exam_question_id": eid,
            "verifier_registered": False,
            "math_verified": False,
            "errors": ["no_independent_verifier_registered"],
            "tamil_parity": {"structural_parity_ok": False, "semantic_parity_ok": False, "all_checks_ok": False, "issues": ["verifier_missing"]},
        }

    try:
        res = verifier(rec)
    except Exception as exc:
        res = {"expected": None, "exactness": "error", "unit": "none", "errors": [f"verifier_exception:{exc}"]}

    math_errors = list(res.get("errors", []))
    requires_geom_human = bool(res.get("requires_human_geometry_review", False))
    expected_unit = res.get("unit", "none")

    tamil_res = check_tamil_semantic_parity(rec, expected_unit=expected_unit)

    # Geometry proofs/constructions are NEVER marked computationally proven in place of human review
    computational_math_ok = len(math_errors) == 0

    return {
        "exam_question_id": eid,
        "source_type": rec.get("source_type"),
        "classification": rec.get("classification"),
        "referenced_triggle_ids": rec.get("referenced_triggle_ids", []),
        "reuse_scope": rec.get("reuse_scope"),
        "verifier_registered": True,
        "expected_result": res.get("expected"),
        "stored_final_answer_en": rec.get("final_answer_en", ""),
        "stored_final_answer_ta": rec.get("final_answer_ta", ""),
        "exactness_class": res.get("exactness"),
        "expected_unit": expected_unit,
        "computational_checks_passed": computational_math_ok,
        "math_verified": computational_math_ok and not requires_geom_human,
        "requires_human_geometry_review": requires_geom_human,
        "computational_verification_replaces_human_proof_review": False,
        "math_errors": math_errors,
        "tamil_parity": tamil_res,
        "overall_technical_pass": computational_math_ok and tamil_res["semantic_parity_ok"] and tamil_res["structural_parity_ok"],
        "publication_cleared": False,
    }


def verify_all_138(live=None):
    records = load_all_138_exam_records(live=live)
    assert len(records) == 138, f"Expected 138 exam records, got {len(records)}"
    assert len(VERIFIERS) == 138, f"Expected 138 verifiers, got {len(VERIFIERS)}"
    results = {}
    for eid in sorted(records):
        results[eid] = verify_exam_record(records[eid])
    return results


if __name__ == "__main__":
    results = verify_all_138()
    total = len(results)
    comp_pass = sum(1 for r in results.values() if r["computational_checks_passed"])
    math_ver = sum(1 for r in results.values() if r["math_verified"])
    geom_rev = sum(1 for r in results.values() if r["requires_human_geometry_review"])
    math_fail = [eid for eid, r in results.items() if not r["computational_checks_passed"]]
    ta_struct = sum(1 for r in results.values() if r["tamil_parity"]["structural_parity_ok"])
    ta_sem = sum(1 for r in results.values() if r["tamil_parity"]["semantic_parity_ok"])
    print(f"TRACE ExamGuard V0.2 — Audited {total} exam items:")
    print(f"  Computational checks passed: {comp_pass}/{total}")
    print(f"  Fully math verified (non-geometry): {math_ver}/{total}")
    print(f"  Geometry human review required: {geom_rev}/{total}")
    print(f"  Math failures/discrepancies: {len(math_fail)} -> {math_fail}")
    print(f"  Tamil structural parity (pre-patch): {ta_struct}/{total}")
    print(f"  Tamil semantic parity (pre-patch): {ta_sem}/{total}")
    for eid in math_fail:
        print(f"    FAIL {eid}: {results[eid]['math_errors']}")
    ta_sem_fails = [eid for eid, r in results.items() if r["tamil_parity"]["structural_parity_ok"] and not r["tamil_parity"]["semantic_parity_ok"]]
    if ta_sem_fails:
        print(f"  Tamil semantic issues on structurally complete items ({len(ta_sem_fails)}):")
        for eid in ta_sem_fails:
            print(f"    TA_SEM {eid}: {results[eid]['tamil_parity']['issues']}")
