"""Independently evaluate the original bank and enforce bilingual data integrity."""

from collections import Counter
from itertools import combinations
from pathlib import Path
import re
import sys

import sympy as s

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build import content
from audit_spectrum import audit
from infinity import catalogue

x, y, h = s.symbols("x y h", real=True)
z_coord = s.Symbol("z", real=True)
rat = s.Rational


def values():
    """Exact answer derivations. The authored option IDs are used only after solving."""
    a, b = -2, rat(-3, 2)
    z = s.expand(s.I * (3 - 2 * s.I))
    f = (x - 1) ** 2
    g = x * y ** 2
    polynomial = s.Poly(x**4 - 2*x**3 + x - 4, x)
    signs = [s.sign(c) for c in polynomial.all_coeffs() if c]
    t, k = s.symbols("t k", real=True)
    omega = s.exp(2 * s.I * s.pi / 3)
    return {
        # --- Existing 44 V1.1 original MCQs ---
        "g12-ch1-determinant-area-signed-area": abs(s.Matrix([[-5, 0], [0, 1]]).det()) * 3,
        "g12-ch1-determinant-area-collinear-columns": s.Matrix([[2, -6], [-1, 3]]).det(),
        "g12-ch1-determinant-area-swap-columns": s.Matrix([[0, 1], [8, 0]]).det(),
        "g12-ch2-complex-rotation-quarter-turn": (s.re(z), s.im(z)),
        "g12-ch2-complex-rotation-polar-modulus": s.Abs(2*s.exp(s.I*s.pi/3)),
        "g12-ch2-complex-rotation-principal-argument-product": s.arg(s.exp(s.I*3*s.pi/4)*s.exp(s.I*s.pi/2)),
        "g12-ch3-polynomial-roots-touch-or-cross": next(root for root, m in s.roots((x-4)**2*(x+2)**3).items() if m % 2),
        "g12-ch3-vieta-transformations-root-sum-product": x*x - (-3)*x + (-10),
        "g12-ch3-polynomial-intersections-horizontal-line": len(s.solveset(x*x+16-9, x, domain=s.S.Reals)),
        "g12-ch3-higher-degree-equations-descartes-bound": sum(int(p != q) for p, q in zip(signs, signs[1:])),
        "g12-ch4-principal-inverse-branches-folded-angle": s.asin(s.sin(7*s.pi/6)),
        "g12-ch4-reciprocal-trig-inverses-secant-principal-angle": s.acos(1/s.Integer(-1)),
        "g12-ch4-inverse-trig-identities-complement-endpoint": s.asin(-1)+s.acos(-1),
        "g12-ch5-circle-tangent-normal-vertical-tangent": x-5,
        "g12-ch5-focus-and-directrix-directrix-distance": abs(3-(-12/4)),
        "g12-ch5-ellipse-hyperbola-parameters-ellipse-focal-distance": s.sqrt(49-24),
        "g12-ch6-vector-projection-signed-component": tuple(s.Matrix([0, 1]) * s.Matrix([2, -5]).dot(s.Matrix([0, 1]))),
        "g12-ch6-cross-and-triple-products-coplanar-three-vectors": abs(s.Matrix([[1,0,0], [0,1,0], [2,3,0]]).det()),
        "g12-ch6-lines-planes-and-reflection-line-parallel-disjoint": len(s.solveset(s.Integer(3), h, domain=s.S.Reals)),
        "g12-ch7-secant-to-tangent-tangent-slope": s.diff(x*x, x).subs(x, -2),
        "g12-ch7-secant-to-tangent-secant-exact": (b*b-a*a)/(b-a),
        "g12-ch7-secant-to-tangent-related-rates-square": s.diff((7+2*h)**2,h).subs(h,0),
        "g12-ch7-mean-value-theorem-matching-slope": s.solve(s.diff(x*x,x)-rat(36,6), x)[0],
        "g12-ch7-series-and-indeterminate-forms-leading-term": s.limit((1-s.cos(x))/x**2, x, 0),
        "g12-ch7-extrema-and-curve-sketching-closed-interval-endpoint": max([0,3,*s.solve(s.diff(f,x),x)],key=lambda a:f.subs(x,a)),
        "g12-ch8-differentials-and-linearization-square-differential": s.diff(x*x,x).subs(x,5)*rat(1,5),
        "g12-ch8-two-variable-limits-squeeze-all-paths": s.limit(abs(y), y, 0),
        "g12-ch8-partial-derivative-slices-hold-y-fixed": s.diff(g,x).subs({x:3,y:-2}),
        "g12-ch9-signed-area-and-definite-integral-zero-integral-positive-area": s.integrate(2*abs(x),(x,-2,2)),
        "g12-ch9-rectangles-to-integral-left-sum-decreasing": sum(2-k for k in range(2)),
        "g12-ch9-rectangles-to-integral-width-of-each-strip": rat(5-2,6),
        "g12-ch9-rectangles-to-integral-linear-bound-difference": sum(rat(k,2)*rat(1,2) for k in range(1,9))-sum(rat(k,2)*rat(1,2) for k in range(8)),
        "g12-ch9-improper-reduction-gamma-integrals-gamma-recurrence": s.integrate(x**4*s.exp(-x),(x,0,s.oo)),
        "g12-ch9-area-between-curves-and-volume-washers-constant-radii": s.pi*s.integrate(3**2-1,(x,0,2)),
        "g12-ch10-differential-equation-families-select-family-member": s.integrate(2*x,x)+5-s.integrate(2*x,x).subs(x,1),
        "g12-ch10-first-order-ode-methods-constant-solution": {y - r for r in s.solve(y*(y-3), y)},
        "g12-ch10-first-order-ode-methods-integrating-factor-exponent": s.integrate(4*x,x),
        "g12-ch11-random-variables-and-mass-cdf-includes-endpoint": sum(p for k,p in enumerate([rat(1,5),rat(1,2),rat(3,10)]) if k<=1),
        "g12-ch11-density-and-cumulative-probability-point-probability": s.Integral(4, (x,rat(1,8),rat(1,8))).doit(),
        "g12-ch11-expectation-and-variance-affine-variance": sum((3*k-5-1)**2 for k in [0,4])/s.Integer(2),
        "g12-ch11-bernoulli-and-binomial-two-successful-trials": s.binomial(4,2)*rat(1,2)**4,
        "g12-ch12-binary-operations-and-modular-arithmetic-inverse-modulo-seven": next(k for k in range(7) if (k+5)%7==0),
        "g12-ch12-truth-tables-and-equivalence-only-false-row": next((p,q) for p in range(2) for q in range(2) if not s.Implies(bool(p),bool(q))),
        "g12-ch12-truth-tables-and-equivalence-count-true-rows": sum(
            int(bool(p and s.Implies(bool(p),bool(q)))) for p in range(2) for q in range(2)
        ),
        # --- V1.2: 58 new MCQs closing all 34 concepts to >= 3 items ---
        "g12-ch3-polynomial-roots-surd-conjugate-pair": s.expand((2 + s.sqrt(3)) * (2 - s.sqrt(3))),
        "g12-ch3-polynomial-roots-discriminant-nonreal-count": len(s.solveset(2*x**2 - 4*x + 5, x, domain=s.S.Reals)),
        "g12-ch3-vieta-transformations-cubic-ap-middle-root": sorted(s.real_roots(x**3 - 12*x**2 + 44*x - 48))[1],
        "g12-ch3-vieta-transformations-cubic-gp-middle-root": sorted(s.real_roots(x**3 - 7*x**2 + 14*x - 8))[1],
        "g12-ch3-polynomial-intersections-line-circle-tangency-radius": [r for r in s.solve(s.discriminant(x**2 + 9 - k**2, x), k) if r > 0][0],
        "g12-ch3-polynomial-intersections-parabola-line-intersection-count": len(s.solveset(x**2 - (2*x - 1), x, domain=s.S.Reals)),
        "g12-ch3-higher-degree-equations-coefficient-sum-root": [r for r in s.real_roots(3*x**4 - 5*x**3 + 4*x - 2) if r.is_Integer][0],
        "g12-ch3-higher-degree-equations-odd-even-coefficient-sum": s.real_roots(2*x**3 + 3*x**2 + 2*x + 1)[0],
        "g12-ch4-principal-inverse-branches-arccos-negative-endpoint": s.acos(-s.sqrt(3)/2),
        "g12-ch4-principal-inverse-branches-arctan-negative-exact": s.atan(s.tan(3*s.pi/4)),
        "g12-ch4-reciprocal-trig-inverses-csc-negative-value": s.asin(rat(-1, 2)),
        "g12-ch4-reciprocal-trig-inverses-cot-negative-principal": s.pi - s.acot(1),
        "g12-ch4-inverse-trig-identities-arctan-sum-small-product": s.atan(s.expand_trig(s.tan(s.atan(rat(1, 2)) + s.atan(rat(1, 3))))),
        "g12-ch4-inverse-trig-identities-cos-of-arcsin": s.cos(s.asin(rat(3, 5))),
        "g12-ch5-circle-tangent-normal-circle-tangent-condition-c": [r for r in s.solve(k**2 - 16*(1 + rat(3, 4)**2), k) if r > 0][0],
        "g12-ch5-circle-tangent-normal-circle-radius-general-form": s.sqrt(3**2 + (-4)**2 - 0),
        "g12-ch5-focus-and-directrix-parabola-latus-rectum-length": 4 * s.Integer(4),
        "g12-ch5-focus-and-directrix-parabola-tangent-condition": s.solve(s.discriminant((2*x + k)**2 - 12*x, x), k)[0],
        "g12-ch5-ellipse-hyperbola-parameters-hyperbola-eccentricity": s.sqrt(9 + 16) / s.sqrt(9),
        "g12-ch5-ellipse-hyperbola-parameters-ellipse-tangent-condition": [r for r in s.solve(k**2 - (16*1**2 + 9), k) if r > 0][0],
        "g12-ch6-vector-projection-orthogonal-parameter": s.solve(s.Matrix([2, k, -1]).dot(s.Matrix([3, -2, 4])), k)[0],
        "g12-ch6-vector-projection-scalar-projection-value": s.Matrix([3, 4, 0]).dot(s.Matrix([4, 3, 0])) / s.Matrix([4, 3, 0]).norm(),
        "g12-ch6-cross-and-triple-products-parallelogram-area-cross": s.Matrix([2, 0, 0]).cross(s.Matrix([1, 3, 0])).norm(),
        "g12-ch6-cross-and-triple-products-tetrahedron-volume-triple": abs(s.Matrix([[3, 0, 0], [0, 4, 0], [0, 0, 5]]).det()) / s.Integer(6),
        "g12-ch6-lines-planes-and-reflection-parallel-planes-distance": abs(12 - 3) / s.Matrix([2, -1, 2]).norm(),
        "g12-ch6-lines-planes-and-reflection-line-plane-sine-angle": s.asin(abs(s.Matrix([1, 0, 1]).dot(s.Matrix([0, 0, 1]))) / (s.Matrix([1, 0, 1]).norm() * s.Matrix([0, 0, 1]).norm())),
        "g12-ch7-mean-value-theorem-rolle-stationary-point": s.solve(s.diff(x**2 - 6*x + 5, x), x)[0],
        "g12-ch7-mean-value-theorem-mvt-cubic-root": [r for r in s.solve(s.diff(x**3, x) - rat(27 - 0, 3 - 0), x) if 0 < r < 3][0],
        "g12-ch7-series-and-indeterminate-forms-lhopital-exp-limit": s.limit((s.exp(3*x) - 1) / x, x, 0),
        "g12-ch7-series-and-indeterminate-forms-maclaurin-cubic-coeff": s.series(s.exp(2*x), x, 0, 4).coeff(x, 2),
        "g12-ch7-extrema-and-curve-sketching-oblique-asymptote-intercept": s.quo(s.Poly(x**2 + 2*x + 5, x), s.Poly(x - 1, x)).eval(0),
        "g12-ch7-extrema-and-curve-sketching-inflection-point-cubic": s.solve(s.diff(x**3 - 6*x**2 + 9*x + 1, x, 2), x)[0],
        "g12-ch8-differentials-and-linearization-linearization-error-difference": ((3 + rat(1, 2))**2 - 3**2) - s.diff(x**2, x).subs(x, 3)*rat(1, 2),
        "g12-ch8-differentials-and-linearization-total-differential-product": (s.diff(x*y, x)*rat(1, 2) + s.diff(x*y, y)*rat(-1, 5)).subs({x: 4, y: 5}),
        "g12-ch8-two-variable-limits-path-limit-slope-two": s.limit((x*(2*x)) / (x**2 + (2*x)**2), x, 0),
        "g12-ch8-two-variable-limits-continuous-polynomial-limit": (x**2 - x*y + y**2).subs({x: 1, y: -2}),
        "g12-ch8-partial-derivative-slices-euler-homogeneous-degree": s.simplify((x*s.diff(x**4 + 3*x**2*y**2 - y**4, x) + y*s.diff(x**4 + 3*x**2*y**2 - y**4, y)) / (x**4 + 3*x**2*y**2 - y**4)),
        "g12-ch8-partial-derivative-slices-chain-rule-single-t": s.diff(t**2 + (2*t)**2, t).subs(t, 3),
        "g12-ch9-signed-area-and-definite-integral-odd-function-symmetric-integral": s.integrate(x**3, (x, -3, 3)),
        "g12-ch9-signed-area-and-definite-integral-ftc-quadratic-signed": s.integrate(x**2 - 2*x, (x, 0, 3)),
        "g12-ch9-improper-reduction-gamma-integrals-sine-reduction-i4": s.integrate(s.sin(x)**4, (x, 0, s.pi/2)),
        "g12-ch9-improper-reduction-gamma-integrals-improper-p-integral-value": s.integrate(1/x**3, (x, 1, s.oo)),
        "g12-ch9-area-between-curves-and-volume-horizontal-slice-area": s.integrate(4 - y**2, (y, -2, 2)),
        "g12-ch9-area-between-curves-and-volume-y-axis-disc-volume": s.pi * s.integrate(y, (y, 0, 4)),
        "g12-ch10-differential-equation-families-order-and-degree-pair": (s.Integer(2), s.Integer(3)),
        "g12-ch10-differential-equation-families-eliminate-one-constant": s.simplify(s.diff(s.exp(3*x), x) / s.exp(3*x)),
        "g12-ch10-first-order-ode-methods-newton-cooling-equilibrium": s.solve(-rat(1, 5)*(x - 25), x)[0],
        "g12-ch11-random-variables-and-mass-pmf-normalization-k": s.solve(k + 2*k + 3*k + 4*k - 1, k)[0],
        "g12-ch11-random-variables-and-mass-pmf-from-cdf-jump": rat(3, 4) - rat(1, 4),
        "g12-ch11-density-and-cumulative-probability-pdf-normalization-constant": s.solve(s.integrate(k*x, (x, 0, 2)) - 1, k)[0],
        "g12-ch11-density-and-cumulative-probability-cdf-piecewise-continuity": s.integrate(x, (x, 0, 1)) + s.integrate(2 - x, (x, 1, rat(3, 2))),
        "g12-ch11-expectation-and-variance-discrete-expected-value": 1*rat(1, 2) + 2*rat(1, 4) + 4*rat(1, 4),
        "g12-ch11-expectation-and-variance-variance-from-moments": s.sqrt(13 - 3**2),
        "g12-ch11-bernoulli-and-binomial-binomial-mean-variance-ratio": 20 * rat(1, 4) * rat(3, 4),
        "g12-ch11-bernoulli-and-binomial-binomial-at-least-one": 1 - rat(2, 3)**3,
        "g12-ch12-binary-operations-and-modular-arithmetic-mod-seven-mult-inverse": next(m for m in range(1, 7) if (3*m) % 7 == 1),
        "g12-ch12-binary-operations-and-modular-arithmetic-cayley-identity-formula": s.solve((x + k - 4) - x, k)[0],
        "g12-ch12-truth-tables-and-equivalence-biconditional-true-rows": sum(int(bool(p) == bool(q)) for p in range(2) for q in range(2)),
        # --- SOCRATES XII: 2025 objective bridge checkpoints ---
        "g12-ch5-ellipse-hyperbola-parameters-ellipse-normal-at-vertex":
            s.diff(x**2/9 + y**2/4, y).subs(y, 2) * x - s.diff(x**2/9 + y**2/4, x).subs(x, 0) * (y - 2),
        "g12-ch6-vector-projection-signed-work": s.Matrix([2, 5, 0]).dot(s.Matrix([3, -2, 0])),
        "g12-ch6-lines-planes-and-reflection-parametric-plane-to-cartesian":
            s.Matrix([1, 0, 1]).cross(s.Matrix([0, 1, 1])).dot(s.Matrix([1 - x, 2 - y, -z_coord])),
        # --- V1.2: 41 new scoped MCQs covering all 19 existing Ch 1 & Ch 2 routes ---
        "g12-lab-0-cofactor-sign": s.Matrix([[2, 5], [3, 7]]).cofactor(0, 1),
        "g12-lab-0-adjoint-det-order3": s.Integer(4)**(3 - 1),
        "g12-lab-1-singular-threshold": s.solve(s.Matrix([[k, 6], [2, 3]]).det(), k)[0],
        "g12-lab-1-inverse-determinant": rat(1, 5),
        "g12-lab-2-inverse-of-product-det": rat(1, 2 * 3),
        "g12-lab-2-diagonal-product-entry": (s.Matrix([[2, 0], [0, 3]]) * s.Matrix([[1, 4], [0, 5]]))[0, 1],
        "g12-lab-3-orthogonal-det-square": s.Matrix([[s.cos(x), -s.sin(x)], [s.sin(x), s.cos(x)]]).det()**2,
        "g12-lab-3-rotation-matrix-trace": s.Matrix([[s.cos(s.pi/3), -s.sin(s.pi/3)], [s.sin(s.pi/3), s.cos(s.pi/3)]]).trace(),
        "g12-lab-4-cipher-decode-det": s.Matrix([[2, 1], [3, 2]]).inv().det(),
        "g12-lab-4-cipher-recover-x": (s.Matrix([[2, 1], [3, 2]]).inv() * s.Matrix([5, 8]))[0],
        "g12-lab-5-row-op-det-invariance": s.Matrix([[1, 0], [5, 1]]).det() * 7,
        "g12-lab-5-row-scale-factor": 2**2 * 3,
        "g12-lab-6-echelon-rank-count": s.Matrix([[1, 2, 3], [0, 4, 5], [0, 0, 0]]).rank(),
        "g12-lab-6-proportional-rows-rank": s.Matrix([[1, 2, 3], [2, 4, 6], [-3, -6, -9]]).rank(),
        "g12-lab-7-cramer-solve-x": s.Matrix([[5, 1], [1, -1]]).det(),
        "g12-lab-7-rouche-capelli-inconsistent": s.Matrix([[1, 1, 2], [2, 2, 7]]).rank() - s.Matrix([[1, 1], [2, 2]]).rank(),
        "g12-lab-7-free-parameters-count": s.Integer(3 - 2),
        "g12-lab-8-homogeneous-nontrivial-k": s.solve(s.Matrix([[2, k], [4, 6]]).det(), k)[0],
        "g12-lab-8-parameter-consistent-b": s.solve(k - 2*3, k)[0],
        "g12-lab-9-entry-index-read": s.Matrix([[4, 9, 1], [7, -2, 6]])[1, 2],
        "g12-lab-9-transpose-entry-swap": s.Matrix([[4, 9, 1], [7, -2, 6]]).T[2, 0],
        "g12-complex-lab-0-power-of-i-mod4": s.I**42,
        "g12-complex-lab-0-four-consecutive-powers": s.I**5 + s.I**6 + s.I**7 + s.I**8,
        "g12-complex-lab-1-argand-sum-real-part": s.re((3 - 4*s.I) + (-1 + 6*s.I)),
        "g12-complex-lab-1-argand-distance-two-points": s.Abs((4 - 2*s.I) - (1 + 2*s.I)),
        "g12-complex-lab-2-reciprocal-real-part": s.re(1 / (3 + 4*s.I)),
        "g12-complex-lab-2-product-imaginary-part": s.im((2 + s.I) * (1 - 3*s.I)),
        "g12-complex-lab-3-conjugate-sum-identity": s.simplify((5 - 2*s.I) + s.conjugate(5 - 2*s.I)),
        "g12-complex-lab-3-conjugate-product-norm": s.simplify((2 - 5*s.I) * s.conjugate(2 - 5*s.I)),
        "g12-complex-lab-4-triangle-upper-bound": s.Integer(4 + 7),
        "g12-complex-lab-4-triangle-lower-bound": abs(s.Integer(6 - 2)),
        "g12-complex-lab-5-circle-locus-radius": s.Integer(5),
        "g12-complex-lab-5-perp-bisector-equation": s.Poly(s.expand((x - 2)**2 + y**2 - ((x + 4)**2 + y**2)), x, y).monic().as_expr(),
        "g12-complex-lab-5-scaled-circle-radius": rat(8, 2),
        "g12-complex-lab-6-principal-arg-q2": s.arg(-1 + s.I),
        "g12-complex-lab-6-principal-arg-neg-real": s.arg(s.Integer(-5)),
        "g12-complex-lab-7-quotient-modulus": rat(12, 3),
        "g12-complex-lab-7-quotient-argument": s.arg(s.exp(s.I*5*s.pi/6) / s.exp(s.I*s.pi/3)),
        "g12-complex-lab-8-demoivre-power-value": s.simplify((s.cos(s.pi/6) + s.I*s.sin(s.pi/6))**6),
        "g12-complex-lab-8-cube-roots-unity-sum": s.expand_complex(1 + omega + omega**2),
        "g12-complex-lab-8-nth-roots-angle-step": 2 * s.pi / 6,
    }


