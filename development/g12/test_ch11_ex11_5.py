"""Validate binomial computations with exact probabilities and counts."""
from fractions import Fraction as F
from itertools import product
from math import comb

import sympy as s

from edition2025.ch11_ex11_5 import SOURCE, records


def distribution(n, p):
    masses = [comb(n,k)*p**k*(1-p)**(n-k) for k in range(n+1)]
    assert sum(masses) == 1
    return masses


def enumerate_prob(n, p, condition):
    return sum(p**sum(outcome)*(1-p)**(n-sum(outcome))
               for outcome in product((0,1),repeat=n) if condition(sum(outcome)))


def check():
    rows = {row['key']:row for row in records()}
    assert len(rows) == 18 and rows.keys() == SOURCE['questions'].keys()
    for n,p,k,expected in [
        (6,F(1,3),3,F(160,729)),
        (10,F(1,5),4,F(860160,9765625)),
        (9,F(1,2),7,F(9,128)),
        (10,F(1,4),4,F(76545,524288)),
        (5,F(3,4),3,F(135,512)),
        (10,F(1,20),2,45*F(1,20)**2*F(19,20)**8),
        (12,F(9,10),10,66*F(9,10)**10*F(1,10)**2),
        (18,F(1,3),3,816*F(1,3)**3*F(2,3)**15),
    ]:
        assert distribution(n,p)[k]==expected
        if n<=12:
            assert enumerate_prob(n,p,lambda x:x==k)==expected
    assert sum(distribution(10,F(1,4))[1:]) == 1-F(3,4)**10
    assert sum(distribution(10,F(1,20))[1:]) == 1-F(19,20)**10
    lights=distribution(12,F(9,10))
    assert sum(lights[11:])==F(21,10)*F(9,10)**11
    assert sum(lights[:11])==1-sum(lights[11:])
    assert sum(distribution(18,F(1,3))[2:])==1-10*F(2,3)**18
    for n,p,expected in [
        (100,F(1,2),(50,25)),
        (240,F(1,6),(40,F(100,3))),
        (18,F(1,3),(6,4)),
        (6,F(1,3),(2,F(4,3))),
        (5,F(1,5),(1,F(4,5))),
    ]:
        masses = distribution(n,p)
        mu = sum(k*mass for k,mass in enumerate(masses))
        variance = sum((k-mu)**2*mass for k,mass in enumerate(masses))
        assert (mu,variance)==expected
    p=s.symbols('p')
    equality = 4*comb(6,4)*p**4*(1-p)**2-comb(6,2)*p**2*(1-p)**4
    assert set(s.solve(equality,p))=={0,1,s.Rational(1,3),-1}
    assert distribution(6,F(0))==[1,0,0,0,0,0,0]
    assert distribution(6,F(1))==[0,0,0,0,0,0,1]
    assert rows['8']['answer']['math'][-1]==r'\begin{array}{c|ccc}p&X&\mu&\sigma\\\hline 0&0&0&0\\1&6&6&0\end{array}'
    assert distribution(5,F(1,5))[1:3]==[F('0.4096'),F('0.2048')]
    print('PASS 18 bilingual binomial items with exact parameters, tails, moments and boundary cases.')


if __name__=='__main__':
    check()
