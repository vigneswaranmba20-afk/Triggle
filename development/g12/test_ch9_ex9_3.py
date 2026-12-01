"""Check exact finite integrals, identity proofs and both singular endpoint limits."""
import sympy as s

from edition2025.ch9_ex9_3 import SOURCE, records


def verify():
    x=s.Symbol('x',real=True)
    pi=s.pi
    sin,cos,tan,exp,log=s.sin,s.cos,s.tan,s.exp,s.log
    for function,F,lower,upper,answer in [
        (1/(x*x-4),log((x-2)/(x+2))/4,3,4,log(s.Rational(5,3))/4),
        (1/(x*x+2*x+5),s.atan((x+1)/2)/2,-1,1,pi/8),
        ((1-x)/s.sqrt(1-x*x),s.asin(x)+s.sqrt(1-x*x),0,1,pi/2-1),
        (exp(x)*(1+sin(x))/(1+cos(x)),exp(x)*sin(x)/(1+cos(x)),0,pi/2,exp(pi/2)),
        (1-x*x,x-x**3/3,0,1,s.Rational(2,3)),
        ((1-x*x)/(1+x*x)**2,x/(1+x*x),0,1,s.Rational(1,2)),
    ]:
        assert s.trigsimp(s.simplify(s.diff(F,x)-function))==0
        assert s.simplify(F.subs(x,upper)-F.subs(x,lower)-answer)==0
    assert s.integrate(s.sqrt(x)*(1-x*x),(x,0,1))==s.Rational(8,21)

    h=(exp(x)-1)/(exp(x)+1)
    assert s.simplify(h.subs(x,-x)+h)==0
    odd=x*cos(h)
    assert s.simplify(odd+odd.subs(x,-x))==0

    # Change variables to t = tan x in the singular term. Its primitive is
    # (t² - ln(1+t²))/2, whose tails grow quadratically.
    primitive=(x*x-log(1+x*x))/2
    assert s.simplify(s.diff(primitive,x)-x**3/(1+x*x))==0
    assert s.limit(primitive/(x*x),x,s.oo)==s.Rational(1,2)
    assert s.limit(primitive,x,s.oo)==s.oo
    singular=tan(x)**3
    assert singular.subs(x,-x)==-singular
    assert s.integrate(sin(x)**2,(x,-pi/4,pi/4))==(pi-2)/4

    ratio=(3+cos(x))/(3-cos(x))
    assert s.simplify(ratio.subs(x,2*pi-x)-ratio)==0
    assert s.simplify(ratio.subs(x,x+pi)*ratio)==1
    assert sin(x+pi)**4*cos(x+pi)**3==-sin(x)**4*cos(x)**3
    assert s.integrate(3-5*x,(x,0,s.Rational(3,5)))+s.integrate(5*x-3,(x,s.Rational(3,5),1))==s.Rational(13,10)
    assert s.diff(sin(x)**2+cos(x)**2,x)==0
    assert s.integrate(x*sin(2*x),(x,0,pi/2))==pi/4

    A=1+tan(x)
    B=1+tan(pi/4-x)
    assert s.simplify(s.expand_trig(A*B)-2)==0
    assert s.integrate(2/(1+x)**2,(x,0,s.oo))==2
    a=s.Symbol('a',positive=True)
    assert s.simplify(1/(1+a)+1/(1+1/a))==1
    f=sin(sin(x))**2+cos(cos(x))**2
    assert s.trigsimp(f+f.subs(x,x+pi/2))==2
    assert f.subs(x,pi-x)==f

    rows=records()
    assert len(rows)==17 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    for row in rows:
        source=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':source['enPage'],'ta':source['taPage']}
        assert row['prompt']==source['prompt']
    assert 'principal value' in SOURCE['questions']['2-ii']['sourceDiscrepancy']
    print('PASS 17 bilingual definite-integral items, exact symmetries, branches and an improper endpoint divergence.')


if __name__=='__main__':
    verify()
