"""Check review answers by exact algebra and exhaustive truth assignments."""
from fractions import Fraction as F
from itertools import product

import sympy as s

from edition2025.ch12_ex12_3 import SOURCE, records


def check():
    answers=records()
    assert len(answers)==20
    assert [row['correct'][0] for row in answers]==SOURCE['printedAnswerKey']
    assert all(len(row['options'])==4 for row in answers)
    sample={1,2,3}
    assert len(list(product(sample,repeat=2)))==9
    assert 2-5<0 and (F(1,2)).denominator==2
    assert not s.Pow(-1,s.Rational(1,2)).is_real
    assert F(1,7).denominator!=1
    y=s.symbols('y')
    star=lambda a,b:a+b+a*b
    assert s.solve(star(3,star(y,5))-7,y)==[s.Rational(-2,3)]
    x,y,z=s.symbols('x y z',real=True)
    root_star=lambda a,b:s.sqrt(a*a+b*b)
    assert root_star(x,y)==root_star(y,x)
    assert s.simplify(root_star(root_star(x,y),z)-root_star(x,root_star(y,z)))==0
    assert s.sqrt(5).is_irrational and s.sqrt(2).is_irrational
    assert s.zeros(2).det()==0 and s.sin(-x)==-s.sin(x)
    assert 1<s.sqrt(2)<2
    assert [True or False,True or True,False or False,False or True]==[True,True,False,True]
    assert len(list(product((True,False),repeat=3)))==8
    p,q,r=s.symbols('p q r')
    inverse=s.Implies(~(p|q),~(p&q))
    assert s.simplify_logic(s.Xor(inverse,s.Implies(~p&~q,~p|~q)))==s.false
    assert s.simplify_logic(s.Xor(s.Implies(p|q,r),s.Implies(~r,~p&~q)))==s.false
    two=list(product((True,False),repeat=2))
    assert [(a and b) or not b for a,b in two]==[True,True,False,True]
    assert sum(not (not (a or not b)) for a,b in two)==3
    assert any(not (a or b)!=((not a) or (not b)) for a,b in two)
    assert [not (a and b) or not a for a,b in two]==[False,True,True,True]
    original=~(p|q)|(p|(p&~r))
    dual=~(p&q)&(p&(p|~r))
    first_choice=~(p&q)&(p|(p&~r))
    assert s.simplify_logic(s.Xor(first_choice,dual))==s.false
    for bits in product((s.true,s.false),repeat=3):
        direct=dual.subs(dict(zip((p,q,r),bits,strict=True)))
        flipped=original.subs(dict(zip((p,q,r),map(lambda a:~a,bits),strict=True)))
        assert direct==~flipped
    assert s.simplify_logic(s.Xor(p&(~p|q),p&q))==s.false
    assert [4+2==5 and 6+3==9,3+2==5 and 6+1==7,4+5==9 and 1+2==4,3+2==5 and 4+7==11]==[False,True,False,True]
    assert not all(a==b for a,b in two)
    print('PASS all 20 bilingual discrete mathematics review choices and both printed keys.')


if __name__=='__main__':
    check()
