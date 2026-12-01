"""Check exact sign bounds, real-root counts and the two parabolas' geometry."""
import re
from xml.etree import ElementTree

from sympy import Poly, Rational, S, expand, sign, symbols

from build import HERE, content
from edition2025.ch3_ex3_6 import SOURCE


def variations(polynomial, x):
    signs = [sign(c) for c in Poly(polynomial, x).all_coeffs() if c]
    return sum(a != b for a, b in zip(signs, signs[1:]))


def verify():
    x, t = symbols('x t', real=True)
    first = 9*x**9-4*x**8+4*x**7-3*x**6+2*x**5+x**3+7*x**2+7*x+2
    p = x**2-5*x+6
    q = x**2-5*x+16
    third = x**9-5*x**5+4*x**4+2*x**2+1
    for poly, counts in [(first, (4, 3)), (p, (2, 0)), (q, (2, 0)), (third, (2, 1))]:
        assert (variations(poly, x), variations(poly.subs(x, -x), x)) == counts
    assert Poly(p, x).ground_roots() == {2: 1, 3: 1}
    assert Poly(q, x).count_roots(-S.Infinity, S.Infinity) == 0
    assert Poly(third, x).count_roots(-S.Infinity, S.Infinity) <= 3
    assert expand(x**7*(x-7)*(x+2)) == x**9-5*x**8-14*x**7
    fifth = Poly(x**9+9*x**7+7*x**5+5*x**3+3*x, x)
    assert fifth.count_roots(-S.Infinity, S.Infinity) == 1
    assert fifth.diff().eval(0) == 3 and fifth.eval(0) == 0

    rows = {row['key']: row for row in content() if row['exercise'] == '3.6'}
    assert list(rows) == list(SOURCE['questions']) == ['1', '2', '3', '4', '5']
    assert rows['1']['quick'][0]['math'] == [r'P(x):\ +,-,+,-,+,+,+,+,+', r'P(-x):\ -,-,-,-,-,-,+,-,+']
    assert rows['3']['answer']['math'] == ['9-(2+1)=6']
    assert rows['4']['answer']['math'] == [r'x=7,\quad x=-2']
    for key, row in rows.items():
        assert row['prompt'] == SOURCE['questions'][key]['prompt']
        assert row['pages'] == {'en': 127, 'ta': 139}

    svg = ElementTree.parse(HERE / 'web' / rows['2']['figure']['src']).getroot()
    for curve, f, origin_y, scale_y in [('p', p, 115, 13), ('q', q, 303, 6)]:
        path = svg.find(f"{{*}}path[@id='{curve}']")
        x0, y0, x1, y1, x2, y2 = map(Rational, re.findall(r'[\d.]+', path.attrib['d']))
        pixel_x = (1-t)**2*x0 + 2*t*(1-t)*x1 + t**2*x2
        pixel_y = (1-t)**2*y0 + 2*t*(1-t)*y1 + t**2*y2
        plot_x, plot_y = (pixel_x-44)/42, (origin_y-pixel_y)/scale_y
        assert expand(plot_y-f.subs(x, plot_x)) == 0
    print('PASS five bilingual source records, exact root bounds and both plotted curves.')


if __name__ == '__main__':
    verify()
