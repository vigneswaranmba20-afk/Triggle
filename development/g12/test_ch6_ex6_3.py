"""Separate exact computations for the two orders of vector triple products."""
from sympy import Matrix, Rational, acos, cos, expand, pi, sqrt, symbols

from build import content
from edition2025.ch6_ex6_3 import SOURCE


def verify():
    rows={row['key']:row for row in content() if row['exercise']=='6.3'}
    assert rows.keys()==SOURCE['questions'].keys()
    for key,row in rows.items():
        source=SOURCE['questions'][key]
        assert row['prompt']==source['prompt']
        assert row['pages']=={'en':242,'ta':source['taPage']}

    a,b,c=map(Matrix,[(1,-2,3),(2,1,-2),(3,2,1)])
    assert a.cross(b).cross(c)==Matrix([-2,14,-22])
    assert a.cross(b.cross(c))==Matrix([22,14,2])
    assert rows['1-i']['answer']['math']==[r'-2\hat i+14\hat j-22\hat k']
    assert rows['1-ii']['answer']['math']==[r'22\hat i+14\hat j+2\hat k']

    a,b,c=(Matrix(symbols(f'{name}1:4',real=True)) for name in ('a','b','c'))
    axes=[Matrix(col) for col in ([1,0,0],[0,1,0],[0,0,1])]
    zero=Matrix([0,0,0])
    assert sum((axis.cross(a.cross(axis)) for axis in axes),zero)==2*a
    assert expand(Matrix.hstack(a-b,b-c,c-a).det())==0

    a,b,c=map(Matrix,[(2,3,-1),(3,5,2),(-1,-2,3)])
    assert a.cross(b).cross(c)==a.dot(c)*b-b.dot(c)*a==Matrix([-19,-34,-29])
    assert a.cross(b.cross(c))==a.dot(c)*b-a.dot(b)*c==Matrix([-14,-17,-79])
    assert rows['4-i']['answer']['math']==[r'(-19,-34,-29)']
    assert rows['4-ii']['answer']['math']==[r'(-14,-17,-79)']

    a,b,c=map(Matrix,[(2,3,-1),(-1,2,-4),(1,1,1)])
    assert a.dot(a)*b.dot(c)-a.dot(b)*a.dot(c)==a.cross(b).dot(a.cross(c))==-74
    assert rows['5']['answer']['en']=='The value is −74.'
    coords=symbols('x1:5 y1:5',real=True)
    planar=[Matrix([x,y,0]) for x,y in zip(coords[:4],coords[4:],strict=True)]
    a,b,c,d=planar
    assert a.cross(b).cross(c.cross(d))==zero

    a,b,c=map(Matrix,[(1,2,3),(2,-1,1),(3,2,1)])
    coefficients=Matrix.hstack(a,b,c)
    assert coefficients.det()==20
    assert coefficients.LUsolve(a.cross(b.cross(c)))==Matrix([0,10,-3])
    assert rows['7']['answer']['math']==[r'l=0,\quad m=10,\quad n=-3']

    # Existence example and exact angle for the forced scalar product.
    a,b,c=map(Matrix,[(1,0,0),(0,1,0),(Rational(1,2),0,sqrt(3)/2)])
    assert a.norm()==b.norm()==c.norm()==1
    assert b.cross(c)!=zero and a.cross(b.cross(c))==b/2
    assert acos(a.dot(c))==pi/3 and cos(pi/3)==Rational(1,2)
    assert rows['8']['answer']['math']==[r'\theta=\dfrac\pi3=60^\circ']
    print('PASS ten bilingual vector triple-product solutions and proofs.')


if __name__=='__main__':
    verify()
