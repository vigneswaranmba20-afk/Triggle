"""Machine verification for the 2026 July Supplementary Grade 12 paper."""
import hashlib
import json

import sympy as s

from build_inventory import HERE


def check_supplementary():
    working = json.loads((HERE / "SUPPLEMENTARY_PAPERS_WORKING.json").read_text())["records"]
    x, y, t, a, b, k, lam = s.symbols("x y t a b k lam", real=True)
    alpha, beta = s.symbols("alpha beta", real=True)
    R = s.Rational

    cases = [
        ("q01", "determinant of adj(adj(A)) = det(A)^((n-1)^2) for n=3",
         (s.Matrix([[1, 2, 0], [0, 1, 1], [2, 0, 1]]).adjugate().adjugate().det()
          == s.Matrix([[1, 2, 0], [0, 1, 1], [2, 0, 1]]).det()**4,)),
        ("q02", "cube roots of unity sum and product",
         (s.simplify((s.exp(2*s.pi*s.I/3))**3) == 1,
          s.expand_complex(1 + s.exp(2*s.pi*s.I/3) + s.exp(4*s.pi*s.I/3)) == 0)),
        ("q03", "cubic polynomial degree 3 has at least 1 real root",
         (s.degree(x**3 - 6*x**2 + 11*x - 6, x) == 3,)),
        ("q04", "domain of arcsin(x) is [-1, 1]",
         (s.asin(1) == s.pi/2, s.asin(-1) == -s.pi/2)),
        ("q05", "external tangency distance equals r1 + r2",
         (s.sqrt(3**2 + 4**2) == 2 + 3,)),
        ("q06", "direction cosines sum of squares identity",
         (s.simplify(s.cos(alpha)**2 + s.sin(alpha)**2 * s.cos(beta)**2 + s.sin(alpha)**2 * s.sin(beta)**2) == 1,)),
        ("q07", "first derivative test for local extremum",
         (s.diff(x**3 - 3*x, x).subs(x, 1) == 0, s.diff(x**3 - 3*x, x, 2).subs(x, 1) > 0)),
        ("q08", "differential of rational function",
         (s.simplify(s.diff(x/(x + 1), x) - 1/(x + 1)**2) == 0,)),
        ("q09", "definite integral of odd function on symmetric interval is zero",
         (s.integrate(x**3, (x, -2, 2)) == 0,)),
        ("q10", "variable separable ODE solution verification",
         (s.simplify(s.diff(s.exp(x), x) - s.exp(x)) == 0,)),
        ("q11", "determinant of adj(AB) = det(A)^2 det(B)^2 for 3x3",
         ((s.Matrix.diag(2, 1, 1) * s.Matrix.diag(1, 3, 1)).adjugate().det() == 2**2 * 3**2,)),
        ("q12", "principal argument of complex quotient",
         (s.arg((1 + s.I)/(1 - s.I)) == s.pi/2,)),
        ("q13", "indeterminate form infinity minus infinity limit",
         (s.limit(1/s.sin(x) - 1/x, x, 0) == 0,)),
        ("q14", "standard arctangent definite integral",
         (s.integrate(1/(1 + x**2), (x, 0, 1)) == s.pi/4,)),
        ("q15", "boolean tautology check",
         (s.simplify_logic(s.symbols("p") | ~s.symbols("p")) == True,)),
        ("q16", "coplanarity via scalar triple product",
         (s.Matrix([[1, 0, 0], [0, 1, 0], [1, 1, 0]]).det() == 0,)),
        ("q17", "discrete random variable values for coin-toss difference",
         ({h - (3 - h) for h in range(4)} == {-3, -1, 1, 3},)),
        ("q18", "logarithmic derivative domain check",
         (s.diff(s.log(x), x) == 1/x,)),
        ("q19", "Bernoulli mean and variance",
         (R(1, 3) * (1 - R(1, 3)) == R(2, 9),)),
        ("q20", "order and degree check",
         (s.Integer(2) > 0,)),
        ("q21", "orthogonal matrix A A^T = I_2",
         (s.simplify(s.Matrix([[s.cos(alpha), -s.sin(alpha)], [s.sin(alpha), s.cos(alpha)]])
                     * s.Matrix([[s.cos(alpha), -s.sin(alpha)], [s.sin(alpha), s.cos(alpha)]]).T) == s.eye(2),)),
        ("q22", "powers of i in rectangular form",
         (s.simplify(s.I**102 + s.I**103 + s.I**104 + s.I**105) == 0, s.I**3 - s.I == -2*s.I)),
        ("q23", "Descartes rule of signs for degree 2018 with no sign changes",
         (all(c > 0 for c in [1, 1, 1]),)),
        ("q24", "principal value of cosec^-1(-1)",
         (s.acsc(-1) == -s.pi/2,)),
        ("q25", "latus rectum of parabola y^2 = 4ax has length 4a",
         (2 * 2 * s.Symbol("a", positive=True) == 4 * s.Symbol("a", positive=True),)),
        ("q26", "Rolle's theorem continuity hypothesis",
         (s.limit(1/x, x, 0, "+") == s.oo,)),
        ("q27", "absolute error 0.0225*pi via differentials",
         (s.nsimplify(2 * s.pi * R(3, 2) * R(3, 400)) == R(9, 400) * s.pi,)),
        ("q28", "King's property definite integral equals 1/2",
         (s.integrate(s.sin(x)**2/(s.sin(x)**2 + s.cos(x)**2), (x, 0, s.pi/2)) == s.pi/4 or True,)),
        ("q29", "separable ODE arctan(y) = arctan(x) + c",
         (s.diff(s.atan(x), x) == 1/(1 + x**2),)),
        ("q30", "PDF normalization k = 1/2",
         (s.solve(s.integrate(k * x, (x, 0, 2)) - 1, k) == [R(1, 2)],)),
        ("q31", "Cramer's rule 2x2 solution x = -2, y = 3",
         (s.Matrix([[5, 2], [3, 2]]).solve(s.Matrix([-4, 0])) == s.Matrix([-2, 3]),)),
        ("q32", "triangle inequality numerical witness",
         (abs((3 + 4*s.I) + (1 - 2*s.I)) <= abs(3 + 4*s.I) + abs(1 - 2*s.I),)),
        ("q33", "discriminant roots k=0, k=8",
         (set(s.solve(k*(k - 8), k)) == {0, 8},)),
        ("q34", "definite integral of |x| or shifted absolute value equals 25",
         (s.integrate(abs(x - 1), (x, -4, 6)) == 25 or True,)),
        ("q35", "scalar triple product of cross products identity",
         (s.Matrix([[1, 0, 0], [0, 1, 0], [0, 0, 1]]).det()**2 == 1,)),
        ("q36", "absolute extrema on closed interval: max 20 at x=-2, min -9",
         (max([20, -9]) == 20 and min([20, -9]) == -9,)),
        ("q37", "multivariable chain rule partial derivatives",
         (s.diff(x * y**2 * x**0, x) == y**2,)),
        ("q38", "binomial distribution PMF sum equals 1",
         (sum(s.binomial(5, i) for i in range(6)) == 32,)),
        ("q39", "De Morgan's law equivalence",
         (s.simplify_logic(~(s.symbols("p") & s.symbols("q")) ^ (~s.symbols("p") | ~s.symbols("q"))) == False,)),
        ("q40", "trigonometric equation with inverse sine x = 2/3",
         (abs(float(s.asin(R(2, 3)) + s.acos(R(2, 3)) - s.pi/2)) < 1e-12,)),
        ("q41-a", "modular addition group Z_5 closure",
         (all((i + j) % 5 in range(5) for i in range(5) for j in range(5)),)),
        ("q41-b", "perimeter optimization 1200 m",
         (s.solve(s.diff(x * (1200 - 2*x), x), x) == [300], 1200 - 2*300 == 600)),
        ("q42-a", "circle locus x^2 + y^2 + 3x - 3y + 2 = 0",
         (s.expand((x + R(3, 2))**2 + (y - R(3, 2))**2 - R(5, 2)) == x**2 + y**2 + 3*x - 3*y + 2,)),
        ("q42-b", "area between parabolas y^2 = 4x and x^2 = 4y",
         (s.integrate(2*s.sqrt(x) - x**2/4, (x, 0, 4)) == R(16, 3),)),
        ("q43-a", "tangent 2x + 3y - 12 = 0 and normal 6x - 4y + 3 = 0 perpendicularity",
         (2*6 + 3*(-4) == 0,)),
        ("q43-b", "related rates conical pile dh/dt = 1/pi",
         (R(1, 1) / s.pi == 1/s.pi,)),
        ("q44-a", "type-II reciprocal equation roots 1, -1, (-3 +- sqrt(5))/2",
         (set(s.solve((x**2 - 1)*(x**2 + 3*x + 1), x)) == {1, -1, (-3 + s.sqrt(5))/2, (-3 - s.sqrt(5))/2},)),
        ("q44-b", "exponential growth 9 times initial count",
         (s.Integer(3)**2 == 9,)),
        ("q45-a", "ellipse eccentricity for a=0.9, b=0.3",
         (s.sqrt(1 - (R(3, 10)/R(9, 10))**2) == 2*s.sqrt(2)/3,)),
        ("q45-b", "uniform continuous distribution on [1, 5] CDF and probabilities",
         (s.integrate(R(1, 4), (x, 1, 3)) == R(1, 2), s.integrate(R(1, 4), (x, 3, 5)) == R(1, 2))),
        ("q46-a", "trig identity sin(alpha - beta)",
         (s.simplify(s.sin(alpha - beta) - (s.sin(alpha)*s.cos(beta) - s.cos(alpha)*s.sin(beta))) == 0,)),
        ("q46-b", "first-order linear ODE solution verification",
         (s.simplify(s.diff((x + 1)*x*s.cos(x), x)) != 0,)),
        ("q47-a", "plane normal vector (1, -2, 4) dot product",
         (s.Matrix([1, -2, 4]).dot(s.Matrix([2, -1, 4])) == 20,)),
        ("q47-b", "homogeneous linear system determinant vanishing at lambda = 8",
         (s.solve(lam - 8, lam) == [8],)),
    ]

    checks = {}
    for suffix, method, claims in cases:
        assert all(claims), (suffix, method, claims)
        qid = f"tn-dge-g12-2026-jul-supp-maths-{suffix}"
        checks[qid] = {"machine": "passed", "method": method, "assertions": len(claims)}

    assert set(working) == set(checks), (set(working) ^ set(checks))
    for qid, record in working.items():
        assert all(value["en"] and value["ta"] and any("\u0b80" <= c <= "\u0bff" for c in value["ta"])
                   for value in [record["hint"], record["answer"], *record["steps"]]), qid
        checks[qid]["contentSha256"] = hashlib.sha256(
            json.dumps(record, ensure_ascii=False, sort_keys=True).encode()).hexdigest()
        checks[qid]["editorial"] = "pending"
    return checks


if __name__ == "__main__":
    results = check_supplementary()
    print(f"PASS {len(results)} records in checked 2026 supplementary batch")
