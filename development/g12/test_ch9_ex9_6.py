"""Verify angle-scaled trigonometric powers and the finite beta integral."""
import sympy as s

from edition2025.ch9_ex9_6 import SOURCE, records


def verify():
    x=s.Symbol('x',real=True)
    pi=s.pi
    for f,upper,expected in [
        (s.sin(x)**10,pi/2,63*pi/512),
        (s.cos(x)**7,pi/2,s.Rational(16,35)),
        (s.sin(2*x)**6,pi/4,5*pi/64),
        (s.sin(3*x)**5,pi/6,s.Rational(8,45)),
        (s.sin(x)**2*s.cos(x)**4,pi/2,pi/32),
        (s.sin(x/4)**7,2*pi,s.Rational(64,35)),
        (s.sin(x)**3*s.cos(x)**5,pi/2,s.Rational(1,24)),
        (x*x*(1-x)**3,1,s.Rational(1,60)),
    ]:
        assert s.simplify(s.integrate(f,(x,0,upper))-expected)==0
    rows=records()
    assert len(rows)==8
    assert all(r['pages']=={'en':120,'ta':125} and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    print('PASS eight bilingual reduction-formula integrals with exact values.')


if __name__=='__main__':
    verify()
