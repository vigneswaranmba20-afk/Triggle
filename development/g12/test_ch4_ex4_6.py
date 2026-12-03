"""Verify all printed choices and independent exact Chapter 4 answers."""
from sympy import Interval, Rational, acos, asin, atan, cos, expand_trig, oo, pi, reduce_inequalities, simplify, sin, sqrt, symbols, tan

from build import content
from edition2025.ch4_ex4_6 import SOURCE


def verify():
    x = symbols('x', real=True)
    q = Rational
    rows = [row for row in content() if row['exercise']=='4.6']
    assert [row['key'] for row in rows] == list(SOURCE['questions'])
    for index,row in enumerate(rows):
        evidence=SOURCE['questions'][row['key']]
        assert row['prompt']==evidence['prompt'] and row['options']==evidence['options']
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert len(row['options'])==4
        assert row['correct']==([1,4] if index==9 else [SOURCE['printedAnswerKey'][index]])
    assert sin(pi/2-x)==cos(x)
    assert reduce_inequalities([pi/2-x>=-pi/2,pi/2-x<=pi/2],x).as_set()==Interval(0,pi)
    assert pi-2*pi/3==pi/3
    for argument in (q(3,5),q(12,13)):
        assert cos(pi/2-asin(argument))==argument
        assert 0<pi/2-asin(argument)<pi
    assert sin(pi/4)==1/sqrt(2)
    assert 1**2017+1**2018+1**2019-q(9,3)==0
    assert pi/2-2*pi/5==pi/10
    assert reduce_inequalities([x-1>=0,x-1<=1],x).as_set()==Interval(1,2)
    assert cos(pi/2+asin(q(1,5)))==-q(1,5)
    assert simplify(expand_trig(tan(atan(q(1,4))+atan(q(2,9)))))==q(1,2)
    assert cos(2*atan(q(1,2))).expand(trig=True).simplify()==q(3,5)
    assert 0<2*atan(q(1,2))<pi
    assert 0<q(1,2)*asin(q(3,5))<atan(q(1,2))
    assert 0<q(1,2)*atan(q(3,5))<atan(q(1,2))
    assert reduce_inequalities([x*x>=2,x*x<=4],x).as_set()==Interval(-2,-sqrt(2))|Interval(sqrt(2),2)
    assert simplify(expand_trig(tan(atan(q(1,2))+atan(q(1,3)))))==1
    assert asin(tan(pi/4))-asin(sqrt(q(3,4)))==pi/6
    assert [i for i,p in enumerate((x*x-x-6,x*x-x-12,x*x+x-12,x*x+x-6),1) if p.subs(x,4)==0]==[2]
    domain=reduce_inequalities([3/x>=0,3/x<=1],x).as_set()
    assert domain==Interval(3,oo)
    assert -3 not in domain and (-3)**2-(-3)-12==0
    assert expand_trig(cos(2*x))==2*cos(x)**2-1
    assert simplify(1-2*sin(x)**2-(2*cos(x)**2-1))==0
    assert cos(2*(pi/2))==-1
    assert simplify(expand_trig(sin(2*atan(x)))-2*x/(1+x*x))==0
    assert 2*atan(1)==pi/2 and 2*atan(-1)==-pi/2
    assert tan((atan(1/sqrt(3))+pi/2)/2)==sqrt(3)
    assert simplify(sin(atan(q(1,2)))-1/sqrt(5))==0
    assert cos(asin(q(4,5)))==q(3,5)
    assert simplify(sin(atan(x))-x/sqrt(1+x*x))==0
    print('PASS 20 bilingual Exercise 4.6 records, including both equivalent options for Q10.')


if __name__ == '__main__':
    verify()
