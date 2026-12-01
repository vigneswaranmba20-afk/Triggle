"""Verify sine periods, closed/open domains, and inverse sine principal values."""
import re
from xml.etree import ElementTree

from sympy import Abs, Interval, Rational, asin, cos, expand_trig, pi, reduce_inequalities, sin, solveset, symbols
from sympy.calculus.util import periodicity

from build import HERE, content
from edition2025.ch4_ex4_1 import SOURCE


def verify():
    x = symbols('x', real=True)
    rows = {item['key']: item for item in content() if item['exercise'] == '4.1'}
    solutions = {
        '1-i': r'x=k\pi,\quad k\in\mathbb{Z},\quad -10\le k\le10',
        '1-ii': r'x=-\dfrac{5\pi}{2},\quad-\dfrac\pi2,\quad\dfrac{3\pi}{2}',
        '2-i': r'\dfrac{2\pi}{7},\quad1', '2-ii': r'6\pi,\quad1', '2-iii': r'\pi,\quad4',
        '3': r'0\le x<6\pi', '4-i': r'\dfrac\pi3', '4-ii': r'-\dfrac\pi4',
        '5': 'x=0', '6-i': r'\{-1,1\}', '6-ii': '[0,1]', '7': r'\dfrac\pi3',
    }
    assert list(rows) == list(solutions) == list(SOURCE['questions'])
    for key, row in rows.items():
        assert row['prompt'] == SOURCE['questions'][key]['prompt']
        assert row['pages'] == {'en': 137, 'ta': 151}
        assert row['answer']['math'] == [solutions[key]]
    assert solveset(sin(x), x, domain=Interval(-10*pi, 10*pi)) == {k*pi for k in range(-10, 11)}
    assert solveset(sin(x)+1, x, domain=Interval(-3*pi, 3*pi)) == {-5*pi/2,-pi/2,3*pi/2}
    for a, frequency, period in [(1,7,2*pi/7), (-1,Rational(1,3),6*pi), (4,-2,pi)]:
        assert periodicity(a*sin(frequency*x),x) == period
        assert Abs(a*sin(frequency*(pi/(2*frequency)))) == Abs(a)
    assert asin(sin(2*pi/3)) == pi/3
    assert asin(sin(5*pi/4)) == -pi/4
    assert sin(-x)-asin(-x) == -(sin(x)-asin(x))
    assert sin(0) == asin(0)
    assert reduce_inequalities([(Abs(x)-1)**2 <= 0], x).as_set() == {-1,1}
    assert reduce_inequalities([2*x-1 >= -1, 2*x-1 <= 1], x).as_set() == Interval(0,1)
    a, b = symbols('a b', real=True)
    assert expand_trig(sin(a+b)) == sin(a)*cos(b)+cos(a)*sin(b)
    assert asin(sin(5*pi/9+pi/9)) == pi/3

    svg = ElementTree.parse(HERE/'web'/rows['3']['figure']['src']).getroot()
    curve = svg.find('{*}path')
    points = re.findall(r'(?:M|C|S)([^MCS]+)',curve.attrib['d'])
    endpoints = [tuple(map(int, point.split()[-2:])) for point in points]
    assert endpoints == [(42,111),(99,49),(156,111),(213,173),(270,111)]
    for i, (px, py) in enumerate(endpoints):
        assert Rational(px-42,57) == i
        assert Rational(111-py,62) == sin(i*pi/2)
    start, end = svg.findall('{*}circle')
    assert start.attrib['cx'] == '42' and end.attrib['cx'] == '270' and 'stroke' in end.attrib
    print('PASS 12 paired Exercise 4.1 records, exact principal values and domains, sine graph anchors.')


if __name__ == '__main__':
    verify()
