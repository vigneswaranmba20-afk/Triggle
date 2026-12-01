"""Check symbolic partial derivatives and the calculator profit model."""
import sympy as s

from edition2025.ch8_ex8_4 import SOURCE, records


def verify():
    x,y,z=s.symbols('x y z',real=True)

    def gradient(f, variables):
        return [s.diff(f,v) for v in variables]

    for f, variables, point, want in [
        (3*x*x-2*x*y+y*y+5*x+2,(x,y),(2,-5),(27,-14)),
        (3*x*x+y*y+5*x+2,(x,y),(1,-2),(11,-4)),
        (x*s.sin(x*y)+z*z*x,(x,y,z),(2,s.pi/4,1),(2,0,4)),
        (s.exp(x+3*y)*s.log(x*x+y*y),(x,y),(-1,1),(s.exp(2)*(s.log(2)-1),s.exp(2)*(3*s.log(2)+1))),
    ]:
        substitutions=dict(zip(variables,point,strict=True))
        assert all(s.simplify(d.subs(substitutions)-e)==0 for d,e in zip(gradient(f,variables),want,strict=True))

    D=y+s.sin(x)
    R=x*x+y*y
    u=x*x-3*x*y
    for f, dx, dy, mixed in [
        (3*x/D,3/D-3*x*s.cos(x)/D**2,-3*x/D**2,-3/D**2+6*x*s.cos(x)/D**3),
        (s.atan(x/y),y/R,-x/R,(x*x-y*y)/R**2),
        (s.cos(u),(3*y-2*x)*s.sin(u),3*x*s.sin(u),3*s.sin(u)+3*x*(2*x-3*y)*s.cos(u)),
    ]:
        assert s.simplify(s.diff(f,x)-dx)==s.simplify(s.diff(f,y)-dy)==0
        assert s.simplify(s.diff(dx,y)-mixed)==s.simplify(s.diff(dy,x)-mixed)==0

    U=(x*x+y*y)/(x*y)+3*z*z*y
    assert all(s.simplify(a-b)==0 for a,b in zip(gradient(U,(x,y,z)),[1/y-y/x**2,1/x-x/y**2+3*z*z,6*z*y],strict=True))
    S=x**3+y**3+z**3
    assert s.simplify(sum(gradient(s.log(S),(x,y,z)))-3*(x*x+y*y+z*z)/S)==0
    D=5*x+3*y
    for f, xy, xx, yy in [
        (x*s.exp(y)+3*x*x*y,s.exp(y)+6*x,6*y,x*s.exp(y)),
        (s.log(D),-15/D**2,-25/D**2,-9/D**2),
        (x*x+3*x*y-7*y+s.cos(5*x),3,2-25*s.cos(5*x),0),
    ]:
        assert s.simplify(s.diff(f,x,y)-xy)==s.simplify(s.diff(f,y,x)-xy)==0
        assert s.simplify(s.diff(f,x,2)-xx)==s.simplify(s.diff(f,y,2)-yy)==0
    w=1/s.sqrt(x*x+y*y+z*z)
    assert s.simplify(sum(s.diff(w,v,2) for v in (x,y,z)))==0
    V=s.exp(x)*(x*s.cos(y)-y*s.sin(y))
    assert s.simplify(s.diff(V,x,2)+s.diff(V,y,2))==0
    w=x*y+s.sin(x*y)
    assert s.diff(w,x,y)==s.diff(w,y,x)==1+s.cos(x*y)-x*y*s.sin(x*y)
    v=x**3+y**3+z**3+3*x*y*z
    assert s.diff(v,y,z)==s.diff(v,z,y)==3*x
    R=80*x+90*y+x*y/25-(x*x+y*y)/20
    C=8*x+6*y+2000
    P=R-C
    assert s.expand(P)==72*x+84*y+x*y/25-(x*x+y*y)/20-2000
    p={x:1200,y:1800}
    assert [d.subs(p) for d in gradient(P,(x,y))]==[24,-48]
    assert P.subs({**p,x:1201})-P.subs(p)==s.Rational(479,20)
    assert P.subs({**p,y:1801})-P.subs(p)==s.Rational(-961,20)

    rows=records()
    assert len(rows)==18 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':83}
        assert row['prompt']==evidence['prompt']
    print('PASS 18 bilingual partial derivative items, mixed derivatives, Laplace identities and marginal profit.')


if __name__=='__main__':
    verify()
