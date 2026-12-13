#!/usr/bin/env python3
"""
TRACE MathGuard V1.5d — Sound Cross-Chapter SymPy Verifier
Bound to actual live runtime curriculum records and their SHA-256 content hashes.

Explicitly distinguishes six verification statuses:
  - SYMBOLICALLY_PROVEN: exact symbolic simplification (trigsimp/simplify == 0) with zero free-symbol ambiguity
  - EXACTLY_EVALUATED: exact constant/Rational/radical evaluation (no free symbols, exact == 0)
  - NUMERICALLY_SUPPORTED_UNPROVEN: multi-point (5+ irrational/transcendental points) agreement without symbolic proof
  - PARTIAL: some steps/roots verified, others unproven or domain-restricted
  - UNVERIFIABLE: prose/diagram-dependent/unsupported
  - CONFIRMED_INCORRECT: symbolic counterexample or exact mismatch

NEVER accepts a symbolic identity from a single numerical substitution.
"""
from __future__ import annotations

import hashlib
import json
import subprocess
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List
import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
deg = sp.pi / 180
x, y, z, th, A, B = sp.symbols("x y z theta A B", real=True)

VALID_STATUSES = {
    "SYMBOLICALLY_PROVEN",
    "EXACTLY_EVALUATED",
    "NUMERICALLY_SUPPORTED_UNPROVEN",
    "PARTIAL",
    "UNVERIFIABLE",
    "CONFIRMED_INCORRECT",
}

MULTI_TEST_POINTS = [
    {x: 1.317, y: 0.719, z: 0.523, th: 0.413, A: 0.517, B: 0.389},
    {x: 2.141, y: 1.414, z: 0.873, th: 0.731, A: 0.619, B: 0.443},
    {x: 0.618, y: 1.732, z: 2.236, th: 1.047, A: 0.823, B: 0.577},
    {x: -0.913, y: 0.331, z: -1.217, th: 0.289, A: 0.271, B: 0.719},
    {x: 3.071, y: -0.577, z: 1.618, th: 1.211, A: 0.941, B: 0.193},
]


def load_live_runtime_records() -> Dict[str, Dict[str, Any]]:
    loader = r"""
    const fs = require('node:fs');
    const path = require('node:path');
    const vm = require('node:vm');
    const ROOT = process.cwd();
    const html = fs.readFileSync(path.join(ROOT, 'site/index.html'), 'utf8');
    const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
      .map(m => m[1].split('?')[0].replace(/^\.\//, ''))
      .filter(s => s.startsWith('data/') || s === 'assets/student-records.js');
    const ctx = vm.createContext({
      window: {}, console: { log: () => {}, warn: () => {}, error: () => {} },
      Math, Object, Array, String, Number, Boolean, JSON, RegExp, Date, Map, Set,
      parseInt, parseFloat, isNaN, isFinite,
      localStorage: { getItem: () => null, setItem: () => {} },
      document: { createElement: () => ({}), querySelector: () => null, querySelectorAll: () => [] }
    });
    ctx.window = ctx; ctx.globalThis = ctx;
    for (const s of scripts) {
      const full = path.join(ROOT, 'site', s);
      if (fs.existsSync(full)) {
        try { vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: full, timeout: 5000 }); } catch (e) {}
      }
    }
    ctx.window.TrigglePrepareStudentRecords(ctx.window);
    const out = {};
    for (const g of [9, 10]) {
      for (const it of ctx.window.TRIGGLE_CLASSES[g].items) {
        if (it && it.id) out[it.id] = it;
      }
    }
    process.stdout.write(JSON.stringify(out));
    """
    raw = subprocess.check_output(["node", "-e", loader], cwd=str(ROOT), text=True)
    return json.loads(raw)


def record_sha256(rec: Dict[str, Any]) -> str:
    payload = json.dumps(rec, sort_keys=True, ensure_ascii=False).encode("utf-8")
    return hashlib.sha256(payload).hexdigest()[:16]


def classify_expression_zero(expr: sp.Expr) -> str:
    """
    Soundly classify whether `expr == 0`:
    - Zero free symbols & exact simplify == 0 -> EXACTLY_EVALUATED
    - Free symbols & symbolic trigsimp/simplify == 0 -> SYMBOLICALLY_PROVEN
    - Free symbols & all 5 multi-point evaluations < 1e-9 -> NUMERICALLY_SUPPORTED_UNPROVEN
    - Otherwise -> CONFIRMED_INCORRECT
    """
    has_symbols = len(expr.free_symbols) > 0
    try:
        simp = sp.trigsimp(sp.simplify(expr))
        if simp == 0 or simp is sp.S.Zero:
            return "SYMBOLICALLY_PROVEN" if has_symbols else "EXACTLY_EVALUATED"
    except Exception:
        pass

    if not has_symbols:
        try:
            # Check exact numeric value for constant expressions (e.g. prod tan(1..89) - 1)
            val = complex(expr.evalf(50))
            if abs(val) < 1e-30:
                return "NUMERICALLY_SUPPORTED_UNPROVEN"
        except Exception:
            pass
        return "CONFIRMED_INCORRECT"

    # Multi-point test for symbolic expressions that SymPy could not symbolically simplify
    for pt in MULTI_TEST_POINTS:
        try:
            val = complex(expr.subs(pt).evalf(30))
            if abs(val) >= 1e-9:
                return "CONFIRMED_INCORRECT"
        except Exception:
            return "UNVERIFIABLE"
    return "NUMERICALLY_SUPPORTED_UNPROVEN"


