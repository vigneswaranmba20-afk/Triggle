"""Check discrete moments and continuous integrals against exact answers."""
from collections import Counter
from itertools import permutations, product

import sympy as s

from edition2025.ch11_ex11_4 import SOURCE, records


def moments(probabilities):
    assert sum(probabilities.values()) == 1
    mu, second = [sum(x**k*p for x,p in probabilities.items()) for k in [1,2]]
    return mu, second-mu**2


def check():
    rows = {row['key']: row for row in records()}
    assert len(rows) == 10 and rows.keys() == SOURCE['questions'].keys()
    x = s.symbols('x', real=True)
    R = s.Rational
    assert moments({v:R(1,10) if v in (2,5) else R(1,5) for v in range(6)}) == (R(23,10),R(281,100))
    assert moments({v:R(4-v,6) for v in (1,2,3)}) == (R(5,3),R(5,9))
    for density, a, b, expected in [
        (2*(x-1),1,2,(R(5,3),R(1,18))),
        (s.exp(-x/2)/2,0,s.oo,(2,4)),
        (R(1,30),0,30,(15,75)),
        (3*s.exp(-3*x),0,s.oo,(R(1,3),R(1,9))),
        (16*x*s.exp(-4*x),0,s.oo,(R(1,2),R(1,8))),
    ]:
        mass, mu, second = [s.integrate(x**k*density,(x,a,b)) for k in range(3)]
        assert mass == 1
        assert (mu, second-mu**2) == expected
    balls = Counter(sum(i<4 for i in pair) for pair in permutations(range(7),2))
    assert balls == {0:6,1:24,2:12}
    assert moments({k:R(count,42) for k,count in balls.items()})[0] == R(8,7)
    assert (10-3, 116-10**2) == (7,16)
    coins = Counter(sum(toss) for toss in product((0,1), repeat=4))
    assert coins == {0:1,1:4,2:6,3:4,4:1}
    assert moments({k:R(count,16) for k,count in coins.items()}) == (2,1)
    print('PASS 10 bilingual expectation and variance items with exact masses, moments and physical units.')


if __name__ == '__main__':
    check()
