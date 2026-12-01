"""Differentiate the proposed primitives and verify the four definite values."""
import sympy as s

from edition2025.ch9_ex9_4 import SOURCE, records


def verify():
    x=s.Symbol('x',real=True)
    pi=s.pi
    for f,F,upper,expected in [
        (x**3*s.exp(-2*x),-s.exp(-2*x)*(4*x**3+6*x*x+6*x+3)/8,1,(3-19*s.exp(-2))/8),
        (x*s.sin(3*x),-x*s.cos(3*x)/3+s.sin(3*x)/9,pi/4,(pi/12+s.Rational(1,9))/s.sqrt(2)),
        (x*s.exp(x),s.exp(x)*(x-1),pi/4,1+s.exp(pi/4)*(pi/4-1)),
        (x*x*s.cos(2*x),x*x*s.sin(2*x)/2+x*s.cos(2*x)/2-s.sin(2*x)/4,pi/2,-pi/4),
    ]:
        assert s.simplify(s.diff(F,x)-f)==0
        assert s.simplify(F.subs(x,upper)-F.subs(x,0)-expected)==0
    assert s.atan(1)==pi/4 and s.asin(1/s.sqrt(2))==pi/4
    assert s.diff(s.atan(x),x)==1/(1+x*x)
    assert s.diff(s.asin(x),x)==1/s.sqrt(1-x*x)
    rows=records()
    assert len(rows)==4
    assert all(r['pages']=={'en':115,'ta':120} and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    print('PASS four bilingual integration-by-parts items and exact inverse function bounds.')


if __name__=='__main__':
    verify()
