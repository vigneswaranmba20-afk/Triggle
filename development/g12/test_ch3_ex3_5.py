"""Exact answer and domain checks for Exercise 3.5."""
from sympy import Interval, Poly, Rational, S, cos, expand, log, prod, solveset, sqrt, symbols

from build import content
from edition2025.ch3_ex3_5 import SOURCE


def verify():
    x, t = symbols('x t', real=True)
    a, b = symbols('a b', nonzero=True, real=True)
    q = Rational
    rows = {item['key']: item for item in content() if item['exercise'] == '3.5'}
    expected = {
        '1-i': [r'x=\dfrac{\pi}{2}+2k\pi,\quad k\in\mathbb{Z}'],
        '1-ii': [r'x=-\dfrac14,\ \dfrac23,\ 2'],
        '2-i': ['x=1'],
        '2-ii': [],
        '3': ['x=4^n'],
        '4': [r'x=\dfrac{b^2}{4a},\quad\dfrac{9a^3}{b^2}'],
        '5-i': [r'x=\dfrac13,\ \dfrac12,\ 2,\ 3'],
        '5-ii': [r'x=\pm1,\quad\dfrac{-3\pm\sqrt5}{2}'],
        '6': [r'x=2,\ 3'],
        '7': [r'x=-2,\ -\dfrac12,\ \dfrac13,\ 3'],
    }
    assert list(rows) == list(expected) == list(SOURCE['questions'])
    for key, row in rows.items():
        evidence = SOURCE['questions'][key]
        assert row['prompt'] == evidence['prompt']
        assert row['pages'] == {'en': 124, 'ta': 135}
        assert row['answer']['math'] == expected[key]

    assert solveset(t**2-5*t+4, t, domain=Interval(-1, 1)) == {1}
    assert solveset(cos(x), x, domain=Interval.Ropen(0, S.Pi)) == {S.Pi/2}
    for polynomial, roots in [
        (12*x**3-29*x**2+8*x+4, [-q(1, 4), q(2, 3), 2]),
        (6*x**4-35*x**3+62*x**2-35*x+6, [q(1, 3), q(1, 2), 2, 3]),
        (x**4+3*x**3-3*x-1, [-1, 1, (-3+sqrt(5))/2, (-3-sqrt(5))/2]),
        (6*x**4-5*x**3-38*x**2-5*x+6, [-2, -q(1, 2), q(1, 3), 3]),
    ]:
        assert expand(Poly(polynomial, x).LC()*prod(x-root for root in roots)-polynomial) == 0
    assert Poly(2*x**3-x**2-1, x).ground_roots() == {S.One: 1}
    assert Poly(x**8-3*x+1, x).ground_roots() == {}
    assert 'no rational roots' in rows['2-ii']['answer']['en']
    assert 'விகிதமுறு மூலங்கள் இல்லை' in rows['2-ii']['answer']['ta']

    n = symbols('n', integer=True, positive=True)
    assert (4**n)**(3/(2*n)) == 8
    assert solveset(8*t**2-63*t-8, t, domain=Interval.open(0, S.Infinity)) == {8}
    for parameter, base in [(q(3, 4), -4**q(3, 4)), (q(3, 2), -q(1, 8))]:
        power = base**(3/(2*parameter))
        assert power in (8, -q(1, 8))
        assert 8*power - 8/power == 63
    candidates = [b/(2*a), 3*a/b]
    assert expand(2*prod(t-root for root in candidates)) == expand(2*t**2-(b/a+6*a/b)*t+3)
    assert [a*root**2 for root in candidates] == [b**2/(4*a), 9*a**3/b**2]
    assert [log(root, 2) for root in solveset(t**2-12*t+32, t, domain=Interval.open(0, S.Infinity))] == [2, 3]
    print('PASS 10 bilingual Exercise 3.5 records with exact roots, domains and source anchors.')


if __name__ == '__main__':
    verify()
