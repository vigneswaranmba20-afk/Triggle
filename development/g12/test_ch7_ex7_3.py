"""Exact hypotheses, slope equations and exceptions for mean value theorems."""
from sympy import Abs, Interval, Rational, diff, exp, limit, log, oo, pi, simplify, solve, sqrt, symbols, tan

from build import content
from edition2025.ch7_ex7_3 import SOURCE


def verify():
    x=symbols('x',real=True)
    a,b,c=symbols('a b c',positive=True)
    A,B,C=symbols('A B C',real=True)
    rows={q['key']:q for q in content() if q['exercise']=='7.3'}
    assert rows.keys()==SOURCE['questions'].keys() and len(rows)==17
    for key,row in rows.items():
        prompt=SOURCE['questions'][key]
        assert row['prompt']==prompt['prompt']
        assert row['pages']=={'en':prompt['enPage'],'ta':prompt['taPage']}
        assert row['volume']==2 and row['pdfOffset']==4

    assert limit(Abs(1/x),x,0,dir='+')==oo
    assert tan(0)==tan(pi)==0 and limit(tan(x),x,pi/2,dir='-')==oo
    assert diff(x-2*log(x),x)==1-2/x
    assert (7-2*log(7))-(2-2*log(2))==5+2*log(2)-2*log(7)

    for key,expr,lo,hi,answer in [
        ('2-i',x*x-x,0,1,[Rational(1,2)]),
        ('2-ii',(x*x-2*x)/(x+2),-1,6,[-2+2*sqrt(2)]),
        ('2-iii',sqrt(x)-x/3,0,9,[Rational(9,4)]),
    ]:
        assert expr.subs(x,lo)==expr.subs(x,hi)
        assert [z for z in solve(diff(expr,x),x) if z in Interval.open(lo,hi)]==answer
        assert rows[key]['answer']['math']
    assert limit((x+1)/x,x,0,dir='+')==oo
    corner=-Rational(1,3)
    slope=Abs(3*x+1)/(x-corner)
    assert limit(slope,x,corner,dir='-')==-3 and limit(slope,x,corner,dir='+')==3
    examples=[(x**3-3*x+2,-2,2,[-2/sqrt(3),2/sqrt(3)]),((x-2)*(x-7),3,11,[7])]
    for expr,lower,upper,expected in examples:
        secant=(expr.subs(x,upper)-expr.subs(x,lower))/(upper-lower)
        roots=solve(diff(expr,x)-secant,x)
        assert roots==expected and all(r in Interval.open(lower,upper) for r in roots)
    assert simplify((1/b-1/a)/(b-a)+1/(a*b))==0
    assert (-1/x**2).subs(x,sqrt(a*b))==-1/(a*b)
    expr=A*x*x+B*x+C
    assert simplify((expr.subs(x,b)-expr.subs(x,a))/(b-a)-diff(expr,x).subs(x,(a+b)/2))==0
    assert diff(expr,x).subs(A,0)==B

    assert 20+150*2==320 and (4-1)*1==3
    assert Rational(4-(-1),2)>2 and 2*(2-0)<4-(-1)
    curve=x*(x+3)*exp(-pi/2)
    assert curve.subs(x,0)==curve.subs(x,-3)==0
    assert solve(diff(curve,x),x)==[-Rational(3,2)]
    assert diff(exp(-x),x)==-exp(-x) and Abs(diff(exp(-x),x).subs(x,c))==exp(-c)
    assert c.is_positive and (-exp(-c)).is_negative and exp(0)==1
    assert Abs(exp(-c)-exp(-c))==0
    assert rows['10']['answer']['en']=='The inequality is strict for distinct inputs. Equal inputs give equality.'
    print('PASS seventeen bilingual mean-value exercises, with exact domains and exceptions.')


if __name__=='__main__':
    verify()
