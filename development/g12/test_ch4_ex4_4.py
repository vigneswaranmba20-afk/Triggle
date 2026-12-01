"""Verify reciprocal trigonometric principal values in Exercise 4.4."""
from sympy import Rational, acos, asin, atan, cot, pi, simplify, sqrt, tan

from build import content
from edition2025.ch4_ex4_4 import SOURCE


def verify():
    rows = {q['key']:q for q in content() if q['exercise'] == '4.4'}
    expected = {
        '1-i':r'\dfrac\pi6','1-ii':r'\dfrac\pi6','1-iii':r'-\dfrac\pi4','2-i':r'-\dfrac\pi3',
        '2-ii':r'\tan^{-1}\!\left(\dfrac{\sqrt3-2}{2\sqrt3+1}\right)','2-iii':r'-\dfrac{5\pi}6',
    }
    assert list(rows) == list(expected) == list(SOURCE['questions'])
    for key,row in rows.items():
        evidence=SOURCE['questions'][key]
        assert row['prompt'] == evidence['prompt']
        assert row['pages'] == {'en':evidence['enPage'],'ta':170}
        assert row['answer']['math'] == [expected[key]]
    assert acos(sqrt(3)/2) == pi/6
    assert 0 < pi/6 < pi and cot(pi/6) == sqrt(3)
    assert asin(-1/sqrt(2)) == -pi/4
    assert atan(sqrt(3))-acos(-Rational(1,2)) == -pi/3
    cot_angle=atan(Rational(1,2))
    angle=asin(-1)+acos(Rational(1,2))+cot_angle
    assert 0 < cot_angle < pi/2 and -pi/2 < angle < pi/2
    assert cot(cot_angle) == 2
    assert simplify(tan(angle)-(sqrt(3)-2)/(2*sqrt(3)+1)) == 0
    assert pi/4+asin(-sqrt(3)/2)-acos(-1/sqrt(2)) == -5*pi/6
    print('PASS six paired Exercise 4.4 records, exact reciprocal principal values and branches.')


if __name__ == '__main__':
    verify()
