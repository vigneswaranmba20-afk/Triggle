"""Exact optimization checks for admissible dimensions and model assumptions."""
from xml.etree import ElementTree

from sympy import Rational, diff, limit, pi, simplify, solve, sqrt, symbols

from build import HERE, content
from edition2025.ch7_ex7_8 import SOURCE


def verify():
    x=symbols('x',positive=True)
    a,b,r,P=symbols('a b r P',positive=True)
    rows=[row for row in content() if row['exercise']=='7.8']
    assert len(rows)==12
    for row in rows:
        source=SOURCE['questions'][row['key']]
        assert row['prompt']==source['prompt']
        assert row['pages']=={'en':47,'ta':source['taPage']}

    assert simplify(x*(12-x) - (36-(x-6)**2))==0
    assert solve(diff(x+20/x,x),x)==[2*sqrt(5)]
    assert simplify(x*x+(10-x)**2-2*(x-5)**2-50)==0
    assert simplify(x*(20-x)-100+(x-10)**2)==0
    area=(x+2)*(24/x+3)
    assert solve(diff(area,x),x)==[4] and area.subs(x,4)==54
    fence=2*x+180000/x
    assert solve(diff(fence,x),x)==[300] and fence.subs(x,300)==1200
    assert 2*(10*sqrt(2))**2==400
    assert simplify(x*(P/2-x)-(P*P/16-(x-P/4)**2))==0

    semicircle=ElementTree.parse(HERE/'web/semicircle-rectangle.svg').getroot()
    assert [node.text for node in semicircle.findall('.//{*}text')]==['x','y','r']
    assert (245-170)**2+(150-50)**2==125**2
    assert 2*(r/sqrt(2))**2==r*r and 2*r/sqrt(2)==r*sqrt(2)

    box=x*(108-x*x)/4
    assert solve(diff(box,x),x)==[6]
    assert ((108-x*x)/(4*x)).subs(x,6)==3 and box.subs(x,6)==108

    cylinder=pi*x*x*(6-x)
    assert solve(diff(cylinder,x),x)==[4] and cylinder.subs(x,4)==32*pi
    assert limit(cylinder,x,0,dir='+')==limit(cylinder,x,6,dir='-')==0
    cone_cylinder=pi*a*a*x*(1-x/b)**2
    assert solve(diff(cone_cylinder,x),x)==[b/3,b]
    assert simplify(cone_cylinder.subs(x,b/3)/(pi*a*a*b/3))==Rational(4,9)
    figure=ElementTree.parse(HERE/'web/cone-cylinder-optimization.svg').getroot()
    assert [node.text for node in figure.findall('.//{*}text')]==['h','b','a','r']
    assert Rational(172-122,172-22)==Rational(1,3)
    assert Rational(260-180,300-180)==Rational(2,3)
    print('PASS twelve bilingual optimization solutions and two exact geometry diagrams.')


if __name__=='__main__':
    verify()
