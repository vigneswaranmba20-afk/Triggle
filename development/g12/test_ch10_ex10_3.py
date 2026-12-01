"""Verify eliminated constants against independent representatives of each family."""
import sympy as s

from edition2025.ch10_ex10_3 import SOURCE, records


def verify():
    x,y=s.symbols('x y',real=True)
    a,b,r=s.symbols('a b r',positive=True)
    h,k,m,c=s.symbols('h k m c',real=True)
    assert s.diff(m*x+c,x,2)==s.diff(m*y+c,y,2)==0
    f=m*x+r*s.sqrt(1+m*m)
    assert s.simplify((x*s.diff(f,x)-f)**2-r*r*(1+s.diff(f,x)**2))==0
    f=s.sqrt(2*a*x-x*x)
    assert s.simplify(x*x+2*x*f*s.diff(f,x)-f*f)==0
    for direction in (-1,1):
        f=k+s.sqrt(4*direction*a*(x-h))
        assert s.simplify(s.diff(f,x)**3+2*direction*a*s.diff(f,x,2))==0
    f=c*x*x-1
    assert s.expand(x*s.diff(f,x)-2*f-2)==0
    f=b*s.sqrt(1-x*x/(a*a))
    p,q=s.diff(f,x),s.diff(f,x,2)
    assert s.simplify(x*p*p+x*f*q-f*p)==0
    f=h*s.exp(8*x)+k*s.exp(-8*x)
    assert s.expand(s.diff(f,x,2)-64*f)==0
    f=(h*s.exp(x)+k*s.exp(-x)+x*x)/x
    assert s.simplify(x*s.diff(f,x,2)+2*s.diff(f,x)+x*x-x*f-2)==0
    rows=records()
    assert len(rows)==9 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
    print('PASS nine bilingual ODE formation items, including both parabola orientations.')


if __name__=='__main__':
    verify()
