"""Check the 15 bilingual review choices against symbolic and exact arithmetic."""
import sympy as s

from edition2025.ch8_ex8_8 import SOURCE, records


def verify():
    x=s.Symbol('x',positive=True)
    y,z,t,h=s.symbols('y z t h',real=True)
    area=s.pi*x*x
    assert (100*s.diff(area,x)*s.Rational(1,50)/area).subs(x,10)==s.Rational(2,5)
    root=x**s.Rational(1,5)
    assert s.simplify(x*s.diff(root,x)/root)==s.Rational(1,5)
    u=s.exp(x*x+y*y)
    assert s.diff(u,x)==2*x*u
    v=s.log(s.exp(x)+s.exp(y))
    assert s.simplify(s.diff(v,x)+s.diff(v,y))==1
    assert s.simplify(s.diff(x**y,x)-y*x**(y-1))==0
    f=s.exp(x*y)
    assert s.diff(f,y,x)==s.diff(f,x,y)==(1+x*y)*f
    V=x**3
    r=s.Rational(1,10)
    assert s.diff(V,x).subs(x,4)*r==s.Rational(24,5)
    assert V.subs(x,4+r)-64==s.Rational(4921,1000)
    assert 64-V.subs(x,4-r)==s.Rational(4681,1000)
    S=6*x*x
    assert s.diff(S,x)*h==12*x*h
    assert s.expand(S.subs(x,x+h)-S)==12*x*h+6*h*h
    assert s.diff(V,x)*x/100==3*x**3/100
    assert V.subs(x,101*x/100)-V==s.Rational(30301,1000000)*x**3
    g=3*s.exp(2*t)-5*s.cos(t)+2*s.cos(t)**2
    assert s.diff(g,t)==6*s.exp(2*t)+5*s.sin(t)-4*s.cos(t)*s.sin(t)
    assert s.simplify(s.diff(x/(x+1),x)-1/(x+1)**2)==0
    assert s.diff(x*x+3*x*y+y-2019,x).subs({x:4,y:-5})==-7
    assert s.cos(s.pi/2)==0 and s.diff(s.cos(x),x).subs(x,s.pi/2)==-1
    w=x*x*(y-z)+y*y*(z-x)+z*z*(x-y)
    assert s.expand(sum(s.diff(w,a) for a in (x,y,z)))==0
    assert s.expand(w.subs({x:x+h,y:y+h,z:z+h},simultaneous=True)-w)==0
    f=x*y+y*z+z*x
    assert s.diff(f,x)-s.diff(f,z)==z-x

    rows=records()
    assert rows[8]['answer']['math'] == [r'dV=0.03x^3,\quad \Delta V=0.030301x^3']
    expected=[2,2,2,4,3,2,4,2,4,1,2,3,2,4,1]
    assert SOURCE['printedAnswerKey']==expected
    for row,key in zip(rows,expected,strict=True):
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
        assert row['options']==evidence['options'] and len(row['options'])==4
        assert row['correct']==[key]
    print('PASS 15 bilingual differential review MCQs with exact checks and the paired answer key.')


if __name__=='__main__':
    verify()