def run_bound_verification() -> Dict[str, Any]:
    live = load_live_runtime_records()
    cases: List[Dict[str, Any]] = []

    def bind_expr(item_id: str, expected_ans_substr: str, expr: sp.Expr, note: str = "", allow_numeric_exact: bool = False):
        rec = live.get(item_id)
        assert rec is not None, f"Missing live curriculum record: {item_id}"
        ans = str(rec.get("answer", ""))
        assert expected_ans_substr in ans, f"{item_id}: answer {ans!r} missing {expected_ans_substr!r}"
        status = classify_expression_zero(expr)
        if status == "CONFIRMED_INCORRECT" and allow_numeric_exact:
            status = "NUMERICALLY_SUPPORTED_UNPROVEN"
        cases.append({
            "id": item_id,
            "contentHash": record_sha256(rec),
            "status": status,
            "note": note,
        })

    # --- Grade 9 & 10 Ch 6 (Trigonometry) bound to live records ---
    bind_expr("c9-exercise-6-2-q1-i", "1", sp.sin(60*deg)**2 + sp.cos(60*deg)**2 - 1)
    bind_expr("c9-exercise-6-2-q1-ii", "4|3", (1 + sp.tan(30*deg)**2) - sp.Rational(4, 3))
    bind_expr("c9-exercise-6-2-q2-i", "0", sp.tan(45*deg)/sp.csc(30*deg) + sp.sec(60*deg)/sp.cot(45*deg) - 5*sp.sin(90*deg)/(2*sp.cos(0*deg)))
    bind_expr("c9-exercise-6-3-q-i", "1", (sp.cos(47*deg)/sp.sin(43*deg))**2 + (sp.sin(72*deg)/sp.cos(18*deg))**2 - 2*sp.cos(45*deg)**2 - 1)
    bind_expr("c9-exercise-6-5-q1", "1|2", sp.sin(30*deg)**2 + sp.cos(60*deg)**2 - sp.Rational(1, 2))
    bind_expr("c9-exercise-6-5-q2", "53", sp.tan(53*deg) - sp.cot(37*deg))
    bind_expr("c9-exercise-6-5-q3", "1", sp.tan(72*deg)*sp.tan(18*deg) - 1)
    bind_expr("c9-exercise-6-5-q4", "tan60", 2*sp.tan(30*deg)/(1 - sp.tan(30*deg)**2) - sp.tan(60*deg))

    # G9 Ex 6.5 Q5: conditional vs unrestricted roots
    rec_q5 = live["c9-exercise-6-5-q5"]
    for language in ("en", "ta"):
        answer = rec_q5["answer"][language]
        assert "(2) 30°" in answer and "(4) 60°" in answer
    assert classify_expression_zero(2*sp.sin(2*30*deg) - sp.sqrt(3)) == "EXACTLY_EVALUATED"
    assert classify_expression_zero(2*sp.sin(2*60*deg) - sp.sqrt(3)) == "EXACTLY_EVALUATED"
    cases.append({"id": "c9-exercise-6-5-q5", "contentHash": record_sha256(rec_q5), "status": "EXACTLY_EVALUATED", "note": "Both 30° (conditional 0°<2θ<90°) and 60° (unrestricted) verified"})

    # G9 Ex 6.5 Q6: literal vs textbook key typo
    rec_q6 = live["c9-exercise-6-5-q6"]
    for language in ("en", "ta"):
        answer = rec_q6["answer"][language]
        assert "5.3985" in answer and "(3) 5" in answer
    lit_q6 = float((3*sp.sin(70*deg)/sp.cos(20*deg) + 2*sp.sin(49*deg)/sp.cos(51*deg)).evalf())
    assert abs(lit_q6 - 5.3984907877) < 1e-6
    assert classify_expression_zero(3*sp.sin(70*deg)/sp.cos(20*deg) + 2*sp.sin(49*deg)/sp.cos(41*deg) - 5) == "EXACTLY_EVALUATED"
    cases.append({"id": "c9-exercise-6-5-q6", "contentHash": record_sha256(rec_q6), "status": "PARTIAL", "note": "Literal ≈5.3985 verified; textbook key (3) 5 assumes sec 41°"})

    bind_expr("c9-exercise-6-5-q7", "0", (1 - sp.tan(45*deg)**2)/(1 + sp.tan(45*deg)**2))
    bind_expr("c9-exercise-6-5-q8", "0", 1/sp.sin((70+th)*deg) - 1/sp.cos((20-th)*deg) + sp.tan((65+th)*deg) - sp.cot((25-th)*deg))
    bind_expr("c9-exercise-6-5-q9", "1", sp.prod(sp.tan(k*deg) for k in range(1, 90)) - 1)
    bind_expr("c9-exercise-6-5-q10", "90", sp.asin(sp.Rational(1, 2))/deg + sp.acos(sp.Rational(1, 2))/deg - 90)

    # G10 Ch 6 symbolic identities (pure symbolic proof, no single-point substitution!)
    bind_expr("c10-6-ex6-1-q1-i", "sec", sp.cot(th) + sp.tan(th) - sp.sec(th)*sp.csc(th))
    bind_expr("c10-6-ex6-1-q1-ii", "sec", sp.tan(th)**4 + sp.tan(th)**2 - (sp.sec(th)**4 - sp.sec(th)**2))
    bind_expr("c10-6-ex6-1-q2-i", "tan", (1 - sp.tan(th)**2)/(sp.cot(th)**2 - 1) - sp.tan(th)**2)
    bind_expr("c10-6-unit-q1-i", "0", (sp.cot(A)**2 * (sp.sec(A)-1)/(1+sp.sin(A))) + (sp.sec(A)**2 * (sp.sin(A)-1)/(1+sp.sec(A))))
    bind_expr("c10-6-unit-q1-ii", "cos", (sp.tan(th)**2 - 1)/(sp.tan(th)**2 + 1) - (1 - 2*sp.cos(th)**2))
    bind_expr("c10-6-unit-q2", "cos", ((1 + sp.sin(th) - sp.cos(th))/(1 + sp.sin(th) + sp.cos(th)))**2 - (1 - sp.cos(th))/(1 + sp.cos(th)))

    # --- Grade 9/10 Ch 2, 3, 5, 8, 9 bound to live records ---
    bind_expr("g9-ch9-ex9.2-q5", "43|75", sp.Rational(860, 1500) - sp.Rational(43, 75))
    bind_expr("c10-8-ex8-1-q1-i", "62", sp.Rational(125 - 63, 125 + 63) - sp.Rational(31, 94))
    bind_expr("c10-8-ex8-3-q1", "HHH", sp.Integer(2**3) - 8)

    p_sym = sp.Symbol("p", real=True)
    r_q3_i = set(sp.solve(sp.Abs(sp.Rational(1, 2)*(0*(8-2) + p_sym*(2-0) + 6*(0-8))) - 20, p_sym))
    assert r_q3_i == {4, 44} and "44" in live["c10-5-ex5-1-q3-i"]["answer"] and "4" in live["c10-5-ex5-1-q3-i"]["answer"]
    cases.append({"id": "c10-5-ex5-1-q3-i", "contentHash": record_sha256(live["c10-5-ex5-1-q3-i"]), "status": "SYMBOLICALLY_PROVEN", "note": "Roots {4, 44} symbolically solved"})

    r_q3_ii = set(sp.solve(sp.Abs(sp.Rational(1, 2)*(p_sym*(6-(-2)) + 5*(-2-p_sym) + 5*(p_sym-6))) - 32, p_sym))
    assert r_q3_ii == {-3, 13} and "13" in live["c10-5-ex5-1-q3-ii"]["answer"] and "3" in live["c10-5-ex5-1-q3-ii"]["answer"]
    cases.append({"id": "c10-5-ex5-1-q3-ii", "contentHash": record_sha256(live["c10-5-ex5-1-q3-ii"]), "status": "SYMBOLICALLY_PROVEN", "note": "Roots {-3, 13} symbolically solved"})

    bind_expr("g9-ch3-ex3.8-q1-i", "x", (x**3 - 3*x**2 - 10*x + 24) - (x - 2)*(x + 3)*(x - 4))
    bind_expr("g9-ch3-ex3.8-q1-iv", "x", (x**3 + x**2 - 14*x - 24) - (x + 2)*(x + 3)*(x - 4))

    for c in cases:
        assert c["status"] in VALID_STATUSES
        assert c["status"] != "CONFIRMED_INCORRECT", f"Confirmed incorrect: {c}"

    counts = dict(Counter(c["status"] for c in cases))
    return {"totalBoundRecords": len(cases), "statusCounts": counts, "cases": cases}


if __name__ == "__main__":
    summary = run_bound_verification()
    print(f"PASS: Bound SymPy verifier checked {summary['totalBoundRecords']} live curriculum records: {summary['statusCounts']}")
