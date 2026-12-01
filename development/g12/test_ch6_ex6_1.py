"""Independent symbolic vector identities and exact work and torque checks."""
from sympy import Matrix, cos, expand, simplify, sin, sqrt, symbols, trigsimp

from build import content
from edition2025.ch6_ex6_1 import SOURCE


def verify():
    u,v,w=(Matrix(symbols(f'{name}1:4',real=True)) for name in ('u','v','w'))
    zero=Matrix([0,0,0])
    alpha,beta,scale=symbols('alpha beta lambda',real=True)
    rows=[row for row in content() if row['exercise']=='6.1']
    assert len(rows)==14
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['prompt']==evidence['prompt']
        assert row['pages']=={'en':231,'ta':evidence['taPage']}

    # Chord midpoint, triangle median and the two diagonals of a rhombus.
    squared_difference=v.dot(v)-u.dot(u)
    assert expand(((u+v)/2).dot(v-u)-squared_difference/2)==0
    assert expand((u-w).dot(-u-w)-w.dot(w)+u.dot(u))==0
    assert expand((u+v).dot(v-u)-squared_difference)==0
    assert (zero+(u+v))/2==(u+v)/2
    assert expand((u+v).dot(u+v)-(u-v).dot(u-v)-4*u.dot(v))==0
    assert (u.cross(v)+v.cross(w)-v.cross(w-u)).applyfunc(expand)==zero
    assert (u.cross(v+scale*u)-u.cross(v)).applyfunc(expand)==zero
    assert (u.cross((u+v)/3)-u.cross(v)/3).applyfunc(expand)==zero

    vector_alpha=Matrix([cos(alpha),sin(alpha),0])
    vector_beta=Matrix([cos(beta),sin(beta),0])
    reflected_beta=Matrix([cos(beta),-sin(beta),0])
    assert trigsimp(vector_alpha.dot(vector_beta)-cos(alpha-beta))==0
    assert trigsimp(reflected_beta.cross(vector_alpha)[2]-sin(alpha+beta))==0

    s=Matrix([5,4,1])-Matrix([1,2,3])
    f1,f2=Matrix([8,2,-6]),Matrix([6,2,-2])
    assert f1.dot(s)+f2.dot(s)==(f1+f2).dot(s)==80
    assert rows[10]['answer']['en']=='Total work is 80 units.'
    s=Matrix([6,1,-3])-Matrix([4,-3,-2])
    f1,f2=Matrix([3,4,5]),Matrix([10,6,-8])
    assert f1.norm()==5*sqrt(2) and f2.norm()==10*sqrt(2)
    assert (f1+f2).dot(s)==69
    assert rows[11]['answer']['en']=='Total work is 69 units.'

    r=Matrix([4,2,-3])-Matrix([2,-3,4])
    force=Matrix([3,4,-5])
    torque=r.cross(force)
    assert torque==Matrix([3,-11,-7]) and torque.norm()==sqrt(179)
    assert torque.dot(force)==torque.dot(r)==0
    assert simplify((torque/torque.norm()).norm())==1
    assert rows[12]['answer']['math']==[r'\sqrt{179}',r'\dfrac{(3,-11,-7)}{\sqrt{179}}']

    r=Matrix([8,-6,-4])-Matrix([18,3,-9])
    forces=[Matrix([-3,6,-3]),Matrix([4,-10,12]),Matrix([4,7,0])]
    torque=sum((r.cross(force) for force in forces),zero)
    assert r.cross(sum(forces,zero))==torque==Matrix([-96,115,15])
    assert rows[13]['answer']['math']==[r'-96\hat i+115\hat j+15\hat k']
    print('PASS 14 bilingual vector proofs, work and torque solutions.')


if __name__=='__main__':
    verify()
