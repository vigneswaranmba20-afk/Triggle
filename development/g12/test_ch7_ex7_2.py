"""Independent slope, contact and singular-case checks for Exercise 7.2."""
from sympy import Matrix, Rational, cos, diff, exp, limit, pi, simplify, sin, solve, symbols, trigsimp

from build import content
from edition2025.ch7_ex7_2 import SOURCE


def verify():
    x,y,t,a,b,h=symbols('x y t a b h',real=True)
    rows={r['key']:r for r in content() if r['exercise']=='7.2'}
    assert rows.keys()==SOURCE['questions'].keys()
    for key,row in rows.items():
        source=SOURCE['questions'][key]
        assert row['prompt']==source['prompt']
        assert row['pages']=={'en':source['enPage'],'ta':source['taPage']}
        assert row['volume']==2 and row['pdfOffset']==4

    assert diff(x**4+2*x*x-x,x).subs(x,1)==7
    xp=a*cos(t)**3
    yp=b*sin(t)**3
    assert diff(xp,t).subs(t,pi/2)==diff(yp,t).subs(t,pi/2)==0
    assert limit((xp/(yp-b)).subs(t,pi/2+h),h,0)==0
    assert rows['1-ii']['answer']['math']==['x=0']
    f=x*x-5*x+4
    root=solve(diff(f,x)+3,x)[0]
    assert (root,f.subs(x,root))==(1,0)
    f=x**3-6*x*x+x+3
    assert [(root,f.subs(x,root)) for root in solve(diff(f,x)-1,x)]==[(0,3),(4,-25)]
    implicit=y*y-4*x*y-x*x-5
    contacts=solve([implicit,diff(implicit,x)],(x,y))
    assert contacts==[(-2,1),(2,-1)]
    assert all(diff(implicit,y).subs({x:p,y:q})!=0 for p,q in contacts)

    for key,curve,contact,tangent,normal in [
        ('5-i',x*x-x**4,1,-2*(x-1),(x-1)/2),
        ('5-ii',x**4+2*exp(x),0,2*x+2,2-x/2),
        ('5-iii',x*sin(x),pi/2,x,pi-x),
        ('5-iv',2-2*x*x,Rational(1,2),Rational(3,2)-2*(x-Rational(1,2)),
         Rational(3,2)+(x-Rational(1,2))/2),
    ]:
        assert tangent.subs(x,contact)==normal.subs(x,contact)==curve.subs(x,contact)
        assert diff(tangent,x)==diff(curve,x).subs(x,contact)
        assert diff(tangent,x)*diff(normal,x)==-1
        assert len(rows[key]['answer']['math'])==2

    f=1+x**3
    intercepts=[f.subs(x,r)-12*r for r in solve(diff(f,x)-12,x)]
    assert sorted(intercepts)==[-15,17]
    assert rows['6']['answer']['math']==['y=12x-15','y=12x+17']
    f=(x+1)/(x-1)
    roots=solve(diff(f,x)+Rational(1,2),x)
    assert roots==[-1,3]
    assert [r+2*f.subs(x,r) for r in roots]==[-1,7]
    assert rows['7']['answer']['math']==['x+2y=7','x+2y=-1']

    p=Matrix([7*cos(t),2*sin(t)])
    n=Matrix([2*cos(t),7*sin(t)])
    assert trigsimp(n.dot(p.diff(t)))==0
    assert trigsimp(p[0]*cos(t)/7+p[1]*sin(t)/2)==1
    ray=p+h*n
    assert simplify(7*sin(t)*(ray[0]-p[0])-2*cos(t)*(ray[1]-p[1]))==0
    assert all(n.subs(t,c).norm()>0 for c in (0,pi/2,pi,3*pi/2))

    intersection=solve([x*y-2,x*x+4*y],(x,y))
    assert intersection==[(-2,-1)]
    m1,m2=-Rational(1,2),Rational(1)
    assert abs((m2-m1)/(1+m1*m2))==3
    assert rows['9']['answer']['math']==[r'\theta=\tan^{-1}3']
    assert Matrix([2*x,-2*y]).dot(Matrix([y,x]))==0
    assert solve([x*x-y*y,x*y],(x,y))==[(0,0)]
    print('PASS fourteen bilingual tangent, normal and curve angle solutions.')


if __name__=='__main__':
    verify()
