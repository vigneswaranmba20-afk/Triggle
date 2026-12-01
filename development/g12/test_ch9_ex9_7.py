"""Verify Gamma moments and the unique allowed positive parameter."""
import sympy as s

from edition2025.ch9_ex9_7 import SOURCE, records


def verify():
    t=s.Symbol('t',nonnegative=True)
    alpha=s.Symbol('alpha',positive=True)
    for n in (0,1,2,4,5):
        assert s.integrate(t**n*s.exp(-t),(t,0,s.oo))==s.factorial(n)
        assert s.limit(t**n*s.exp(-t),t,s.oo)==0
    assert s.integrate(t**5*s.exp(-3*t),(t,0,s.oo))==s.Rational(40,243)
    assert s.integrate(s.exp(-t)*(1+t*t)**2,(t,0,s.oo))==29
    moment=s.integrate(s.exp(-alpha*t*t)*t**3,(t,0,s.oo))
    assert moment==1/(2*alpha*alpha)
    assert s.solve(moment-32,alpha)==[s.Rational(1,8)]
    rows=records()
    assert len(rows)==3
    assert all(r['pages']=={'en':122,'ta':127} and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    print('PASS three bilingual Gamma integrals with convergence and the positive parameter checked.')


if __name__=='__main__':
    verify()
