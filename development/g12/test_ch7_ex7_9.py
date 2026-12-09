"""Exact calculus features and geometric checks for the four published sketches."""
from math import exp as numeric_exp, sqrt as numeric_sqrt
from xml.etree import ElementTree

from sympy import Rational, diff, exp, limit, oo, simplify, solve, sqrt, symbols

from build import HERE, content
from edition2025.ch7_ex7_9 import SOURCE


def verify():
    x=symbols('x',real=True)
    rows={row['key']:row for row in content() if row['exercise']=='7.9'}
    assert rows.keys()==SOURCE['questions'].keys() and len(rows)==9
    for key,row in rows.items():
        evidence=SOURCE['questions'][key]
        assert row['prompt']==evidence['prompt']
        assert row['pages']=={'en':53,'ta':56}

    for expr,locations,asymptote in [
        (x*x/(x*x-1),(-1,1),1),
        (x*x/(x+1),(-1,),x-1),
        ((x*x-6*x-1)/(x+3),(-3,),x-9),
        ((x*x+6*x-4)/(3*x-6),(2,),(x+8)/3),
    ]:
        for point in locations:
            assert all(abs(limit(expr,x,point,dir=direction))==oo for direction in ('+','-'))
        assert limit(expr-asymptote,x,oo)==limit(expr-asymptote,x,-oo)==0
    f=3*x/sqrt(x*x+2)
    assert limit(f,x,oo)==3 and limit(f,x,-oo)==-3 and solve(x*x+2,x)==[]

    f=-(x**3-3*x+2)/3
    assert solve(f,x)==[-2,1] and solve(diff(f,x),x)==[-1,1]
    assert f.subs(x,-1)==-Rational(4,3) and f.subs(x,1)==0
    assert solve(diff(f,x,2),x)==[0]
    f=x*sqrt(4-x)
    assert solve(diff(f,x),x)==[Rational(8,3)]
    assert simplify(f.subs(x,Rational(8,3)))==16/(3*sqrt(3))
    assert f.subs(x,4)==0 and limit(diff(f,x),x,4,dir='-')==-oo
    f=(x*x+1)/(x*x-4)
    assert simplify(diff(f,x)+10*x/(x*x-4)**2)==0
    assert f.subs(x,0)==-Rational(1,4) and limit(f,x,oo)==1
    assert simplify(diff(f,x,2)-10*(3*x*x+4)/(x*x-4)**3)==0
    f=1/(1+exp(-x))
    assert simplify(diff(f,x)-f*(1-f))==0
    assert f.subs(x,0)==Rational(1,2) and limit(f,x,oo)==1 and limit(f,x,-oo)==0

    sketches=[
        ('2-i',(-3,3,-3.4,3.6),lambda x:-(x**3-3*x+2)/3,1),
        ('2-ii',(-3.2,4.6,-8.9,4.6),lambda x:x*numeric_sqrt(max(0,4-x)),1),
        ('2-iii',(-6,6,-4.2,5.2),lambda x:(x*x+1)/(x*x-4),3),
        ('2-iv',(-7,7,-.23,1.25),lambda x:1/(1+numeric_exp(-x)),1),
    ]
    for key,(xmin,xmax,ymin,ymax),curve,count in sketches:
        asset=rows[key]['figure']['src']
        root=ElementTree.parse(HERE/'web'/asset).getroot()
        plot=root.find('.//{*}clipPath[@id="plot"]/{*}rect')
        left,top,width,height=[float(plot.attrib[name]) for name in ('x','y','width','height')]
        group=next(g for g in root.findall('.//{*}g') if g.get('clip-path')=='url(#plot)')
        paths=group.findall('{*}path')
        assert len(paths)==count
        for path in paths:
            pixels=[tuple(map(float,point.lstrip('ML').split(','))) for point in path.get('d').split()]
            assert len(pixels)==161
            for px,py in pixels:
                coordinate=xmin+(px-left)*(xmax-xmin)/width
                projected=ymax-(py-top)*(ymax-ymin)/height
                if key=='2-iii' and abs(abs(coordinate)-2)<.10:
                    continue  # subpixel rounding is amplified near a pole
                assert abs(projected-curve(coordinate))<.014, (key,coordinate,projected)
    print('PASS nine bilingual asymptotes and sketches with exact checked curve features.')


if __name__=='__main__':
    verify()
