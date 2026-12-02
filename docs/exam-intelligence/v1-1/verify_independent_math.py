#!/usr/bin/env python3
"""Independent answer calculations from the 2024–2026 paper givens.

These checks cover results and selected domain, proof and construction
invariants. They do not certify every existing explanation or diagram.
"""
import argparse
from collections import Counter
from itertools import product
from math import gcd, lcm, isclose
import json
from pathlib import Path
from xml.etree import ElementTree
import sympy as s

x, y, z, k, m, d = s.symbols('x y z k m d', real=True)
n = s.symbols('n', integer=True, positive=True)
Q = s.Rational
M = s.Matrix
PI = s.pi
die = list(product(range(1, 7), repeat=2))
outcomes = {}


def result(year, first, *values):
    for offset, value in enumerate(values):
        number = first + offset
        assert (year, str(number)) not in outcomes
        outcomes[year, str(number)] = value


def option(year, question, boundary, value):
    assert (year, f'{question}({boundary})') not in outcomes
    outcomes[year, f'{question}({boundary})'] = value


def area(*corners):
    cross = sum(a[0]*b[1] - a[1]*b[0] for a, b in zip(corners, corners[1:] + corners[:1]))
    return s.Abs(cross) / s.Integer(2)


def probability(population, predicate):
    return Q(sum(predicate(a) for a in population), len(population))


def variation(values):
    mean = sum(values) / s.Integer(len(values))
    return 100 * s.sqrt(sum((v - mean)**2 for v in values) / len(values)) / mean


def tangent_geometry(radius, distance):
    # Intersect x²+y²=r² and x²+y²=distance*x (circle with diameter OP).
    r, dist = s.Integer(radius), s.Integer(distance)
    assert 0 < r < dist
    a = M([r*r/dist, r*s.sqrt(dist**2-r**2)/dist])
    p = M([dist, 0])
    assert s.simplify(a.dot(p-a)) == 0 and s.simplify(a.dot(a)) == r*r
    return s.simplify((p-a).norm())


def bisected_triangle():
    # BC=8, D=(6,0), I is midpoint of the minor BC arc.
    b, c, point = s.Point(0, 0), s.Point(8, 0), s.Point(6, 0)
    circle = s.Circle(s.Point(4, 4/s.sqrt(3)), 8/s.sqrt(3))
    minor = s.Point(4, -4/s.sqrt(3))
    a = max(circle.intersection(s.Line(minor, point)), key=lambda p: float(p.y))
    ab, ac = b-a, c-a
    assert s.simplify(ab.dot(ac)/(ab.distance(s.Point(0, 0))*ac.distance(s.Point(0, 0)))) == Q(1, 2)
    assert s.simplify(a.distance(b)/a.distance(c)) == 3
    return a


def median_triangle():
    # Solve independently in coordinates with G as origin.
    p, q = s.Point(-Q(9, 4), 0), s.Point(Q(9, 4), 0)
    center = s.Point(0, Q(9, 4)/s.tan(35*PI/180))
    rg = 6
    # Points of intersection follow from subtracting the circle equations.
    height = rg**2/(2*center.y) - Q(81, 32)/center.y
    a = s.Point(s.sqrt(rg**2-height**2), height, evaluate=False)
    ab, ac = p-a, q-a
    cos_angle = ab.dot(ac) / (a.distance(p)*a.distance(q))
    assert isclose(float(cos_angle.evalf()), float(s.cos(35*PI/180)), abs_tol=1e-10)
    assert isclose(float(a.distance(s.Point(0, 0))), rg, abs_tol=1e-10)
    return a


def indeterminate_root_domain():
    theta = s.symbols('theta', real=True)
    principal = s.sqrt((1+s.cos(theta))/(1-s.cos(theta)))
    rhs = (1+s.cos(theta))/s.sin(theta)
    samples = [PI/6, PI/2, 5*PI/6, 7*PI/6, 3*PI/2, 11*PI/6]
    for angle in samples:
        assert s.simplify((principal-s.Abs(rhs)).subs(theta, angle)) == 0
    assert principal.subs(theta, 3*PI/2) == 1
    assert rhs.subs(theta, 3*PI/2) == -1
    return 'Equality where sin(theta)>0; both sides are defined when sin(theta)≠0'


# 2024
a24 = M([[3, 1], [-1, 2]])
powers = [(a, b) for a, b in product(s.divisors(800), repeat=2)
          if a**b * b**a == 800]
result(2024, 1, Q(6, len({1, 3})), len(range(7)), lcm(*range(1, 11)),
       s.expand(sum(m + j*d for j in range(-15, 16))),
       s.expand((x*x + 8)**2 - (x**4 + 64)), 'straight line if linear coefficients are not both zero',
       Q(21, 10)*Q(24, 10)/Q(36, 10), 2, area((-5, 0), (0, -5), (5, 0)),
       'sec²θ − tan²θ = 1, where cosθ≠0 and a,b≠0',
       2*PI*5*4, (3, 1, 2), 1.05, s.solve(x/3+Q(2, 3)-1, x)[0])
