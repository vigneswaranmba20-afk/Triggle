"""Verify Chapter 3 multiple-choice answers and explicit handling of source defects."""

from sympy import I, Interval, Poly, Rational, S, binomial, diff, discriminant, expand, sin, solveset, symbols

from build import content
from edition2025.ch3_ex3_7 import SOURCE


def verify():
    x, k = symbols('x k', real=True)
    u, v, w = symbols('u v w', nonzero=True)
    rows = [q for q in content() if q['exercise'] == '3.7']
    assert [q['key'] for q in rows] == list(SOURCE['questions'])
    for row in rows:
        evidence = SOURCE['questions'][row['key']]
        assert row['prompt'] == evidence['prompt'] and row['options'] == evidence['options']
        assert len(row['options']) == 4
        assert row['pages'] == {'en': evidence['enPage'], 'ta': evidence['taPage']}
    assert [q['correct'] for q in rows] == [[4],[1],[3],[1],[3],[4],[1],[],[1],[2]]
    assert rows[8]['correctByLanguage'] == {'ta': []}
    assert rows[0]['answer']['math'] == ['x=-4'] and (-4)**3+64 == 0
    f, g = 7*x**3+2*x+1, 2*x**4-x
    assert Poly(f.subs(x, g), x).degree() == Poly(f, x).degree()*Poly(g, x).degree()
    assert Poly((x-1)**2*(x**2+1), x).degree() == 4
    r, q = -u*v*w, u*v+v*w+w*u
    assert expand((1/u+1/v+1/w)*r+q) == 0
    for constant in (-5, -1005):
        candidates = [Rational(-1), Rational(5,4), Rational(4,5), Rational(5)]
        assert [i for i, n in enumerate(candidates, 1)
                if constant % n.p or 4 % n.q] == [3]
    assert discriminant(x**2-k*x+9, x) == k**2-36
    assert expand(x*(x-3)**2) == x**3-6*x**2+9*x
    assert abs(7*I) >= 6
    assert [root for root in Poly(x*(x**2-7*I*x+9), x).all_roots() if root.is_real] == [0]
    assert r'k\in\mathbb R' in rows[5]['answer']['math'][0]
    assert solveset((sin(x)**2-1)**2, x, domain=Interval(0,2*S.Pi)) == {S.Pi/2,3*S.Pi/2}
    assert discriminant(12*x**2-10*x+1999, x) < 0
    assert Poly(x**3+12*x**2-10*x+1999,x).count_roots(0,S.Infinity) == 0
    assert Poly(x**3+12*x**2-10000*x+1999,x).count_roots(0,S.Infinity) == 2
    positive = symbols('positive', positive=True)
    F = positive**2+12*positive+1999/positive
    assert diff(F,positive,2).is_positive
    assert expand((x+1)*(x**2-x+3)) == x**3+2*x+3
    assert discriminant(x**2-x+3,x) < 0
    for n in (1,2,7):
        assert expand(sum(binomial(n,j)*(-1)**j*x**j for j in range(n+1))-(1-x)**n) == 0
    print('PASS 10 paired Exercise 3.7 source records, mathematical options and errata handling.')


if __name__ == '__main__':
    verify()
