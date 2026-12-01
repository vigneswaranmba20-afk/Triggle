"""Verify circle equations, point classifications, tangents and graph geometry."""
import re
from xml.etree import ElementTree

from sympy import Circle, Line, Point, Rational, expand, solve, sqrt, symbols

from build import HERE, content
from edition2025.ch5_ex5_1 import SOURCE


def verify():
    x,y,r,p,q = symbols('x y r p q', real=True)
    half = Rational(1,2)
    rows={row['key']:row for row in content() if row['exercise']=='5.1'}
    answers={
        '1':['x^2+y^2-10y=0','x^2+y^2+10y=0'],'2':['(x-2)^2+(y+1)^2=50'],
        '3':['x^2+y^2+4x+4y+4=0','x^2+y^2+20x+20y+100=0'],'4':['(x-2)^2+(y-3)^2=25'],
        '5':['x^2+y^2-5x+3y-22=0'],'6':['x^2+y^2=1'],'7':['(x-3)^2+(y-2)^2=9'],
        '8':[r'c=\pm12'],'9':['x-5y+8=0','5x+y-12=0'],'10':[],
        '11-i':[r'(0,-2),\quad r=0'],'11-ii':[r'(-3,2),\quad r=3'],
        '11-iii':[r'\left(\dfrac12,-1\right),\quad r=\dfrac{\sqrt{17}}2'],
        '11-iv':[r'\left(\dfrac32,-1\right),\quad r=\dfrac32'],
        '12':['p=q=3',r'(h,k)=(1,0),\quad r=5'],
    }
    assert list(rows) == list(answers) == list(SOURCE['questions'])
    for key,row in rows.items():
        evidence=SOURCE['questions'][key]
        assert row['prompt']==evidence['prompt'] and row['pages']=={'en':182,'ta':evidence['taPage']}
        assert row['answer']['math']==answers[key]
    axis=Line(Point(0,0),Point(1,0))
    for y0 in (-5,5):
        assert Circle(Point(0,y0),5).intersection(axis)==[Point(0,0)]
    assert Point(2,-1).distance(Point(3,6))**2==50
    assert solve(Point(-r,-r).distance(Point(-4,-2))**2-r*r,r)==[2,10]
    for radius in (2,10):
        circle=Circle(Point(-radius,-radius),radius)
        assert circle.intersection(axis)==[Point(-radius,0)]
        assert circle.intersection(Line(Point(0,0),Point(0,1)))==[Point(0,-radius)]
        assert Point(-4,-2) in circle
    coords=solve([3*x-2*y-1,4*x+y-27],(x,y))
    assert Point(coords[x],coords[y]).distance(Point(2,3))==5
    a,b=Point(3,4),Point(2,-7)
    assert a.midpoint(b)==Point(5*half,-3*half)
    assert a.distance(b)**2/4==Rational(61,2)
    assert Circle(Point(1,0),Point(-1,0),Point(0,1))==Circle(Point(0,0),1)
    assert solve([x+y-5,x-y-1],(x,y))=={x:3,y:2}
    for c in (-12,12):
        tangent=Line(Point(0,c),Point(1,2*sqrt(2)+c))
        assert tangent.distance(Point(0,0))==4
    centre,contact=Point(3,-3),Point(2,2)
    circle=Circle(centre,sqrt(26))
    normal=Line(centre,contact)
    tangent=Line(contact,Point(7,3))
    assert normal.is_perpendicular(tangent) and circle.intersection(tangent)==[contact]
    other=Circle(Point(5*half,-1),sqrt(49)/2)
    assert [other.encloses_point(Point(*pt)) for pt in ((-2,1),(0,0),(-4,-3))]==[False,True,False]
    for polynomial, standard in [
        (x*x+y*y+6*x-4*y+4,(x+3)**2+(y-2)**2-9),
        (x*x+y*y-x+2*y-3,(x-half)**2+(y+1)**2-Rational(17,4)),
        (x*x+y*y-3*x+2*y+1,(x-3*half)**2+(y+1)**2-Rational(9,4)),
    ]:
        assert expand(polynomial-standard)==0
    coefficients=solve([3-p,q-3],(p,q))
    assert coefficients=={p:3,q:3}
    assert expand(x*x+y*y-2*x-24-((x-1)**2+y*y-25))==0
    svg=ElementTree.parse(HERE/'web'/rows['9']['figure']['src']).getroot()
    def plot(px,py):
        return Point((px-100)/18,(134-py)/18)
    for name, expected in [('tangent',tangent),('normal',normal)]:
        pixels=list(map(Rational,re.findall(r'[\d.]+',svg.find(f"{{*}}path[@id='{name}']").attrib['d'])))
        assert expected.contains(plot(*pixels[:2])) and expected.contains(plot(*pixels[2:]))
    rendered_circle=svg.find("{*}circle[@id='circle']")
    assert plot(Rational(rendered_circle.attrib['cx']),Rational(rendered_circle.attrib['cy']))==centre
    assert abs(Rational(rendered_circle.attrib['r'])/18-sqrt(26))<Rational(1,10**7)
    print('PASS 15 bilingual circle records, exact tangent/normal geometry and point classifications.')


if __name__ == '__main__':
    verify()
