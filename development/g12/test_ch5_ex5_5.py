"""Exact model and diagram checks for the applied conic exercises."""
from xml.etree import ElementTree

from sympy import Rational, diff, expand, simplify, solve, sqrt, symbols, tan, atan

from build import HERE, content
from edition2025.ch5_ex5_5 import SOURCE


def verify():
    x, y, u, v = symbols('x y u v', real=True)
    a = symbols('a', positive=True)
    q = Rational
    rows = {row['key']: row for row in content() if row['exercise'] == '5.5'}
    assert rows.keys() == SOURCE['questions'].keys()
    for key, row in rows.items():
        prompt = SOURCE['questions'][key]
        assert row['prompt'] == prompt['prompt']
        assert row['pages'] == {'en': prompt['enPage'], 'ta': prompt['taPage']}

    arch = 10-q(2,45)*x*x
    assert solve(arch, x) == [-15, 15]
    assert arch.subs(x, 6) == q(42, 5)
    assert rows['1']['answer']['en'] == 'The arch is 8.4 m high on either side.'
    assert solve(64/a**2+16/q(25)-1, a) == [q(40,3)]
    assert rows['2']['answer']['math'] == [r'\dfrac{80}{3}\approx26.67']

    fountain = 4-16*(x-q(1,2))**2
    assert fountain.subs(x, 0) == 0
    assert fountain.subs(x, q(3,4)) == 3
    assert rows['3']['answer']['en'] == 'The water is 3 m high.'
    dish = y*y-q(24,5)*x
    assert simplify((x-q(6,5))**2+y*y-(x+q(6,5))**2) == dish
    assert solve(dish.subs(y, q(5,2)), x) == [q(125,96)]
    assert rows['4-a']['answer']['math'] == [r'y^2=\dfrac{24}{5}x']
    assert rows['4-b']['answer']['math'] == [r'\dfrac{125}{96}\approx1.30']

    cable = 3+q(13,900)*x*x
    assert [cable.subs(x, d) for d in (0,6,12,30)] == [3,q(88,25),q(127,25),16]
    assert rows['5']['answer']['en'] == 'The first two lengths are 3.52 m and 5.08 m.'
    assert rows['5']['figure']['placement'] == rows['6']['figure']['placement'] == 'prompt'
    cable_diagram = ElementTree.parse(HERE/'web/suspension-cable.svg').getroot()
    assert [node.text for node in cable_diagram.findall('.//{*}text')] == ['16','3','60']
    paths = [node.get('d') for node in cable_diagram.findall('.//{*}path')]
    assert 'M39 42Q177 172 315 42' in paths
    # The quadratic Bézier has affine x and exact model heights at both ends and the midpoint.
    assert q(42,4)+q(172,2)+q(42,4) == 122-5*cable.subs(x,0)

    widths = [30*sqrt(1109)/11, 60*sqrt(746)/11]
    for height,width in zip((50,-100),widths,strict=True):
        assert simplify((width/2)**2/900-q(height,44)**2-1) == 0
    assert [round(float(w), 2) for w in widths] == [90.82,148.98]
    assert rows['6']['answer']['math'] == [r'\dfrac{30\sqrt{1109}}{11}\approx90.82', r'\dfrac{60\sqrt{746}}{11}\approx148.98']
    cooling_diagram=ElementTree.parse(HERE/'web/cooling-tower-section.svg').getroot()
    assert [node.text for node in cooling_diagram.findall('.//{*}text')] == ['x','y','50','100']
    curves=[node.get('d') for node in cooling_diagram.findall('.//{*}path')][-2:]
    for sign,curve in zip((-1,1),curves,strict=True):
        points=[tuple(map(float, point.lstrip('ML').split(','))) for point in curve.split()]
        assert len(points)==76
        for (xp,yp),height in zip(points,range(50,-101,-2),strict=True):
            assert abs(xp-float(177+sign*q(32,25)*30*sqrt(1+q(height,44)**2)))<=0.0051
            assert abs(yp-float(95-q(32,25)*height))<=0.0051

    rod = (x/q(9,10))**2+(y/q(3,10))**2
    assert expand(rod.subs({x:q(3,4)*u,y:q(1,4)*v}) - (u*u+v*v)/q(6,5)**2)==0
    assert expand((4*x/3)**2+(4*y)**2-q(6,5)**2*rod)==0
    assert simplify(sqrt(1-(q(3,10)/q(9,10))**2))==2*sqrt(2)/3
    assert rows['7']['answer']['math'] == [r'\dfrac{x^2}{(9/10)^2}+\dfrac{y^2}{(3/10)^2}=1', r'e=\dfrac{2\sqrt2}{3}']
    pipe=q(5,18)*x*x
    assert pipe.subs(x,3)==q(5,2)
    assert pipe.subs(x,3*sqrt(3))==q(15,2)
    assert rows['8']['answer']['math'] == [r'3\sqrt3']
    path=x*(12-x)/9
    assert solve(path,x)==[0,12] and path.subs(x,6)==4
    assert diff(path,x).subs(x,0)==tan(atan(q(4,3)))
    assert rows['9']['answer']['math'] == [r'\theta=\tan^{-1}\left(\dfrac43\right)']

    # On the left branch, PA=-5x/3-3 and PB=-5x/3+3 are nonnegative.
    y_squared=16*(x*x/9-1)
    assert expand((x+5)**2+y_squared-(-5*x/3-3)**2)==0
    assert expand((x-5)**2+y_squared-(-5*x/3+3)**2)==0
    assert expand((-5*x/3+3)-(-5*x/3-3))==6
    assert rows['10']['answer']['math'] == [r'\dfrac{x^2}{9}-\dfrac{y^2}{16}=1,\qquad x\leq -3']
    print('PASS eleven bilingual applied conic solutions and two textbook-derived diagrams.')


if __name__ == '__main__':
    verify()
