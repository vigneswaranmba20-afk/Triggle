"""Check initial values, implicit derivatives and retained exceptional solutions."""
import sympy as s

from edition2025.ch10_ex10_5 import SOURCE, records


def verify():
    x,t=s.symbols('x t',real=True)
    F,k,M,g=s.symbols('F k M g',positive=True)
    y,C,n=s.symbols('y C n',real=True)
    V=F/k*(1-s.exp(-k*t/M))
    assert V.subs(t,0)==0 and s.simplify(M*s.diff(V,t)-(F-k*V))==0
    assert s.limit(V,k,0)==F*t/M
    u=k*k*(1-s.exp(-2*g*x/k**2))
    assert u.subs(x,0)==0
    assert s.simplify(s.diff(u,x)/2-g*(1-u/k**2))==0
    f=(1-x)/(1+x)
    assert f.subs(x,1)==0
    assert s.simplify(s.diff(f,x)-(f-1)/(x*x+x))==0
    a=s.Symbol('a',real=True)
    interior=s.asin(y)-s.asin(x)-C
    assert s.simplify(-s.diff(interior,x)/s.diff(interior,y)-s.sqrt(1-y*y)/s.sqrt(1-x*x))==0
    assert (1-y*y).subs(y,1)==(1-y*y).subs(y,-1)==0
    A=s.Symbol('A',positive=True)
    assert s.simplify(s.diff(s.log(A+s.sqrt(A*A-1)),A)-1/s.sqrt(A*A-1))==0
    ode=y*s.atan(x)-C
    assert s.simplify((1+x*x)*s.diff(ode,x)-y)==0
    assert s.diff(ode,y)==s.atan(x)
    assert s.sin(s.asin(a))==a and s.sin(s.pi-s.asin(a))==a
    eq=s.exp(-y)-C+s.exp(x)+x**4/4
    assert s.simplify(-s.diff(eq,x)/s.diff(eq,y)-(s.exp(x)+x**3)*s.exp(y))==0
    exact=(s.exp(y)+1)*s.sin(x)
    assert s.diff(exact,x)==(s.exp(y)+1)*s.cos(x)
    assert s.diff(exact,y)==s.exp(y)*s.sin(x)
    z=x/y
    assert s.diff(z,x)==1/y and s.diff(z,y)==-x/y**2
    assert s.simplify(s.diff(s.log(s.sin(A)),A)-s.cot(A))==0
    assert s.diff(-(25-x*x)**s.Rational(3,2)/3,x)==x*s.sqrt(25-x*x)
    assert s.simplify(x*s.diff(s.exp(A)*s.log(A),A).subs(A,x)-s.exp(x)*(x*s.log(x)+1))==0
    assert s.trigsimp(s.cos(x+y)+s.cos(x-y))==2*s.cos(x)*s.cos(y)
    assert s.simplify(s.diff(s.sec(y),y)-s.sec(y)*s.tan(y))==0
    primitive=A/2+s.sin(2*A)/4
    assert s.trigsimp(s.diff(primitive,A)-s.cos(A)**2)==0
    assert s.trigsimp(1/s.cos(A)**2-1-s.tan(A)**2)==0
    rows=records()
    assert len(rows)==13 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
    print('PASS 13 bilingual separable ODE items, with exact derivatives and domain cases.')


if __name__=='__main__':
    verify()
