"""Check the exact answers, unique choices and source exceptions for Exercise 5.6."""
from sympy import Abs, Matrix, Rational, discriminant, expand, simplify, solve, sqrt, symbols

from build import content
from edition2025.ch5_ex5_6 import SOURCE


def verify():
    x,y,k,m,l=symbols('x y k m l',real=True)
    a,b,c=symbols('a b c',positive=True)
    Q=Rational
    rows=[row for row in content() if row['exercise']=='5.6']
    choices=[1,3,4,3,3,None,1,3,2,2,1,4,3,3,1,4,4,1,1,2,2,3,3,3,2]
    for row,choice,printed in zip(rows,choices,SOURCE['printedAnswerKey'],strict=True):
        source=SOURCE['questions'][row['key']]
        assert row['prompt']==source['prompt'] and row['options']==source['options']
        assert row['correct']==([choice] if choice else [])
        assert row['pages']=={'en':source['enPage'],'ta':source['taPage']}
        assert choice==printed or row['key']=='6'

    circle=x*x+y*y-5*x-6*y+9+l*(4*x+3*y-19)
    assert solve(discriminant(circle.subs(x,0),y),l)==[-Q(40,9),0]
    assert all(expand(circle.subs({x:p,y:q}))==0 for p,q in [(1,5),(4,1)])
    r_sq=((4*l-5)**2+(3*l-6)**2)/4-9+19*l
    assert all(r_sq.subs(l,value)>0 for value in [0,-Q(40,9)])
    assert simplify(c/sqrt((c*c-b*b).subs(b,c/2)))==2/sqrt(3)
    assert expand((x-2)**2+(y-4)**2-25-(x*x+y*y-4*x-8*y-5))==0
    assert solve((3*2-4*4-m)**2-25*25,m)==[-35,15]
    assert 2*solve(1+(3-k)**2-k*k,k)[0]==Q(10,3)
    assert expand((x+2)**2+(y-3)**2-10-(3*x*x+3*y*y+12*x-18*y+9)/3)==0

    bounds_x=solve(x*x-8*x-12,x)
    bounds_y=solve(y*y-14*y+45,y)
    assert bounds_x[1]-bounds_x[0]==4*sqrt(7)
    assert bounds_y==[5,9] and bounds_y[1]-bounds_y[0]==4
    assert [sum(bounded)/2 for bounded in (bounds_x,bounds_y)]==[4,7]
    assert all(source.get('sourceDiscrepancy') for key,source in SOURCE['questions'].items() if key in {'6','14','15'})

    assert 1+2*1==3
    assert 2*sqrt(Q(400,16))==10 and sqrt(Q(400,16)-Q(400,25))==3
    centre=solve([x+y-6,x+2*y-4],(x,y))
    assert simplify(sqrt((6-centre[x])**2+(2-centre[y])**2))==2*sqrt(5)
    assert ((2*c)**2/2).subs(c,sqrt(a*a+b*b))==2*a*a+2*b*b

    for t in [1,-1]:
        normal=t*x+y-(2*t+t**3)
        assert normal.subs({x:t*t,y:2*t})==0
        assert normal.subs({x:3,y:-2})**2/(1+t*t)==Q(4,2)
    assert (a*(2*m+m**3)).subs({a:3,m:1})==9
    h_squared=solve(9/k+Q(4,16)-1,k)[0]
    assert sqrt(1-h_squared/16)==Q(1,2)

    hyperbola=x*x/9-y*y/4-1
    pc=[(9/(2*sqrt(2)),-1/sqrt(2)),(-9/(2*sqrt(2)),1/sqrt(2)),
        (9/(2*sqrt(2)),1/sqrt(2)),(3*sqrt(3),-2*sqrt(2))]
    assert [i for i,(u,v) in enumerate(pc,1)
            if simplify(hyperbola.subs({x:u,y:v}))==0 and simplify(4*u/(9*v)-2)==0]==[3]
    assert [i for i,n in enumerate([-7,7,-5,5],1) if (x*x+y*y-6*y+n).subs({x:sqrt(7),y:0})==0]==[1]
    assert solve(1+(1-y)**2-(1+Abs(y))**2,y)==[Q(1,4)]
    assert (2*3/Q(3,5))*(2*sqrt((3/Q(3,5))**2-3**2))/2==40

    # The area bound is half the product of two diagonals of length two after
    # applying the affine area scale. The indicated axis-parallel rectangle attains it.
    vertex=Matrix([a/sqrt(2),b/sqrt(2)])
    assert simplify((vertex[0]/a)**2+(vertex[1]/b)**2)==1
    assert simplify(4*vertex[0]*vertex[1])==2*a*b
    assert Matrix([c,-b]).dot(Matrix([-c,-b]))==b*b-c*c
    assert simplify((c/sqrt(b*b+c*c)).subs(b,c))==1/sqrt(2)
    original=(x-3)**2+(y-4)**2-y*y/9
    assert expand(original-((x-3)**2+Q(8,9)*(y-Q(9,2))**2-2))==0
    assert sqrt(1-2/Q(9,4))==Q(1,3)

    t=symbols('t',real=True)
    tangent_parameter=t*t-y*t+x
    assert tangent_parameter.coeff(t,0)==x and discriminant(tangent_parameter.subs(x,-1),t)==y*y+4
    assert solve(4+(k+2)**2-k*k,k)==[-2]
    assert ((5-3)**2+(-2+2)**2)==4
    locus=(x+2)**2+y*y-Q(4,9)*(x+Q(9,2))**2
    assert expand(locus)==Q(5,9)*x*x+y*y-5
    assert solve(discriminant((16*x*x-9*y*y-144).subs(y,m*x+2*sqrt(5)),x),m)==[-2,2]
    assert tuple(2*z-w for z,w in zip((4,2),(11,2),strict=True))==(-3,2)
    print('PASS 25 bilingual conic choices and three explicitly resolved printed discrepancies.')


if __name__=='__main__':
    verify()
