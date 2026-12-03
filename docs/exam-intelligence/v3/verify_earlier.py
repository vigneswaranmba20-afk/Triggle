"""Check the completed bounded batches from 2022–2025."""
import hashlib
import json

import sympy as s

from build_inventory import HERE
from verify_earliest import cases_earliest
from verify_march_2024 import cases_march_2024
from verify_march_2025 import cases_march_2025


def check_earlier(pilot_results):
    working = json.loads((HERE / "EARLIER_PAPERS_WORKING.json").read_text())["records"]
    pilot = json.loads((HERE / "MARCH_2026_WORKING.json").read_text())["records"]
    x, k = s.symbols("x k", real=True)
    a = s.Symbol("a", positive=True)
    R = s.Rational
    circle = (x+3)**2 + (k+4)**2 - 9
    quartic = 6*x**4-5*x**3-38*x**2-5*x+6
    matrix = s.Matrix([[2,3],[5,-2]])
    cdf = [sum(weight for outcome, weight in enumerate([R(1,3), R(2,3)]) if outcome <= cutoff)
           for cutoff in (-1,0,1,2)]
    cases = [
        (("2022/01",), "derive the antiderivative and solve for a on the positive domain",
         (s.solve(s.integrate(2*x,(x,0,a))-1,a) == [1],)),
        (("2022/02",), "exact discrete counterexample to decreasing CDF",
         (cdf == [0,R(1,3),1,1], all(x <= y for x,y in zip(cdf,cdf[1:])))),
        (("2022/03","2024/09"), "independent quotient-rule derivative and domain pole",
         (s.factor(s.diff(x/(x+1),x)) == 1/(x+1)**2, s.denom(x/(x+1)).subs(x,-1) == 0)),
        (("2022/04",), "exact beta integral without substitution",
         (s.expand_func(s.beta(2, 100)) == R(1,10100),)),
        (("2022/05",), "direct principal inverse cosine",
         (s.acos(s.sqrt(3)/2) == s.pi/6,)),
        (("2022/06","2025/06"), "direct inverse multiplication and characteristic polynomial",
         (19*matrix.inv() == matrix, matrix.charpoly().all_coeffs() == [1,0,-19])),
        (("2022/12","2024/26"), "expand and verify four cardinal points at exactly radius three",
         (s.expand(circle) == x*x+k*k+6*x+8*k+16,
          all(circle.subs({x:u,k:v}) == 0 for u,v in [(0,-4),(-6,-4),(-3,-1),(-3,-7)]))),
        (("2022/15","2025/15"), "check position, derivative root and strict curvature sign change",
         (((x-1)**3).subs(x,1) == 0, s.diff((x-1)**3,x,2).subs(x,0) < 0, s.diff((x-1)**3,x,2).subs(x,2) > 0)),
        (("2023/08","2025/02"), "independently solve the normalization polynomial and filter negative mass",
         (set(s.solve(k*k+k-6,k)) == {-3,2}, sum([R(1,7),R(2,7),R(4,7)]) == 1, -R(3,7)<0)),
        (("2023/45-b","2025/43-a"), "exact polynomial roots and factor recomposition",
         (set(s.roots(quartic,x)) == {-2,-R(1,2),R(1,3),3},
          s.expand((3*x-1)*(x-3)*(2*x+1)*(x+2)) == quartic)),
        (("2023/07","2025/10"), "solve the conditional equation on its printed closed interval",
         (s.solveset(s.sin(x)**2-1,x,domain=s.Interval(0,2*s.pi)) == s.FiniteSet(s.pi/2,3*s.pi/2),
          s.expand((s.sin(x)**2-1)**2) == s.sin(x)**4-2*s.sin(x)**2+1)),
    ]
    def key(label):
        year, number = label.split("/")
        session = "may" if year == "2022" else "mar"
        return f"tn-dge-g12-{year}-{session}-maths-q{number}"

    checks = {}
    for labels, method, claims in [*cases, *cases_earliest(), *cases_march_2024(), *cases_march_2025()]:
        assert all(claims), (labels, method, claims)
        for label in labels:
            checks[key(label)] = {"machine": "passed", "method": method, "assertions": len(claims)}

    for label, original in [("2024/06","2026/08"),("2024/11","2026/11"),("2024/21","2026/22"),("2024/28","2026/28")]:
        id, source = key(label), key(original)
        assert {k:v for k,v in working[id].items() if k != "reusesExamWorkingFrom"} == pilot[source]
        assert pilot_results[source]["machine"] == "passed"
        checks[id] = {"machine":"passed", "method": f"Source-equivalent to {source}. "
                      + pilot_results[source]["method"], "assertions": 1}

    assert set(working) == set(checks)
    for id, record in working.items():
        assert all(value["en"] and value["ta"] and any("\u0b80" <= c <= "\u0bff" for c in value["ta"])
                   for value in [record["hint"], record["answer"], *record["steps"]]), id
        checks[id]["contentSha256"] = hashlib.sha256(
            json.dumps(record, ensure_ascii=False, sort_keys=True).encode()).hexdigest()
        checks[id]["editorial"] = "pending"
    return checks


if __name__ == "__main__":
    from verify_pilot import check_pilot
    results = check_earlier(check_pilot())
    print(f"PASS {len(results)} records in checked 2022–2025 batches")