pairs = {(3, 2), (3, 4), (5, 2), (5, 4)}
result(2024, 15, ({a for a, b in pairs}, {b for a, b in pairs}),
       s.solve((3*(2*x+k)-2)-(2*(3*x-2)+k), k)[0], powers,
       s.cancel((4*x*x*y)/(2*z*z)*(6*x*z**3)/(20*y**4)),
       (-8, -65), s.sqrt(18**2+24**2),
       s.solve([y-9+2*(x+3), x+y-1], (x, y)),
       s.expand(4*(y-2)+5*(x+1)), indeterminate_root_domain(),
       3*1386, 2*250, (67-18, Q(67-18, 67+18)),
       probability(range(7), lambda start: 5 in (start, (start+1) % 7)),
       gcd(23, 12))
result(2024, 29, sorted(product({2, 3}, {0, 1} | {1, 2})),
       [(a, 2*a+1) for a in range(4)], sum(i**3 for i in range(9, 22)),
       s.sqrt(s.factor(64*x**4-16*x**3+17*x*x-2*x+1)).refine(s.Q.positive(8*x*x-x+1)),
       a24**2-5*a24+7*s.eye(2),
       'AA similarity ⇒ AD/AB=AE/AC ⇒ AD/DB=AE/EC',
       area((-9, -2), (-8, -4), (1, -3), (2, 2)),
       s.expand(5*(x-1)-3*(y+1)), 200*(1+s.sqrt(3)),
       Q(45, 3)*(28**2+28*7+7**2)*Q(22, 7),
       Q(36*15, Q(9*9, 3)+Q(2*27, 3)),
       variation([24, 26, 33, 37, 29, 31]),
       probability(die, lambda a: a[0] % 2 == 0 or sum(a) == 8),
       s.simplify(Q(7, 9)*(s.summation(10**k, (k, 1, n))-n)))
option(2024, 43, 'a', median_triangle())
option(2024, 43, 'b', tangent_geometry(3, 8))
option(2024, 44, 'a', s.solve(2*x*x-3*x-5-(x+1), x))
option(2024, 44, 'b', (Q(24, 3), Q(24, 6)))

# 2025
a25, b25 = M([[2, 1], [1, 3]]), M([[2, 0], [1, 3]])
a33, b33 = M([[1, 2, 1], [2, -1, 1]]), M([[2, -1], [-1, 4], [0, 2]])
result(2025, 1, [p*p for p in s.primerange(2, 13)],
       'm^n by m independent choices for each of n inputs',
       '0 <= r < b by Euclidean division, b>0',
       (x+12*d).subs(x, s.solve(6*(x+5*d)-7*(x+6*d), x)[0]),
       s.solve((x*x-k*x-6).subs(x, 6), k)[0], M([1, 2]).T.shape,
       'radius to point of contact',
       7*x-3*y, -1/Q(8, -8), s.atan(s.sqrt(3))*180/PI,
       8*PI*s.sqrt(15**2+8**2), Q(4, 3)*PI, 'P(A)>1 is false',
       Q(15+25, 10+15+25))
result(2025, 15, list(product(range(1, 4), s.primerange(2, 10))),
       (s.expand(2*(x*x-2)+1), s.expand((2*x+1)**2-2)), divmod(532, 21),
       s.cancel(x**3/(x-y)+y**3/(y-x)), (a25*b25, b25*a25),
       Q(6*3, 4), s.solve((3-y)/11+Q(1, 2), y)[0], Q(1, 2)*(-2),
       50*s.sqrt(3)/s.tan(PI/6), (4**3, 7**3), 25*PI,
       28-18, Q(80, 200),
       [s.simplify(s.sqrt(2*i*i)-s.sqrt(2*(i-1)**2)) for i in range(2, 6)])
