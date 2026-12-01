#!/usr/bin/env python3
"""
Project Exam Intelligence V0.2 — Reproducible Grade 10 Mapping & Validation Engine
Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)

Usage (from repository root):
    python3 docs/exam-intelligence/v0-2/build_and_validate.py

What it does:
  1. Loads the live Grade 10 Samacheer Maths curriculum directly from site/index.html via Node.js (read-only).
  2. Builds and validates all 8 deterministic V0.2 JSON datasets under docs/exam-intelligence/v0-2/.
  3. Runs 14 mandatory quality gates + 6 negative classification tests.
  4. Exits with code 0 only if every single quality gate and negative test passes.

Copyright & Source Safeguards:
  - Never ingests or commits raw DGE PDFs or commercial answer guides.
  - Stores concise analytical descriptors, normalized mathematical signatures, provenance, and curriculum IDs only.
"""

import json
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict
from difflib import SequenceMatcher
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[3]
V01_DIR = REPO_ROOT / "docs" / "exam-intelligence"
V02_DIR = V01_DIR / "v0-2"
GENERATED_AT = "2026-12-01T01:45:00Z"
SCHEMA_VERSION = "0.2.0"

CATEGORIES = [
    "Exact textbook exercise match",
    "Mathematically equivalent question",
    "Similar question pattern",
    "Concept-level match",
    "Textbook worked-example origin",
    "No verified match",
]

CHAPTER_NAMES = {
    1: "Relations and Functions",
    2: "Numbers and Sequences",
    3: "Algebra",
    4: "Geometry",
    5: "Coordinate Geometry",
    6: "Trigonometry",
    7: "Mensuration",
    8: "Statistics and Probability",
}

PAPERS_META = {
    2024: {
        "source_inventory_id": "tn-g10-2024-mar-qp-dge",
        "paper_code": "7722",
        "session": "March / April 2024 (Regular Public Examination)",
        "source_url": "https://tnegadge.s3.amazonaws.com/notification/questbank/1713432060.pdf",
        "compilation_pages": "17-27",
        "printed_pages": 11,
        "sha256_prefix": "c2680b512807e159",
        "total_required_marks": 100,
        "total_available_marks": 146,
    },
    2025: {
        "source_inventory_id": "tn-g10-2025-mar-qp-dge",
        "paper_code": "8512",
        "session": "March / April 2025 (Regular Public Examination)",
        "source_url": "https://tnegadge.s3.amazonaws.com/notification/questbank/2025_MAR_10_QUESTION_PAPER.pdf",
        "compilation_pages": "83-93",
        "printed_pages": 11,
        "sha256_prefix": "efdb418d36cb124a",
        "total_required_marks": 100,
        "total_available_marks": 146,
    },
    2026: {
        "source_inventory_id": "tn-g10-2026-mar-qp-dge",
        "paper_code": "9212",
        "session": "March 2026 (Regular Public Examination; Maths exam held 25 March 2026)",
        "source_url": "https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/SSLC_2026_Q.pdf",
        "compilation_pages": "77-87",
        "printed_pages": 11,
        "sha256_prefix": "2d16464b2bb8b360",
        "total_required_marks": 100,
        "total_available_marks": 146,
    },
}


def load_live_g10_curriculum():
    """Read-only Node.js loader extracting all live Grade 10 items from site/index.html."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const html = fs.readFileSync('site/index.html', 'utf8');
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
  .map(m => m[1].split('?')[0].replace(/^\.\//, ''))
  .filter(s => s.startsWith('data/'));
const sandbox = { window: {}, console, Math, Date, JSON, Array, Object, String, Number, Boolean, RegExp, Set, Map, Error };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.self = sandbox;
sandbox.document = { addEventListener: () => {}, querySelector: () => null, querySelectorAll: () => [] };
vm.createContext(sandbox);
for (const rel of scripts) {
  if (/class-(9|11|12)|g9-|g12-|why-step-g9|real-numbers|set-language/.test(rel)) continue;
  const full = path.join('site', rel);
  if (!fs.existsSync(full)) continue;
  vm.runInContext(fs.readFileSync(full, 'utf8'), sandbox, { filename: rel });
}
const items = (sandbox.TRIGGLE_CLASSES && sandbox.TRIGGLE_CLASSES[10] && sandbox.TRIGGLE_CLASSES[10].items) || [];
const out = items.map(it => ({
  id: it.id,
  chapter: String(it.chapter || ''),
  exercise: String(it.exercise || ''),
  kind: it.kind || 'textbook',
  conceptId: it.conceptId || '',
  label_en: (it.label && it.label.en) || '',
  title_en: (it.title && it.title.en) || '',
  q_en: (typeof it.q === 'string' ? it.q : (it.q && it.q.en) || ''),
  has_tamil_q: Boolean(it.q && it.q.ta && !/Tamil review pending|English source/i.test(it.q.ta)),
  steps_count: Array.isArray(it.steps) ? it.steps.length : 0,
  has_answer: Boolean(it.answer),
}));
process.stdout.write(JSON.stringify(out));
"""
    raw = subprocess.check_output(["node", "-e", node_code], cwd=str(REPO_ROOT), text=True)
    items = json.loads(raw)
    return {it["id"]: it for it in items}


