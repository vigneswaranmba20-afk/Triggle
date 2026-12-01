"""Check containing planes and coplanar cases with exact determinants."""
from sympy import Matrix, expand, solve, sqrt, symbols

from build import content
from edition2025.ch6_ex6_7 import SOURCE as EX67
from edition2025.ch6_ex6_8 import SOURCE as EX68


def verify():
    rows={row['id']:row for row in content() if row['exercise'] in {'6.7','6.8'}}
    assert len(rows)==11
    for source in (EX67,EX68):
        for key,evidence in source['questions'].items():
            row=rows[f'g12-ch6-ex{source["exercise"]}-q{key}']
            assert row['prompt']==evidence['prompt']
            assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}

    x,y,z=symbols('x y z',real=True)
    cases=[
        ((2,3,6),(2,3,1),(2,-5,-3),(1,-2,4),20,'x-2y+4z=20'),
        ((2,2,1),(7,1,5),(2,6,6),(3,4,-5),9,'3x+4y-5z=9'),
        ((2,2,1),(-1,-4,2),(3,-4,5),(12,-11,-16),-14,'12x-11y-16z=-14'),
        ((1,-2,4),(1,2,-3),(3,-1,1),(1,10,7),9,'x+10y+7z=9'),
        ((1,-1,3),(2,-1,4),(1,2,1),(9,-2,-5),-4,'9x-2y-5z=-4'),
        ((3,6,-2),(-4,-8,8),(3,-2,0),(2,3,4),16,'2x+3y+4z=16'),
        ((6,-1,1),(-1,2,1),(-5,-4,-5),(3,5,-7),6,'3x+5y-7z=6'),
    ]
    bound=Matrix([x,y,z])
    for i,(p,u,v,n,k,claim) in enumerate(cases,1):
        p,u,v,n=map(Matrix,(p,u,v,n))
        directions=Matrix.hstack(u,v)
        assert directions.rank()==2 and directions.T*n==Matrix([0,0])
        assert n.dot(p)==k
        assert solve([u.dot(bound),v.dot(bound)],(x,y))=={x:z*n[0]/n[2],y:z*n[1]/n[2]}
        assert rows[f'g12-ch6-ex6.7-q{i}']['answer']['math'][-1]==claim

    for p,q,u,v,n,k in [
        ((5,7,-3),(8,4,5),(4,4,-5),(7,1,3),(17,-47,-24),-172),
        ((2,3,4),(1,4,5),(1,1,3),(-3,2,1),(1,2,-1),4),
    ]:
        p,q,u,v,n=map(Matrix,(p,q,u,v,n))
        assert Matrix.hstack(q-p,u,v).rank()==2
        assert n.dot(u)==n.dot(v)==0 and n.dot(p)==n.dot(q)==k
    assert rows['g12-ch6-ex6.8-q1']['answer']['math']==[r'\mathbf r\cdot(17,-47,-24)=-172']
    assert rows['g12-ch6-ex6.8-q2']['answer']['math']==['x+2y-z=4']

    m=symbols('m',real=True)
    u,v,w=map(Matrix,[(1,2,m*m),(1,m*m,2),(2,0,-2)])
    determinant=Matrix.hstack(w,u,v).det()
    assert expand(determinant+2*(m*m-2)*(m*m+3))==0
    roots=solve(determinant,m)
    assert roots==[-sqrt(2),sqrt(2)]
    for root in roots:
        assert u.subs(m,root)==v.subs(m,root) and Matrix.hstack(w,u.subs(m,root)).rank()==2
    assert rows['g12-ch6-ex6.8-q3']['answer']['math']==[r'm=\pm\sqrt2']

    u,v,w=map(Matrix,[(2,m,2),(5,2,m),(-2,0,0)])
    roots=solve(Matrix.hstack(w,u,v).det(),m)
    assert roots==[-2,2]
    for root,normal in zip(roots,(Matrix([0,1,1]),Matrix([0,1,-1])),strict=True):
        assert normal.dot(u.subs(m,root))==normal.dot(v.subs(m,root))==0
        assert normal.dot(Matrix([1,-1,0]))==normal.dot(Matrix([-1,-1,0]))==-1
    assert rows['g12-ch6-ex6.8-q4']['answer']['math']==[r'\lambda=-2:\quad y+z+1=0',r'\lambda=2:\quad y-z+1=0']
    print('PASS eleven bilingual plane equations and coplanarity solutions.')


if __name__=='__main__':
    verify()
