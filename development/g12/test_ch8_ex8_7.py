"""Check dilation powers and Euler identities independently with symbolic derivatives."""
import sympy as s

from edition2025.ch8_ex8_7 import SOURCE, records


def verify():
    x,y,z=s.symbols('x y z',real=True)
    L=s.Symbol('L',positive=True)
    variables=(x,y,z)
    dilation=dict(zip(variables,(L*v for v in variables),strict=True))

    def scaled(f):
        return f.subs(dilation,simultaneous=True)

    def euler(f):
        return sum(v*s.diff(f,v) for v in variables)

    f=x*x*y+6*x**3+7
    assert f.subs({x:0,y:0})==7 and f.subs({x:1,y:0})!=f.subs({x:2,y:0})
    h=(6*x*x*y**3-s.pi*y**5+9*x**4*y)/(2020*x*x+2019*y*y)
    assert s.simplify(scaled(h)-L**3*h)==0
    g=s.sqrt(3*x*x+5*y*y+z*z)/(4*x+7*y)
    assert s.simplify(scaled(g)-g)==0
    assert g.subs({x:-1,y:0,z:0})==-g.subs({x:1,y:0,z:0})
    U=x*y+s.sin((y*y-2*z*z)/(x*y))
    on_ray=U.subs({x:L,y:L,z:0})
    assert on_ray==L*L+s.sin(1) and s.limit(on_ray,L,0,dir='+')==s.sin(1)
    f=x**3-2*x*x*y+3*x*y*y+y**3
    assert s.expand(scaled(f)-L**3*f)==s.expand(euler(f)-3*f)==0
    g=x*s.log(y/x)
    assert s.simplify(scaled(g)-L*g)==s.simplify(euler(g)-g)==0
    u=(x*x+y*y)/s.sqrt(x+y)
    assert s.simplify(euler(u)-s.Rational(3,2)*u)==0
    v=s.log((x*x+y*y)/(x+y))
    assert s.simplify(euler(v)-1)==0
    ratio=(5*x**3*y**4+7*y*y*x*z**4-75*y**3*z**4)/(x*x+y*y)
    assert s.simplify(scaled(ratio)-L**5*ratio)==0
    assert s.simplify(euler(s.log(ratio))-5)==0

    rows=records()
    assert len(rows)==9 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    assert all(r['pages']=={'en':86,'ta':90} and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    print('PASS nine bilingual homogeneous-function items and Euler identities, including dilation sign and logarithm domains.')


if __name__=='__main__':
    verify()