def comparable(tex):
    if tex in (r"\text{DNE}", r"\nexists"):
        return None
    if tex in ("i", "-i"):
        return s.I if tex == "i" else -s.I
    if tex.startswith("y=") and "x" in tex:
        return s.sympify(tex[2:], locals={"x": x, "y": y})
    tex = re.sub(r"\\sqrt\{([0-9]+)\}", r"sqrt(\1)", tex)
    tex = re.sub(r"\\(?:dfrac|tfrac|frac)(\{[^{}]+\}|[0-9])(\{[^{}]+\}|[0-9])",
                 lambda m: "(" + m[1].strip("{}") + "/" + m[2].strip("{}") + ")", tex)
    tex = re.sub(r"(?<=\d)\\pi", "*pi", tex).replace(r"\pi", "pi").replace(r"\infty", "oo").replace("^", "**")
    tex = re.sub(r"(?<=\d)([xyz])", r"*\1", tex)
    assert re.fullmatch(r"[0-9xyz=+*/(),.\-\s]+|[0-9=+*/(),.\-\s]*(?:pi|sqrt|oo)[0-9=+*/(),.\-\s]*", tex), tex
    if "=" in tex:
        left, right = tex.split("=")
        coordinates = {"x": x, "y": y, "z": z_coord}
        difference = s.sympify(left, locals=coordinates) - s.sympify(right, locals=coordinates)
        poly = s.Poly(difference, x, y, z_coord)
        return poly.monic().as_expr()
    return s.sympify(tex, locals={"x": x, "y": y}, rational=True)


