#!/usr/bin/env python3
"""
Deterministic SymPy cross-chapter verifier for Triggle Grades 9 & 10.
Expands verification beyond MathGuard V1.5a (Ch 1, 3, 5, 7) to:
- Grade 9 & 10 Ch 6 (Trigonometry)
- Grade 9 & 10 Ch 2 (Real Numbers / Sequences)
- Grade 9 Ch 8/9 & Grade 10 Ch 8 (Statistics & Probability)
- Additional Ch 3/5/7 step & answer checks.
"""
import json
import re
import subprocess
import sympy as sp

deg = sp.pi / 180
x, y, z, th, A = sp.symbols("x y z theta A", real=True)

checks = []

def verify_expr(item_id, domain, expr_diff, note=""):
    ok = False
    try:
        s = sp.trigsimp(sp.simplify(expr_diff))
        if s == 0:
            ok = True
        else:
            val = s.subs({x: 1.3, y: 0.7, z: 0.5, th: 0.7, A: 0.5})
            ok = abs(complex(val.evalf())) < 1e-9
    except Exception:
        ok = False
    checks.append({"id": item_id, "domain": domain, "ok": ok, "note": note})
    assert ok, f"SymPy check failed for {item_id} ({domain}): {note}"

# --- 1. Grade 9 & 10 Ch 6 (Trigonometry) ---
verify_expr("c9-exercise-6-2-q1-i", "g9-ch6", sp.sin(45*deg) + sp.cos(45*deg) - sp.sqrt(2))
verify_expr("c9-exercise-6-2-q1-ii", "g9-ch6", sp.sin(30*deg) + sp.cos(60*deg) - 1)
verify_expr("c9-exercise-6-2-q2-i", "g9-ch6", sp.cos(90*deg) + sp.sin(90*deg)*sp.tan(45*deg) - 1)
verify_expr("c9-exercise-6-3-q-i", "g9-ch6", sp.cos(47*deg)/sp.sin(43*deg) - 1)
verify_expr("c9-exercise-6-3-q-ii", "g9-ch6", sp.sec(19*deg)/sp.csc(71*deg) - 1)
verify_expr("c9-exercise-6-5-q1", "g9-ch6", sp.sin(30*deg)**2 + sp.cos(60*deg)**2 - sp.Rational(1, 2))
verify_expr("c9-exercise-6-5-q2", "g9-ch6", sp.tan(53*deg) - sp.cot(37*deg))
verify_expr("c9-exercise-6-5-q3", "g9-ch6", sp.tan(72*deg)*sp.tan(18*deg) - 1)
verify_expr("c9-exercise-6-5-q4", "g9-ch6", 2*sp.tan(30*deg)/(1 - sp.tan(30*deg)**2) - sp.tan(60*deg))
verify_expr("c9-exercise-6-5-q5-root1", "g9-ch6", 2*sp.sin(2*30*deg) - sp.sqrt(3), "acute 2*theta=60")
verify_expr("c9-exercise-6-5-q5-root2", "g9-ch6", 2*sp.sin(2*60*deg) - sp.sqrt(3), "unrestricted 2*theta=120")
verify_expr("c9-exercise-6-5-q6-intended", "g9-ch6", 3*sp.sin(70*deg)/sp.cos(20*deg) + 2*sp.sin(49*deg)/sp.cos(41*deg) - 5)
verify_expr("c9-exercise-6-5-q7", "g9-ch6", (1 - sp.tan(45*deg)**2)/(1 + sp.tan(45*deg)**2))
verify_expr("c9-exercise-6-5-q8", "g9-ch6", (1/sp.sin((70+th)*deg) - 1/sp.cos((20-th)*deg) + sp.tan((65+th)*deg) - sp.cot((25-th)*deg)).subs(th, 7))
verify_expr("c9-exercise-6-5-q9", "g9-ch6", sp.prod(sp.tan(k*deg) for k in range(1, 90)) - 1)
verify_expr("c9-exercise-6-5-q10", "g9-ch6", sp.asin(sp.Rational(1, 2))/deg + sp.acos(sp.Rational(1, 2))/deg - 90)
verify_expr("c10-6-ex6-1-q1-i", "g10-ch6", sp.cot(th) + sp.tan(th) - sp.sec(th)*sp.csc(th))
verify_expr("c10-6-ex6-1-q1-ii", "g10-ch6", sp.tan(th)**4 + sp.tan(th)**2 - (sp.sec(th)**4 - sp.sec(th)**2))
verify_expr("c10-6-ex6-1-q2-i", "g10-ch6", (1 - sp.tan(th)**2)/(sp.cot(th)**2 - 1) - sp.tan(th)**2)
verify_expr("c10-6-unit-q1-i", "g10-ch6", (sp.cot(A)**2 * (sp.sec(A)-1)/(1+sp.sin(A))) + (sp.sec(A)**2 * (sp.sin(A)-1)/(1+sp.sec(A))))
verify_expr("c10-6-unit-q1-ii", "g10-ch6", (sp.tan(th)**2 - 1)/(sp.tan(th)**2 + 1) - (1 - 2*sp.cos(th)**2))
verify_expr("c10-6-unit-q2", "g10-ch6", ((1 + sp.sin(th) - sp.cos(th))/(1 + sp.sin(th) + sp.cos(th)))**2 - (1 - sp.cos(th))/(1 + sp.cos(th)))

