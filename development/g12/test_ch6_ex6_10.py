"""Exact checks for vector and spatial geometry choices and source exceptions."""
from sympy import Matrix, Rational, acos, expand, pi, sin, simplify, solve, sqrt, symbols

from build import content
from edition2025.ch6_ex6_10 import SOURCE


def verify():
    rows=[row for row in content() if row['exercise']=='6.10']
    choices=[4,3,None,None,1,3,1,1,1,2,3,1,2,4,4,2,3,4,2,1,2,3,4,3,1]
    for row,choice,printed in zip(rows,choices,SOURCE['printedAnswerKey'],strict=True):
        source=SOURCE['questions'][row['key']]
        assert row['prompt']==source['prompt'] and row['options']==source['options']
        assert row['correct']==([choice] if choice else [])
        assert row['pages']=={'en':source['enPage'],'ta':source['taPage']}
        assert choice==printed or source['sourceDiscrepancy']

    a,b,c=(Matrix(symbols(f'{name}1:4',real=True)) for name in ('a','b','c'))
    u,v,t,k,l,m,alpha,beta=symbols('u v t k l m alpha beta',real=True)
    det=lambda p,q,r:Matrix.hstack(p,q,r).det()
    assert det(a,c,u*a)==0 and expand(det(u*b+v*c,b,c))==0
    eye=Matrix.eye(3); e1,e2,e3=(eye[:,i] for i in range(3))
    assert [det(e1,col,last) for col,last in [(e2,e3),(e3,e2)]]==[1,-1]
    assert [e1.cross(e2.cross(sign*e1)) for sign in (1,-1)]==[e2,-e2]
    assert simplify(det(a,b,c)/det(c,a,b)+det(b,c,a)/det(a,b,c)+det(c,a,b)/det(c,b,a))==1

    assert Matrix([[1,1,0],[1,2,0],[1,1,pi]]).det()==pi
    assert all(sin(angle)**2==Rational(1,4) for angle in (pi/6,5*pi/6))
    p,q,r=map(Matrix,[(1,1,1),(1,1,0),(1,0,0)])
    assert solve(p.cross(q).cross(r)-l*p-m*q,(l,m))=={l:-1,m:1}
    assert expand(det(a.cross(b),b.cross(c),c.cross(a))-det(a,b,c)**2)==0
    assert 3**4==81 and 8**2==64

    p,q,r=map(Matrix,[(1,0,0),(-1/sqrt(2),1/sqrt(2),0),(1/sqrt(2),0,1/sqrt(2))])
    assert p.norm()==q.norm()==r.norm()==1 and det(p,q,r)!=0
    assert (p.cross(q.cross(r))-(q+r)/sqrt(2)).applyfunc(simplify)==Matrix([0,0,0])
    assert acos(p.dot(q))==3*pi/4
    assert e3.cross(-e3)==Matrix([0,0,0]) and abs(e3.dot(-e3))==1
    assert (a.cross(b.cross(c))-a.cross(b).cross(c)-b.dot(c)*a+a.dot(b)*c).applyfunc(expand)==Matrix([0,0,0])

    a,b,c=map(Matrix,[(2,3,-1),(1,2,-5),(3,5,-1)])
    n=b.cross(c)
    options=[(-17,21,-97),(17,21,-123),(-17,-21,97),(-17,-21,-97)]
    assert [i for i,v in enumerate(map(Matrix,options),1) if v.dot(n)==v.dot(a)==0]==[4]
    assert a.cross(n)==Matrix(options[3])
    assert Matrix([3,-2,0]).dot(Matrix([1,Rational(3,2),2]))==0
    assert solve([3-15-2*alpha,5+2*alpha+beta],(alpha,beta))=={alpha:-6,beta:7}
    u,n=Matrix([2,1,-2]),Matrix([1,1,0])
    assert abs(u.dot(n))/(u.norm()*n.norm())==sin(pi/4)
    n=Matrix([1,1,-1]); line=Matrix([6-t,-1,-3+4*t])
    assert list(line.subs(t,solve(n.dot(line)-3,t)[0]))==[5,-1,1]
    assert 7/Matrix([3,-6,2]).norm()==1
    assert simplify((7-Rational(7,2))/Matrix([1,2,3]).norm()-sqrt(7)/(2*sqrt(2)))==0
    assert solve(3/t**2-1,t)==[-sqrt(3),sqrt(3)]
    line=Matrix([1,-2+6*t,-1-t])
    assert line.subs(t,0)==Matrix([1,-2,-1]) and line.subs(t,1)==Matrix([1,4,-2])
    assert solve((3+k)**2-36,k)==[-9,3]
    assert solve(Matrix([4,1,-m])-2*Matrix([2,-l,1]),(l,m))=={l:-Rational(1,2),m:-2}
    assert [root for root in solve(1/(13+l*l)-Rational(1,25),l) if root>0]==[2*sqrt(3)]
    print('PASS 25 bilingual vector and spatial geometry MCQs and printed-key exceptions.')


if __name__=='__main__':
    verify()
