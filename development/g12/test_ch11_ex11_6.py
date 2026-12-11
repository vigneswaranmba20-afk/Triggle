"""Verify the review questions, including ambiguous alternatives."""
from fractions import Fraction as F
from itertools import product
from math import comb

import sympy as s

from edition2025.ch11_ex11_6 import SOURCE, records


def check():
    answers = records()
    assert len(answers) == 20
    assert all(len(row['options'])==4 for row in answers)
    actual = [row['correct'][0] if row['correct'] else None for row in answers]
    printed = SOURCE['printedAnswerKey']
    assert actual == printed[:9]+[None]+printed[10:]
    assert '1/64' in SOURCE['questions']['10']['sourceDiscrepancy']
    by_key={row['key']:row for row in answers}
    assert r'p=1/4\implies P(X\ge4)=1/64' in by_key['10']['answer']['math']
    assert r'P(X=0)=1\quad(p=0)' in by_key['11']['answer']['math']
    assert by_key['18']['prompt'][0]['ta'].endswith('«(2X-3)»-ன் பரவல்')
    assert 'சீரான' not in by_key['3']['prompt'][0]['ta']
    assert 'fair die' in by_key['3']['prompt'][0]['en']
    assert '3 possible destructives' in by_key['10']['prompt'][0]['en']
    assert by_key['20']['options'][2]['math'] == [r'\dfrac{19^3}{20^3}']

    x = s.symbols('x', real=True)
    l = s.symbols('ell', positive=True)
    assert s.integrate(2/x**3,(x,1,s.oo))==1
    assert s.integrate(2/x**2,(x,1,s.oo))==2
    assert s.integrate(2/x,(x,1,s.oo))==s.oo
    assert s.integrate(x/l,(x,0,l))==l/2
    assert s.integrate((x-l/2)**2/l,(x,0,l))==l**2/12
    assert F(sum(-k*k for k in range(1,6))+36, 6)==F(-19,6)
    assert sum(a+b==7 for a,b in product(range(1,7),range(1,5)))==4
    assert 25*F(4,5)*F(1,5)==4
    for n in range(6):
        support = {sum(sample)-sample.count(0) for sample in product((0,1),repeat=n)}
        assert support == {2*k-n for k in range(n+1)}
    assert [F(b-a,12) for a,b in [(0,12),(5,17),(7,19),(16,24)]] == [1,1,1,F(2,3)]
    buses = [42,36,34,48]
    assert F(sum(k*k for k in buses),sum(buses)) == F(163,4)
    assert F(sum(buses),len(buses)) == 40
    assert sum(F(i+j)*p*q for i,p in enumerate([F(2,5),F(3,5)])
               for j,q in enumerate([F(1,2),F(1,2)]))==F(11,10)
    for p, target in [(F(1,4),F(1,64)),(F(1,3),F(11,243))]:
        assert sum(p**sum(toss)*(1-p)**(5-sum(toss))
                   for toss in product((0,1),repeat=5) if sum(toss)>=4)==target
    p = s.symbols('p')
    assert set(s.solve(p-3*p*(1-p),p))=={0,s.Rational(2,3)}
    assert 10*F(3,5)==6 and 10*F(3,5)*F(2,5)==F(12,5)
    a,b,k=s.symbols('a b k')
    assert s.solve([s.integrate(a*x+b,(x,0,1))-1,
                    s.integrate(x*(a*x+b),(x,0,1))-s.Rational(7,12)],(a,b))=={a:1,b:s.Rational(1,2)}
    assert set(s.solve(1+k+k**2-7,k))=={-3,2}
    assert s.solve(s.integrate(2*x,(x,0,l))-1,l)==[1]
    assert sum(F(n*(n+3),15) for n in range(-2,3))==F(2,3)
    transformed={2*x-3: mass for x,mass in ((0,F(3,5)),(1,F(2,5)))}
    assert transformed=={-3:F(3,5),-1:F(2,5)}
    mean=sum(value*mass for value,mass in transformed.items())
    assert sum((value-mean)**2*mass for value,mass in transformed.items())==F(24,25)
    equality = 9*comb(6,4)*p**4*(1-p)**2-comb(6,2)*p**2*(1-p)**4
    assert set(s.solve(equality,p))=={0,1,s.Rational(1,4),s.Rational(-1,2)}
    sales = sum(F(1,20)**sum(toss)*F(19,20)**(3-sum(toss))
                for toss in product((0,1),repeat=3) if sum(toss)==2)
    assert sales == F(57, 20**3)
    correlated_sales = {(0, 0, 0): F(19, 20), (1, 1, 1): F(1, 20)}
    assert all(sum(outcome[i] * chance for outcome, chance in correlated_sales.items()) == F(1, 20)
               for i in range(3))
    assert sum(chance for outcome, chance in correlated_sales.items() if sum(outcome) == 2) == 0
    print('PASS 20 bilingual probability review items, the printed key and its unscored ambiguity.')


if __name__=='__main__':
    check()
