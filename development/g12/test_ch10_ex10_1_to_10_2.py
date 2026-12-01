"""Check derivative degrees and the physical models without losing domain restrictions."""
import sympy as s

from edition2025 import ch10_ex10_1, ch10_ex10_2


def verify():
    x,y,p,q,r=s.symbols('x y p q r',real=True)
    A=3*q-5*p-4
    assert s.Poly(p+x*y-s.cot(x),p).degree()==1
    assert s.Poly(r*r-A**3,r).degree()==2
    assert not (q*q+p*p-x*s.sin(q)).is_polynomial(p,q)
    assert s.Poly((4*p+7*x)**2-p,p).degree()==2
    assert s.solve(p+p**3,p)==[0]
    assert s.Poly(y*p*(p+p**3)-x,p).degree()==4
    assert s.Poly(x**4*q*q-1-p*p,q).degree()==2
    assert s.Poly(q**6-1-p,q).degree()==6
    assert not (q-x*y-s.cos(p)).is_polynomial(p,q)
    t=s.Symbol('t')
    Y=s.Function('Y')(t)
    F=s.Function('F')(t)
    original=s.diff(Y,t,2)+5*s.diff(Y,t)+F-t**3
    reduced=s.diff(original,t).subs(s.diff(F,t),Y)
    assert reduced==s.diff(Y,t,3)+5*s.diff(Y,t,2)+Y-3*t*t
    assert s.Poly(x*y*p-s.log(x),p).degree()==1

    k,T=s.symbols('k T',positive=True)
    assert (-k*10).is_negative
    population=k*y*(500000-y)
    assert s.solve(population,y)==[0,500000]
    assert population.subs(y,250000).is_positive
    assert s.diff(k*y/T**2,T)==-2*k*y/T**3
    assert s.Rational('0.08')==s.Rational(2,25)
    assert (s.Rational(2,25)*y+400).subs(y,0)==400
    radius=s.Function('r',positive=True)(t)
    V=4*s.pi*radius**3/3
    S=4*s.pi*radius**2
    assert s.simplify(-k*S/(4*s.pi*radius**2))==-k
    delta=s.factor(s.diff(V-k*S,t))
    assert s.expand(delta-4*s.pi*(radius-2*k)*radius*s.diff(radius,t))==0
    assert (s.diff(V,t)+k*S).subs(s.diff(radius,t),-k)==0

    for module,count in ((ch10_ex10_1,10),(ch10_ex10_2,5)):
        rows=module.records()
        sources=module.SOURCE['questions']
        assert len(rows)==count and {r['key'] for r in rows}==sources.keys()
        for row in rows:
            evidence=sources[row['key']]
            assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
            assert row['prompt']==evidence['prompt']
    assert 'rate of change' in ch10_ex10_2.SOURCE['questions']['2']['sourceDiscrepancy']
    print('PASS 15 bilingual differential-equation classification and modelling items.')


if __name__=='__main__':
    verify()
