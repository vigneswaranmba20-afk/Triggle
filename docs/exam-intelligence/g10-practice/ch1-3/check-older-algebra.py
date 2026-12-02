"""Independent exact algebra and printed-domain checks for the May 2022/March 2023 papers."""
import json
from pathlib import Path

import sympy as s

root = Path(__file__).resolve().parents[4]
published = json.loads((root / "site/exam-papers/intelligence.json").read_text())["solutions"]
x, y, z, p, q, a, d, n = s.symbols("x y z p q a d n", real=True)
Q = s.Rational

# 2022 Q19 and Q28. Derive the original exclusions before simplifying.
assert s.solve(8*p**2 + 13*p + 5, p) == [-1, -Q(5, 8)]
f, g = x/(x+y), y/(x+y)
assert s.factor(f*f - g*g) == (x-y)/(x+y)
assert s.cancel(1/(f*f - g*g) - (x+y)/(x-y)) == 0
assert s.solve(x+y, x) == [-y] and s.solve(x-y, x) == [y]

# 2022 Q31. The specified denominator term is nonzero, hence d is nonzero.
term = lambda k: a + (k-1)*d
assert s.solve(9*term(6) - 7*term(8), a) == [2*d]
assert s.cancel((term(9)/term(13)).subs(a,2*d)) == Q(5,7)

# 2022 Q32. Comparison of all five coefficients includes the two asked for.
assert s.Poly((6*x*x-5*x+3)**2, x).all_coeffs() == [36,-60,61,-30,9]

# 2022 Q33. Test the general factorization, repeated-root cases, the linear
# equations left on the two coordinate axes and the zero polynomial.
quadratic = p*q*x**2 - (p+q)**2*x + (p+q)**2
assert s.expand(quadratic - (p*x-p-q)*(q*x-p-q)) == 0
for root_value in [(p+q)/p, (p+q)/q]:
    assert s.cancel(quadratic.subs(x, root_value)) == 0
assert s.expand(quadratic.subs(q,p)-p*p*(x-2)**2) == 0
assert s.expand(quadratic.subs(q,-p)+p*p*x*x) == 0
for param, other in [(p,q), (q,p)]:
    assert s.expand(quadratic.subs(param,0) - other**2*(1-x)) == 0
assert quadratic.subs({p:0,q:0}) == 0

# 2022 Q34. Construct and order BOTH sets of roots to meet the unsquared sign.
assert s.solve(a*a-4*7*2-169, a) == [-15,15]
for coef in [-15,15]:
    roots = sorted(s.solve(7*x*x+coef*x+2,x), reverse=True)
    assert roots[1] - roots[0] == -Q(13,7)

# 2023 Q5 and Q18. Identify factors excluded by the actual division.
assert s.cancel((3*y-3)/y / ((7*y-7)/(3*y*y))) == 9*y/7
assert set(s.solve(y*(7*y-7), y)) == {0,1}
assert s.cancel((x+2)/(4*y) / ((x*x-x-6)/(12*y*y))) == 3*y/(x-3)
assert s.solve(x*x-x-6,x) == [-2,3] and s.solve(12*y*y,y) == [0]

# 2023 Q17/19. Back-substitution tests a geometric progression and rational roots.
assert s.solve((x+12)**2-(x+6)*(x+15),x) == [-18]
assert [(-18+k) for k in [6,12,15]] == [-12,-6,-3]
assert s.solve(2*x*x-x-1,x) == [-Q(1,2),1]

# 2023 Q28. The paper leaves bases unrestricted. One is a valid positive
# integer base. Using it yields another solution independent of prime factorization.
assert s.factorint(315000) == {2:3,3:2,5:4,7:1}
assert 3**2 * 7 * 5**4 * 2**3 == 315000
assert 1**2 * 315000 * 1**4 * 1**3 == 315000

# 2023 Q31–33. Verify the series by its initial value and first difference,
# solve the three simultaneous constraints, and perform both matrix products.
series = 5*(10**(n+1)-10-9*n)/81
assert series.subs(n,0) == 0
assert s.simplify(series-series.subs(n,n-1)-5*(10**n-1)/9) == 0
common = [x+20,3*y/2+10,2*z+5,110-y-z]
assert s.linsolve([common[0]-e for e in common[1:]], (x,y,z)) == {(35,30,25)}
A=s.Matrix([[5,2,9],[1,2,8]])
B=s.Matrix([[1,7],[1,2],[5,-1]])
assert (A*B).T == B.T*A.T == s.Matrix([[52,43],[30,3]])

# Tie the checked results and exceptional cases to what students can reveal.
expected = {
    "2022-q19": ("−5/8", "−1"), "2022-q28": ("x ≠ y","x ≠ −y"),
    "2022-q31": ("5:7",), "2022-q32": ("m = 30","n = 9"),
    "2022-q33": ("(p+q)/p","(p+q)/q","x=1","any real x"),
    "2022-q34": ("±15",), "2023-q05": ("9y/7","0 and 1"),
    "2023-q17": ("−18",), "2023-q18": ("y ≠ 0","x ≠ −2, 3"),
    "2023-q19": ("distinct real, rational roots",),
    "2023-q28": ("(3, 7, 5, 2)","not unique"), "2023-q31": ("10ⁿ⁺¹−10−9n",),
    "2023-q32": ("(35,30,25)",), "2023-q33": ("[[52,43],[30,3]]",),
}
for slug, expressions in expected.items():
    sol = published["tn-g10-" + slug]
    rendered = " ".join([sol["answer"].get("fallback",sol["answer"].get("en",""))] +
                        [step["text"]["en"] for step in sol["steps"]])
    for expr in expressions:
        assert expr in rendered, (slug,expr)
print(f"Verified {len(expected)} published algebra solutions, including degenerate cases and original domains.")
