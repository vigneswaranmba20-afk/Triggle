"""Independent 2026 checks using source-derived inputs and exact oracles."""
import hashlib
import itertools
import json
from pathlib import Path

import sympy as s

HERE = Path(__file__).resolve().parent


def check_pilot():
    R, I = s.Rational, s.I
    x, y, z, t, u = s.symbols("x y z t u", real=True)
    l = s.symbols("l", positive=True)
    checks = {}

    def check(label, method, *claims):
        if not claims or not all(claims):
            raise AssertionError(f"Q{label}: {method}, checks={claims}")
        checks[label] = {"machine": "passed", "method": method, "assertions": len(claims)}

    # For universal statements, the evidence below combines independent
    # derivations or identities with exact checks. Samples alone are not proofs.
    a, b = s.symbols("a b", nonzero=True)
    A = s.Matrix([[a, -b, 0], [b, a, 0], [0, 0, a]])
    B = A.inv() * A.T
    check("01", "symbolic normal rotation-scale family and orthogonality identity",
          (A*A.T - A.T*A).applyfunc(s.simplify) == s.zeros(3),
          (B*B.T).applyfunc(s.simplify) == s.eye(3))
    col = s.Matrix([1, 2])
    for A, count in [(col, 1), (col.row_join(2*col), 2)]:
        sol = next(iter(s.linsolve((A, 3*col))))
        assert len(set().union(*(v.free_symbols for v in sol))) == count - 1
    check("02", "exact systems with equal ranks exhibit unique and infinite cases",
          col.row_join(3*col).rank() == col.rank())
    complex_z = x + I*y
    check("03", "rationalize reciprocal, factor imaginary component",
          s.factor(s.im(complex_z + 1/complex_z) - y*(1 - 1/(x*x+y*y))) == 0,
          s.im(3*I/5 + R(4,5) + 1/(3*I/5 + R(4,5))).simplify() == 0)
    fourths = [(a + I*b)/s.sqrt(2) for a, b in itertools.product((1, -1), repeat=2)]
    check("04", "evaluate four roots and multiply them explicitly",
          all(s.expand(w**4) == -1 for w in fourths), s.expand(s.prod(fourths)) == 1)
    check("05", "expanded polynomial examples and zero-composition counterexample",
          all(s.degree((3*x**n+1)**m - 2, x) == m*n for m in range(1, 5) for n in range(1, 5)),
          (x-1).subs(x, 1) == 0, s.degree(s.S.Zero, x) == -s.oo)
    check("06", "quadrant and exact negative tangent special values",
          s.acot(-1) + s.pi == 3*s.pi/4,
          s.atan(-1) == (3*s.pi/4) - s.pi,
          s.atan(-s.sqrt(3)) == (2*s.pi/3) - s.pi)
    check("07", "coincident foci of equal-axis ellipse", s.sqrt((a*a-a*a)/a**2) == 0)
    v, w = s.Matrix([x, y, z]), s.Matrix([y, z, x])
    check("08", "determinant of general linear combination of spanning vectors",
          s.factor((a*v+b*w).dot(v.cross(w))) == 0)
    point, normal = s.Matrix([1, 2, 3]), s.Matrix([1, 2, 4])
    projection = point + ((38-normal.dot(point))/normal.dot(normal))*normal
    check("09", "orthogonal projection computed without using the reflection coordinates",
          projection == s.Matrix([2, 4, 7]), 2*projection-point == s.Matrix([3, 6, 11]))
    squared_distance = (x-6)**2 + x*x-4
    check("10", "stationary point, curvature and feasible boundary comparison",
          s.solve(s.diff(squared_distance, x), x) == [3], s.diff(squared_distance, x, 2) == 4,
          squared_distance.subs(x, 3) == 14,
          all(squared_distance.subs(x, v) > 14 for v in (-2,2)), 3**2-s.sqrt(5)**2 == 4)
    polynomial = x**3-3*x**2
    check("11", "both endpoints and all derivative roots",
          polynomial.subs(x, 0) == polynomial.subs(x, 3),
          [v for v in s.solve(s.diff(polynomial, x), x) if 0 < v < 3] == [2])
    f = x**R(1,5)
    check("12", "logarithmic sensitivity at exact input",
          (x*s.diff(f, x)/f).subs(x, 31) == R(1,5))
    h = s.Matrix([x*x-y*y, 2*x*y])
    check("13", "componentwise Laplacian of independent harmonic witnesses",
          h.diff(x,2)+h.diff(y,2) == s.zeros(2,1))
    check("14", "differentiate separately evaluated integral",
          s.diff(s.integrate(t*s.cos(t),(t,0,x)),x) == x*s.cos(x))
    check("15", "substitution Jacobian, endpoint and strict positivity",
          s.diff(x*x,x)/(2*x*x) == 1/x, (x*x).subs(x,3) == 9,
          s.exp(s.sin(l)).is_positive, (s.exp(s.sin(l))/l).is_positive)
    for branch in (s.sqrt(l), s.sqrt(-x)):
        var = l if branch == s.sqrt(l) else x
        assert s.simplify(2*var*s.diff(branch,var)-branch) == 0
    check("16", "both square-root branches and the constant solution satisfy the ODE",
          2*x*s.diff(s.Integer(-3),x)+3-3 == 0)
    check("17", "separate derivative, initial amount and sign",
          s.diff(a*s.exp(-l*t),t)+l*a*s.exp(-l*t) == 0,
          (a*s.exp(-l*t)).subs(t,0) == a, (-l).is_negative)
    check("18", "all four definite integrals with the printed density",
          [s.integrate(R(1,12),(x,left,right)) for left,right in [(7,19),(0,12),(16,24),(5,17)]]
          == [1,1,R(2,3),1])
    moments = [s.integrate(x**n/l,(x,0,l)) for n in range(3)]
    check("19", "normalize and integrate central variance directly",
          moments == [1,l/2,l*l/3], s.integrate((x-l/2)**2/l,(x,0,l)) == l*l/12)
    rows = list(itertools.product((True,False),repeat=3))
    original = lambda p,q,r: not (p or q) or (p or (p and not r))
    dual = lambda p,q,r: not (p and q) and (p and (p or not r))
    check("20", "complete duality truth table using complementary inputs",
          all(dual(p,q,r) == (not original(not p,not q,not r)) for p,q,r in rows))
    A = s.Matrix([[a,1,2],[0,b,3],[0,0,-1]])
    check("21", "general determinant power checked on symbolic triangular family and order-one edge",
          s.expand(A.adjugate().det() - A.det()**2) == 0, s.Matrix([[a]]).adjugate().det() == 1)
    check("22", "exact complex sum of twelve terms", sum(I**j for j in range(1,13)) == 0)
    k = s.symbols("k")
    poly = x*x+2*(k+2)*x+9*k
    check("23", "resultant and direct multiplicities",
          s.solve(s.resultant(poly,s.diff(poly,x),x),k) == [1,4],
          s.factor(poly.subs(k,1)) == (x+3)**2, s.factor(poly.subs(k,4)) == (x+6)**2)
    angle = 3*s.pi-10
    check("24", "principal interval and exact trigonometric identity",
          -s.pi/2 < angle < s.pi/2, s.expand_trig(s.sin(angle)) == s.sin(10))
    curves = [x*x+y*y+c*y for c in (-10,10)]
    check("25", "intersection multiplicities, gradients, and centre/radius",
          all(c.subs(y,0) == x*x for c in curves),
          [s.solve(s.diff(c,y),y)[0] for c in curves] == [5,-5],
          all(c.subs({x:5,y:center}) == 0 for c,center in zip(curves,[5,-5])))
    check("26", "independent finite increment over arbitrary positive interval",
          s.expand((x*x-2*x-3).subs(x,x+l)-(x*x-2*x-3)-l*(2*x+l-2)) == 0,
          (2*(2+l)-2).is_positive)
    df = s.diff(s.acos(x/y),y)
    check("27", "symbolic derivative on both components and printed sign counterexample",
          s.simplify(df.subs(y,l)-x/(l*s.sqrt(l*l-x*x))) == 0,
          s.simplify(df.subs(y,-l)-x/(l*s.sqrt(l*l-x*x))) == 0,
          df.subs({x:1,y:-2}) == 1/(2*s.sqrt(3)))
    check("28", "direct symbolic definite integration and beta integral",
          s.integrate(s.sin(x)**10,(x,0,s.pi/2)) == 63*s.pi/512,
          s.simplify(s.expand_func(s.beta(R(11,2),R(1,2)))/2-63*s.pi/512) == 0)
    p, q = s.symbols("p q")
    differential_polynomial = x**4*q*q-1-p*p
    check("29", "degree after radical removal, squared equation has extra sign",
          s.degree(differential_polynomial,q) == 2,
          differential_polynomial.subs({x:1,p:0,q:1}) == 0,
          (x*x*q+s.sqrt(1+p*p)).subs({x:1,p:0,q:1}) != 0)
    # Any distribution with finite second moment has this centred-square identity.
    check("30", "symbolic centred-square identity and exact variance",
          s.expand((2*x+3-(2*u+3))**2-4*(x-u)**2) == 0, 4*R(1,2)**2 == 1)
    matrix = s.Matrix([[2,-2,4,3],[-3,4,-2,-1],[6,2,-1,7]])
    echelon = s.Matrix([[2,-2,4,3],[0,2,8,7],[0,0,-45,-30]])
    check("31", "nonzero maximal minor and independent row-space equality",
          matrix[:,:3].det() == -90, matrix.rref()[0] == echelon.rref()[0], matrix.rank() == 3)
    eq = 4**x-3*2**(x+2)+32
    check("32", "real exponential solve and substitution of both roots",
          s.solveset(eq,x,domain=s.S.Reals) == s.FiniteSet(2,3),
          eq.subs(x,2) == eq.subs(x,3) == 0)
    angle = 2*s.atan(R(1,2))+s.atan(R(1,7))
    check("33", "exact real and imaginary parts of product of first-quadrant phases",
          s.expand((2+I)**2*(7+I)) == 17+31*I,
          abs(float(angle-s.atan(R(31,17)))) < 1e-14)
    P, Q = s.Matrix([6,7,4]), s.Matrix([8,4,9])
    d = Q-P
    check("34", "line direction and exact intersection parameters",
          P + d*R(7,3) == s.Matrix([R(32,3),0,R(47,3)]),
          P - 3*d == s.Matrix([0,16,-11]))
    check("35", "leading Taylor coefficients and complete real roots for n nonzero",
          s.series(1-s.cos(a*t),t,0,4).removeO() == a*a*t*t/2,
          set(s.solve(a*a-b*b,a)) == {-b,b})
    fourth = l**R(1,4)
    check("36", "direct derivative, exact linear polynomial and concavity",
          s.diff(fourth,l).subs(l,16) == R(1,32),
          fourth.subs(l,16)-s.diff(fourth,l).subs(l,16) == R(63,32),
          s.diff(fourth,l,2).is_negative)
    check("37", "independently evaluate both convergent integrals and integer uniqueness",
          s.integrate(s.exp(-x)*x**5,(x,0,s.oo)) == 120,
          s.integrate(s.exp(-x)*x**4,(x,0,s.oo)) == 24,
          s.factorial(4) < 120 < s.factorial(6))
    mass = lambda k: s.binomial(6,k)*p**k*(1-p)**(6-k)
    weights = [mass(k).subs(p,R(1,3)) for k in range(7)]
    mean = sum(k*w for k,w in enumerate(weights))
    check("38", "solve the exact probability polynomial including boundaries, enumerate moments",
          set(s.solve(4*mass(4)-mass(2),p)) == {0,1,R(1,3),-1},
          sum(weights) == 1, mean == 2,
          sum((k-mean)**2*w for k,w in enumerate(weights)) == R(4,3))
    star = lambda x,y: x+y-x*y
    check("39", "symbolic polynomial associativity and two-sided identity",
          s.expand(star(star(x,y),z)-star(x,star(y,z))) == 0,
          star(x,0) == star(0,x) == x,
          all(star(a,b).is_integer for a,b in itertools.product(map(s.Integer, range(-2,3)), repeat=2)))
    ratio = s.simplify(s.conjugate(1+I)/s.conjugate(1-I))
    check("40", "exact complex conjugates and reciprocal", ratio == -I, 1/ratio**2026 == -1)
    A = s.Matrix([[2,3,3],[1,-2,1],[3,-1,-2]])
    adj = s.Matrix([[5,3,9],[5,-13,1],[5,11,-7]])
    known, rhs = s.Matrix([1,2,-1]), s.Matrix([5,-4,3])
    check("41-a", "Gaussian solver, adjugate identity and direct substitution",
          A.det() == 40, A*adj == 40*s.eye(3), A.LUsolve(rhs) == known, A*known == rhs)
    zz = x+I*y
    eq = zz**3+2*s.conjugate(zz)
    roots = set(s.solve((s.re(eq),s.im(eq)),(x,y)))
    check("41-b", "solve independent real and imaginary polynomial system",
          roots == {(0,0),(-1,-1),(-1,1),(1,-1),(1,1)})
    right_cols = [(not q or r, not p or not q or r, not p or (not q or r)) for p,q,r in rows]
    check("42-a", "enumerate all rows independently against the authored table",
          right_cols == [(True,True,True),(False,False,False),(True,True,True),
                         (True,True,True),(True,True,True),(False,True,True),
                         (True,True,True),(True,True,True)])
    check("42-b", "trigonometric product identity and integral value cross-check",
          s.cancel((1+t)*(1+(1-t)/(1+t))) == 2,
          abs(s.Integral(s.log(1+s.tan(x)),(x,0,s.pi/4)).evalf(30) -
              (s.pi*s.log(2)/8).evalf(30)) < s.Float("1e-28"))
    quartic = (x+1)*(x+3)*(x-2)*(x-4)+21
    check("43-a", "symbolic factorization and substitution of all four roots",
          s.expand(quartic-(x*x-x-5)*(x*x-x-9)) == 0,
          len(s.solve(quartic,x)) == 4,
          all(s.simplify(quartic.subs(x,r)) == 0 for r in s.solve(quartic,x)))
    curve = s.log(l)
    check("43-b", "exact anchor points, curvature, monotonicity and asymptote",
          curve.subs(l,1) == 0, curve.subs(l,s.E) == 1,
          s.diff(curve,l).is_positive, s.diff(curve,l,2).is_negative,
          s.limit(curve,l,0,dir="+") == -s.oo)
    conic = x*x+3*y*y-12
    check("44-a", "solve conic/line system and match gradients",
          s.solve((conic,y-x-4),(x,y)) == [(-3,1)],
          s.Matrix([s.diff(conic,v) for v in (x,y)]).subs({x:-3,y:1}) == s.Matrix([-6,6]))
    decay = s.exp((t/100)*s.log(R(9,10)))
    check("44-b", "verify ODE rate, initial data and exact surviving percentage",
          decay.subs(t,100) == R(9,10), decay.subs(t,0) == 1,
          s.simplify(s.diff(decay,t)/decay - s.log(R(9,10))/100) == 0,
          decay.subs(t,1000) == R(3486784401,10000000000))
    check("45-a", "independent Euler factorization of cosine sum",
          s.expand_complex(s.re(s.exp(I*x)*s.exp(I*y))) == s.expand_trig(s.cos(x+y)))
    relation = l*l*(1+2*s.log(l))
    derivative = x/(2*l*(1+s.log(l)))
    check("45-b", "implicit derivative, initial relation, both crossings and branch monotonicity",
          s.simplify(s.diff(relation,l)*derivative) == 2*x, relation.subs(l,1) == 1,
          relation.subs(l,s.E) == 3*s.E**2, relation.subs(l,s.exp(-R(1,2))) == 0,
          s.simplify(s.diff(relation,l).subs(l,s.exp(u-R(1,2))) -
                     2*s.exp(u-R(1,2))*(2*u+1)) == 0)
    masses = dict(enumerate([R(v,30) for v in (1,2,6,5,6,10)],1))
    intervals = [(2,6,False,False),(2,5,True,False),(1,4,True,True),(3,6,False,True)]
    counts = [sum(w for n,w in masses.items()
                  if (n >= a if inc_a else n>a) and (n <= b if inc_b else n<b))
              for a,b,inc_a,inc_b in intervals]
    check("46-a", "exact normalized sum and independent endpoint enumeration",
          sum(masses.values()) == 1, counts == [R(17,30),R(13,30),R(7,15),R(7,10)])
    parabola = s.interpolate([(0,0),(R(1,2),4),(1,0)],x)
    check("46-b", "interpolate symmetric points and verify vertex and height",
          s.diff(parabola,x).subs(x,R(1,2)) == 0, s.diff(parabola,x,2) < 0,
          parabola.subs(x,R(3,4)) == 3)
    position = 2*t**3-9*t*t+12*t-4
    vel = s.diff(position,t)
    accel = s.diff(vel,t)
    bounds = [0,*s.solve(vel,t),4]
    distance = sum(abs(s.integrate(vel,(t,a,b))) for a,b in zip(bounds,bounds[1:]))
    check("47-a", "derive zeros, sign pattern, absolute velocity integral and accelerations",
          bounds == [0,1,2,4], [s.sign(vel.subs(t,a)) for a in (R(1,2),R(3,2),3)] == [1,-1,1],
          distance == 34, [accel.subs(t,a) for a in bounds[1:-1]] == [-6,6])
    given, direction, answer = map(s.Matrix, ([1,2,-3],[3,-1,1],[1,10,7]))
    check("47-b", "independent nullspace and plane containment checks",
          s.Matrix([list(given),list(direction)]).nullspace() == [answer/7],
          answer.dot(s.Matrix([1,-2,4])) == 9, answer.dot(s.Matrix([-7,-3,0])) == -37)

    working = json.loads((HERE / "MARCH_2026_WORKING.json").read_text(encoding="utf-8"))
    paper_id = working["paperId"]
    assert set(working["records"]) == {f"{paper_id}-q{q}" for q in checks}
    # Confirm the mathematical clauses authored for each medium are structurally
    # shared. Tamil idiom and prose remain subject to editorial review.
    results = {}
    for id, data in working["records"].items():
        assert all(set(value) >= {"en", "ta"} and value["en"] and value["ta"] and
                   any("\u0b80" <= c <= "\u0bff" for c in value["ta"])
                   for value in [data["hint"], data["answer"], *data["steps"]]), id
        assert data["answer"]["math"] and data["steps"], id
        results[id] = {
            **checks[id.split("-q")[-1]],
            "contentSha256": hashlib.sha256(
                json.dumps(data, ensure_ascii=False, sort_keys=True).encode()).hexdigest(),
            "editorial": "pending",
        }
    return results


if __name__ == "__main__":
    from argparse import ArgumentParser
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--compare-report", action="store_true")
    args = parser.parse_args()
    results = check_pilot()
    if args.compare_report:
        report = json.loads((HERE / "EXAMGUARD_VALIDATION_REPORT.json").read_text())
        assert report["pilotChecks"] == results, "Pilot evidence differs from the committed report"
    print(f"PASS {len(results)} Grade 12 pilot records, "
          f"{sum(row['assertions'] for row in results.values())} independent machine assertions")