p = s.symbols('p', real=True)
quad = area((-4, -2), (-3, p), (3, -2), (2, 3))
candidate_k = s.solve(quad-28, p)
# The second algebraic root produces crossed sides BC and DA.
crossed = s.Segment((-3, 11), (3, -2)).intersection(s.Segment((2, 3), (-4, -2)))
assert candidate_k == [-5, 11] and len(crossed) == 1
assert crossed[0] not in (s.Point(-3, 11), s.Point(3, -2), s.Point(2, 3), s.Point(-4, -2))
intercepts = [a for a in s.solve(-3/x+8/(7-x)-1, x) if 0 < a < 7]
u, v = s.symbols('u v', real=True)
identity = s.cancel((u**3+v**3)/(u+v)+(u**3-v**3)/(u-v))
result(2025, 29, sorted(product(set(range(1, 8)) & set(s.primerange(0, 8)), [2])),
       [(a, Q(a, 2)-1) for a in [2, 4, 6, 10, 12]], s.factorint(113400),
       sum(i*i for i in range(6, 22)), ((a33*b33).T, b33.T*a33.T),
       'Equal altitudes give BD/DC=[ABD]/[ACD]; equal angles give [ABD]/[ACD]=AB/AC',
       [a for a in candidate_k if a != 11], intercepts,
       identity, PI*Q(3, 2)**2*(8+Q(4, 3)), (16//2)**3,
       (100*Q(46, 10)/92, 100*Q(24, 10)/96),
       (Q(6, 26), Q(13, 26), Q(20, 26), Q(12, 26)),
       s.discriminant((x-1)**2+(x-2)**2+(x-3)**2, x))
option(2025, 43, 'a', bisected_triangle())
option(2025, 43, 'b', tangent_geometry(4, 11))
option(2025, 44, 'a', s.solve(x*x-9*x+20, x))
option(2025, 44, 'b', (50, Q(90, 60)*50, Q(300, 50)))

# 2026
a26, b26 = M([[5, 2, 9], [1, 2, 8]]), M([[1, 7], [1, 2], [5, -1]])
result(2026, 1, (8, 6), s.expand((x+1)**3-(x-1)**3),
       Q(gcd(65, 117)+117, 65), sum(i**3-i for i in range(1, 16)),
       s.solve([x+y-3*z+6, -7*y+7*z-7, 3*z-9], (x, y, z)), s.zeros(3, 4).T.shape,
       s.sqrt((11-6)**2+12**2), s.solve([3*x-y-4, x+y-8], (x,y)), 'parallel to y-axis',
       2**2-2,
       s.solve(Q(4, 3)*PI*x**3-Q(1, 3)*PI*x**2*y, y)[0], s.real_root(8, 3),
       s.sqrt(Q(140, 7)-Q(28, 7)**2), 'p/(p+q+r), p+q+r>0')
result(2026, 15, (list(range(6)), list(range(3, 9))), {4},
       71 % 8, Q(9)/(1-Q(1, 3)), s.cancel((x*x-16)/(x*x+8*x+16)),
       s.solve(x-1/x-Q(24, 5), x), M(3, 3, lambda i,j: abs(i+1-2*(j+1))),
       (Q(14, 56-14), Q(18, 72-18)), 'undefined (vertical line)',
       s.expand(12*(x/4-y/6-1)), indeterminate_root_domain(),
       s.sqrt(Q(sum((j-11)**2 for j in range(1, 22)), 21)),
       probability(list(product(range(1, 7), ('H','T'))), lambda a: a[0] % 2 == 1 and a[1] == 'H'),
       s.simplify(x**3/(Q(4, 3)*PI*(x/2)**3)))
result(2026, 29, sorted(product({0, 1}, {2, 3, 4} & {3, 5})),
       (s.expand((3*x+1-1).subs(x, x*x)), s.expand(3*x*x+1-1)),
       sum(j for j in range(301, 600) if j % 7 == 0),
       s.simplify(Q(3, 9)*(s.summation(10**k, (k, 1, n))-n)),
       ((a26*b26).T, b26.T*a26.T), 'Ceva: (AB/AC)(BC/BA)(CA/CB)=1',
       area((8, 6), (5, 11), (-5, 12), (-4, 3)),
       s.expand(2*(x+3)+5*y), 200*(1+s.sqrt(3)), 8*3*Q(28, 10)*Q(22, 7),
       2*s.real_root(5**3-Q(7**2*8, 4), 3),
       variation([24, 26, 33, 37, 29, 31]),
       probability(die, lambda a: a[0] == a[1] or sum(a) == 4),
       s.expand(s.prod(x-1/r**2 for r in s.solve(2*x*x-3*x+1, x))))
outer = M([10, 5])
inner = Q(3, 5)*outer
assert inner.norm()/outer.norm() == Q(3, 5)
option(2026, 43, 'a', Q(3, 5))
option(2026, 43, 'b', tangent_geometry(3, 8))
option(2026, 44, 'a', s.roots(x*x-6*x+9, x))
option(2026, 44, 'b', (Q(1, 2), Q(9, 2), Q(15, 2)*2))

# Independently check release practice quantities and the actual diagram asset.
assert lcm(12, 18, 20) == 180
assert [180//p for p in (12, 18, 20)] == [15, 10, 9]
assert tangent_geometry(5, 13) == 12
assert probability(list(product(range(1, 7), ('H','T'))), lambda a: not a[0] % 2 and a[1] == 'T') == Q(1, 4)
here = Path(__file__).resolve().parent
public_dir = here.parents[2]/'site/exam-papers'
svg = public_dir/'tangent-construction.svg'
circles = ElementTree.parse(svg).getroot().findall('.//{http://www.w3.org/2000/svg}circle')
assert [(float(element.get('cx')), float(element.get('r'))) for element in circles[:2]] == [(182.5, 97.5), (15, 75)]
for node in circles[-2:]:
    a = M([float(node.get('cx'))-85, float(node.get('cy'))-122.5])
    assert isclose(float(a.norm()), 75, abs_tol=1e-4)
    assert isclose(float(a.dot(M([195, 0])-a)), 0, abs_tol=1e-3)

records = json.loads((here.parent/'v0-6/canonical-exam-dataset-g10-v0-6.json').read_text())['records']
assert set(outcomes) == {(r['examination_year'], r['question_number']) for r in records}
assert outcomes[2024, '17'] == [(1, 800), (2, 5), (5, 2), (800, 1)]
assert outcomes[2025, '33'][0] == outcomes[2025, '33'][1] == M([[0, 5], [9, -4]])
assert outcomes[2026, '33'][0] == outcomes[2026, '33'][1]
def audit_ledger():
    # Reproduce the historical V1.1 release ledger even as new batches ship.
    public = json.loads((here/'reviewed-content.json').read_text())
    old_audit = json.loads((here.parent/'v0-6/bilingual-audit-138.json').read_text())
    status_by_id = {entry['exam_question_id']: entry['audit_status']
                    for entry in old_audit['records']}
    geometry = json.loads((here.parent/'v0-6/geometry-review-pack-9.json').read_text())
    geometry_ids = {item['exam_question_id'] for item in geometry['items']}
    issues = {
        'tn-g10-2024-q17': 'Two admissible positive-integer pairs omitted.',
        'tn-g10-2024-q23': 'Printed equality needs positive sine; general radical requires an absolute value.',
        'tn-g10-2025-q25': 'Distinguish the exact area from the 22/7 approximation.',
        'tn-g10-2025-q35': 'Show why the second algebraic root gives self-intersection.',
        'tn-g10-2025-q38': 'Distinguish exact 21π from the 22/7 approximation.',
        'tn-g10-2026-q14': 'State that the total marble count must be positive.',
        'tn-g10-2026-q25': 'Printed equality needs positive sine; general radical requires an absolute value.',
        'tn-g10-2024-q43a': 'Existing drawing has inconsistent scale and vertex placement.',
        'tn-g10-2024-q43b': 'Existing drawing uses incorrect radius-to-distance scale.',
        'tn-g10-2025-q34': 'Existing diagram has a nonparallel auxiliary line.',
        'tn-g10-2025-q43a': 'Existing vertex and minor-arc midpoint do not lie on the drawn circle.',
        'tn-g10-2025-q43b': 'Existing drawing uses incorrect radius-to-distance scale.',
        'tn-g10-2026-q34': 'Existing diagram places the marked incentre off the intersection.',
        'tn-g10-2026-q43b': 'Existing drawing uses incorrect radius-to-distance scale.',
    }
    verified = []
    for record in records:
        eid = record['exam_question_id']
        key = record['examination_year'], record['question_number']
        released = eid in public['solutions']
        reasons = []
        if not released:
            if status_by_id[eid] == 'needs_source_verification':
                reasons.append('Full bilingual source-wording and original-practice review pending.')
            elif status_by_id[eid] == 'needs_human_semantic_review':
                reasons.append('Full bilingual semantic review pending under the AI gate.')
            else:
                reasons.append('Full step-by-step and source-to-presentation review pending.')
            if eid in geometry_ids:
                reasons.append('Archived proof or construction not released in V1.1.')
            if eid in issues:
                reasons.insert(0, issues[eid])
        verified.append({
            'id': eid,
            'sourcePdfPage': record['source_pdf_page'],
            'sourceFingerprint': record['record_fingerprint_sha256'],
            'independentAnswerOrOutcome': str(outcomes[key]),
            'v06BilingualAudit': status_by_id[eid],
            'v11BilingualSolution': 'ai-verified-original-explanation' if released else 'held',
            'publication': 'metadata-and-original-solution' if released else 'metadata-only',
            'verbatimExamPermission': False,
            'humanTeacherApproval': False,
            'holdReasons': reasons,
        })
    return {
        'summary': dict(Counter(row['publication'] for row in verified)),
        'records': verified,
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write-ledger', action='store_true')
    parser.add_argument('--check-ledger', action='store_true')
    args = parser.parse_args()
    ledger = audit_ledger()
    payload = json.dumps(ledger, ensure_ascii=False, indent=2) + '\n'
    if args.write_ledger:
        (here/'review-ledger.json').write_text(payload)
    if args.check_ledger:
        assert (here/'review-ledger.json').read_text() == payload
    print('PASS: 138 independent answer derivations or concept outcomes; practice and geometry invariants checked')
    print(ledger['summary'])
