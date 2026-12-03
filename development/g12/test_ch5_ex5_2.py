"""Verify conics with exact focal distances, axes and directrix formulas."""
from sympy import Interval, Point, Rational, expand, oo, reduce_inequalities, simplify, sqrt, symbols

from build import content
from edition2025.ch5_ex5_2 import SOURCE


def verify():
    x,y,a,b,h,k = symbols('x y a b h k', real=True)
    q=Rational
    rows={item['key']:item for item in content() if item['exercise']=='5.2'}
    assert len(rows)==28 and set(rows)==set(SOURCE['questions'])
    for key,item in rows.items():
        evidence=SOURCE['questions'][key]
        assert item['prompt']==evidence['prompt']
        assert item['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
    answer=lambda key: rows[key]['answer']['math']
    assert expand((x+4)**2-(x-4)**2)==16*x and answer('1-i')==['y^2=16x']
    family=x*x+4*(y-k)/(k+3)
    assert simplify(family.subs({x:2,y:-3}))==0
    assert answer('1-ii')==[r'x^2=\dfrac{-4(y-k)}{k+3},\quad k\ne-3',r'k=0:\quad 3x^2=-4y']
    assert Point(4,-2).distance(Point(1,-2))==3
    assert answer('1-iii')==['(y+2)^2=12(x-1)']
    for ordinate in (-8,8):
        assert (y*y-16*x).subs({x:4,y:ordinate})==0
        assert (y*y+16*(x-8)).subs({x:4,y:ordinate})==0
    assert answer('1-iv')==['y^2=16x','y^2=-16(x-8)']
    assert q(3,1)/q(1,2)==6 and 6**2-3**2==27
    assert 5**2-4**2==9
    assert 2*25/q(25,4)==8 and q(3,5)**2==1-25/q(625,16)
    assert 2*8/4==4 and 4**2-8==(2*sqrt(2))**2
    assert q(2,1)/q(3,2)==q(4,3) and 4-q(16,9)==q(20,9)
    assert (8-2)*(4-2)==12 and (8-2)**2-12==24
    transverse= (x-h)**2/16-y*y*((5-h)**2-16)/64-1
    assert simplify(transverse.subs({x:5,y:-2}))==0
    assert transverse.subs(h,0).coeff(y,2)==-q(9,64)
    allowed=reduce_inequalities([(5-h)**2-16>0],h).as_set()
    assert allowed==Interval.open(-oo,1)|Interval.open(9,oo)
    assert answer('3-iii')[1]==r'b^2=\dfrac{64}{(5-h)^2-16},\quad |5-h|>4'
    assert expand((x-1)**2+8*(y+2))==x*x-2*x+8*y+17
    assert expand((y-2)**2-8*(x-1))==y*y-4*y-8*x+12
    for key,(p,v,f,line) in {
        '4-i': (4,(0,0),(4,0),'x=-4'), '4-ii':(6,(0,0),(0,6),'y=-6'),
        '4-iii':(-2,(0,0),(-2,0),'x=2'), '4-iv':(-2,(1,-2),(1,-4),'y=0'),
        '4-v':(2,(1,2),(3,2),'x=-1'),
    }.items():
        assert Point(*v).distance(Point(*f))==abs(p)
        assert answer(key)==[f'V{v},\\quad F{f}'.replace(', ',','),f'{line},\\quad {4*abs(p)}']
    assert expand(18*(x-4)**2+12*(y+2)**2-216)==18*x*x+12*y*y-144*x+48*y+120
    assert expand(9*(x-2)**2-(y+3)**2-9)==9*x*x-y*y-36*x-6*y+18
    for key,a2,b2,sign,focal2 in [
        ('5-i',25,9,-1,16),('5-ii',10,3,-1,7),('5-iii',25,144,1,169),('5-iv',16,9,1,25),
        ('8-i',289,225,-1,64),('8-ii',100,64,-1,36),('8-iii',225,64,1,289),
        ('8-iv',25,16,1,41),('8-v',18,12,-1,6),('8-vi',1,9,1,10),
    ]:
        assert focal2==a2+sign*b2
        assert rows[key]['quick'][0]['math'][-2]==f'a^2={a2},\\quad b^2={b2}'
        assert len(answer(key))==4
    c=sqrt(a*a+b*b)
    assert simplify((c*c/a**2-1)*b**2-(b**2/a)**2)==0
    for sign in (-1,1):
        assert expand((x+sign*c)**2+b*b*(x*x/a**2-1)-(c*x/a+sign*a)**2)==0
    print('PASS 28 bilingual conic records, including source ambiguities and exact focal identities.')


if __name__ == '__main__':
    verify()
