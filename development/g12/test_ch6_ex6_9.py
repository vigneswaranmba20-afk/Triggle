"""Independent plane-family, normal and distance checks for Exercise 6.9."""
from sympy import Matrix, Rational, simplify, solve, sqrt, symbols

from build import content
from edition2025.ch6_ex6_9 import SOURCE


def verify():
    x,y,z,k,t=symbols('x y z k t',real=True)
    r=Matrix([x,y,z])
    rows=[row for row in content() if row['exercise']=='6.9']
    assert len(rows)==8
    for row in rows:
        source=SOURCE['questions'][row['key']]
        assert row['prompt']==source['prompt']
        assert row['pages']=={'en':276,'ta':303}

    first=r.dot(Matrix([2,-7,4]))-3
    second=r.dot(Matrix([3,-5,4]))+11
    p={x:-2,y:1,z:3}
    assert solve((first+k*second).subs(p),k)==[Rational(1,6)]
    assert (6*first+second).expand()==15*x-47*y+28*z-7
    assert rows[0]['answer']['math']==['15x-47y+28z-7=0']

    base=Matrix([1,2,3]); other=Matrix([1,-1,1]); p=Matrix([3,1,-1])
    normal=base+k*other
    signed=normal.dot(p)-(2+3*k)
    assert solve(3*signed**2-4*normal.dot(normal),k)==[-Rational(7,2)]
    assert abs(other.dot(p)-3)/other.norm()==2/sqrt(3)
    assert rows[1]['answer']['math']==['5x-11y+z-17=0','x-y+z-3=0']

    u,n=Matrix([1,2,-2]),Matrix([6,3,2])
    assert abs(u.dot(n))/(u.norm()*n.norm())==Rational(8,21)
    assert rows[2]['answer']['math']==[r'\sin^{-1}\left(\dfrac8{21}\right)']
    n1,n2=Matrix([1,1,-2]),Matrix([2,-2,1])
    assert abs(n1.dot(n2))/(n1.norm()*n2.norm())==2/(3*sqrt(6))
    assert rows[3]['answer']['math']==[r'\cos^{-1}\left(\dfrac2{3\sqrt6}\right)']

    n=Matrix([2,-3,5]); p=Matrix([3,4,-1])
    assert n.dot(p)==-11 and abs(n.dot(p)+7)/n.norm()==4/sqrt(38)
    assert rows[4]['answer']['math']==['2x-3y+5z+11=0',r'd=\dfrac4{\sqrt{38}}']
    n=Matrix([1,-1,1]); p=Matrix([1,-2,3])
    assert abs(n.dot(p)-5)/n.norm()==1/sqrt(3)
    assert rows[5]['answer']['math']==[r'\dfrac1{\sqrt3}']

    n=Matrix([2,-1,2]); d=Matrix([1,2,1]); p=Matrix([1,0,-1])
    param=solve(n.dot(p+t*d)-2,t)[0]
    assert p+param*d==Matrix([2,2,0])
    assert abs(n.dot(d))/(n.norm()*d.norm())==2/(3*sqrt(6))
    assert rows[6]['answer']['math']==['(2,2,0)',r'\sin^{-1}\left(\dfrac2{3\sqrt6}\right)']
    n=Matrix([1,2,3]); p=Matrix([4,3,2])
    foot=p-(n.dot(p)-2)/n.dot(n)*n
    assert foot==Matrix([3,1,-1]) and n.dot(foot)==2
    assert (foot-p).norm()==sqrt(14)
    assert rows[7]['answer']['math']==['(3,1,-1)',r'\sqrt{14}']
    print('PASS eight bilingual angle, distance and plane-pencil solutions.')


if __name__=='__main__':
    verify()
