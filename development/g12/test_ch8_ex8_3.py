"""Exact checks for the continuity, domain and path arguments in Exercise 8.3."""
import sympy as s

from edition2025.ch8_ex8_3 import SOURCE, records


def verify():
    x, y, m, k = s.symbols('x y m k', real=True)
    coordinate_limit = {x: 0, y: 0}
    assert ((3*x*x-x*y)/(x*x+y*y+3)).subs({x: 1, y: 2}) == s.Rational(1,8)
    assert (x+y+2).subs(coordinate_limit) == 2
    assert s.cos(((x**3+y*y)/(x+y+2)).subs(coordinate_limit)) == 1

    a, b = s.symbols('a b', nonnegative=True)
    quotient = (b**4-a*a*b*b)/(a-b)
    # Set x=a² and y=b². Cancellation is valid off a=b on the real domain.
    simplified = s.cancel(quotient)
    assert simplified == -a*b*b-b**3
    assert simplified.subs({a:0, b:0}) == 0
    assert r'\sqrt{x}-\sqrt{y}' in SOURCE['questions']['3']['prompt'][0]['math'][0]

    assert s.limit(s.sin(y)/y,y,0) == 1
    assert s.exp(x).subs(x,0) == 1
    g = x*x*y/(x**4+y*y)
    assert s.cancel(g.subs(y,m*x)) == m*x/(m*m+x*x)
    assert g.subs(y,0) == g.subs(x,0) == 0
    assert s.cancel(g.subs(y,k*x*x)) == k/(k*k+1)
    assert s.cancel(g.subs(y,x*x)) == s.Rational(1,2)
    assert (y*y+1).is_positive
    assert s.limit(s.sin(x)/x,x,0)*s.exp(y).subs(y,0) == 1

    rows=records()
    assert len(rows) == 8 and {r['key'] for r in rows} == SOURCE['questions'].keys()
    for row in rows:
        assert row['pages'] == {'en':73,'ta':77}
        assert row['prompt'] == SOURCE['questions'][row['key']]['prompt']
    print('PASS eight bilingual two-variable limit/continuity items, including real domains and unequal path limits.')


if __name__ == '__main__':
    verify()
