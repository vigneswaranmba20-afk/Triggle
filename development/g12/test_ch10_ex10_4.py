"""Verify solutions by substitution, including the positive initial-value branch."""
import sympy as s

from edition2025.ch10_ex10_4 import SOURCE, records


def verify():
    x,m,a,b,n=s.symbols('x m a b n',real=True)
    f=2*x*x
    assert s.expand(x*s.diff(f,x)-2*f)==0
    f=a*s.exp(x)+b*s.exp(-x)
    assert s.diff(f,x,2)==f
    f=s.exp(m*x)
    assert s.solve(s.diff(f,x)+2*f,m)==[-2]
    assert s.solve(s.diff(f,x,2)-5*s.diff(f,x)+6*f,m)==[2,3]
    f=s.sqrt((x+48)/2)
    assert f.subs(x,2)==5 and s.simplify(4*f*s.diff(f,x))==1
    f=s.exp(-x)+m*x+n
    assert s.exp(x)*s.diff(f,x,2)-1==0
    f=a*x+b/x
    assert s.simplify(x*x*s.diff(f,x,2)+x*s.diff(f,x)-f)==0
    f=a*s.exp(-3*x)+b
    assert s.diff(f,x,2)+3*s.diff(f,x)==0
    A=s.Symbol('A',positive=True)
    f=s.sqrt(2*A*(x+A**s.Rational(2,3)))
    p=s.simplify(f*s.diff(f,x))
    assert p==A
    assert s.simplify((f*f-2*x*p)**3-8*p**5)==0
    f=a*s.cos(b*x)
    assert s.diff(f,x,2)+b*b*f==0
    rows=records()
    assert len(rows)==10 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
    print('PASS ten bilingual ODE substitution and initial-value items.')


if __name__=='__main__':
    verify()
