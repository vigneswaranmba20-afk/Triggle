"""Integrate and differentiate the continuous models symbolically."""
import sympy as s

from edition2025.ch11_ex11_3 import SOURCE, records


def check():
    rows = {row['key']: row for row in records()}
    assert len(rows) == 16 and rows.keys() == SOURCE['questions'].keys()
    x = s.symbols('x', real=True)
    R = s.Rational
    integral = lambda f,a,b:s.integrate(f,(x,a,b))
    assert integral(4*x*s.exp(-2*x),0,s.oo) == 1
    lower, upper = x, 2-x
    assert integral(lower,0,1) + integral(upper,1,2) == 1
    assert integral(lower,R(1,5),R(3,5)) == R(4,25)
    assert integral(upper,R(6,5),R(9,5)) == R(3,10)
    assert integral(lower,R(1,2),1)+integral(upper,1,R(3,2)) == R(3,4)
    uniform = (x-200)/400
    assert [uniform.subs(x,t) for t in [200,600]] == [0,1]
    assert s.diff(uniform,x) == R(1,400)
    assert integral(R(1,400),300,500) == R(1,2)
    cdf = 1-s.exp(-x/3)
    density = s.diff(cdf,x)
    assert integral(density,0,s.oo) == 1
    assert cdf.subs(x,0) == 0 and s.limit(cdf,x,s.oo) == 1
    assert cdf.subs(x,3) == 1-s.exp(-1)
    assert 1-cdf.subs(x,5) == s.exp(R(-5,3))
    assert cdf.subs(x,4) == 1-s.exp(R(-4,3))
    left,right = (x+1)**2/2, 1-(1-x)**2/2
    assert (left.subs(x,-1),left.subs(x,0),right.subs(x,0),right.subs(x,1)) == (0,R(1,2),R(1,2),1)
    assert s.diff(left,x) == x+1 and s.diff(right,x) == 1-x
    assert right.subs(x,R(1,2))-left.subs(x,R(-1,2)) == R(3,4)
    polynomial = (x*x+x)/2
    assert s.diff(polynomial,x)==x+R(1,2)
    assert polynomial.subs(x,0)==0 and polynomial.subs(x,1)==1
    assert polynomial.subs(x,R(3,5))-polynomial.subs(x,R(3,10)) == R(57,200)
    print('PASS 16 bilingual continuous distribution items with exact normalization, derivatives and CDF limits.')


if __name__=='__main__':
    check()
