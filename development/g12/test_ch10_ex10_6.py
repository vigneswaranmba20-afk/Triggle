"""Check the first integrals against the original differential forms."""
import sympy as s

from edition2025.ch10_ex10_6 import SOURCE, records


def verify():
    x,y=s.symbols('x y',positive=True)
    u=s.Symbol('u',real=True)
    for first,M,N,factor in [
        (s.sin(y/x)-s.log(x),x+y*s.cos(y/x),-x*s.cos(y/x),-1/x**2),
        (x**3/y**3-3*s.log(y),-x*x*y,x**3+y**3,-3/y**4),
        (s.exp(x/y)-s.log(y),y*s.exp(x/y),-x*s.exp(x/y)-y,1/y**2),
        (3*x*x*y+2*y**3,2*x*y,x*x+2*y*y,3),
        (x*y*y-x*x*y,y*y-2*x*y,2*x*y-x*x,1),
        (s.tan(y/x)+s.log(x),-y+x*s.cos(y/x)**2,x,1/(x*x*s.cos(y/x)**2)),
        (y+3*x*s.exp(y/x),3*s.exp(y/x)*(1-y/x),1+3*s.exp(y/x),1),
        (x*x/y**2-2*s.log(y),-x*y,x*x+y*y,-2/y**3),
    ]:
        assert s.trigsimp(s.simplify(s.diff(first,x)-factor*M))==0
        assert s.trigsimp(s.simplify(s.diff(first,y)-factor*N))==0
    assert s.diff(s.tan(u),u)==1+s.tan(u)**2
    assert s.cos(s.pi/2)==0
    assert (y+3*x*s.exp(y/x)).subs({x:1,y:0})==3
    invariant=x*x/y**2-2*s.log(y)
    assert invariant.subs({x:1,y:1})==1
    for solution in (-s.E*s.sqrt(3),s.E*s.sqrt(3)):
        assert invariant.subs({x:solution,y:s.E})==1
    assert s.simplify(s.diff(y*y*(1+2*s.log(y)),y))==4*y*(s.log(y)+1)
    rows=records()
    assert len(rows)==8 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
    print('PASS eight bilingual homogeneous equations, exact differential invariants and initial values.')


if __name__=='__main__':
    verify()
