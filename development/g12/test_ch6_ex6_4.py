"""Verify line directions, Cartesian equivalence, intersections and angles exactly."""
from sympy import Matrix, Rational, acos, pi, simplify, solve, symbols

from build import content
from edition2025.ch6_ex6_4 import SOURCE


def verify():
    t,s,x,y,z,a,b,m=symbols('t s x y z a b m',real=True)
    rows={r['key']:r for r in content() if r['exercise']=='6.4'}
    assert rows.keys()==SOURCE['questions'].keys()
    for key,row in rows.items():
        source=SOURCE['questions'][key]
        assert row['prompt']==source['prompt']
        assert row['pages']=={'en':249,'ta':272}

    point,vector=Matrix([4,3,-7]),Matrix([2,-6,7])
    v=point+t*vector
    assert (v-point).cross(vector)==Matrix([0,0,0])
    assert [(v[i]-point[i])/vector[i] for i in range(3)]==[t,t,t]
    assert rows['1']['answer']['math']==[
        r'(\mathbf r-(4,3,-7))\times(2,-6,7)=\mathbf 0',
        r'\dfrac{x-4}{2}=\dfrac{y-3}{-6}=\dfrac{z+7}{7}']

    original=solve([(x-1)/-4-t,(y+3)/5-t,(8-z)/6-t],(x,y,z))
    d=Matrix([original[key].diff(t) for key in (x,y,z)])
    assert d==Matrix([-4,5,-6])
    shifted=Matrix([-2,3,4])+s*d
    assert [(shifted[0]+2)/-4,(shifted[1]-3)/5,(shifted[2]-4)/-6]==[s,s,s]
    assert rows['2']['answer']['math'][-1]==r'\dfrac{x+2}{-4}=\dfrac{y-3}{5}=\dfrac{z-4}{-6}'

    p=Matrix([6,7,4])
    line=p+t*(Matrix([8,4,9])-p)
    assert list(line.subs(t,solve(line[1],t)[0]))==[Rational(32,3),0,Rational(47,3)]
    assert list(line.subs(t,solve(line[0],t)[0]))==[0,16,-11]
    assert rows['3']['answer']['math']==[r'\left(\dfrac{32}{3},0,\dfrac{47}{3}\right)',r'(0,16,-11)']
    d=Matrix([7,9,13])-Matrix([5,6,7])
    assert d/d.norm()==Matrix([Rational(2,7),Rational(3,7),Rational(6,7)])
    assert rows['4']['answer']['math'][0]==r'\left(\dfrac27,\dfrac37,\dfrac67\right)'

    for u,v,angle in [
        ((1,2,-2),(-1,-2,2),0),
        ((3,4,5),(2,1,1),pi/6),
        ((3,2,-6),(2,-12,-3),pi/2),
    ]:
        first,second=Matrix(u),Matrix(v)
        assert acos(simplify(abs(first.dot(second))/(first.norm()*second.norm())))==angle
    assert rows['5-i']['answer']['math']==[r'\theta=0']
    assert rows['5-ii']['answer']['math']==[r'\theta=\dfrac\pi6=30^\circ']
    assert rows['5-iii']['answer']['math']==[r'\theta=\dfrac\pi2=90^\circ']
    ba=Matrix([7,2,1])-Matrix([6,0,3])
    bc=Matrix([4,2,4])-Matrix([6,0,3])
    assert ba.dot(bc)==0 and ba.norm()==bc.norm()==3
    assert rows['6']['answer']['math']==[r'\angle ABC=90^\circ']

    first,second=Matrix([a-3,3,-5]),Matrix([5,1,-b-1])
    assert solve(first.cross(second),(a,b),dict=True)==[{a:18,b:Rational(2,3)}]
    assert rows['7']['answer']['math']==[r'a=18,\quad b=\dfrac23']
    first=Matrix([5+(5*m+2)*t,2-5*t,1+t])
    second=Matrix([s,2*m*s-Rational(1,2),1+3*s])
    assert solve(first.diff(t).dot(second.diff(s)),m)==[1]
    intersection=first.subs(m,1)-second.subs(m,1)
    assert solve([intersection[0],intersection[2]],(t,s))=={t:-Rational(3,4),s:-Rational(1,4)}
    assert solve(intersection,(t,s))==[]
    assert rows['8']['answer']['math']==['m=1']
    p=Matrix([2,3,4])
    d=Matrix([-1,4,5])-p
    assert Matrix([8,1,2])-p==-2*d
    assert rows['9']['answer']['en']=='The three points are collinear.'
    print('PASS eleven bilingual spatial line solutions, including skew orthogonality.')


if __name__=='__main__':
    verify()
