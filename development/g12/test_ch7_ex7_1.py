"""Exact rates, units, domain checks and textbook provenance for Exercise 7.1."""
from xml.etree import ElementTree

from sympy import Interval, Rational, diff, integrate, pi, sec, simplify, solve, sqrt, symbols, tan

from build import HERE, content
from edition2025.ch7_ex7_1 import SOURCE


def verify():
    t,x,h,theta,v=symbols('t x h theta v',real=True)
    rows={row['key']:row for row in content() if row['exercise']=='7.1'}
    assert set(rows)==set(SOURCE['questions']) and len(rows)==16
    for key,row in rows.items():
        evidence=SOURCE['questions'][key]
        assert row['prompt']==evidence['prompt']
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['volume']==2 and row['pdfOffset']==4

    p=2*t*t+3*t
    assert (p.subs(t,6)-p.subs(t,3))/3==21
    assert [diff(p,t).subs(t,j) for j in (3,6)]==[15,27]
    assert rows['1-i']['answer']['en']=='Average velocity is 21 m/s away from the origin.'
    assert '15 and 27 m/s' in rows['1-ii']['answer']['en']
    fall=16*t*t
    roots=solve(fall-400,t)
    assert [r for r in roots if r in Interval(0,5)]==[5] and roots==[-5,5]
    assert (fall.subs(t,5)-fall.subs(t,3))/2==128
    assert diff(fall,t).subs(t,5)==160
    assert '5 seconds' in rows['2-i']['answer']['en']
    assert '128 ft/s downward' in rows['2-ii']['answer']['en']
    assert '160 ft/s downward' in rows['2-iii']['answer']['en']

    velocity=diff(2*t**3-9*t*t+12*t-4,t)
    assert solve(velocity,t)==[1,2]
    assert [velocity.subs(t,i).is_positive for i in (0,Rational(3,2),4)]==[True,False,True]
    total=sum(abs(integrate(velocity,(t,a,b))) for a,b in [(0,1),(1,2),(2,4)])
    assert total==34 and rows['3-ii']['answer']['en']=='The total distance is 34 units.'
    assert [diff(velocity,t).subs(t,j) for j in (1,2)]==[-6,6]
    assert diff(x**3,x).subs(x,5)==75
    mass=diff(sqrt(3*x),x)
    assert [mass.subs(x,j) for j in (3,27)]==[Rational(1,2),Rational(1,6)]
    assert diff(pi*x*x,x).subs(x,5)*2==20*pi

    shoreline=5*tan(theta)
    assert simplify(diff(shoreline,theta).subs(theta,pi/4)*2*pi/10)==2*pi
    assert sec(pi/4)**2==2
    figure=ElementTree.parse(HERE/'web/beacon-related-rates.svg').getroot()
    assert [node.text for node in figure.findall('.//{*}text')]==['5 km','θ','x']
    bank,perpendicular,beam=figure.findall('.//{*}line')
    assert bank.get('y1')==bank.get('y2')==perpendicular.get('y2')==beam.get('y2')
    assert perpendicular.get('x1')==perpendicular.get('x2')==beam.get('x1')
    assert perpendicular.get('y1')==beam.get('y1')
    assert float(beam.get('x2'))-float(beam.get('x1'))==float(beam.get('y2'))-float(beam.get('y1'))
    water=pi*(Rational(5,12)*h)**2*h/3
    assert simplify(10/diff(water,h).subs(h,8))==9/(10*pi)
    assert rows['8']['answer']['math']==[r'\dfrac9{10\pi}']

    top=sqrt(289-x*x)
    assert top.subs(x,8)==15
    assert diff(top,x).subs(x,8)*5==-Rational(8,3)
    assert diff(x*top/2,x).subs(x,8)*5==Rational(161,6)
    assert rows['9-i']['answer']['math']==[r'\dfrac83']
    assert rows['9-ii']['answer']['math']==[r'\dfrac{161}{6}']

    east=Rational(4,5)+v*t
    north=Rational(3,5)-60*t
    separation=sqrt(east**2+north**2)
    assert separation.subs(t,0)==1
    assert solve(diff(separation,t).subs(t,0)-20,v)==[70]
    assert rows['10']['answer']['en']=='The car’s speed is 70 km/h.'
    print('PASS all sixteen Volume II rate, motion and related-rate solutions.')


if __name__=='__main__':
    verify()
