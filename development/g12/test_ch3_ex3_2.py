"""Verify Exercise 3.2's discriminant cases, minimum degrees and intersection proof."""
from pathlib import Path
import re
from xml.etree import ElementTree

from sympy import I, Rational, discriminant, expand, minpoly, simplify, sqrt, symbols

from build import HERE, content
from edition2025.ch3_ex3_2 import SOURCE


def verify():
    rows = {q['key']: q for q in content() if q['exercise'] == '3.2'}
    assert list(rows) == ['1', '2', '3', '4', '5']
    for key, row in rows.items():
        assert row['prompt'] == SOURCE['questions'][key]['prompt']
        assert row['pages'] == {'en': 112, 'ta': 122}
        for block in row['prompt'] + row['quick'] + row['deep'] + [row['answer']]:
            assert block['en'].strip() and re.search(r'[\u0b80-\u0bff]', block['ta'])

    x, k = symbols('x k', real=True)
    polynomial = 2*x**2 + k*x + k
    assert discriminant(polynomial, x) == k**2 - 8*k
    assert polynomial.subs(k, 0) == 2*x**2
    assert polynomial.subs(k, 8) == expand(2*(x+2)**2)
    assert rows['1']['answer']['math'] == [
        r'\Delta>0:\ k\in(-\infty,0)\cup(8,\infty)', r'\Delta=0:\ k\in\{0,8\}', r'\Delta<0:\ 0<k<8',
    ]
    for key, root in [('2', 2+sqrt(3)*I), ('3', 3+2*I), ('4', sqrt(5)-sqrt(3))]:
        exact = minpoly(root, x)
        assert simplify(exact.subs(x, root)) == 0
        tex = str(exact).replace(' ', '').replace('**', '^').replace('*', '')+'=0'
        assert rows[key]['answer']['math'] == [tex], (key, tex)

    y, a, A, B, C = symbols('y a A B C', real=True)
    substituted = (A*x+B*y+C).subs(x, y**2/(4*a))
    assert substituted.coeff(y, 2) == A/(4*a)
    assert substituted.subs(A, 0) == B*y+C
    assert rows['5']['quick'][-1]['math'] == [r'\dfrac{A}{4a}y^2+By+C=0']

    figure = rows['5']['figure']
    svg_path = Path(HERE, 'web', figure['src'])
    svg = ElementTree.parse(svg_path).getroot()
    namespace = {'svg': 'http://www.w3.org/2000/svg'}
    axes, arrows, parabola, line = svg.findall('svg:path', namespace)
    assert axes.attrib['d'] == 'M35 132H291M72 246V18'
    assert line.attrib['d'] == 'M136 23V241'
    x0, y0, cx, cy, x1, y1 = map(int, re.findall(r'-?\d+', parabola.attrib['d']))
    t = symbols('t', real=True)
    svg_x = (1-t)**2*x0 + 2*(1-t)*t*cx + t**2*x1
    svg_y = (1-t)**2*y0 + 2*(1-t)*t*cy + t**2*y1
    plot_x, plot_y = (svg_x-72)/32, (132-svg_y)/32
    assert simplify(plot_y**2 - 2*plot_x) == 0
    for circle, p in zip(svg.findall('.//svg:circle', namespace), ((2,2), (2,-2)), strict=True):
        assert Rational(int(circle.attrib['cx'])-72, 32) == p[0]
        assert Rational(132-int(circle.attrib['cy']), 32) == p[1]
    assert all(label in figure['alt'][lang] for lang in ('en', 'ta') for label in ('(2, 2)', '(2, −2)'))
    print('PASS Exercise 3.2: five bilingual source records, exact discriminant/minimum-degree checks and parabola diagram geometry.')


if __name__ == '__main__':
    verify()
