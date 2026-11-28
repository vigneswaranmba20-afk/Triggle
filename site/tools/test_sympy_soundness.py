#!/usr/bin/env python3
"""
Adversarial soundness tests challenging single-point substitution weaknesses
in symbolic identity verification.
"""
import sympy as sp
from verify_curriculum_sympy import classify_expression_zero, th, x

# 1. Single-point trap at th = 0.7: sin(th - 0.7) vanishes at th=0.7 but is NOT an identity!
assert classify_expression_zero(sp.sin(th - sp.Rational(7, 10))) == "CONFIRMED_INCORRECT"

# 2. Single-point trap at x = 1.3: (x - 1.3)*(x + 2) vanishes at x=1.3 but is NOT an identity!
assert classify_expression_zero((x - sp.Rational(13, 10)) * (x + 2)) == "CONFIRMED_INCORRECT"

# 3. Multi-point trap: polynomial vanishing at ALL 5 test points?
# Even if constructed, symbolic simplify != 0 -> must NEVER be SYMBOLICALLY_PROVEN!
from verify_curriculum_sympy import MULTI_TEST_POINTS
poly_trap = sp.Integer(1)
for pt in MULTI_TEST_POINTS:
    poly_trap *= (x - sp.nsimplify(pt[x]))
assert classify_expression_zero(poly_trap) != "SYMBOLICALLY_PROVEN"

# 4. True symbolic identity -> must be SYMBOLICALLY_PROVEN
assert classify_expression_zero(sp.sin(th)**2 + sp.cos(th)**2 - 1) == "SYMBOLICALLY_PROVEN"

# 5. Exact constant without free symbols -> must be EXACTLY_EVALUATED
assert classify_expression_zero(sp.sin(30*sp.pi/180) - sp.Rational(1, 2)) == "EXACTLY_EVALUATED"

print("PASS: All 5 adversarial single-point and multi-point soundness tests passed.")
