"""Verify bounded areas, intersection coordinates and the authored diagrams."""
from pathlib import Path
from xml.etree import ElementTree as ET

import sympy as s

from edition2025.ch9_ex9_8 import SOURCE, records


def verify():
    x,y=s.symbols('x y',real=True)
    pi=s.pi
    R=s.Rational

    def total(f, variable, bounds):
        return sum(abs(s.integrate(f,(variable,a,b))) for a,b in zip(bounds[:-1],bounds[1:],strict=True))

    assert total(3*(x+2)/2,x,(-3,-2,1))==R(15,2)
    assert total((y-1)/2,y,(-1,1,3))==2
    assert s.solve(x*x-x-2,x)==[-1,2]
    assert total(x*x-x-2,x,(-3,-1,2,3))==15
    assert s.solve(9-(x-2)**2,x)==[-1,5]
    assert s.integrate(9-(x-2)**2,(x,-1,5))==36
    assert s.simplify(total(s.cos(x)-s.sin(x),x,(0,pi/4,pi)))==2*s.sqrt(2)
    assert s.tan(pi/4)==s.cot(pi/4)==1
    assert s.simplify(s.integrate(s.tan(x),(x,0,pi/4))+s.integrate(s.cot(x),(x,pi/4,pi/2)))==s.log(2)
    assert s.solve(y+2-y*y,y)==[-1,2]
    assert s.integrate(y+2-y*y,(y,-1,2))==R(9,2)
    low=s.integrate(x*x/4,(x,0,4))
    high=s.integrate(2*s.sqrt(x),(x,0,4))
    assert [low,high-low,16-high]==[R(16,3)]*3
    assert s.integrate(2*x-x*x,(x,0,2))==R(4,3)
    assert s.solve(x*x+6*x-16,x)==[-8,2]
    assert s.simplify(2*s.integrate(s.sqrt(6*x),(x,0,2))+2*s.integrate(s.sqrt(16-x*x),(x,2,4)))==(16*pi+4*s.sqrt(3))/3
    rows=records()
    assert len(rows)==10
    assert {r['key'] for r in rows if 'figure' in r}=={'6','8','10'}
    web=Path(__file__).parent/'web'
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
        if 'figure' in row:
            root=ET.parse(web/row['figure']['src']).getroot()
            assert root.get('viewBox')=='0 0 336 246'
            assert len(root.findall('{*}polygon'))==(3 if row['key']=='8' else 1)
            for polygon in root.findall('{*}polygon'):
                points=[tuple(map(float,p.split(','))) for p in polygon.get('points').split()]
                assert all(35<=px<=305 and 23<=py<=219 for px,py in points)
    print('PASS ten bilingual bounded-area questions, exact areas and three coordinate diagrams.')


if __name__=='__main__':
    verify()
