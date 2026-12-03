"""Exact line and plane verification using independent linear algebra."""
from sympy import Matrix, Rational, simplify, solve, sqrt, symbols

from build import content
from edition2025.ch6_ex6_5 import SOURCE as EX65
from edition2025.ch6_ex6_6 import SOURCE as EX66


def verify():
    rows={row['id']:row for row in content() if row['exercise'] in {'6.5','6.6'}}
    assert len(rows)==13
    for source in (EX65,EX66):
        for key,evidence in source['questions'].items():
            row=rows[f'g12-ch6-ex{source["exercise"]}-q{key}']
            assert row['prompt']==evidence['prompt']
            assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}

    t,s,m,u,v,w=symbols('t s m u v w',real=True)
    p=Matrix([5,2,8]); d=Matrix([2,1,-2])
    for base,direction,sign in [((1,1,-1),(2,-2,1),72),((2,-1,-3),(1,2,2),-33)]:
        base,direction=Matrix(base),Matrix(direction)
        assert d.dot(direction)==0
        assert Matrix.hstack(base-p,d,direction).det()==sign
        assert solve(p+t*d-base-s*direction,(t,s))==[]
    assert rows['g12-ch6-ex6.5-q1']['answer']['math'][0]==r'\mathbf r=(5,2,8)+t(2,1,-2)'

    # Closest points solve two orthogonality equations. This checks each
    # shortest-distance result independently of the triple-product formula.
    for p,q,d,e,distance in [
        ((6,1,2),(3,2,-2),(1,2,-3),(2,4,-5),7/sqrt(5)),
        ((-1,0,0),(0,-2,1),(12,6,-1),(6,6,1),2),
    ]:
        p,q,d,e=map(Matrix,(p,q,d,e))
        connector=(q+s*e)-(p+t*d)
        nearest=solve([connector.dot(d),connector.dot(e)],(t,s))
        assert set(nearest)=={t,s}
        assert simplify(connector.subs(nearest).norm()-distance)==0
        assert Matrix.hstack(q-p,d,e).det()!=0

    p=Matrix([1+2*s,-1+3*s,1+4*s])
    q=Matrix([3+t,m+2*t,t])
    solution=solve(p-q,(s,t,m))
    assert solution=={s:-Rational(3,2),t:-5,m:Rational(9,2)}
    assert list(p.subs(solution))==[-2,-Rational(11,2),-5]
    assert rows['g12-ch6-ex6.5-q3']['answer']['math']==[r'm=\dfrac92']

    p=Matrix([3+3*s,3-s,1])
    q=Matrix([6+2*t,2,1+3*t])
    assert solve(p-q,(s,t))=={s:1,t:0}
    assert p.subs(s,1)==q.subs(t,0)==Matrix([6,2,1])
    assert rows['g12-ch6-ex6.5-q4']['answer']['math']==['(6,2,1)']

    connector=Matrix([3,1,-2]); d=Matrix([1,-2,1])
    orthogonal=connector-connector.dot(d)/d.dot(d)*d
    assert simplify(orthogonal.norm()-sqrt(83)/sqrt(6))==0
    assert rows['g12-ch6-ex6.5-q6']['answer']['math']==[r'\mathbf r=(-1,2,1)+s(1,-2,1)', r'd=\dfrac{\sqrt{83}}{\sqrt6}']
    p=Matrix([5,4,2]); base=Matrix([-1,3,1]); d=Matrix([2,3,-1])
    foot=base+t*d
    assert solve((p-foot).dot(d),t)==[1]
    assert foot.subs(t,1)==Matrix([1,6,0]) and foot.subs(t,1)-p==Matrix([-4,2,-2])
    assert rows['g12-ch6-ex6.5-q7']['answer']['math'][0]=='H=(1,6,0)'

    n=Matrix([3,-4,5])
    for sign in (1,-1):
        closest=sign*7*n/n.norm()
        assert closest.norm()==7 and closest.dot(n/n.norm())==7*sign
    assert rows['g12-ch6-ex6.6-q1']['answer']['math'][1]==r'\left|\mathbf r\cdot\dfrac{(3,-4,5)}{5\sqrt2}\right|=7'
    n=Matrix([12,3,-4])
    assert n.norm()==13 and 65/n.norm()==5
    assert rows['g12-ch6-ex6.6-q2']['answer']['math'][-1]=='d=5'
    assert Matrix([2,6,3]).dot(Matrix([1,3,5]))==35
    assert rows['g12-ch6-ex6.6-q3']['answer']['math'][1]=='x+3y+5z=35'
    assert Matrix([3,3,3]).norm()==3*sqrt(3)
    assert Matrix([-1,1,2]).dot(Matrix([1,1,1]))==2
    assert rows['g12-ch6-ex6.6-q4']['answer']['math'][1]=='x+y+z=2'
    intercepts=[Rational(12,c) for c in (6,4,-3)]
    assert intercepts==[2,3,-4]
    assert rows['g12-ch6-ex6.6-q5']['answer']['en']=='The signed intercepts on the axes in order are 2, 3 and −4.'
    a,b,c=Matrix([3*u,0,0]),Matrix([0,3*v,0]),Matrix([0,0,3*w])
    assert (a+b+c)/3==Matrix([u,v,w])
    assert [point.dot(Matrix([1/u,1/v,1/w])) for point in (a,b,c)]==[3,3,3]
    assert rows['g12-ch6-ex6.6-q6']['answer']['math']==[r'\dfrac{x}{u}+\dfrac{y}{v}+\dfrac{z}{w}=3']
    print('PASS thirteen bilingual line, plane, distance and intersection solutions.')


if __name__=='__main__':
    verify()
