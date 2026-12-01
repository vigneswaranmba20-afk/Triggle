"""Verify exact inverse-cosine values, reflection and inequality endpoints."""
from sympy import Abs, Interval, Rational, acos, asin, cos, expand_trig, pi, reduce_inequalities, simplify, sin, solveset, symbols

from build import content
from edition2025.ch4_ex4_2 import SOURCE


def verify():
    x, a, b = symbols('x a b', real=True)
    rows = {q['key']:q for q in content() if q['exercise'] == '4.2'}
    expected = {
        '1-i':r'x=\dfrac\pi2+k\pi,\quad k=-6,-5,\ldots,5',
        '1-ii':r'x=\pm\pi,\quad\pm3\pi,\quad\pm5\pi',
        '2':r'\dfrac\pi6','3':r'\cos^{-1}(-x)=\pi-\cos^{-1}x','4':r'\dfrac\pi3',
        '5-i':r'\dfrac{5\pi}6','5-ii':r'-\dfrac\pi6','5-iii':r'\dfrac{24\pi}{119}',
        '6-i':'[-5,5]','6-ii':'[-1,1]','7':r'0<x<\dfrac13','8-i':'0','8-ii':r'\dfrac{17\pi}{12}',
    }
    assert list(rows) == list(expected) == list(SOURCE['questions'])
    for key,row in rows.items():
        evidence = SOURCE['questions'][key]
        assert row['prompt'] == evidence['prompt']
        assert row['pages'] == {'en':evidence['enPage'],'ta':157}
        assert row['answer']['math'] == [expected[key]]
    assert solveset(cos(x),x,domain=Interval(-6*pi,6*pi)) == {pi/2+k*pi for k in range(-6,6)}
    assert solveset(cos(x)+1,x,domain=Interval(-5*pi,5*pi)) == {n*pi for n in (-5,-3,-1,1,3,5)}
    assert acos(cos(-pi/6)) == pi/6
    assert cos(pi-acos(x)) == -x
    assert acos(Rational(1,2)) == pi/3
    assert 2*acos(Rational(1,2))+asin(Rational(1,2)) == 5*pi/6
    assert acos(Rational(1,2))+asin(-1) == -pi/6
    assert expand_trig(cos(a+b)) == cos(a)*cos(b)-sin(a)*sin(b)
    assert acos(cos(pi/7+pi/17)) == 24*pi/119
    args=[(Abs(x)-2)/3,(1-Abs(x))/4]
    assert reduce_inequalities([condition for arg in args for condition in (arg>=-1,arg<=1)],x).as_set() == Interval(-5,5)
    assert reduce_inequalities([x>=-1,x<=1],x).as_set() == Interval(-1,1)
    assert reduce_inequalities([3*x-1>cos(pi),3*x-1<cos(pi/2)],x).as_set() == Interval.open(0,Rational(1,3))
    u=Rational(4,5)
    assert simplify(expand_trig(cos(acos(u)+asin(u)))) == 0
    assert acos(cos(4*pi/3))+acos(cos(5*pi/4)) == 17*pi/12
    print('PASS 13 bilingual Exercise 4.2 source records, principal values and exact domain intersections.')


if __name__ == '__main__':
    verify()
