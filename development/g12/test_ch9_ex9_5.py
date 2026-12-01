"""Verify substitutions and convergence using exact endpoint limits."""
import sympy as s

from edition2025.ch9_ex9_5 import SOURCE, records


def verify():
    t=s.Symbol('t',nonnegative=True)
    dx=1/(1+t*t)
    assert s.simplify(dx/(1+5/(1+t*t)))==1/(t*t+6)
    assert s.simplify(dx/(5+4*t*t/(1+t*t)))==1/(9*t*t+5)
    for a,b in [(6,1),(5,9)]:
        F=s.atan(s.sqrt(s.Rational(b,a))*t)/s.sqrt(a*b)
        assert s.simplify(s.diff(F,t)-1/(a+b*t*t))==0
        assert s.limit(F,t,s.oo)-F.subs(t,0)==s.pi/(2*s.sqrt(a*b))
    rows=records()
    assert len(rows)==2
    assert all(r['pages']=={'en':117,'ta':122} and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    print('PASS two bilingual tangent substitutions with convergent transformed limits.')


if __name__=='__main__':
    verify()
