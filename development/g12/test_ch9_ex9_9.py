"""Verify radii, squared cross-sections, dimensions and exact volumes."""
from pathlib import Path
from xml.etree import ElementTree as ET

import sympy as s

from edition2025.ch9_ex9_9 import SOURCE, records


def verify():
    x=s.Symbol('x',real=True)
    pi=s.pi
    for area,start,stop,value in [
        (4*x**4,0,1,4*pi/5),
        (s.exp(-4*x),0,1,pi*(1-s.exp(-4))/4),
        (x+1,-1,3,8*pi),
        (x*x-x**4,0,1,2*pi/15),
        ((1+x/2)**2,0,2,14*pi/3),
        (25*(1-x*x/100),-10,10,1000*pi/3),
    ]:
        assert s.simplify(pi*s.integrate(area,(x,start,stop))-value)==0
    assert s.solve(x*x-x,x)==[0,1]
    rows=records()
    assert len(rows)==6
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':139,'ta':146}
        assert row['prompt']==evidence['prompt']
    svg=Path(__file__).parent/'web'/rows[4]['figure']['src']
    root=ET.parse(svg).getroot()
    top,bottom=root.findall('.//{*}ellipse')
    assert top.get('cx')==bottom.get('cx')
    assert int(top.get('rx'))==2*int(bottom.get('rx'))
    assert int(bottom.get('cy'))-int(top.get('cy'))==int(top.get('rx'))
    assert sorted(t.text for t in root.findall('.//{*}text'))==['1 m','2 m','2 m']
    print('PASS six bilingual volumes of revolution and the dimensioned frustum.')


if __name__=='__main__':
    verify()