def normalize_math(text):
    """Deterministic mathematical text normalizer for reproducible equivalence/similarity checks."""
    if not text:
        return ""
    s = text.lower()
    replacements = {
        "²": "^2", "³": "^3", "⁴": "^4", "¹": "^1", "⁰": "^0",
        "−": "-", "–": "-", "—": "-", "×": "*", "⋅": "*", "·": "*",
        "÷": "/", "≤": "<=", "≥": ">=", "≠": "!=", "≡": "==",
        "°": " deg", "π": " pi ", "θ": " theta ", "α": " alpha ", "β": " beta ",
        "√": " sqrt ", "∩": " cap ", "∪": " cup ", "∈": " in ", "∥": " || ",
        "△": " triangle ", "∆": " triangle ", "∠": " angle ", "∘": " o ",
        "’": "'", "‘": "'", "“": '"', "”": '"',
        "₁": "1", "₂": "2", "₃": "3", "₄": "4",
        "six": "6", "seven": "7",
    }
    for k, v in replacements.items():
        s = s.replace(k, v)
    s = re.sub(r"^\s*\d+\.\s*", "", s)
    s = re.split(r"\s*\(a\)\s|\n\s*\(a\)\s", s)[0]
    s = re.sub(r"[^a-z0-9\^\+\-\*\/=<>|.,:\s]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def extract_numbers(norm_text):
    return sorted(re.findall(r"-?\d+(?:\.\d+)?", norm_text))


def deterministic_similarity(exam_desc, curriculum_q):
    na = normalize_math(exam_desc)
    nb = normalize_math(curriculum_q)
    if not na or not nb:
        return {"seq_ratio": 0.0, "token_jaccard": 0.0, "numbers_identical": False, "composite_score": 0.0}
    seq = SequenceMatcher(None, na, nb).ratio()
    ta = set(re.findall(r"[a-z0-9]+", na))
    tb = set(re.findall(r"[a-z0-9]+", nb))
    jacc = len(ta & tb) / max(1, len(ta | tb))
    nums_a = extract_numbers(na)
    nums_b = extract_numbers(nb)
    nums_eq = bool(nums_a and nums_a == nums_b)
    comp = round(0.55 * seq + 0.45 * jacc + (0.15 if nums_eq else 0.0), 4)
    return {
        "seq_ratio": round(seq, 4),
        "token_jaccard": round(jacc, 4),
        "numbers_identical": nums_eq,
        "composite_score": comp,
    }


def is_exact_candidate_guarded(exam_desc, curriculum_q):
    """Guardrail used in negative tests: never allow exact classification when numbers or core quantifiers differ."""
    na = normalize_math(exam_desc)
    nb = normalize_math(curriculum_q)
    nums_a = extract_numbers(na)
    nums_b = extract_numbers(nb)
    if nums_a != nums_b:
        return False, "numerical_parameters_differ"
    # Guard domain-specific semantic flips (e.g., functions vs relations, cone vs cylinder, elevation vs depression)
    opposites = [
        ("function", "relation"),
        ("cone", "cylinder"),
        ("from b to a", "from a to b"),
        ("elevation", "depression"),
        ("intersection", "union"),
    ]
    for w1, w2 in opposites:
        if (w1 in na and w2 in nb and w1 not in nb) or (w2 in na and w1 in nb and w2 not in nb):
            return False, f"semantic_mismatch:{w1}_vs_{w2}"
    sim = deterministic_similarity(na, nb)
    return (sim["composite_score"] >= 0.72), f"score={sim['composite_score']}"


# Curated, independently audited master table of all 138 sub-items (46 x 3 years)
# Tuple format:
# (year, q_no, part, marks, compulsory, choice_group, pdf_page, chapter, concept,
#  analytical_descriptor, classification, textbook_exercise, triggle_ids,
#  worked_example_ref, extraction_flags, confidence, evidence)
#
# Categories shorthand:
#   E = "Exact textbook exercise match"
#   Q = "Mathematically equivalent question"
#   S = "Similar question pattern"
#   C = "Concept-level match"
#   W = "Textbook worked-example origin"
#   N = "No verified match"

CAT_MAP = {
    "E": "Exact textbook exercise match",
    "Q": "Mathematically equivalent question",
    "S": "Similar question pattern",
    "C": "Concept-level match",
    "W": "Textbook worked-example origin",
    "N": "No verified match",
}

MASTER_138 = [
    # ===================== 2024 (Paper Code 7722, pp. 17-27) =====================
    (2024, "1", "Part I", 1, True, None, 18, 1, "Cartesian product cardinality",
     "Find n(B) given n(A x B) = 6 and A = {1, 3}.", "E", "1.6", ["c10-1-1-6-q1"], None,
     ["tamil_legacy_font", "visually_verified_p18"], "high", "Exact match to Ex 1.6 Q1 (c10-1-1-6-q1); identical cardinality and set A."),
    (2024, "2", "Part I", 1, True, None, 18, 1, "Bijective function cardinality",
     "Find n(A) given bijective function f: A -> B with n(B) = 7.", "E", "1.6", ["c10-1-1-6-q11"], None,
     ["tamil_legacy_font", "visually_verified_p18"], "high", "Exact match to Ex 1.6 Q11 (c10-1-1-6-q11); identical bijective condition and n(B)=7."),
    (2024, "3", "Part I", 1, True, None, 18, 2, "LCM of consecutive integers",
     "Least positive number divisible by all integers from 1 to 10 inclusive.", "E", "2.10", ["c10-2-ex2-10-q5"], None,
     ["tamil_legacy_font", "visually_verified_p18"], "high", "Exact match to Ex 2.10 Q5 (c10-2-ex2-10-q5); identical range 1..10 and answer 2520."),
    (2024, "4", "Part I", 1, True, None, 18, 2, "Sum of an arithmetic progression",
     "Sum of 31-term AP whose middle (16th) term is m.", "E", "2.10", ["c10-2-ex2-10-q10"], None,
     ["tamil_legacy_font", "visually_verified_p18"], "high", "Exact match to Ex 2.10 Q10 (c10-2-ex2-10-q10); identical 31 terms and 16th term m."),
    (2024, "5", "Part I", 1, True, None, 18, 3, "Completing a perfect square polynomial",
     "Term to add to x^4 + 64 to make it a perfect square.", "E", "3.20", ["c10-3-ex3-20-q8"], None,
     ["tamil_legacy_font", "visually_verified_p18"], "high", "Exact match to Ex 3.20 Q8 (c10-3-ex3-20-q8); identical expression x^4 + 64."),
    (2024, "6", "Part I", 1, True, None, 19, 3, "Graph of a linear equation",
     "Geometric shape of the graph of a linear equation.", "E", "3.20", ["c10-3-ex3-20-q12"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 3.20 Q12 (c10-3-ex3-20-q12); identical fill-in-the-blank MCQ."),
    (2024, "7", "Part I", 1, True, None, 19, 4, "Basic Proportionality Theorem",
     "In triangle ABC with DE || BC, AB=3.6, AC=2.4, AD=2.1, find AE.", "E", "4.5", ["c10-4-ex4-5-q6"], None,
     ["tamil_legacy_font", "parallel_symbol_garbled_as_qq"], "high", "Exact match to Ex 4.5 Q6 (c10-4-ex4-5-q6); identical side lengths and DE || BC."),
    (2024, "8", "Part I", 1, True, None, 19, 4, "Tangents from an external point",
     "Number of tangents that can be drawn to a circle from an exterior point.", "E", "4.5", ["c10-4-ex4-5-q12"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 4.5 Q12 (c10-4-ex4-5-q12); identical wording and options."),
    (2024, "9", "Part I", 1, True, None, 19, 5, "Area of a triangle from coordinates",
     "Area of triangle with vertices (-5, 0), (0, -5), and (5, 0).", "E", "5.5", ["c10-5-ex5-5-q1"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.5 Q1 (c10-5-ex5-5-q1); identical vertices and options."),
    (2024, "10", "Part I", 1, True, None, 20, 6, "Trigonometric identity elimination",
     "Relation between x and y given x = a tan(theta) and y = b sec(theta).", "E", "6.5", ["c10-6-ex6-5-q7"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 6.5 Q7 (c10-6-ex6-5-q7); identical parametric definitions."),
    (2024, "11", "Part I", 1, True, None, 20, 7, "Curved surface area of a cylinder",
     "Curved surface area of right circular cylinder of height 4 cm and base diameter 10 cm.", "C", "7.1 / 7.5", ["c10-7-ex7-1-q1"], None,
     ["tamil_legacy_font"], "high", "Creative 1-mark MCQ testing CSA of cylinder (2*pi*r*h = 40*pi); not in Ex 7.5 (Ex 7.5 Q1 is a cone with height 15, diameter 16)."),
    (2024, "12", "Part I", 1, True, None, 20, 7, "Volume ratio of cylinder, cone, sphere",
     "Ratio of volumes of cylinder, cone, and sphere of equal diameter and equal height.", "E", "7.5", ["c10-7-ex7-5-q15"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 7.5 Q15 (c10-7-ex7-5-q15); identical solids and options."),
    (2024, "13", "Part I", 1, True, None, 20, 8, "Bounds of probability",
     "Identify which value (0, 0.5, 1.05, 1) cannot be a probability of an event.", "C", "8.5", ["c10-8-ex8-5-q9"], None,
     ["tamil_legacy_font"], "high", "Creative/conceptual 1-mark MCQ on 0 <= P(E) <= 1; directly aligned with probability axioms in Ex 8.5 Q9."),
    (2024, "14", "Part I", 1, True, None, 21, 8, "Complementary event probability",
     "Probability of getting a job is x/3; probability of not getting it is 2/3; find x.", "E", "8.5", ["c10-8-ex8-5-q12"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 8.5 Q12 (c10-8-ex8-5-q12); identical fractions x/3 and 2/3."),
    (2024, "15", "Part II", 2, False, None, 21, 1, "Recovering sets from Cartesian product",
     "Find sets A and B given A x B = {(3,2), (3,4), (5,2), (5,4)}.", "W", "1.1", ["c10-1-ex1-1-q3"], "Example 1.2",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 1.2 (archived, non-student-facing); closest live exercise is Ex 1.1 Q3 (c10-1-ex1-1-q3, recovering A and B from B x A)."),
    (2024, "16", "Part II", 2, False, None, 21, 1, "Commutative composition of functions",
     "Find k given f(x)=3x-2, g(x)=2x+k and f o g = g o f.", "W", "1.5", ["c10-1-1-5-q3"], "Example 1.21",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 1.21 (solving for k when f o g = g o f); related composition method in Ex 1.5."),
    (2024, "17", "Part II", 2, False, None, 21, 2, "Fundamental Theorem of Arithmetic",
     "Find positive integers a and b such that a^b * b^a = 800.", "W", "2.2", ["c10-2-ex2-2-q5"], "Example 2.10",
     ["tamil_legacy_font", "superscript_flattened"], "high", "Originates from textbook Worked Example 2.10 (prime factorization 800 = 2^5 * 5^2); same prime-factorization concept as Ex 2.2 Q5."),
    (2024, "18", "Part II", 2, False, None, 21, 3, "Multiplying rational expressions",
     "Simplify (4x^2 y)/(2z^2) * (6xz^3)/(20y^4).", "E", "3.5", ["c10-3-ex3-5-q1-i"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 3.5 Q1(i) (c10-3-ex3-5-q1-i); identical algebraic fractions."),
    (2024, "19", "Part II", 2, False, None, 22, 3, "Sum and product of quadratic roots",
     "Find sum and product of roots of x^2 + 8x - 65 = 0.", "W", "3.9", ["c10-3-ex3-9-q2-i"], "Example 3.24",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 3.24; same method as Ex 3.9 Q2 (different coefficients)."),
    (2024, "20", "Part II", 2, False, None, 22, 4, "Pythagoras theorem application",
     "Distance from starting point after moving 18 m East and 24 m North.", "E", "4.3", ["c10-4-ex4-3-q1"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 4.3 Q1 (c10-4-ex4-3-q1); identical legs 18 m and 24 m."),
    (2024, "21", "Part II", 2, False, None, 22, 5, "Collinearity of three points",
     "Find a, b given A(-3,9), B(a,b), C(4,-5) are collinear and a + b = 1.", "E", "5.1", ["c10-5-ex5-1-q7"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.1 Q7 (c10-5-ex5-1-q7); identical points and linear constraint."),
    (2024, "22", "Part II", 2, False, None, 22, 5, "Point-slope form of a straight line",
     "Equation of line with slope -5/4 passing through (-1, 2).", "E", "5.3", ["c10-5-ex5-3-q10"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 5.3 Q10 (c10-5-ex5-3-q10); identical slope -5/4 and point (-1, 2)."),
    (2024, "23", "Part II", 2, False, None, 22, 6, "Trigonometric identity proof",
     "Prove sqrt((1 + cos theta)/(1 - cos theta)) = cosec theta + cot theta.", "W", "6.1", ["c10-6-ex6-1-q3-i"], "Example 6.9",
     ["tamil_legacy_font", "radical_dropped_in_pdftotext"], "high", "Originates from textbook Worked Example 6.9 (repeated in 2026 Q25); same rationalization technique as Ex 6.1."),
    (2024, "24", "Part II", 2, False, None, 23, 7, "Total surface area of a hemisphere",
     "Find TSA of hemispherical solid whose base area is 1386 sq. m.", "W", "7.1", ["c10-7-ex7-1-q9"], "Example 7.9",
     ["tamil_legacy_font", "visually_verified_p23"], "high", "Originates from textbook Worked Example 7.9 (TSA = 3 * base area = 4158 sq. m)."),
    (2024, "25", "Part II", 2, False, None, 23, 7, "Volume of a cylinder from base area",
     "Find volume of cylinder with height 2 m and base area 250 sq. m.", "W", "7.2", ["c10-7-ex7-2-q1"], "Example 7.15",
     ["tamil_legacy_font", "visually_verified_p23"], "high", "Originates from textbook Worked Example 7.15 (V = base area * height = 500 cu. m)."),
    (2024, "26", "Part II", 2, False, None, 23, 8, "Range and coefficient of range",
     "Find range and coefficient of range of 25, 67, 48, 53, 18, 39, 44.", "W", "8.1", ["c10-8-ex8-1-q1-i"], "Example 8.1",
     ["tamil_legacy_font", "visually_verified_p23"], "high", "Originates from textbook Worked Example 8.1; same method as Ex 8.1 Q1(i) with different data."),
    (2024, "27", "Part II", 2, False, None, 23, 8, "Leap year probability",
     "Probability that a randomly selected leap year contains 53 Saturdays.", "W", "8.3", ["c10-8-ex8-3-q4"], "Example 8.21",
     ["tamil_legacy_font", "visually_verified_p23"], "high", "Originates from textbook Worked Example 8.21 (2/7 probability for 53 Saturdays in a leap year)."),
    (2024, "28", "Part II", 2, True, None, 23, 2, "Euclid's Division Algorithm / HCF",
     "Find the HCF of 23 and 12.", "C", "2.1 / 2.2", ["c10-2-ex2-2-q3"], None,
     ["tamil_legacy_font", "visually_verified_p23"], "high", "Compulsory creative 2-mark question (coprime pair, HCF = 1); tests Euclid's algorithm / HCF concept from Ex 2.2 Q3."),
    (2024, "29", "Part III", 5, False, None, 23, 1, "Distributive property of Cartesian product",
     "For A={x in N|1<x<4}, B={x in W|0<=x<2}, C={x in N|x<3}, verify A x (B u C) = (A x B) u (A x C).", "W", "1.1", ["c10-1-ex1-1-q6-i"], "Example 1.3",
     ["tamil_legacy_font", "visually_verified_p23"], "high", "Originates from textbook Worked Example 1.3; closely parallels Ex 1.1 Q6(i) (c10-1-ex1-1-q6-i) with different set bounds."),
    (2024, "30", "Part III", 5, False, None, 24, 1, "Four representations of a function",
     "Represent f: A -> B, f(x)=2x+1 on A={0,1,2,3}, B={1,3,5,7,9} by arrow diagram, table, ordered pairs, graph.", "S", "1.4", ["c10-1-1-4-q2"], None,
     ["tamil_legacy_font"], "high", "Same 4-representation task as Ex 1.4 Q2 (c10-1-1-4-q2), using linear rule f(x)=2x+1 on A={0,1,2,3} instead of f(x)=x/2-1."),
    (2024, "31", "Part III", 5, False, None, 24, 2, "Sum of cubes of consecutive integers",
     "Find the sum 9^3 + 10^3 + ... + 21^3.", "W", "2.9", ["c10-2-ex2-9-q1-vi"], "Example 2.57",
     ["tamil_legacy_font", "superscript_flattened"], "high", "Originates from textbook Worked Example 2.57; same method as Ex 2.9 Q1(vi) (10^3+...+20^3)."),
    (2024, "32", "Part III", 5, False, None, 24, 3, "Square root of a quartic polynomial",
     "Find the square root of 64x^4 - 16x^3 + 17x^2 - 2x + 1.", "W", "3.8", ["c10-3-ex3-8-q1-i"], "Example 3.21",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 3.21; same long-division square-root method as Ex 3.8 Q1."),
    (2024, "33", "Part III", 5, False, None, 24, 3, "Matrix polynomial identity",
     "Given 2x2 matrix A = [[3,1],[-1,2]], show A^2 - 5A + 7I_2 = 0.", "E", "3.19", ["c10-3-ex3-19-q13"], None,
     ["tamil_legacy_font", "matrix_layout_split"], "high", "Exact match to Ex 3.19 Q13 (c10-3-ex3-19-q13); identical matrix A and Cayley-Hamilton identity."),
    (2024, "34", "Part III", 5, False, None, 24, 4, "Thales Theorem (Basic Proportionality Theorem)",
     "State and prove Thales Theorem.", "C", "4.2", ["c10-4-ex4-2-q1-i"], "Theorem 1 (Ch 4)",
     ["tamil_legacy_font"], "high", "Core textbook theorem proof (Theorem 1 in Chapter 4); applied across Ex 4.2 exercises (not a standalone numbered exercise in site/data/)."),
    (2024, "35", "Part III", 5, False, None, 25, 5, "Area of a quadrilateral from coordinates",
     "Area of quadrilateral with vertices (-9,-2), (-8,-4), (2,2), (1,-3).", "E", "5.1", ["c10-5-ex5-1-q5-i"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.1 Q5(i) (c10-5-ex5-1-q5-i); identical four vertices."),
    (2024, "36", "Part III", 5, False, None, 25, 5, "Perpendicular bisector equation",
     "Equation of perpendicular bisector of segment joining A(-4,2) and B(6,-4).", "E", "5.4", ["c10-5-ex5-4-q8"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.4 Q8 (c10-5-ex5-4-q8); identical endpoints A(-4,2) and B(6,-4)."),
    (2024, "37", "Part III", 5, False, None, 25, 6, "Heights and distances — two ships and lighthouse",
     "Two ships on opposite sides of 200 m lighthouse with angles of elevation 30 deg and 45 deg; find distance between ships.", "W", "6.2 / 6.unit", ["c10-6-unit-q8"], "Example 6.20",
     ["tamil_legacy_font", "degree_garbled_as_8", "radical_dropped_in_pdftotext"], "high", "Originates from textbook Worked Example 6.20 (repeated in 2026 Q37); closely related to Unit Exercise 6 Q8 (c10-6-unit-q8, which uses 60 deg & 45 deg depression)."),
    (2024, "38", "Part III", 5, False, None, 25, 7, "Volume of a frustum of a cone",
     "Volume of frustum of height 45 cm with end radii 28 cm and 7 cm.", "W", "7.2", ["c10-7-ex7-2-q10"], "Example 7.23",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 7.23; same frustum volume formula as Ex 7.2 Q10."),
    (2024, "39", "Part III", 5, False, None, 25, 7, "Volume conversion — cylinder to cones with hemispherical cap",
     "Cylindrical container (r=6, h=15) of ice-cream filled into cones (h=9, r=3) with hemispherical cap; find number of cones.", "W", "7.4", ["c10-7-ex7-4-q5"], "Example 7.31",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 7.31 (volume conservation); same recast/count method as Ex 7.4."),
    (2024, "40", "Part III", 5, False, None, 26, 8, "Coefficient of variation",
     "Find coefficient of variation of 24, 26, 33, 37, 29, 31.", "E", "8.2", ["c10-8-ex8-2-q5"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 8.2 Q5 (c10-8-ex8-2-q5); repeated verbatim in 2026 Q40."),
    (2024, "41", "Part III", 5, False, None, 26, 8, "Addition theorem of probability (two dice)",
     "Two dice rolled once; probability of even number on first die or face sum 8.", "E", "8.4", ["c10-8-ex8-4-q6"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 8.4 Q6 (c10-8-ex8-4-q6); identical events and wording."),
    (2024, "42", "Part III", 5, True, None, 26, 2, "Sum of repunit geometric series",
     "Find the sum to n terms of the series 7 + 77 + 777 + ...", "S", "2.8", ["c10-2-ex2-8-q6-i", "c10-2-ex2-8-q6-ii"], None,
     ["tamil_legacy_font"], "high", "Compulsory 5-mark question using identical GP repunit transformation as Ex 2.8 Q6(i) (0.4+0.44+...) and Q6(ii) (3+33+333+...), with digit 7 instead of 3."),
    (2024, "43(a)", "Part IV", 8, False, "2024-Q43", 26, 4, "Triangle construction given base, vertical angle, median",
     "Construct triangle PQR with base PQ = 4.5 cm, angle R = 35 deg, median RG = 6 cm.", "E", "4.2", ["c10-4-ex4-2-q11"], None,
     ["tamil_legacy_font", "degree_symbol_missing"], "high", "Exact match to Ex 4.2 Q11 (c10-4-ex4-2-q11); identical measurements PQ=4.5, R=35 deg, RG=6."),
    (2024, "43(b)", "Part IV", 8, False, "2024-Q43", 26, 4, "Tangent construction from external point",
     "Circle of diameter 6 cm; draw two tangents PA, PB from P 8 cm from centre and measure lengths.", "W", "4.4", ["c10-4-ex4-4-q15"], "Example 4.31",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 4.31 (repeated in 2026 Q43(b)); Ex 4.4 Q15 (c10-4-ex4-4-q15) uses diameter 6 cm but distance 5 cm."),
    (2024, "44(a)", "Part IV", 8, False, "2024-Q44", 27, 3, "Quadratic graph and solving related equation",
     "Draw graph of y = 2x^2 - 3x - 5 and hence solve 2x^2 - 4x - 6 = 0.", "E", "3.16", ["c10-3-ex3-16-q7"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 3.16 Q7 (c10-3-ex3-16-q7); identical parabola and derived equation."),
    (2024, "44(b)", "Part IV", 8, False, "2024-Q44", 27, 3, "Inverse variation graph xy = k",
     "Draw graph of xy = 24 (x, y > 0); find y when x = 3 and x when y = 6.", "E", "3.15", ["c10-3-ex3-15-q2-i", "c10-3-ex3-15-q2-ii"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 3.15 Q2 (c10-3-ex3-15-q2-i and c10-3-ex3-15-q2-ii); identical constant 24 and lookup values."),

    # ===================== 2025 (Paper Code 8512, pp. 83-93) =====================
    (2025, "1", "Part I", 1, True, None, 84, 1, "Range of a relation on primes",
     "Range of R = {(x, x^2) | x is a prime number less than 13}.", "E", "1.6", ["c10-1-1-6-q5"], None,
     ["tamil_legacy_font", "visually_verified_p84"], "high", "Exact match to Ex 1.6 Q5 (c10-1-1-6-q5); identical relation and options."),
    (2025, "2", "Part I", 1, True, None, 84, 1, "Counting functions between finite sets",
     "Given n(A)=m and n(B)=n, total number of functions from B to A.", "C", "1.6", ["c10-1-1-6-q7"], None,
     ["tamil_legacy_font", "superscript_flattened", "visually_verified_p84"], "high", "Creative/modified 1-mark MCQ asking functions B -> A (m^n); NOT an exact match to Ex 1.6 Q7 (c10-1-1-6-q7) which asks non-empty relations A -> B (2^(mn)-1)."),
    (2025, "3", "Part I", 1, True, None, 84, 2, "Euclid's division lemma remainder bound",
     "Condition satisfied by remainder r in Euclid's division lemma a = bq + r.", "E", "2.10", ["c10-2-ex2-10-q1"], None,
     ["tamil_legacy_font", "visually_verified_p84"], "high", "Exact match to Ex 2.10 Q1 (c10-2-ex2-10-q1); identical lemma and inequality 0 <= r < b."),
    (2025, "4", "Part I", 1, True, None, 84, 2, "Arithmetic progression term relation",
     "If 6 times 6th term equals 7 times 7th term of an AP, find 13th term.", "E", "2.10", ["c10-2-ex2-10-q9"], None,
     ["tamil_legacy_font", "visually_verified_p84"], "high", "Exact match to Ex 2.10 Q9 (c10-2-ex2-10-q9); identical AP identity yielding 0."),
    (2025, "5", "Part I", 1, True, None, 84, 3, "HCF of quadratic polynomials",
     "Find k if (x - 6) is HCF of x^2 - 2x - 24 and x^2 - kx - 6.", "E", "3.20", ["c10-3-ex3-20-q3"], None,
     ["tamil_legacy_font", "visually_verified_p84"], "high", "Exact match to Ex 3.20 Q3 (c10-3-ex3-20-q3); identical polynomials and options."),
    (2025, "6", "Part I", 1, True, None, 85, 3, "Transpose of a column matrix",
     "Transpose of a column matrix is a row matrix.", "E", "3.20", ["c10-3-ex3-20-q17"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 3.20 Q17 (c10-3-ex3-20-q17); identical wording and options."),
    (2025, "7", "Part I", 1, True, None, 85, 4, "Tangent-radius perpendicularity",
     "A tangent is perpendicular to the radius of a circle at the point of contact.", "E", "4.5", ["c10-4-ex4-5-q11"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 4.5 Q11 (c10-4-ex4-5-q11); identical theorem statement."),
    (2025, "8", "Part I", 1, True, None, 85, 5, "Parallel line through origin",
     "Equation of line through origin parallel to 7x - 3y + 4 = 0.", "S", "5.5", ["c10-5-ex5-5-q10"], None,
     ["tamil_legacy_font"], "high", "Same parallel-through-origin concept as Ex 5.5 Q10 (c10-5-ex5-5-q10), but uses 7x - 3y + 4 = 0 instead of 3x - y + 4 = 0."),
    (2025, "9", "Part I", 1, True, None, 85, 5, "Slope of perpendicular line",
     "Slope of line perpendicular to line joining (0,0) and (-8,8).", "E", "5.5", ["c10-5-ex5-5-q7"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.5 Q7 (c10-5-ex5-5-q7); identical points (0,0) and (-8,8)."),
    (2025, "10", "Part I", 1, True, None, 85, 6, "Angle of elevation from shadow ratio",
     "Angle of elevation of sun when ratio of tower height to shadow length is sqrt(3) : 1.", "E", "6.5", ["c10-6-ex6-5-q10"], None,
     ["tamil_legacy_font", "radical_dropped_in_pdftotext", "degree_garbled_as_E"], "high", "Exact match to Ex 6.5 Q10 (c10-6-ex6-5-q10); identical ratio sqrt(3):1."),
    (2025, "11", "Part I", 1, True, None, 86, 7, "Curved surface area of a cone",
     "CSA of right circular cone of height 15 cm and base diameter 16 cm.", "E", "7.5", ["c10-7-ex7-5-q1"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 7.5 Q1 (c10-7-ex7-5-q1); identical dimensions 15 cm and 16 cm."),
    (2025, "12", "Part I", 1, True, None, 86, 7, "Largest sphere cut from a cylinder",
     "Volume of greatest sphere cut from cylindrical log of base radius 1 cm and height 5 cm.", "E", "7.5", ["c10-7-ex7-5-q13"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 7.5 Q13 (c10-7-ex7-5-q13); identical cylinder r=1, h=5."),
    (2025, "13", "Part I", 1, True, None, 86, 8, "Probability axioms",
     "Identify incorrect statement among P(A)>1, 0<=P(A)<=1, P(phi)=0, P(A)+P(A')=1.", "E", "8.5", ["c10-8-ex8-5-q9"], None,
     ["tamil_legacy_font", "overline_complement_layout_split"], "high", "Exact match to Ex 8.5 Q9 (c10-8-ex8-5-q9); identical four probability statements."),
    (2025, "14", "Part I", 1, True, None, 86, 8, "Probability of union of mutually exclusive draws",
     "Purse with 10 Rs-2000, 15 Rs-500, 25 Rs-200 notes; probability of drawing Rs-500 or Rs-200 note.", "E", "8.5", ["c10-8-ex8-5-q15"], None,
     ["tamil_legacy_font", "rupee_symbol_garbled_as_backtick", "fraction_layout_split"], "high", "Exact match to Ex 8.5 Q15 (c10-8-ex8-5-q15); identical note counts and denominations."),
    (2025, "15", "Part II", 2, False, None, 87, 1, "Cartesian product with prime set",
     "Find A x B given A={1,2,3} and B={x | x is a prime number less than 10}.", "E", "1.1", ["c10-1-ex1-1-q2"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 1.1 Q2 (c10-1-ex1-1-q2); identical sets A and B (exam asks A x B only)."),
    (2025, "16", "Part II", 2, False, None, 87, 1, "Composition of two functions",
     "Find f o g and g o f for f(x)=2x+1 and g(x)=x^2-2.", "W", "1.5", ["c10-1-1-5-q1"], "Example 1.19",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 1.19; same composition method as Ex 1.5 Q1."),
    (2025, "17", "Part II", 2, False, None, 87, 2, "Euclid's division lemma word problem",
     "532 flower pots arranged 21 per row; find completed rows and remaining pots.", "E", "2.1", ["c10-2-ex2-1-q2"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 2.1 Q2 (c10-2-ex2-1-q2); identical numbers 532 and 21."),
    (2025, "18", "Part II", 2, False, None, 87, 3, "Addition of rational expressions",
     "Add x^3/(x - y) + y^3/(y - x).", "E", "3.6", ["c10-3-ex3-6-q1-iii"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 3.6 Q1(iii) (c10-3-ex3-6-q1-iii); identical rational sum."),
    (2025, "19", "Part II", 2, False, None, 87, 3, "Non-commutativity of matrix multiplication",
     "Given A=[[2,1],[1,3]], B=[[2,0],[1,3]], find AB and BA and verify if AB = BA.", "W", "3.19", ["c10-3-ex3-19-q4"], "Example 3.66",
     ["tamil_legacy_font", "matrix_layout_split"], "high", "Originates from textbook Worked Example 3.66; same AB vs BA verification pattern as Ex 3.19 Q4 (c10-3-ex3-19-q4)."),
    (2025, "20", "Part II", 2, False, None, 88, 4, "Angle Bisector Theorem application (diagram)",
     "In diagram with AD bisecting angle A, BD=4 cm, DC=3 cm, AB=6 cm, find AC.", "W", "4.2", ["c10-4-ex4-2-q7"], "Example 4.15",
     ["tamil_legacy_font", "diagram_dependent", "visually_verified_p88"], "high", "Originates from textbook Worked Example 4.15 (diagram visually verified on p.88); same Angle Bisector Theorem method as Ex 4.2 Q7."),
    (2025, "21", "Part II", 2, False, None, 88, 5, "Finding unknown coordinate from slope",
     "Line through (-2, a) and (9, 3) has slope -1/2; find a.", "E", "5.2", ["c10-5-ex5-2-q7"], None,
     ["tamil_legacy_font", "fraction_layout_split", "visually_verified_p88"], "high", "Exact match to Ex 5.2 Q7 (c10-5-ex5-2-q7); identical points and slope -1/2."),
    (2025, "22", "Part II", 2, False, None, 88, 5, "Perpendicularity of two straight lines",
     "Show that x - 2y + 3 = 0 and 6x + 3y + 8 = 0 are perpendicular.", "W", "5.4", ["c10-5-ex5-4-q3-ii"], "Example 5.32",
     ["tamil_legacy_font", "visually_verified_p88"], "high", "Originates from textbook Worked Example 5.32; same m1*m2 = -1 check as Ex 5.4 Q3(ii)."),
    (2025, "23", "Part II", 2, False, None, 88, 6, "Angle of depression — rock and car",
     "From top of 50*sqrt(3) m rock, angle of depression of car is 30 deg; find distance.", "E", "6.3", ["c10-6-ex6-3-q1"], None,
     ["tamil_legacy_font", "radical_dropped_in_pdftotext", "degree_garbled_as_8", "visually_verified_p88"], "high", "Exact match to Ex 6.3 Q1 (c10-6-ex6-3-q1); visually verified 50*sqrt(3) m and 30 deg on p.88."),
    (2025, "24", "Part II", 2, False, None, 89, 7, "Volume ratio of two spheres",
     "Ratio of radii of two spheres is 4 : 7; find ratio of their volumes.", "E", "7.2", ["c10-7-ex7-2-q7"], None,
     ["tamil_legacy_font", "visually_verified_p89"], "high", "Exact match to Ex 7.2 Q7 (c10-7-ex7-2-q7); identical ratio 4:7."),
    (2025, "25", "Part II", 2, False, None, 89, 7, "Curved surface area of a frustum",
     "CSA of frustum of cone with slant height 5 cm and end radii 4 cm and 1 cm.", "W", "7.1", ["c10-7-ex7-1-q10"], "Example 7.13",
     ["tamil_legacy_font", "visually_verified_p89"], "high", "Originates from textbook Worked Example 7.13 (CSA = pi*(R+r)*l = 25*pi); same formula as Ex 7.1 Q10."),
    (2025, "26", "Part II", 2, False, None, 89, 8, "Range of grouped frequency distribution",
     "Find range of grouped age distribution 16-18 to 26-28 with zero frequency in first class.", "W", "8.1", ["c10-8-ex8-1-q3"], "Example 8.2",
     ["tamil_legacy_font", "table_layout", "visually_verified_p89"], "high", "Originates from textbook Worked Example 8.2 (visually verified table on p.89; first class has frequency 0 so effective range is 28-18 = 10)."),
    (2025, "27", "Part II", 2, False, None, 89, 8, "Basic classical probability",
     "Basket with 80 yellow, 70 red, 50 white flowers; probability of selecting yellow.", "C", "8.3", ["c10-8-ex8-3-q1"], None,
     ["tamil_legacy_font", "visually_verified_p89"], "high", "Simple creative/non-textbook classical probability question (80/200 = 2/5); maps to Ch 8 basic probability concept."),
    (2025, "28", "Part II", 2, True, None, 89, 2, "Checking AP with square-root terms",
     "Check whether sqrt(2), sqrt(8), sqrt(18), sqrt(32), sqrt(50), ... is an AP and find common difference.", "C", "2.5", ["c10-2-ex2-5-q1-i"], None,
     ["tamil_legacy_font", "radical_dropped_in_pdftotext", "visually_verified_p89"], "high", "Compulsory creative 2-mark question (simplifies to sqrt(2), 2*sqrt(2), 3*sqrt(2), ... with d = sqrt(2)); visually verified radicals on p.89."),
    (2025, "29", "Part III", 5, False, None, 90, 1, "Cartesian product over set intersection",
     "A={naturals<8}, B={primes<8}, C={even prime}; verify (A n B) x C = (A x C) n (B x C).", "E", "1.1", ["c10-1-ex1-1-q7-i"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 1.1 Q7(i) (c10-1-ex1-1-q7-i); identical sets A, B, C and identity."),
    (2025, "30", "Part III", 5, False, None, 90, 1, "Four representations of a function",
     "Represent f(x) = x/2 - 1 from A={2,4,6,10,12} to B={0,1,2,4,5,9} by ordered pairs, table, arrow diagram, graph.", "E", "1.4", ["c10-1-1-4-q2"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 1.4 Q2 (c10-1-1-4-q2); identical domain, codomain, and rule."),
    (2025, "31", "Part III", 5, False, None, 90, 2, "Prime factorization in exponential form",
     "Find ascending primes p1..p4 and exponents x1..x4 given product equals 113400.", "E", "2.2", ["c10-2-ex2-2-q5"], None,
     ["tamil_legacy_font", "superscript_subscript_layout_split"], "high", "Exact match to Ex 2.2 Q5 (c10-2-ex2-2-q5); identical integer 113400."),
    (2025, "32", "Part III", 5, False, None, 90, 2, "Sum of squares of consecutive integers",
     "Find the sum 6^2 + 7^2 + 8^2 + ... + 21^2.", "E", "2.9", ["c10-2-ex2-9-q1-v"], None,
     ["tamil_legacy_font", "superscript_flattened"], "high", "Exact match to Ex 2.9 Q1(v) (c10-2-ex2-9-q1-v); identical range 6^2 to 21^2."),
    (2025, "33", "Part III", 5, False, None, 91, 3, "Transpose of matrix product",
     "Given A=[[1,2,1],[2,-1,1]] and B=[[2,-1],[-1,4],[0,2]], show (AB)^T = B^T A^T.", "W", "3.19", ["c10-3-ex3-19-q12"], "Example 3.70",
     ["tamil_legacy_font", "matrix_layout_split"], "high", "Originates from textbook Worked Example 3.70; same transpose-of-product identity as Ex 3.19 Q12 (c10-3-ex3-19-q12)."),
    (2025, "34", "Part III", 5, False, None, 91, 4, "Angle Bisector Theorem proof",
     "State and prove Angle Bisector Theorem.", "C", "4.2", ["c10-4-ex4-2-q7"], "Theorem 3 (Ch 4)",
     ["tamil_legacy_font"], "high", "Core textbook theorem proof (Theorem 3 in Chapter 4); applied in Ex 4.2 exercises (not a standalone numbered exercise in site/data/)."),
    (2025, "35", "Part III", 5, False, None, 91, 5, "Unknown vertex from quadrilateral area",
     "Find k given quadrilateral (-4,-2), (-3,k), (3,-2), (2,3) has area 28 sq. units.", "E", "5.1", ["c10-5-ex5-1-q6"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.1 Q6 (c10-5-ex5-1-q6); identical vertices and area 28."),
    (2025, "36", "Part III", 5, False, None, 91, 5, "Intercept form with sum of intercepts",
     "Equation of line making positive intercepts summing to 7 and passing through (-3, 8).", "W", "5.3", ["c10-5-ex5-3-q14-ii"], "Example 5.29",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 5.29; same intercept-form method as Ex 5.3 Q14(ii)."),
    (2025, "37", "Part III", 5, False, None, 91, 6, "Cubic trigonometric identity proof",
     "Prove (sin^3 A + cos^3 A)/(sin A + cos A) + (sin^3 A - cos^3 A)/(sin A - cos A) = 2.", "E", "6.1", ["c10-6-ex6-1-q6-ii"], None,
     ["tamil_legacy_font", "fraction_layout_split", "superscript_flattened"], "high", "Exact match to Ex 6.1 Q6(ii) (c10-6-ex6-1-q6-ii); identical identity."),
    (2025, "38", "Part III", 5, False, None, 91, 7, "Volume of combined solid (cylinder + two cones)",
     "Nathan's cylinder+2-cones model: diameter 3 cm, total length 12 cm, each cone height 2 cm; find volume.", "E", "7.3", ["c10-7-ex7-3-q2"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 7.3 Q2 (c10-7-ex7-3-q2); identical named context and dimensions."),
    (2025, "39", "Part III", 5, False, None, 92, 7, "Recasting sphere into smaller spheres",
     "Metallic sphere of radius 16 cm recast into small spheres of radius 2 cm; find count.", "W", "7.4", ["c10-7-ex7-4-q1"], "Example 7.29",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 7.29 (16^3 / 2^3 = 512 spheres); same volume conservation method as Ex 7.4."),
    (2025, "40", "Part III", 5, False, None, 92, 8, "Comparing consistency via coefficient of variation",
     "Compare consistency of Sathya (total 460, SD 4.6) and Vidhya (total 480, SD 2.4) in 5 subjects.", "E", "8.2", ["c10-8-ex8-2-q7"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 8.2 Q7 (c10-8-ex8-2-q7); identical names, totals, and SDs."),
    (2025, "41", "Part III", 5, False, None, 92, 8, "Multi-part single-draw ball probability",
     "Bag with 5 red, 6 white, 7 green, 8 black balls; probabilities of white, black or red, not white, neither white nor black.", "E", "8.3", ["c10-8-ex8-3-q9-i", "c10-8-ex8-3-q9-ii", "c10-8-ex8-3-q9-iii", "c10-8-ex8-3-q9-iv"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 8.3 Q9(i)-(iv) (c10-8-ex8-3-q9-i..iv); identical ball counts and 4 sub-events."),
    (2025, "42", "Part III", 5, True, None, 92, 3, "Nature of roots via discriminant",
     "Determine nature of roots of (x - 1)^2 + (x - 2)^2 + (x - 3)^2 = 0.", "C", "3.13", ["c10-3-ex3-13-q1-i", "c10-3-ex3-13-q1-ii"], None,
     ["tamil_legacy_font", "superscript_flattened"], "high", "Compulsory creative 5-mark question (expands to 3x^2 - 12x + 14 = 0, Delta = -24 < 0 -> no real roots); tests Ex 3.13 discriminant method."),
    (2025, "43(a)", "Part IV", 8, False, "2025-Q43", 93, 4, "Triangle construction given base, vertical angle, angle-bisector segment",
     "Construct triangle ABC with BC = 8 cm, angle A = 60 deg, angle bisector AD meets BC at BD = 6 cm.", "W", "4.2", ["c10-4-ex4-2-q15"], "Example 4.19",
     ["tamil_legacy_font", "degree_garbled_as_8"], "high", "Originates from textbook Worked Example 4.19; Ex 4.2 Q15 (c10-4-ex4-2-q15) uses same construction with BC=5.6 cm, angle A=40 deg."),
    (2025, "43(b)", "Part IV", 8, False, "2025-Q43", 93, 4, "Tangent construction from external point",
     "Draw two tangents to circle of radius 4 cm from point 11 cm away from centre.", "E", "4.4", ["c10-4-ex4-4-q14"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 4.4 Q14 (c10-4-ex4-4-q14); identical radius 4 cm and distance 11 cm."),
    (2025, "44(a)", "Part IV", 8, False, "2025-Q44", 93, 3, "Quadratic graph and nature of solutions",
     "Graph x^2 - 9x + 20 = 0 and state nature of solutions.", "E", "3.16", ["c10-3-ex3-16-q1-i"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 3.16 Q1(i) (c10-3-ex3-16-q1-i); identical quadratic equation."),
    (2025, "44(b)", "Part IV", 8, False, "2025-Q44", 93, 3, "Direct variation distance-time graph",
     "Bus at uniform speed 50 km/hr: draw distance-time graph, find constant of variation, distance in 90 min, time for 300 km.", "W", "3.15", ["c10-3-ex3-15-q1-i"], "Example 3.47",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 3.47; same direct-variation graph method as Ex 3.15 Q1."),

    # ===================== 2026 (Paper Code 9212, pp. 77-87) =====================
    (2026, "1", "Part I", 1, True, None, 78, 1, "Identity function",
     "If {(a, 8), (6, b)} represents an identity function, find a and b.", "E", "1.6", ["c10-1-1-6-q8"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 1.6 Q8 (c10-1-1-6-q8); identical ordered pairs and options."),
    (2026, "2", "Part I", 1, True, None, 78, 1, "Classification of simplified polynomial function",
     "Type of function represented by f(x) = (x+1)^3 - (x-1)^3.", "E", "1.6", ["c10-1-1-6-q15"], None,
     ["tamil_legacy_font", "superscript_flattened"], "high", "Exact match to Ex 1.6 Q15 (c10-1-1-6-q15); identical expression simplifying to quadratic 6x^2 + 2."),
    (2026, "3", "Part I", 1, True, None, 78, 2, "Linear combination of HCF",
     "If HCF(65, 117) = 65m - 117, find m.", "E", "2.10", ["c10-2-ex2-10-q3"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 2.10 Q3 (c10-2-ex2-10-q3); identical integers 65, 117 and expression."),
    (2026, "4", "Part I", 1, True, None, 78, 2, "Difference of sum of cubes and natural numbers",
     "Evaluate (1^3 + 2^3 + ... + 15^3) - (1 + 2 + ... + 15).", "E", "2.10", ["c10-2-ex2-10-q15"], None,
     ["tamil_legacy_font", "superscript_flattened"], "high", "Exact match to Ex 2.10 Q15 (c10-2-ex2-10-q15); identical series up to 15."),
    (2026, "5", "Part I", 1, True, None, 79, 3, "Solving triangular linear system in 3 variables",
     "Solution of x + y - 3z = -6, -7y + 7z = 7, 3z = 9.", "E", "3.20", ["c10-3-ex3-20-q2"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 3.20 Q2 (c10-3-ex3-20-q2); identical system and options."),
    (2026, "6", "Part I", 1, True, None, 79, 3, "Order of transpose matrix",
     "Order of A^T for a given 3 x 4 matrix A.", "E", "3.20", ["c10-3-ex3-20-q14"], None,
     ["tamil_legacy_font", "matrix_layout_split"], "high", "Exact match to Ex 3.20 Q14 (c10-3-ex3-20-q14); identical 3x4 matrix."),
    (2026, "7", "Part I", 1, True, None, 79, 4, "Pythagoras theorem — two vertical poles",
     "Distance between tops of 6 m and 11 m vertical poles standing 12 m apart.", "E", "4.5", ["c10-4-ex4-5-q9"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 4.5 Q9 (c10-4-ex4-5-q9); identical dimensions 6 m, 11 m, 12 m."),
    (2026, "8", "Part I", 1, True, None, 80, 5, "Intersection of two straight lines",
     "Point of intersection of 3x - y = 4 and x + y = 8.", "E", "5.5", ["c10-5-ex5-5-q5"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.5 Q5 (c10-5-ex5-5-q5); identical equations."),
    (2026, "9", "Part I", 1, True, None, 80, 5, "Vertical straight line x = c",
     "Geometric orientation of the straight line x = 11.", "E", "5.5", ["c10-5-ex5-5-q3"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.5 Q3 (c10-5-ex5-5-q3); identical equation x = 11."),
    (2026, "10", "Part I", 1, True, None, 80, 6, "Algebraic identity on tan and cot",
     "Given tan(theta) + cot(theta) = 2, find tan^2(theta) + cot^2(theta).", "C", "6.1 / 6.5", ["c10-6-ex6-1-q7-i"], None,
     ["tamil_legacy_font", "superscript_flattened"], "high", "Creative/conceptual 1-mark MCQ (squaring tan+cot=2 gives tan^2+cot^2=2); related to Ch 6 trigonometric identities."),
    (2026, "11", "Part I", 1, True, None, 80, 7, "Volume conservation — sphere melted to cone",
     "Solid sphere of radius x cm melted into cone of same radius; find height of cone.", "E", "7.5", ["c10-7-ex7-5-q9"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 7.5 Q9 (c10-7-ex7-5-q9); identical wording and options."),
    (2026, "12", "Part I", 1, True, None, 81, 7, "Volume scaling — sphere melted into 8 identical spheres",
     "Sphere radius r1 melted into 8 identical spheres radius r2; find r1 : r2.", "E", "7.5", ["c10-7-ex7-5-q12"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 7.5 Q12 (c10-7-ex7-5-q12); identical parameters and options."),
    (2026, "13", "Part I", 1, True, None, 81, 8, "Standard deviation from summary sums",
     "Standard deviation given sum(x^2) = 140, sum(x) = 28, n = 7.", "C", "8.1 / 8.5", ["c10-8-ex8-1-q5"], None,
     ["tamil_legacy_font"], "high", "Creative 1-mark MCQ applying direct SD formula sqrt(sum(x^2)/n - (sum(x)/n)^2) = sqrt(20 - 16) = 2; no exact match in Ex 8.5."),
    (2026, "14", "Part I", 1, True, None, 81, 8, "Symbolic single-draw probability",
     "Probability of red marble from jar containing p red, q blue, r green marbles.", "E", "8.5", ["c10-8-ex8-5-q10"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 8.5 Q10 (c10-8-ex8-5-q10); identical symbols p, q, r."),
    (2026, "15", "Part II", 2, False, None, 82, 1, "Domain and range of a relation",
     "Determine domain and range of R = {(x, y) | y = x + 3, x in {0,1,2,3,4,5}}.", "E", "1.2", ["c10-1-1-2-q3"], None,
     ["tamil_legacy_font", "element_of_garbled_as_e"], "high", "Exact match to Ex 1.2 Q3 (c10-1-1-2-q3); identical rule and domain set."),
    (2026, "16", "Part II", 2, False, None, 82, 1, "Testing whether a relation is a function",
     "Determine whether R = {(-5,a),(1,a),(3,b)} from X={-5,1,3,4} to Y={a,b,c} is a function.", "W", "1.3", ["c10-1-1-3-q2"], "Example 1.6",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 1.6 (element 4 in X has no image); same concept as Ex 1.3 Q2."),
    (2026, "17", "Part II", 2, False, None, 82, 2, "Modular congruence",
     "Find least positive x such that 71 == x (mod 8).", "E", "2.3", ["c10-2-ex2-3-q1-i"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 2.3 Q1(i) (c10-2-ex2-3-q1-i); identical congruence."),
    (2026, "18", "Part II", 2, False, None, 82, 2, "Sum to infinity of geometric series",
     "Find the sum to infinity of 9 + 3 + 1 + ...", "W", "2.8", ["c10-2-ex2-8-q4"], "Example 2.49",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 2.49 (a=9, r=1/3, S_inf=27/2); same formula as Ex 2.8 Q4."),
    (2026, "19", "Part II", 2, False, None, 82, 3, "Reducing rational expression to lowest form",
     "Reduce (x^2 - 16)/(x^2 + 8x + 16) to its lowest form.", "W", "3.4", ["c10-3-ex3-4-q1-i"], "Example 3.13(ii)",
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Originates from textbook Worked Example 3.13(ii); same factoring cancellation as Ex 3.4 Q1."),
    (2026, "20", "Part II", 2, False, None, 82, 3, "Quadratic word problem — number and reciprocal",
     "Difference between a number and its reciprocal is 24/5; find the number.", "E", "3.12", ["c10-3-ex3-12-q1"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 3.12 Q1 (c10-3-ex3-12-q1); identical constant 24/5."),
    (2026, "21", "Part II", 2, False, None, 82, 3, "Constructing a matrix from element formula",
     "Construct 3 x 3 matrix whose elements are a_ij = |i - 2j|.", "E", "3.17", ["c10-3-ex3-17-q3-i"], None,
     ["tamil_legacy_font", "abs_bars_garbled_as_question_mark"], "high", "Exact match to Ex 3.17 Q3(i) (c10-3-ex3-17-q3-i); identical 3x3 formula |i - 2j|."),
    (2026, "22", "Part II", 2, False, None, 83, 4, "Converse of Basic Proportionality Theorem",
     "In triangle ABC, AB=5.6, AD=1.4, AC=7.2, AE=1.8; show DE || BC.", "W", "4.2", ["c10-4-ex4-2-q3"], "Example 4.13",
     ["tamil_legacy_font", "parallel_symbol_garbled_as_qq", "visually_verified_p83"], "high", "Originates from textbook Worked Example 4.13 (visually verified on p.83); same converse BPT check as Ex 4.2 Q3."),
    (2026, "23", "Part II", 2, False, None, 83, 5, "Slope of a vertical line",
     "Find slope of line joining (14, 10) and (14, -6).", "W", "5.2", ["c10-5-ex5-2-q3-i"], "Example 5.9(ii)",
     ["tamil_legacy_font", "visually_verified_p83"], "high", "Originates from textbook Worked Example 5.9(ii) (undefined slope since x2 - x1 = 0); same method as Ex 5.2 Q3."),
    (2026, "24", "Part II", 2, False, None, 83, 5, "Intercept form of a straight line",
     "Equation of line with x-intercept 4 and y-intercept -6.", "E", "5.3", ["c10-5-ex5-3-q12-i"], None,
     ["tamil_legacy_font", "visually_verified_p83"], "high", "Exact match to Ex 5.3 Q12(i) (c10-5-ex5-3-q12-i); identical intercepts 4 and -6."),
    (2026, "25", "Part II", 2, False, None, 83, 6, "Trigonometric identity proof",
     "Prove sqrt((1 + cos theta)/(1 - cos theta)) = cosec theta + cot theta.", "W", "6.1", ["c10-6-ex6-1-q3-i"], "Example 6.9",
     ["tamil_legacy_font", "radical_dropped_in_pdftotext", "visually_verified_p83"], "high", "Originates from textbook Worked Example 6.9 (visually verified radical on p.83; repeated from 2024 Q23)."),
    (2026, "26", "Part II", 2, False, None, 83, 8, "Standard deviation of first n natural numbers",
     "Find standard deviation of first 21 natural numbers.", "E", "8.1", ["c10-8-ex8-1-q7"], None,
     ["tamil_legacy_font", "visually_verified_p83"], "high", "Exact match to Ex 8.1 Q7 (c10-8-ex8-1-q7); identical parameter n = 21."),
    (2026, "27", "Part II", 2, False, None, 83, 8, "Combined die-and-coin sample space probability",
     "Die rolled and coin tossed simultaneously; probability of odd number and head.", "W", "8.3", ["c10-8-ex8-3-q1"], "Example 8.18",
     ["tamil_legacy_font", "visually_verified_p83"], "high", "Originates from textbook Worked Example 8.18 (3/12 = 1/4); same sample-space method as Ex 8.3."),
    (2026, "28", "Part II", 2, True, None, 83, 7, "Inscribed sphere in cube volume ratio",
     "Ratio of volume of a cube to that of the largest sphere fitting inside it.", "C", "7.2 / 7.5", ["c10-7-ex7-5-q13", "c10-7-ex7-3-q6"], None,
     ["tamil_legacy_font", "visually_verified_p83"], "high", "Compulsory creative 2-mark question (a = 2r => V_cube : V_sphere = 6 : pi); tests Ch 7 inscribed-solid volume reasoning."),
    (2026, "29", "Part III", 5, False, None, 84, 1, "Distributive property of Cartesian product over intersection",
     "For A={x in W|x<2}, B={x in N|1<x<=4}, C={3,5}, verify A x (B n C) = (A x B) n (A x C).", "E", "1.1", ["c10-1-ex1-1-q6-ii"], None,
     ["tamil_legacy_font", "intersection_garbled_as_1", "element_of_garbled_as_e", "visually_verified_p84"], "high", "Exact match to Ex 1.1 Q6(ii) (c10-1-ex1-1-q6-ii); intersection operator visually confirmed on rendered p.84."),
    (2026, "30", "Part III", 5, False, None, 84, 1, "Associativity of function composition",
     "Prove (f o g) o h = f o (g o h) for f(x)=x-1, g(x)=3x+1, h(x)=x^2.", "E", "1.5", ["c10-1-1-5-q8"], None,
     ["tamil_legacy_font", "visually_verified_p84"], "high", "Exact match to Ex 1.5 Q8(i) (c10-1-1-5-q8); identical three functions."),
    (2026, "31", "Part III", 5, False, None, 84, 2, "Sum of AP terms divisible by a constant",
     "Sum of all natural numbers between 300 and 600 divisible by 7.", "W", "2.6", ["c10-2-ex2-6-q7"], "Example 2.36",
     ["tamil_legacy_font", "visually_verified_p84"], "high", "Originates from textbook Worked Example 2.36; closely parallels Ex 2.6 Q7 (numbers between 602 and 902 not divisible by 4)."),
    (2026, "32", "Part III", 5, False, None, 84, 2, "Sum of repunit geometric series",
     "Find sum to n terms of 3 + 33 + 333 + ...", "E", "2.8", ["c10-2-ex2-8-q6-ii"], None,
     ["tamil_legacy_font", "visually_verified_p84"], "high", "Exact match to Ex 2.8 Q6(ii) (c10-2-ex2-8-q6-ii); identical repunit series."),
    (2026, "33", "Part III", 5, False, None, 84, 3, "Transpose of matrix product",
     "Given A=[[5,2,9],[1,2,8]], B=[[1,7],[1,2],[5,-1]], verify (AB)^T = B^T A^T.", "E", "3.19", ["c10-3-ex3-19-q12"], None,
     ["tamil_legacy_font", "matrix_layout_split", "visually_verified_p84"], "high", "Exact match to Ex 3.19 Q12 (c10-3-ex3-19-q12); identical matrices A and B."),
    (2026, "34", "Part III", 5, False, None, 85, 4, "Concurrency of angle bisectors",
     "Show that the angle bisectors of a triangle are concurrent.", "E", "4.4", ["c10-4-ex4-4-q9"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 4.4 Q9 (c10-4-ex4-4-q9); identical proof prompt."),
    (2026, "35", "Part III", 5, False, None, 85, 5, "Area of a quadrilateral from coordinates",
     "Area of quadrilateral formed by (8,6), (5,11), (-5,12), and (-4,3).", "E", "5.1", ["c10-5-ex5-1-q5-ii"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.1 Q5(ii) (c10-5-ex5-1-q5-ii); identical four vertices."),
    (2026, "36", "Part III", 5, False, None, 85, 5, "Equation of altitude of a triangle",
     "Equation of altitude through A for triangle with A(-3,0), B(10,-2), C(12,3).", "E", "5.4", ["c10-5-ex5-4-q7"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 5.4 Q7 (c10-5-ex5-4-q7); identical vertices A, B, C."),
    (2026, "37", "Part III", 5, False, None, 85, 6, "Heights and distances — two ships and lighthouse",
     "Two ships on opposite sides of 200 m lighthouse with angles of elevation 30 deg and 45 deg; find distance.", "W", "6.2 / 6.unit", ["c10-6-unit-q8"], "Example 6.20",
     ["tamil_legacy_font", "degree_garbled_as_8", "radical_dropped_in_pdftotext"], "high", "Originates from textbook Worked Example 6.20 (repeated verbatim from 2024 Q37); related to Unit Ex 6 Q8 (c10-6-unit-q8)."),
    (2026, "38", "Part III", 5, False, None, 85, 7, "Curved surface area of cylinder — garden roller",
     "Garden roller length 3 m, diameter 2.8 m; area covered in 8 revolutions.", "W", "7.1", ["c10-7-ex7-1-q1"], "Example 7.2",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 7.2 (8 * 2*pi*r*h = 211.2 sq. m); uses Ch 7 cylinder CSA."),
    (2026, "39", "Part III", 5, False, None, 85, 7, "Volume conversion — cone melted into hollow sphere",
     "Cone diameter 14 cm, height 8 cm melted into hollow sphere external diameter 10 cm; find internal diameter.", "E", "7.4", ["c10-7-ex7-4-q4"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 7.4 Q4 (c10-7-ex7-4-q4); identical cone and hollow-sphere dimensions."),
    (2026, "40", "Part III", 5, False, None, 86, 8, "Coefficient of variation",
     "Find coefficient of variation of 24, 26, 33, 37, 29, 31.", "E", "8.2", ["c10-8-ex8-2-q5"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 8.2 Q5 (c10-8-ex8-2-q5); repeated verbatim from 2024 Q40."),
    (2026, "41", "Part III", 5, False, None, 86, 8, "Addition theorem of probability (two dice)",
     "Two dice rolled together; probability of doublet or sum of faces as 4.", "W", "8.3 / 8.4", ["c10-8-ex8-3-q7-i", "c10-8-ex8-4-q6"], "Example 8.27",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 8.27; combines doublet event (Ex 8.3 Q7(i)) with two-dice addition theorem (Ex 8.4 Q6)."),
    (2026, "42", "Part III", 5, True, None, 86, 3, "Forming quadratic equation from transformed roots",
     "If alpha, beta are roots of 2x^2 - 3x + 1 = 0, form quadratic with roots 1/alpha^2 and 1/beta^2.", "S", "3.14", ["c10-3-ex3-14-q3-i", "c10-3-ex3-14-q3-ii"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Compulsory 5-mark question following the root-transformation method of Ex 3.14 Q3, with new equation 2x^2-3x+1=0 and combined reciprocal-square roots."),
    (2026, "43(a)", "Part IV", 8, False, "2026-Q43", 86, 4, "Similar triangle construction (scale factor < 1)",
     "Construct triangle similar to PQR with scale factor 3/5 < 1.", "W", "4.1", ["c10-4-ex4-1-q10"], "Example 4.10",
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Originates from textbook Worked Example 4.10 (scale factor 3/5); Ex 4.1 Q10 (c10-4-ex4-1-q10) uses scale factor 2/3."),
    (2026, "43(b)", "Part IV", 8, False, "2026-Q43", 86, 4, "Tangent construction from external point",
     "Circle of diameter 6 cm; draw two tangents PA, PB from P 8 cm from centre and measure lengths.", "W", "4.4", ["c10-4-ex4-4-q15"], "Example 4.31",
     ["tamil_legacy_font"], "high", "Originates from textbook Worked Example 4.31 (repeated from 2024 Q43(b)); Ex 4.4 Q15 uses distance 5 cm instead of 8 cm."),
    (2026, "44(a)", "Part IV", 8, False, "2026-Q44", 87, 3, "Quadratic graph and nature of solutions",
     "Graph x^2 - 6x + 9 = 0 and state nature of solutions.", "E", "3.16", ["c10-3-ex3-16-q1-v"], None,
     ["tamil_legacy_font"], "high", "Exact match to Ex 3.16 Q1(v) (c10-3-ex3-16-q1-v); identical quadratic equation."),
    (2026, "44(b)", "Part IV", 8, False, "2026-Q44", 87, 3, "Direct variation linear graph y = kx",
     "Graph y = (1/2)x, identify constant of variation, find y when x = 9 and x when y = 7.5.", "E", "3.15", ["c10-3-ex3-15-q3-i", "c10-3-ex3-15-q3-ii"], None,
     ["tamil_legacy_font", "fraction_layout_split"], "high", "Exact match to Ex 3.15 Q3 (c10-3-ex3-15-q3-i and c10-3-ex3-15-q3-ii); identical equation and lookup values."),
]


def stable_exam_id(year, q_no):
    clean = q_no.lower().replace("(", "").replace(")", "")
    m = re.match(r"^(\d+)([a-z]?)$", clean)
    num = int(m.group(1))
    suf = m.group(2)
    return f"tn-g10-{year}-q{num:02d}{suf}"


def write_json(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)
        f.write("\n")


def main():
    V02_DIR.mkdir(parents=True, exist_ok=True)
    live_curr = load_live_g10_curriculum()
    v01_inv = json.load(open(V01_DIR / "exam-source-inventory.json", encoding="utf-8"))

    # 1 & 2. Build exam-question-index-g10.json and exam-question-mappings-g10.json
    index_rows = []
    mapping_rows = []
    invalid_triggle_refs = []

    for row in MASTER_138:
        (yr, qno, part, marks, compulsory, choice_grp, pg, ch, concept,
         desc, cat_code, ex_ref, tids, wex_ref, flags, conf, evidence) = row
        eid = stable_exam_id(yr, qno)
        meta = PAPERS_META[yr]
        cat = CAT_MAP[cat_code]

        for tid in tids:
            if tid not in live_curr:
                invalid_triggle_refs.append((eid, tid))

        # Compute deterministic mathematical similarity against primary linked Triggle ID
        primary_sim = None
        if tids and tids[0] in live_curr:
            primary_sim = deterministic_similarity(desc, live_curr[tids[0]]["q_en"])

        index_rows.append({
            "exam_question_id": eid,
            "source_inventory_id": meta["source_inventory_id"],
            "grade": 10,
            "examination_year": yr,
            "paper_code": meta["paper_code"],
            "examination_session": meta["session"],
            "question_number": qno,
            "part": part,
            "marks": marks,
            "compulsory": compulsory,
            "selection_status": "compulsory" if compulsory else ("internal_choice" if choice_grp else "optional"),
            "internal_choice_group": choice_grp,
            "chapter": ch,
            "chapter_name": CHAPTER_NAMES[ch],
            "concept": concept,
            "source_pdf_page": pg,
            "analytical_descriptor": desc,
            "extraction_flags": flags,
        })

        mapping_rows.append({
            "mapping_id": f"map-{eid}",
            "exam_question_id": eid,
            "examination_year": yr,
            "paper_code": meta["paper_code"],
            "question_number": qno,
            "part": part,
            "marks": marks,
            "compulsory": compulsory,
            "internal_choice_group": choice_grp,
            "chapter": ch,
            "concept": concept,
            "corresponding_textbook_exercise": ex_ref,
            "triggle_question_ids": tids,
            "worked_example_origin_ref": wex_ref,
            "source_pdf_page": pg,
            "classification": cat,
            "deterministic_similarity": primary_sim,
            "verification_evidence": evidence,
            "confidence": conf,
            "unresolved_uncertainties": (
                ["Worked example origin not present in student-facing exercises (by design per 2026-11-11 policy)."]
                if cat_code == "W"
                else (["Creative/non-textbook application; no verbatim exercise exists."] if cat_code == "C" else [])
            ),
        })

    write_json(V02_DIR / "exam-question-index-g10.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "copyright_safeguard": "Contains analytical descriptors and provenance only; raw DGE PDFs and full verbatim question booklets are not redistributed.",
        "papers_covered": list(PAPERS_META.values()),
        "counts": {
            "years_covered": [2024, 2025, 2026],
            "numbered_questions_total": 132,
            "sub_items_total_including_internal_choices": len(index_rows),
            "internal_choice_pairs_total": 6,
        },
        "questions": index_rows,
    })

    cat_counts = Counter(m["classification"] for m in mapping_rows)
    write_json(V02_DIR / "exam-question-mappings-g10.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "classification_taxonomy": CATEGORIES,
        "summary": {
            "total_mapped_sub_items": len(mapping_rows),
            "counts_by_classification": {k: cat_counts.get(k, 0) for k in CATEGORIES},
            "live_g10_curriculum_items_checked": len(live_curr),
        },
        "mappings": mapping_rows,
    })

    # 3. Build exam-frequency-index-g10.json (unique appearances per live Triggle ID, no inflation)
    freq_map = defaultdict(lambda: {
        "exact_ids": set(),
        "equivalent_ids": set(),
        "related_ids": set(),
        "appearances": [],
    })
    for m in mapping_rows:
        for tid in m["triggle_question_ids"]:
            entry = freq_map[tid]
            eid = m["exam_question_id"]
            cls = m["classification"]
            if cls == "Exact textbook exercise match":
                entry["exact_ids"].add(eid)
            elif cls == "Mathematically equivalent question":
                entry["equivalent_ids"].add(eid)
            else:
                entry["related_ids"].add(eid)
            entry["appearances"].append({
                "exam_question_id": eid,
                "examination_year": m["examination_year"],
                "session": PAPERS_META[m["examination_year"]]["session"],
                "question_number": m["question_number"],
                "part": m["part"],
                "marks": m["marks"],
                "compulsory": m["compulsory"],
                "match_type": cls,
                "evidence": m["verification_evidence"],
            })

    freq_records = []
    for tid in sorted(freq_map.keys()):
        it = live_curr[tid]
        e = freq_map[tid]
        # Deduplicate appearances by exam_question_id
        seen_eids = set()
        dedup_apps = []
        for a in sorted(e["appearances"], key=lambda x: (x["examination_year"], x["exam_question_id"])):
            if a["exam_question_id"] not in seen_eids:
                seen_eids.add(a["exam_question_id"])
                dedup_apps.append(a)
        years = sorted({a["examination_year"] for a in dedup_apps})
        freq_records.append({
            "triggle_question_id": tid,
            "chapter": int(it["chapter"]) if it["chapter"].isdigit() else it["chapter"],
            "exercise": it["exercise"],
            "label_en": it["label_en"],
            "concept_id": it["conceptId"],
            "examination_years": years,
            "exact_appearances": len(e["exact_ids"]),
            "equivalent_appearances": len(e["equivalent_ids"]),
            "related_pattern_appearances": len(e["related_ids"]),
            "total_unique_exam_appearances": len(dedup_apps),
            "appearances": dedup_apps,
        })

    multi_year_exact = [r for r in freq_records if r["exact_appearances"] >= 2]
    write_json(V02_DIR / "exam-frequency-index-g10.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "methodology_note": "Counts unique examination question appearances per canonical Triggle exercise ID. Historical observation only; not a prediction of future exams.",
        "summary": {
            "unique_triggle_ids_linked": len(freq_records),
            "unique_triggle_ids_with_exact_match": sum(1 for r in freq_records if r["exact_appearances"] > 0),
            "unique_triggle_ids_repeated_exact_across_years": len(multi_year_exact),
            "repeated_exact_ids": [r["triggle_question_id"] for r in multi_year_exact],
        },
        "records": freq_records,
    })

    # 4. Build exam-chapter-weightage-g10.json
    # Distinguish total available marks (including optional & both internal choices: 14*1 + 14*2 + 14*5 + 4*8 = 144? Wait:
    # Let's compute exact available marks: Part I 14*1=14, Part II 14*2=28, Part III 14*5=70, Part IV 4 sub-items*8=32 (2 questions * 8 = 16 required, 16 extra internal choice) -> 14+28+70+32 = 144 available sub-item marks; 128 if counting each Part IV question once; 100 required to attempt!)
    chapter_stats = []
    for ch in range(1, 9):
        ch_rows = [m for m in mapping_rows if m["chapter"] == ch]
        by_year = {}
        for yr in (2024, 2025, 2026):
            yr_rows = [m for m in ch_rows if m["examination_year"] == yr]
            # For Part IV internal choices in same chapter (e.g. both 43a & 43b in Ch 4), track both sub-item available marks and max attemptable marks
            grp_seen = set()
            max_attemptable = 0
            for m in yr_rows:
                if m["internal_choice_group"]:
                    if m["internal_choice_group"] not in grp_seen:
                        grp_seen.add(m["internal_choice_group"])
                        max_attemptable += m["marks"]
                else:
                    max_attemptable += m["marks"]
            by_year[str(yr)] = {
                "sub_items_appeared": len(yr_rows),
                "total_available_sub_item_marks": sum(m["marks"] for m in yr_rows),
                "max_attemptable_marks_accounting_internal_choice": max_attemptable,
                "compulsory_questions": sum(1 for m in yr_rows if m["compulsory"]),
                "compulsory_marks": sum(m["marks"] for m in yr_rows if m["compulsory"]),
                "optional_or_choice_questions": sum(1 for m in yr_rows if not m["compulsory"]),
                "exact_textbook_repetitions": sum(1 for m in yr_rows if m["classification"] == "Exact textbook exercise match"),
                "worked_example_origins": sum(1 for m in yr_rows if m["classification"] == "Textbook worked-example origin"),
                "creative_or_similar_applications": sum(1 for m in yr_rows if m["classification"] in ("Similar question pattern", "Concept-level match")),
            }
        concept_freq = Counter(m["concept"] for m in ch_rows).most_common(5)
        chapter_stats.append({
            "chapter": ch,
            "chapter_name": CHAPTER_NAMES[ch],
            "three_year_totals": {
                "sub_items_appeared": len(ch_rows),
                "total_available_sub_item_marks": sum(m["marks"] for m in ch_rows),
                "max_attemptable_marks_accounting_internal_choice": sum(by_year[str(y)]["max_attemptable_marks_accounting_internal_choice"] for y in (2024, 2025, 2026)),
                "compulsory_appearances": sum(1 for m in ch_rows if m["compulsory"]),
                "compulsory_subjective_appearances": sum(1 for m in ch_rows if m["compulsory"] and m["part"] != "Part I"),
                "optional_or_choice_appearances": sum(1 for m in ch_rows if not m["compulsory"]),
                "exact_textbook_repetitions": sum(1 for m in ch_rows if m["classification"] == "Exact textbook exercise match"),
                "mathematically_equivalent_questions": sum(1 for m in ch_rows if m["classification"] == "Mathematically equivalent question"),
                "worked_example_origins": sum(1 for m in ch_rows if m["classification"] == "Textbook worked-example origin"),
                "similar_question_patterns": sum(1 for m in ch_rows if m["classification"] == "Similar question pattern"),
                "creative_or_concept_applications": sum(1 for m in ch_rows if m["classification"] == "Concept-level match"),
            },
            "frequently_appearing_concepts": [{"concept": c, "count": n} for c, n in concept_freq],
            "by_year": by_year,
        })

    write_json(V02_DIR / "exam-chapter-weightage-g10.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "disclaimer": "Historical observations from 2024-2026 regular DGE SSLC Mathematics papers only. Not a prediction or guarantee of future exam distributions.",
        "paper_marks_accounting": {
            "required_attempt_marks_per_paper": 100,
            "total_available_sub_item_marks_per_paper": 144,
            "breakdown_per_paper": {
                "Part I": "14 questions x 1 mark = 14 required / 14 available (all compulsory)",
                "Part II": "10 of 14 questions x 2 marks = 20 required / 28 available (Q28 compulsory)",
                "Part III": "10 of 14 questions x 5 marks = 50 required / 70 available (Q42 compulsory)",
                "Part IV": "2 either/or pairs (4 sub-items) x 8 marks = 16 required / 32 available sub-item marks",
            },
        },
        "chapters": chapter_stats,
    })

    # 5. Build exam-compulsory-questions-g10.json
    compulsory_subjective = []
    method_notes = {
        "tn-g10-2024-q28": ("Euclid's division algorithm for coprime integers (23 = 12*1 + 11, 12 = 11*1 + 1 -> HCF = 1).", True),
        "tn-g10-2024-q42": ("Factor out 7, multiply/divide by 9 to rewrite as (7/9)[(10-1)+(100-1)+...], sum GP.", False),
        "tn-g10-2025-q28": ("Simplify radicals to sqrt(2), 2*sqrt(2), 3*sqrt(2), ... and verify constant common difference d = sqrt(2).", True),
        "tn-g10-2025-q42": ("Expand squares to 3x^2 - 12x + 14 = 0, compute discriminant Delta = b^2 - 4ac = -24 < 0 (no real roots).", True),
        "tn-g10-2026-q28": ("Relate cube edge a = 2r to inscribed sphere radius r; compute ratio (2r)^3 : (4/3)*pi*r^3 = 6 : pi.", True),
        "tn-g10-2026-q42": ("Use Vieta relations alpha+beta = 3/2, alpha*beta = 1/2 to form sum & product of 1/alpha^2 and 1/beta^2.", True),
    }
    for m in mapping_rows:
        if m["compulsory"] and m["part"] != "Part I":
            method, creative = method_notes[m["exam_question_id"]]
            compulsory_subjective.append({
                "exam_question_id": m["exam_question_id"],
                "examination_year": m["examination_year"],
                "paper_code": m["paper_code"],
                "question_number": m["question_number"],
                "part": m["part"],
                "marks": m["marks"],
                "chapter": m["chapter"],
                "chapter_name": CHAPTER_NAMES[m["chapter"]],
                "concept": m["concept"],
                "required_mathematical_method": method,
                "classification": m["classification"],
                "requires_creative_application": creative,
                "relevant_existing_practice_ids": m["triggle_question_ids"],
                "evidence": m["verification_evidence"],
            })

    part1_compulsory_count = sum(1 for m in mapping_rows if m["compulsory"] and m["part"] == "Part I")
    write_json(V02_DIR / "exam-compulsory-questions-g10.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "disclaimer": "Historical compulsory question analysis for practice pathway design. Does not promise future marks or exam outcomes.",
        "summary": {
            "compulsory_subjective_questions_identified": len(compulsory_subjective),
            "compulsory_subjective_requiring_creative_application": sum(1 for c in compulsory_subjective if c["requires_creative_application"]),
            "compulsory_part1_mcqs_across_3_years": part1_compulsory_count,
            "total_compulsory_items_across_3_years": len(compulsory_subjective) + part1_compulsory_count,
            "chapters_tested_in_subjective_compulsory": sorted({c["chapter"] for c in compulsory_subjective}),
        },
        "subjective_compulsory_questions": compulsory_subjective,
    })

    # 6. Build exam-answer-readiness-g10.json
    key_audit = {
        "official_examination_board_publications": [],
        "third_party_mirrors_of_apparent_official_marking_schemes": [
            {"id": s["id"], "grade": s["grade"], "year": s["examination_year"], "language": s["language"], "verification_status": s["verification_status"], "redistribution_permissions": s["redistribution_permissions"]}
            for s in v01_inv["sources"] if s["document_type"] == "official_marking_scheme_mirror"
        ],
        "teacher_authored_unofficial_answers": [
            {"id": s["id"], "grade": s["grade"], "year": s["examination_year"], "language": s["language"], "verification_status": s["verification_status"]}
            for s in v01_inv["sources"] if s["document_type"] == "answer_key_third_party"
        ],
        "commercial_publisher_solutions_excluded": [
            {"id": s["id"], "grade": s["grade"], "year": s["examination_year"], "language": s["language"], "policy": "STRICTLY EXCLUDED — commercial publisher copyright (Sura Books)."}
            for s in v01_inv["sources"] if s["document_type"] == "unofficial_teacher_answer_key"
        ],
        "rejected_mislabeled_documents": [
            {"id": s["id"], "claimed_year": s["examination_year"], "actual_year": 2023, "reason": "PDF header states MARCH/APRIL-2023 despite 2024 URL."}
            for s in v01_inv["sources"] if s["verification_status"] == "failed_year_mismatch"
        ],
    }

    readiness_items = []
    for m in mapping_rows:
        tids = m["triggle_question_ids"]
        exact_solved = (
            m["classification"] in ("Exact textbook exercise match", "Mathematically equivalent question")
            and bool(tids)
            and all(live_curr[t]["steps_count"] > 0 for t in tids if t in live_curr)
        )
        tamil_ready = exact_solved and all(live_curr[t]["has_tamil_q"] for t in tids if t in live_curr)
        readiness_items.append({
            "exam_question_id": m["exam_question_id"],
            "examination_year": m["examination_year"],
            "question_number": m["question_number"],
            "marks": m["marks"],
            "classification": m["classification"],
            "verified_solution_available_in_samacheer_maths": exact_solved,
            "tamil_question_parity_available": tamil_ready,
            "linked_triggle_ids": tids,
            "action_needed_for_v1": "ready_via_existing_triggle_solution" if exact_solved else "author_original_solution_in_future_mission",
        })

    write_json(V02_DIR / "exam-answer-readiness-g10.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "answer_key_source_audit": key_audit,
        "g10_solution_readiness_summary": {
            "total_exam_sub_items": len(readiness_items),
            "ready_via_existing_verified_triggle_solutions": sum(1 for r in readiness_items if r["verified_solution_available_in_samacheer_maths"]),
            "ready_with_tamil_question_parity": sum(1 for r in readiness_items if r["tamil_question_parity_available"]),
            "requiring_future_original_solution_authoring": sum(1 for r in readiness_items if not r["verified_solution_available_in_samacheer_maths"]),
        },
        "items": readiness_items,
    })

    # 7. Build exam-source-validation.json
    tamil_flag_count = sum(1 for r in index_rows if "tamil_legacy_font" in r["extraction_flags"])
    math_flag_count = sum(
        1 for r in index_rows
        if any(f not in ("tamil_legacy_font", "visually_verified_p18", "visually_verified_p23", "visually_verified_p83", "visually_verified_p84", "visually_verified_p88", "visually_verified_p89") for f in r["extraction_flags"])
    )
    flag_breakdown = Counter(f for r in index_rows for f in r["extraction_flags"])

    write_json(V02_DIR / "exam-source-validation.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "v01_audit_validation": {
            "v01_inventory_records_checked": len(v01_inv["sources"]),
            "v01_official_dge_papers_confirmed": sum(1 for s in v01_inv["sources"] if s["source_reliability"] == "official_primary"),
            "v01_pilot_note": "V0.1 pilot mapped 19 selected questions from 2026 (14 exact, 3 similar, 2 concept-level). V0.2 expands to all 138 sub-items across 2024-2026 and introduces Category E (Textbook worked-example origin), reclassifying worked-example questions (e.g. 2026 Q37, Q41, Q43(b)) cleanly from similar/concept to Textbook worked-example origin.",
            "v01_copyright_review": "V0.1 stored short pilot question prompts for 19 items; V0.2 transitions to concise analytical descriptors and normalized signatures only, avoiding unnecessary verbatim reproduction of DGE booklets.",
        },
        "extraction_reliability_audit": {
            "total_sub_items_audited": len(index_rows),
            "sub_items_with_legacy_tamil_bamini_font_corruption": tamil_flag_count,
            "sub_items_with_math_symbol_or_layout_discrepancies": math_flag_count,
            "flag_breakdown": dict(sorted(flag_breakdown.items())),
            "visually_rendered_and_verified_pages": [
                {"year": 2024, "paper_code": "7722", "pdf_page": 18, "verified": "Q1-Q5 Tamil & English text, fraction (31/2)m, superscripts"},
                {"year": 2024, "paper_code": "7722", "pdf_page": 23, "verified": "Q28 compulsory ('Find the HCF of 23 and 12'), Q29 union operator"},
                {"year": 2025, "paper_code": "8512", "pdf_page": 84, "verified": "Q2 functions B -> A (m^n vs n^m vs 2^(mn)-1), Q1-Q5"},
                {"year": 2025, "paper_code": "8512", "pdf_page": 88, "verified": "Q20 triangle ABC diagram with angle bisector AD, Q23 50*sqrt(3) m and 30 deg"},
                {"year": 2025, "paper_code": "8512", "pdf_page": 89, "verified": "Q26 grouped table, Q28 compulsory radicals sqrt(2), sqrt(8), sqrt(18), sqrt(32), sqrt(50)"},
                {"year": 2026, "paper_code": "9212", "pdf_page": 83, "verified": "Q22 DE || BC, Q25 radical sqrt((1+cos theta)/(1-cos theta)), Q28 compulsory cube/sphere"},
                {"year": 2026, "paper_code": "9212", "pdf_page": 84, "verified": "Q29 intersection operator B cap C (pdftotext garbled as '1'), Q33 matrices"},
            ],
        },
        "copyright_and_redistribution_status": {
            "dge_policy_url": "https://dge.tn.gov.in/privacy_policy.html",
            "raw_pdfs_committed": False,
            "commercial_guides_ingested": False,
            "student_facing_exam_publication_enabled": False,
            "blocker_before_public_pdf_or_verbatim_republication": "Written permission from Directorate of Government Examinations (DGE), Tamil Nadu is required before reproducing question papers or hyperlinking directly to dge.tn.gov.in.",
        },
    })

    # 8. Mandatory Quality Gates + Negative Tests -> exam-mapping-validation-report.json
    gates = []
    def add_gate(name, passed, detail):
        gates.append({"gate": name, "passed": bool(passed), "detail": detail})

    eids = [r["exam_question_id"] for r in index_rows]
    add_gate("inventory_completeness_138_sub_items", len(index_rows) == 138 and len(mapping_rows) == 138, f"index={len(index_rows)}, mappings={len(mapping_rows)}")
    add_gate("unique_exam_question_identifiers", len(eids) == len(set(eids)), f"unique={len(set(eids))}/{len(eids)}")
    add_gate("no_duplicate_mappings", len({m["mapping_id"] for m in mapping_rows}) == len(mapping_rows), "1:1 mapping_id to exam_question_id")
    add_gate("valid_live_curriculum_references", len(invalid_triggle_refs) == 0, f"invalid_refs={invalid_triggle_refs}")
    add_gate("accurate_examination_years", set(r["examination_year"] for r in index_rows) == {2024, 2025, 2026}, "All 3 target years present")
    add_gate("correct_marks_per_year", all(sum(r["marks"] for r in index_rows if r["examination_year"] == y) == 144 for y in (2024, 2025, 2026)), "Each paper = 144 available sub-item marks (100 required)")
    add_gate("internal_choice_accounting", all(sum(1 for r in index_rows if r["examination_year"] == y and r["internal_choice_group"]) == 4 for y in (2024, 2025, 2026)), "2 pairs (4 sub-items) per paper = 6 pairs total")
    add_gate("valid_classification_taxonomy", all(m["classification"] in CATEGORIES for m in mapping_rows), "All 138 classifications within A-F taxonomy")
    add_gate("worked_example_origin_provenance", all(bool(m["worked_example_origin_ref"]) for m in mapping_rows if m["classification"] == "Textbook worked-example origin"), "Every Category E record cites specific textbook Worked Example")
    add_gate("compulsory_questions_complete", len(compulsory_subjective) == 6 and part1_compulsory_count == 42, f"6 subjective compulsory (Q28 & Q42 x 3 yrs) + 42 Part I MCQs")
    add_gate("frequency_index_no_inflation", all(r["total_unique_exam_appearances"] == len({a["exam_question_id"] for a in r["appearances"]}) for r in freq_records), "All frequency counts strictly deduplicated")
    add_gate("chapter_marks_reconciliation", sum(c["three_year_totals"]["total_available_sub_item_marks"] for c in chapter_stats) == 432, "Sum across 8 chapters = 432 available sub-item marks (144 x 3)")
    add_gate("v01_mislabeled_key_rejected", len(key_audit["rejected_mislabeled_documents"]) == 1 and key_audit["rejected_mislabeled_documents"][0]["id"] == "tn-g12-2024-mar-ak-em-kalvinesan-mislabeled", "2024->2023 mislabeled key rejected")
    add_gate("zero_raw_pdfs_in_repo", not any(V02_DIR.glob("*.pdf")) and not any(V01_DIR.glob("*.pdf")), "No PDFs under docs/exam-intelligence/")

    # 6 Negative Tests: similar-but-non-equivalent questions MUST NOT be classified as Exact
    neg_cases = [
        ("neg_2025_q02_functions_vs_relations", "tn-g10-2025-q02", "c10-1-1-6-q7", "Functions from B to A (m^n) vs non-empty relations from A to B (2^(mn)-1)"),
        ("neg_2024_q11_cylinder_vs_cone", "tn-g10-2024-q11", "c10-7-ex7-5-q1", "Cylinder (h=4, d=10) vs Cone (h=15, d=16)"),
        ("neg_2025_q43a_bc8_vs_bc5_6", "tn-g10-2025-q43a", "c10-4-ex4-2-q15", "Triangle BC=8, A=60, BD=6 vs BC=5.6, A=40"),
        ("neg_2026_q42_different_quadratic_roots", "tn-g10-2026-q42", "c10-3-ex3-14-q3-i", "2x^2-3x+1=0 with 1/alpha^2,1/beta^2 vs x^2+6x-4=0 with alpha^2,beta^2"),
        ("neg_2026_q43b_dist8_vs_dist5", "tn-g10-2026-q43b", "c10-4-ex4-4-q15", "External point 8 cm from centre vs 5 cm from centre"),
        ("neg_2024_q42_repunit7_vs_repunit3", "tn-g10-2024-q42", "c10-2-ex2-8-q6-ii", "Series 7+77+777+... vs 3+33+333+..."),
    ]
    map_by_eid = {m["exam_question_id"]: m for m in mapping_rows}
    idx_by_eid = {r["exam_question_id"]: r for r in index_rows}
    negative_tests = []
    for tname, eid, tid, rationale in neg_cases:
        actual_cls = map_by_eid[eid]["classification"]
        guard_exact, guard_reason = is_exact_candidate_guarded(idx_by_eid[eid]["analytical_descriptor"], live_curr[tid]["q_en"])
        passed = (actual_cls != "Exact textbook exercise match") and (not guard_exact)
        negative_tests.append({
            "test": tname,
            "exam_question_id": eid,
            "compared_triggle_id": tid,
            "rationale": rationale,
            "assigned_classification": actual_cls,
            "guardrail_rejected_exact": not guard_exact,
            "guardrail_reason": guard_reason,
            "passed": passed,
        })

    all_passed = all(g["passed"] for g in gates) and all(t["passed"] for t in negative_tests)
    write_json(V02_DIR / "exam-mapping-validation-report.json", {
        "schema_version": SCHEMA_VERSION,
        "project": "Exam Intelligence V0.2",
        "organization": "VER labs",
        "product": "Samacheer Maths",
        "generated_at": GENERATED_AT,
        "overall_status": "PASS" if all_passed else "FAIL",
        "summary": {
            "quality_gates_passed": sum(1 for g in gates if g["passed"]),
            "quality_gates_total": len(gates),
            "negative_tests_passed": sum(1 for t in negative_tests if t["passed"]),
            "negative_tests_total": len(negative_tests),
        },
        "quality_gates": gates,
        "negative_tests": negative_tests,
    })

    print(f"V0.2 build complete: 8 JSON datasets written to {V02_DIR}")
    print(f"Quality gates: {sum(g['passed'] for g in gates)}/{len(gates)} PASSED")
    print(f"Negative tests: {sum(t['passed'] for t in negative_tests)}/{len(negative_tests)} PASSED")
    print("Classifications:", dict(cat_counts))
    print("Unique Triggle IDs linked:", len(freq_records), "| Exact repeated across years:", len(multi_year_exact))
    if not all_passed:
        print("FAILURES DETECTED!")
        for g in gates:
            if not g["passed"]:
                print("  FAILED GATE:", g)
        for t in negative_tests:
            if not t["passed"]:
                print("  FAILED NEG TEST:", t)
        sys.exit(1)


if __name__ == "__main__":
    main()
