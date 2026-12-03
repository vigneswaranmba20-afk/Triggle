"""Independently verify 20 integration choices and printed domain issues."""
import sympy as s

from edition2025.ch9_ex9_10 import SOURCE, records


def verify():
    x,y,a,t=s.symbols('x y a t',real=True)
    pi=s.pi
    R=s.Rational
    assert s.integrate(1/s.sqrt(4-9*x*x),(x,0,R(2,3)))==pi/6
    assert s.integrate(abs(x),(x,-1,2))==R(5,2)
    n=s.Symbol('n',integer=True)
    m=2*n+1
    assert s.sin(m*pi)==0 and s.cos(m*pi)==-1
    assert s.cos(pi-x)**2==s.cos(x)**2
    assert s.integrate(s.sin(x)**2*s.cos(x),(x,-pi/2,pi/2))==R(2,3)
    u=s.Symbol('u',positive=True)
    assert s.simplify(s.diff(s.atan(u)+s.atan(1/u),u))==0
    assert 2*s.atan(1)*8==4*pi
    P=2*x**7-3*x**5+7*x**3-x
    assert P.subs(x,-x)==-P
    assert s.integrate(s.sec(x)**2,(x,-pi/4,pi/4))==2
    assert s.diff(s.integrate(t*s.cos(t),(t,0,x)),x)==x*s.cos(x)
    assert s.solve(y*y-4,y)==[-2,2]
    assert s.integrate(1-y*y/4,(y,-2,2))==R(8,3)
    assert s.integrate(x*(1-x)**99,(x,0,1))==R(1,10100)
    assert s.simplify(1/(1+u)+1/(1+1/u))==1
    assert s.cos(pi-x)==-s.cos(x)
    assert s.solve(n*(n+1)-90,n)==[-10,9]
    assert s.gamma(9+2)/s.gamma(9)==90 and s.gamma(-10)==s.zoo
    assert s.integrate(s.cos(3*x)**3,(x,0,pi/6))==R(2,9)
    assert s.integrate(s.sin(x)**4,(x,0,pi))==3*pi/8
    assert s.integrate(s.exp(-3*x)*x*x,(x,0,s.oo))==R(2,27)
    assert s.integrate(1/(4+x*x),(x,0,2))==pi/8
    assert s.diff(s.atan(a/2),a).is_positive
    assert pi*s.integrate(x*(a-x),(x,0,a))==pi*a**3/6
    assert pi*s.integrate(x*(-2-x),(x,-2,0))==4*pi/3
    assert pi*s.integrate(x*(0-x),(x,0,0))==0
    assert s.simplify(s.diff(x*x,x)/(2*x*x)-1/x)==0
    assert (x*x).subs(x,3)==9 and (s.exp(s.sin(u))/u).is_positive
    assert s.integrate(t*t*s.cos(t),(t,0,pi/2))==pi**2/4-2
    assert s.integrate(s.cos(t)**4,(t,0,pi/2))==3*pi/16
    integrand=(4-x*x)**R(3,2)
    assert s.integrate(integrand,(x,0,2))==3*pi
    assert s.integrate(integrand,(x,0,-2))==-3*pi
    assert s.integrate(integrand,(x,0,0))==0

    f=1/(1+t)
    integral_equation=s.integrate(f,(t,0,x))-x-s.integrate(t*f,(t,x,1))
    # Differentiation determines the shape, but the original equation also
    # imposes a constant constraint at x=1. Check that constraint separately.
    assert s.simplify(s.diff(integral_equation,x))==0
    assert integral_equation.subs(x,1)==s.log(2)-1
    assert f.subs(t,1)==R(1,2)
    expected=[1,3,3,4,4,3,3,3,2,1,4,2,2,4,4,4,3,4,2,1]
    assert SOURCE['printedAnswerKey']==expected
    rows=records()
    for row,key in zip(rows,expected,strict=True):
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
        assert row['options']==evidence['options'] and len(row['options'])==4
        assert row['correct']==([] if row['key']=='20' else [key])
    answers={row['key']:row['answer']['math'] for row in rows}
    assert answers['16']==[r'V=\dfrac{\pi|a|^3}{6}']
    assert answers['19']==[r'I=\dfrac{3\pi a|a|^3}{16}']
    print('PASS 20 bilingual integration MCQs including the contradiction in the last printed problem.')


if __name__=='__main__':
    verify()
