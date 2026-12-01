"""Exact domain, stationary values and monotonicity checks for Exercise 7.6."""
from sympy import Rational, diff, exp, expand_trig, log, pi, simplify, sin, cos, solve, sqrt, symbols

from build import content
from edition2025.ch7_ex7_6 import SOURCE


def verify():
    x=symbols('x',real=True)
    rows={row['key']:row for row in content() if row['exercise']=='7.6'}
    assert rows.keys()==SOURCE['questions'].keys() and len(rows)==9
    for key,row in rows.items():
        evidence=SOURCE['questions'][key]
        assert row['prompt']==evidence['prompt']
        assert row['pages']=={'en':40,'ta':41}

    for function,bounds,expected,minimum,maximum in [
        (x*x-12*x+10,(1,7),[6],-26,-1),
        (3*x**4-4*x**3,(-1,2),[0,1],-1,16),
        (6*x**4-3*x,(-1,1),[Rational(1,2)],-Rational(9,8),9),
        (2*cos(x)+sin(2*x),(0,pi/2),[pi/6],0,3*sqrt(3)/2),
    ]:
        lower,upper=bounds
        derivative=diff(function,x)
        if function.has(sin):
            assert simplify(expand_trig(derivative)+2*(2*sin(x)-1)*(sin(x)+1))==0
            roots=[pi/6]
        else:
            roots=solve(derivative,x)
        assert [root for root in roots if lower<root<upper]==expected
        values=[function.subs(x,point) for point in (lower,*expected,upper)]
        assert min(values)==minimum and max(values)==maximum
    assert rows['1-iii']['answer']['math']==[r'f\left(\dfrac18\right)=-\dfrac98']

    cubic=2*x**3+3*x*x-12*x
    d=diff(cubic,x)
    assert simplify(d-6*(x+2)*(x-1))==0
    assert [cubic.subs(x,z) for z in (-2,1)]==[20,-7]
    assert [d.subs(x,z).is_positive for z in (-3,0,2)]==[True,False,True]
    assert simplify(diff(x/(x-5),x)+5/(x-5)**2)==0
    assert simplify(diff(exp(x)/(1-exp(x)),x)-exp(x)/(1-exp(x))**2)==0
    assert solve(1-exp(x),x)==[0]

    f=x**3/3-log(x)
    assert solve(diff(f,x),x)==[1]
    assert f.subs(x,1)==Rational(1,3)
    trig=sin(x)*cos(x)+5
    assert simplify(diff(trig,x)-cos(2*x))==0
    assert [trig.subs(x,i*pi/4) for i in (1,3,5,7)]==[Rational(11,2),Rational(9,2)]*2
    assert [diff(trig,x).subs(x,i*pi/2).is_positive for i in range(5)]==[True,False,True,False,True]
    print('PASS nine bilingual absolute extrema and monotonicity solutions.')


if __name__=='__main__':
    verify()
