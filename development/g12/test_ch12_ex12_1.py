"""Verify laws and counterexamples using exact algebra and finite tables."""
from fractions import Fraction as F
from itertools import product
import re

import sympy as s

from edition2025.ch12_ex12_1 import SOURCE, records


def check():
    rows = {row['key']:row for row in records()}
    assert len(rows)==18 and rows.keys()==SOURCE['questions'].keys()
    assert all(min(a,b) in range(1,6) for a,b in product(range(1,6),repeat=2))
    assert not s.sqrt(-1).is_real and (F(2)**-1+F(-1)**2).denominator==2
    a,b,c,d,x,y,z=s.symbols('a b c d x y z')
    assert 3+F(-7,15)+3*F(-7,15)-7==F(-88,15)
    assert s.expand((a+b*s.sqrt(5))*(c+d*s.sqrt(5))) == ac_ad(a,b,c,d)
    avg=lambda a,b:(a+b)/2
    assert avg(avg(0,0),4)==2 and avg(0,avg(0,4))==1
    assert s.solve(avg(x,y)-x,y)==[x]
    table=(('b','c','a'),('c','b','a'),('a','a','c'))
    assert all(table[i][j]==table[j][i] for i,j in product(range(3),repeat=2))
    incomplete=((0,2,1,3),(3,0,1,2),(2,3,0,0),(3,1,0,2))
    assert incomplete[0][1] != incomplete[1][0]
    assert incomplete[incomplete[0][0]][1] != incomplete[0][incomplete[0][1]]
    A=(1,0,1,0,0,1,0,1,1,0,0,1)
    B=(0,1,0,1,1,0,1,0,1,0,0,1)
    C=(1,1,0,1,0,1,1,0,1,1,1,1)
    union=tuple(a|b for a,b in zip(A,B,strict=True))
    intersection=tuple(a&b for a,b in zip(A,B,strict=True))
    for key, exact in [('8-i',union),('8-ii',intersection),
                       ('8-iii',tuple(a&c for a,c in zip(union,C,strict=True)))]:
        values=re.search(r'\\begin\{pmatrix\}(.+)\\end\{pmatrix\}',rows[key]['answer']['math'][0])[1]
        assert tuple(map(int,re.findall(r'[01]',values)))==exact
    assert tuple(a|c for a,c in zip(intersection,C,strict=True))==C
    J=s.ones(2)
    assert (x*J)*(y*J)==2*x*y*J
    assert (J/2)*(x*J)==x*J
    assert (x*J)*(J/(4*x))==J/2
    star=lambda a,b:a+b-a*b
    assert s.expand(1-star(x,y)-(1-x)*(1-y))==0
    assert s.expand(star(star(x,y),z)-star(x,star(y,z)))==0
    assert star(x,0)==x and s.cancel(star(x,x/(x-1)))==0
    assert s.cancel(x/(x-1)-1)==1/(x-1)
    print('PASS 18 bilingual binary-operation items with symbolic matrix laws and finite counterexamples.')


def ac_ad(a,b,c,d):
    return s.expand((a*c+5*b*d)+(a*d+b*c)*s.sqrt(5))


if __name__=='__main__':
    check()
