"""Verify tangent domains, exact values and the undefined angle in Exercise 4.3."""
from sympy import Interval, Rational, acos, asin, atan, cos, expand_trig, limit, oo, pi, reduce_inequalities, simplify, sin, sqrt, symbols, tan

from build import content
from edition2025.ch4_ex4_3 import SOURCE


def verify():
    x = symbols('x', real=True)
    rows = {q['key']:q for q in content() if q['exercise'] == '4.3'}
    expected = {
        '1-i':['[-3,3]'],'1-ii':[r'\mathbb R'],'2-i':[r'\dfrac\pi4'],'2-ii':[r'-\dfrac\pi6'],
        '3-i':[r'\dfrac{7\pi}4'],'3-ii':['1947'],'3-iii':['-0.2021'],'4-i':[],
        '4-ii':[r'-\dfrac{2\sqrt5}{25}'],'4-iii':[r'\dfrac{24}{25}'],
    }
    assert list(rows) == list(expected) == list(SOURCE['questions'])
    for key,row in rows.items():
        evidence=SOURCE['questions'][key]
        assert row['prompt'] == evidence['prompt']
        assert row['pages'] == {'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['answer']['math'] == expected[key]
    assert reduce_inequalities([9-x**2>=0], x).as_set() == Interval(-3,3)
    assert (1-x**2).is_real
    assert atan(tan(5*pi/4)) == pi/4
    assert atan(tan(-pi/6)) == -pi/6
    for value in (7*pi/4,1947,Rational('-0.2021')):
        assert tan(atan(value)) == value
    angle=acos(Rational(1,2))-asin(-Rational(1,2))
    assert angle == pi/2 and cos(angle) == 0
    assert limit(tan(x), x, angle, dir='-') == oo
    assert limit(tan(x), x, angle, dir='+') == -oo
    assert 'no defined value' in rows['4-i']['answer']['en']
    assert 'வரையறுக்கப்படவில்லை' in rows['4-i']['answer']['ta']
    assert simplify(expand_trig(sin(atan(Rational(1,2))-acos(Rational(4,5))))) == -2*sqrt(5)/25
    assert simplify(expand_trig(cos(asin(Rational(4,5))-atan(Rational(3,4))))) == Rational(24,25)
    print('PASS 10 bilingual Exercise 4.3 source records, exact answers and undefined-angle check.')


if __name__ == '__main__':
    verify()