def equivalent(value, expected):
    if value is None or expected is None:
        return value is expected
    if isinstance(expected, set):
        return any(equivalent(value, entry) for entry in expected)
    if isinstance(value, tuple) or isinstance(expected, tuple):
        return isinstance(value, tuple) and isinstance(expected, tuple) and value == expected
    if s.oo in (value, expected):
        return value == expected
    return s.simplify(value - expected) == 0


def localized(value):
    assert set(value) == {"en", "ta"}, value
    assert value["en"] and re.search("[\u0b80-\u0bff]", value["ta"]), value
    tokens = [Counter(re.findall(r"«([^»]+)»", value[lang])) for lang in ("en", "ta")]
    assert tokens[0] == tokens[1], value


def check_shared_latex(tex, ctx):
    assert not re.search(r"(?<![A-Za-z0-9\\])\d+/\d+", tex), f"Slash fraction in {ctx}: {tex}"
    assert not re.search(r"\\text\{[^}]*[A-Za-z]{2,}[^}]*\}", tex), f"English prose in shared LaTeX {ctx}: {tex}"


def validate():
    data = catalogue()
    lessons = {record["id"]: record for record in data["lessons"]}
    legacy = {record["id"]: record for record in data["legacyConcepts"]}
    all_concepts = {**lessons, **legacy}
    original = {record["id"]: record for record in data["items"]}
    assert len(lessons) == len(data["lessons"]) == 34
    assert len(legacy) == len(data["legacyConcepts"]) == 19
    assert len(original) == len(data["items"])
    expected = values()
    assert original.keys() == expected.keys(), original.keys() ^ expected.keys()
    rows = content()
    exercises = {row["exercise"]: row["chapter"] for row in rows}
    counts_by_concept = Counter(entry["concept"] for entry in original.values())
    for lid in lessons:
        assert counts_by_concept[lid] >= 3, f"Concept {lid} has only {counts_by_concept[lid]} original MCQs (need >= 3)"
    for rid in legacy:
        minimum = 3 if rid in {"lab-7", "complex-lab-5", "complex-lab-8"} else 2
        assert counts_by_concept[rid] >= minimum, f"Legacy route {rid} has only {counts_by_concept[rid]} MCQs (need >= {minimum})"
    for lesson in lessons.values():
        assert exercises[lesson["exercise"]] == lesson["chapter"]
        assert lesson["rules"] and lesson["sections"]
        for rule in lesson["rules"]:
            check_shared_latex(rule, lesson["id"])
        for field in ("title", "intuition", "reasoning", "application", "caution"):
            localized(lesson[field])
    # The discriminant test assumes a genuine quadratic. Substituting an
    # asymptote of the horizontal hyperbola gives the contradiction 0 = 1.
    a, b = s.symbols("a b", positive=True)
    slope, intercept = s.symbols("m c", real=True)
    intersection = x**2/a**2 - (slope*x + intercept)**2/b**2 - 1
    expected_discriminant = 4*(-a**2*slope**2 + b**2 + intercept**2)/(a**2*b**2)
    assert s.simplify(s.discriminant(intersection, x) - expected_discriminant) == 0
    for asymptote in (-b/a, b/a):
        assert intersection.subs({slope: asymptote, intercept: 0}) == -1
    assert r"c^2=a^2m^2-b^2,\qquad a^2m^2>b^2" in lessons["g12-ch5-ellipse-hyperbola-parameters"]["rules"]

    # A line parallel to the plane makes zero angle with the plane and a
    # right angle with its normal. The full plane family includes both planes.
    line, normal = s.Matrix([1, 0, 0]), s.Matrix([0, 0, 1])
    assert line.dot(normal) == s.cos(s.pi/2) == s.sin(0)
    alpha, beta = s.symbols("alpha beta")
    family = alpha*(x - 2) + beta*(y + 1)
    assert family.subs({alpha: 0, beta: 1}) == y + 1
    assert family.subs({alpha: 1, beta: 0}) == x - 2
    assert r"\alpha(\mathbf r\cdot\mathbf n_1-d_1)+\beta(\mathbf r\cdot\mathbf n_2-d_2)=0" in lessons["g12-ch6-lines-planes-and-reflection"]["rules"]

    # A particular step can be exact even for a nonlinear function.
    cubic = x**3
    error = s.factor(cubic.subs(x, 1+h) - cubic.subs(x, 1) - s.diff(cubic,x).subs(x, 1)*h)
    assert error == h**2*(h+3)
    assert error.subs(h,-3) == 0
    assert error.subs(h,1) != 0
    left, right = -x**2, x**2  # The two halves of x|x|.
    assert left.subs(x, 0) == right.subs(x, 0)
    assert s.diff(left, x, 2) == -2
    assert s.diff(right, x, 2) == 2

    for question_id, entry in original.items():
        assert entry["concept"] in all_concepts, question_id
        assert all_concepts[entry["concept"]]["chapter"] == entry["chapter"], question_id
        for field in ("stem", "hint", "solution"):
            localized(entry[field])
        assert entry["difficulty"] in {"foundation", "standard", "challenge"}
        options = entry["options"]
        assert len(options) == len({option["id"] for option in options}) == 4
        for option in options:
            check_shared_latex(option["math"], f"{question_id}/{option['id']}")
            localized(option["feedback"])
        choices = [(option["id"], comparable(option["math"])) for option in options]
        assert not any(equivalent(a, b) for (_, a), (_, b) in combinations(choices, 2)), question_id
        matches = [option_id for option_id, value in choices if equivalent(value, expected[question_id])]
        assert matches == [entry["correct"]], (question_id, matches, entry["correct"])
    # Validate additive textbook MCQ metadata covers all 250 canonical textbook MCQs & 53 concept checks
    from infinity import textbook_holds
    from infinity.textbook_mcq_meta import build_textbook_meta, concept_checks

    checks = concept_checks()
    assert checks.keys() == all_concepts.keys(), checks.keys() ^ all_concepts.keys()
    for cid, chk in checks.items():
        localized(chk)
    tb_rows = [row for row in rows if "options" in row]
    holds = textbook_holds(rows)
    assert holds["g12-ch2-ex2.9-q3"] == "site/data/textbook-fidelity/g12-ch2-ex2-9-2025.json"
    tb_meta = build_textbook_meta(rows, holds)
    assert len(tb_rows) == 250 and len(tb_meta) == 250, (len(tb_rows), len(tb_meta))
    for row in tb_rows:
        qid = row["id"]
        assert qid in tb_meta, qid
        meta = tb_meta[qid]
        assert meta["concept"] in all_concepts, (qid, meta["concept"])
        assert all_concepts[meta["concept"]]["chapter"] == row["chapter"], (qid, meta["concept"])
        assert meta["difficulty"] in {"foundation", "standard", "challenge"}, qid
        localized(meta["hint"])
    print(
        f"PASS {len(lessons)} bilingual lessons, {len(legacy)} legacy routes, "
        f"{len(original)} original MCQs ({4*len(original)} independently evaluated displayed options), "
        f"{len(checks)} concept checks, and {len(tb_meta)} textbook MCQ metadata records."
    )


if __name__ == "__main__":
    validate()
    report = audit()
    print(f"PASS Spectrum question coverage, cross-bank difficulty parity and {len(report['review'])} recorded holds.")
