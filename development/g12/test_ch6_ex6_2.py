"""Exact determinant and orientation checks for the scalar triple product."""
from sympy import Matrix, Rational, cos, expand, pi, sin, solve, sqrt, symbols

from build import content
from edition2025.ch6_ex6_2 import SOURCE


def verify():
    x,y,t,component,a,b,c=symbols('x y t component a b c',real=True)
    rows=[row for row in content() if row['exercise']=='6.2']
    assert len(rows)==10
    for row in rows:
        source=SOURCE['questions'][row['key']]
        assert row['prompt']==source['prompt']
        assert row['pages']=={'en':source['enPage'],'ta':source['taPage']}

    assert Matrix([[1,-2,3],[2,1,-2],[3,2,1]]).det()==24
    assert rows[0]['answer']['en']=='The scalar triple product is 24.'
    assert abs(Matrix([[-6,14,10],[14,-10,-6],[2,4,-2]]).det())==720
    assert rows[1]['answer']['en']=='Volume is 720 cubic units.'
    det=Matrix([[7,t,-3],[1,2,-1],[-3,7,5]]).det()
    assert det==80-2*t and solve(det**2-90**2,t)==[-5,85]
    assert rows[2]['answer']['math']==[r'\lambda=-5,\ 85']

    u,v,w=(Matrix(symbols(f'{name}1:4',real=True)) for name in ('u','v','w'))
    determinant=Matrix.hstack(u,v,w).det()
    cyclic_sum=(u+v).dot(v.cross(w))+(v+w).dot(w.cross(u))+(w+u).dot(u.cross(v))
    assert expand(cyclic_sum-3*determinant)==0
    assert rows[3]['answer']['math']==[r'\pm12']

    u,v,w=Matrix([-2,5,3]),Matrix([1,3,-2]),Matrix([-3,1,4])
    signed_volume=Matrix.hstack(u,v,w).det()
    base_sq=Matrix.hstack(v,w).T*Matrix.hstack(v,w)
    assert abs(signed_volume)/sqrt(base_sq.det())==2*sqrt(3)/5
    assert rows[4]['answer']['math']==[r'\dfrac{2\sqrt3}{5}']
    assert Matrix([[2,3,1],[1,-2,2],[3,1,3]]).rank()==2
    assert rows[5]['answer']['en']=='The three vectors are coplanar.'
    assert solve(Matrix([[1,1,1],[1,0,0],[1,2,component]]).det(),component)==[2]
    assert rows[6]['answer']['math']==[r'c_3=2']
    assert expand(Matrix([[1,0,-1],[x,1,1-x],[y,x,1+x-y]]).det())==1
    assert rows[7]['answer']['en']=='The scalar triple product is always 1.'

    det=Matrix([[a,a,c],[1,0,1],[c,c,b]]).det()
    assert det==c*c-a*b and det.subs({a:1,b:1,c:-1})==0
    assert rows[8]['answer']['math']==[r'c^2=ab', r'c=\sqrt{ab}\quad(a,b,c\ge0)']
    first,second=symbols('first second',positive=True)
    u=Matrix([first,0,0])
    v=Matrix([second*cos(pi/6),second*sin(pi/6),0])
    for sign in (1,-1):
        w=Matrix([0,0,sign])
        assert Matrix.hstack(u,v,w).det()**2==Rational(1,4)*u.norm()**2*v.norm()**2
    assert rows[9]['answer']['math']==[r'[\mathbf a,\mathbf b,\mathbf c]^2=\dfrac14|\mathbf a|^2|\mathbf b|^2']
    print('PASS ten bilingual triple products, exact volumes and coplanarity proofs.')


if __name__=='__main__':
    verify()
