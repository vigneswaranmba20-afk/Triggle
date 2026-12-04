"""Independently evaluate the original bank and enforce bilingual data integrity."""

from collections import Counter
from itertools import combinations
from pathlib import Path
import re
import sys

import sympy as s

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build import content
from infinity import catalogue

x, y, h = s.symbols("x y h", real=True)
rat = s.Rational


def values():
    """Exact answer derivations. The authored option IDs are used only after solving."""
    a, b = -2, rat(-3, 2)
    z = s.expand(s.I * (3 - 2 * s.I))
    f = (x - 1) ** 2
    g = x * y ** 2
    polynomial = s.Poly(x**4 - 2*x**3 + x - 4, x)
    signs = [s.sign(c) for c in polynomial.all_coeffs() if c]
    return {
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
        "g12-ch10-first-order-ode-methods-constant-solution": {r for r in s.solve(y*(y-3),y)},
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
    }


def comparable(tex):
    if tex == r"\text{DNE}":
        return None
    if tex.startswith("y="):
        return s.sympify(tex[2:], locals={"x":x, "y":y})
    tex = re.sub(r"\\(?:dfrac|tfrac|frac)(\{[^{}]+\}|[0-9])(\{[^{}]+\}|[0-9])",
                 lambda m: "(" + m[1].strip("{}") + "/" + m[2].strip("{}") + ")", tex)
    tex = re.sub(r"\\sqrt\{([0-9]+)\}", r"sqrt(\1)", tex)
    tex = re.sub(r"(?<=\d)\\pi", "*pi", tex).replace(r"\pi","pi").replace(r"\infty","oo").replace("^","**")
    tex = re.sub(r"(?<=\d)([xy])", r"*\1", tex)
    assert re.fullmatch(r"[0-9xy=+*/(),.\-\s]+|[0-9=+*/(),.\-\s]*(?:pi|sqrt|oo)[0-9=+*/(),.\-\s]*", tex), tex
    if "=" in tex:
        left, right = tex.split("=")
        poly = s.Poly(s.sympify(left, locals={"x":x,"y":y})-s.sympify(right, locals={"x":x,"y":y}), x,y)
        return poly.monic().as_expr()
    return s.sympify(tex, locals={"x":x,"y":y}, rational=True)


def equivalent(value, expected):
    if value is None or expected is None:
        return value is expected
    if isinstance(expected, set):
        return any(equivalent(value, entry) for entry in expected)
    if isinstance(value, tuple) or isinstance(expected, tuple):
        return isinstance(value, tuple) and isinstance(expected, tuple) and value == expected
    if s.oo in (value,expected):
        return value == expected
    return s.simplify(value-expected) == 0


def localized(value):
    assert set(value) == {"en","ta"}, value
    assert value["en"] and re.search("[\u0b80-\u0bff]", value["ta"]), value
    tokens = [Counter(re.findall(r"«([^»]+)»", value[lang])) for lang in ("en","ta")]
    assert tokens[0] == tokens[1], value


def validate():
    data = catalogue()
    lessons = {record["id"]:record for record in data["lessons"]}
    original = {record["id"]:record for record in data["items"]}
    assert len(lessons) == len(data["lessons"])
    assert len(original) == len(data["items"])
    expected = values()
    assert original.keys() == expected.keys(), original.keys() ^ expected.keys()
    exercises = {row["exercise"]:row["chapter"] for row in content()}
    assessed = {entry["concept"] for entry in original.values()}
    assert assessed == lessons.keys(), lessons.keys() - assessed
    for lesson in lessons.values():
        assert exercises[lesson["exercise"]] == lesson["chapter"]
        assert lesson["rules"] and lesson["sections"]
        for field in ("title","intuition","reasoning","application","caution"):
            localized(lesson[field])
    for question_id, entry in original.items():
        assert lessons[entry["concept"]]["chapter"] == entry["chapter"]
        for field in ("stem","hint","solution"):
            localized(entry[field])
        assert entry["difficulty"] in {"foundation","standard","challenge"}
        options = entry["options"]
        assert len(options) == len({option["id"] for option in options}) == 4
        for option in options:
            localized(option["feedback"])
        choices = [(option["id"], comparable(option["math"])) for option in options]
        assert not any(equivalent(a,b) for (_,a),(_,b) in combinations(choices,2)), question_id
        matches = [option_id for option_id, value in choices if equivalent(value, expected[question_id])]
        assert matches == [entry["correct"]], (question_id,matches,entry["correct"])
    print(f"PASS {len(lessons)} bilingual lessons and {len(original)} original MCQs with {4*len(original)} independently evaluated displayed options.")


if __name__ == "__main__":
    validate()
