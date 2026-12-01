"""Exact inflection, concavity and local-extremum checks."""
from sympy import Rational, cos, diff, exp, log, pi, simplify, sin, solve, symbols

from build import content
from edition2025.ch7_ex7_7 import SOURCE


def verify():
    x=symbols('x',real=True)
    rows={row['key']:row for row in content() if row['exercise']=='7.7'}
    assert rows.keys()==SOURCE['questions'].keys() and len(rows)==7
    for key,row in rows.items():
        evidence=SOURCE['questions'][key]
        assert row['prompt']==evidence['prompt']
        assert row['pages']=={'en':44,'ta':46}

    polynomial=x*(x-4)**3
    assert simplify(diff(polynomial,x,2)-12*(x-2)*(x-4))==0
    assert [polynomial.subs(x,p) for p in (2,4)]==[-16,0]
    trig=sin(x)+cos(x)
    points=[3*pi/4,7*pi/4]
    assert [trig.subs(x,p) for p in points]==[0,0]
    assert [diff(trig,x,2).subs(x,p).is_positive for p in (pi/2,pi,2*pi)]==[False,True,False]
    hyperbolic=(exp(x)-exp(-x))/2
    assert simplify(diff(hyperbolic,x,2)-hyperbolic)==0 and solve(hyperbolic,x)==[0]
    assert rows['1-iii']['answer']['math']==['(0,0)']

    polynomial=-3*x**5+5*x**3
    derivative=diff(polynomial,x)
    assert solve(derivative,x)==[-1,0,1]
    assert [diff(derivative,x).subs(x,k) for k in (-1,0,1)]==[30,0,-30]
    assert [polynomial.subs(x,k) for k in (-1,1)]==[-2,2]
    assert [derivative.subs(x,k).is_positive for k in (-Rational(1,2),Rational(1,2))]==[True,True]
    f=x*log(x)
    assert solve(diff(f,x),x)==[exp(-1)] and diff(f,x,2).subs(x,exp(-1))==exp(1)
    assert f.subs(x,exp(-1))==-exp(-1)
    f=x*x*exp(-2*x)
    assert solve(diff(f,x),x)==[0,1]
    assert [diff(f,x,2).subs(x,k) for k in (0,1)]==[2,-2*exp(-2)]
    assert f.subs(x,1)==exp(-2) and f.subs(x,0)==0

    f=4*x**3+3*x*x-6*x+1
    assert solve(diff(f,x),x)==[-1,Rational(1,2)]
    assert [f.subs(x,k) for k in (-1,Rational(1,2))]==[6,-Rational(3,4)]
    inflection=solve(diff(f,x,2),x)[0]
    assert inflection==-Rational(1,4) and f.subs(x,inflection)==Rational(21,8)
    print('PASS seven bilingual concavity, inflection and second-derivative solutions.')


if __name__=='__main__':
    verify()