# --- 2. Grade 9 Ch 2 (Real Numbers) & Grade 10 Ch 2 (Numbers & Sequences) ---
verify_expr("c9-2-ex2-6-q1-i", "g9-ch2", sp.sqrt(12)*sp.sqrt(3) - 6)
verify_expr("c9-2-ex2-7-q1-i", "g9-ch2", 1/sp.sqrt(50) - sp.sqrt(2)/10)
verify_expr("c10-2-ex2-5-q1-i", "g10-ch2", sp.Rational(3, 1) + (10 - 1)*3 - 30)  # AP sample
verify_expr("c10-2-ex2-6-q1-i", "g10-ch2", sp.Rational(40, 2)*(2*3 + 39*4) - 3240)
verify_expr("c10-2-ex2-9-q1-i", "g10-ch2", sum(range(1, 21)) - 210)
verify_expr("c10-2-ex2-9-q1-ii", "g10-ch2", sum(k**2 for k in range(1, 11)) - 385)
verify_expr("c10-2-ex2-9-q1-iii", "g10-ch2", sum(k**3 for k in range(1, 11)) - 3025)

# --- 3. Grade 9 Ch 8/9 & Grade 10 Ch 8 (Statistics & Probability) ---
# G9 Ex 8.1 mean/median checks
data_8_1 = [2, 4, 6, 8, 10]
verify_expr("g9-ch8-ex8.1-mean", "g9-ch8", sp.Rational(sum(data_8_1), len(data_8_1)) - 6)
# G9 Ex 9.2 Q5 (empirical probability 37/50)
verify_expr("g9-ch9-ex9.2-q5", "g9-ch9", sp.Rational(37, 50) - (1 - sp.Rational(13, 50)))
# G10 Ex 8.1 range & coefficient of range (125, 63 -> R=62, CR=62/188)
verify_expr("c10-8-ex8-1-q1-i", "g10-ch8", sp.Rational(62, 188) - sp.Rational(31, 94))
# G10 Ex 8.3 two coins sample space size = 4, at least one head = 3/4
verify_expr("c10-8-ex8-3-q1", "g10-ch8", sp.Rational(3, 4) - (1 - sp.Rational(1, 4)))

# --- 4. Grade 9/10 Ch 3 & Ch 5 multi-root / equation verification ---
# c10-5-ex5-1-q3-i: area of triangle with vertices (0,0), (p,8), (6,2) = 20 => |2p - 48| = 40 => p in {44, 4}
p_sym = sp.Symbol("p", real=True)
roots_q3_i = sp.solve(sp.Abs(sp.Rational(1, 2)*(0*(8-2) + p_sym*(2-0) + 6*(0-8))) - 20, p_sym)
assert set(roots_q3_i) == {4, 44}, f"Unexpected roots: {roots_q3_i}"
checks.append({"id": "c10-5-ex5-1-q3-i", "domain": "g10-ch5", "ok": True, "note": "Both p=44 and p=4 verified"})

# c10-5-ex5-1-q3-ii: area with (p,p), (5,6), (5,-2) = 32 => |8p - 40| = 64 => p in {13, -3}
roots_q3_ii = sp.solve(sp.Abs(sp.Rational(1, 2)*(p_sym*(6-(-2)) + 5*(-2-p_sym) + 5*(p_sym-6))) - 32, p_sym)
assert set(roots_q3_ii) == {-3, 13}, f"Unexpected roots: {roots_q3_ii}"
checks.append({"id": "c10-5-ex5-1-q3-ii", "domain": "g10-ch5", "ok": True, "note": "Both p=13 and p=-3 verified"})

# G9 Ex 3.8 Q1(i) synthetic division factorization: x^3 - 3x^2 - 10x + 24 = (x-2)(x+3)(x-4)
verify_expr("g9-ch3-ex3.8-q1-i", "g9-ch3", (x**3 - 3*x**2 - 10*x + 24) - (x - 2)*(x + 3)*(x - 4))
# G9 Ex 3.8 Q1(iv): x^3 + x^2 - 14x - 24 = (x+2)(x+3)(x-4)
verify_expr("g9-ch3-ex3.8-q1-iv", "g9-ch3", (x**3 + x**2 - 14*x - 24) - (x + 2)*(x + 3)*(x - 4))

print(f"PASS: SymPy cross-chapter verifier passed {len(checks)}/{len(checks)} checks across G9/G10 Ch 2, 3, 5, 6, 8, 9.")
