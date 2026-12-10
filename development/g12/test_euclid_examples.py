"""Check the assembled reader against independently transcribed textbook regressions."""
import argparse
import json
import math
import re
from pathlib import Path
import xml.etree.ElementTree as ET

import sympy as sp


def verify_absolute_cosine_graph(graph):
    """Check the plotted function in axis units, independent of SVG pixel scale."""
    svg = '{http://www.w3.org/2000/svg}'
    lines = [{key: float(line.get(key)) for key in ('x1', 'x2', 'y1', 'y2')}
             for line in graph.findall(svg + 'line')]
    horizontal = [line for line in lines if line['y1'] == line['y2']]
    vertical = [line for line in lines if line['x1'] == line['x2']]
    x_axis = max(horizontal, key=lambda line: abs(line['x2'] - line['x1']))
    y_axis = max(vertical, key=lambda line: abs(line['y2'] - line['y1']))
    origin_x, zero_y = y_axis['x1'], x_axis['y1']
    labels = {''.join(node.itertext()).strip(): node for node in graph.findall(svg + 'text')}
    assert all(label in labels for label in ('1', 'π/2', 'π')), 'Missing cosine axis calibration'
    end_x = float(labels['π'].get('x'))
    assert end_x > origin_x
    unit_ticks = [line for line in horizontal
                  if line['x1'] < origin_x < line['x2'] and line['y1'] < zero_y]
    assert len(unit_ticks) == 1, 'Expected the y=1 tick above the x-axis'
    unit_y = unit_ticks[0]['y1']
    scale_y = zero_y - unit_y
    assert abs(float(labels['1'].get('y')) - unit_y) < scale_y / 5
    midpoint_x = (origin_x + end_x) / 2
    assert abs(float(labels['π/2'].get('x')) - midpoint_x) < (end_x - origin_x) / 1000
    point_text = graph.find(svg + 'polyline').get('points').split()
    points = [tuple(map(float, pair.split(','))) for pair in point_text]
    assert len(points) >= 21 and all(math.isfinite(v) for point in points for v in point)
    assert all(a[0] < b[0] for a, b in zip(points, points[1:])), 'Curve must run left to right'
    # SVG coordinates are rounded to hundredths of a pixel. A 0.001-unit
    # tolerance allows that rounding while rejecting a signed cosine or V.
    tolerance = 0.001
    normalized = [(math.pi * (px - origin_x) / (end_x - origin_x),
                   (zero_y - py) / scale_y) for px, py in points]
    assert abs(normalized[0][0]) < tolerance and abs(normalized[-1][0] - math.pi) < tolerance
    for theta, value in normalized:
        assert -tolerance <= value <= 1 + tolerance, 'Absolute cosine must remain above the axis'
        assert abs(value - abs(math.cos(theta))) < tolerance, ('Incorrect absolute-cosine curve', theta, value)
    middle = min(range(len(normalized)), key=lambda i: abs(normalized[i][0] - math.pi / 2))
    assert abs(normalized[middle][0] - math.pi / 2) < tolerance and abs(normalized[middle][1]) < tolerance
    values = [value for _, value in normalized]
    assert all(a + tolerance >= b for a, b in zip(values[:middle], values[1:middle + 1]))
    assert all(a <= b + tolerance for a, b in zip(values[middle:], values[middle + 1:]))


def verify(bundle):
    here = Path(__file__).resolve().parents[2]
    source = json.loads((here / 'site/data/textbook-fidelity/g12-euclid-examples.json').read_text())
    items = {row['id']: row for row in json.loads((bundle / 'questions.json').read_text())}
    expected = {item['id'] for item in items.values() if item.get('kind') == 'textbook-example'}
    ids = [record['id'] for record in source['records']]
    assert len(ids) == len(set(ids)) and set(ids) == expected, 'Incomplete or duplicate source transcriptions'
    for record in source['records']:
        item = items[record['id']]
        assert item['pages'] == record['printedPage'], item['id']
        for lang in ('en', 'ta'):
            assert item['prompt'][0][lang] == record['sourceText'][lang], (item['id'], lang)

    for qid in expected:
        item = items[qid]
        for block in item['prompt'] + item['quick'] + item['deep'] + [item['answer']]:
            formulas = block['math'] + re.findall('«([^»]+)»', block['en'] + block['ta'])
            for formula in formulas:
                assert not re.search(r'(?<!\\)\\\\prime\b', formula), (qid, formula)
                # A row break inside a fraction argument can print the command name as letters.
                assert not re.search(r'\{\\\\(?:pi|sqrt|frac|dfrac|theta|lambda)\b', formula), (qid, formula)

    def example(key):
        return items[f'g12-ch{key.split(".")[0]}-example-{key}']

    # Verify the actual SVG altitude segments and the marked orthocentre.
    triangle = ET.parse(bundle / example('6.7')['figure']['src']).getroot()
    svg = '{http://www.w3.org/2000/svg}'
    vertices = [sp.Point(*(sp.Rational(v) for v in point.split(',')))
                for point in triangle.find(svg + 'polygon').attrib['points'].split()]
    marker = triangle.find(svg + 'circle')
    centre = sp.Point(*(sp.Rational(marker.get(key)) for key in ('cx', 'cy')))
    for i, segment in enumerate(triangle.findall(svg + 'line')):
        vertex = vertices[i]
        opposite = sp.Line(vertices[(i + 1) % 3], vertices[(i + 2) % 3])
        foot = sp.Point(*(sp.Rational(segment.get(key)) for key in ('x2', 'y2')))
        assert foot.distance(opposite.projection(vertex)) < sp.Rational(1, 1000)
        assert sp.Line(vertex, foot).distance(centre) < sp.Rational(1, 1000)

    x, t = sp.symbols('x t', real=True)
    assert sp.calculus.util.function_range((2 + sp.sin(x)) / 3, x, sp.S.Reals) == sp.Interval(sp.Rational(1, 3), 1)
    assert r'\mathbb{R}' in example('4.7')['answer']['en']
    f = x**4 + 32*x
    assert sp.solveset(f.diff(x), x, sp.S.Reals) == {-2}
    assert f.diff(x, 2).subs(x, -2) == 48 and f.subs(x, -2) == -48
    for lang in ('en', 'ta'):
        assert '32x' in example('7.59')['prompt'][0][lang]
        assert '-48' in example('7.59')['answer'][lang]
    # The arithmetic progression -2, 2 crosses the principal arctangent branch.
    delta = sp.atan(2) - sp.atan(-2)
    assert delta > sp.pi/2 and sp.expand_trig(sp.tan(delta)) == -sp.Rational(4, 3)
    steps = example('4.23')['deep'] + example('4.23')['quick']
    assert any(r'j\pi' in line for step in steps for line in step['math'])
    assert sp.limit(sp.log(1 - x) / sp.cot(sp.pi * x), x, 1, dir='-') == 0
    assert all('«0»' in example('7.38')['answer'][lang] for lang in ('en', 'ta'))
    X, Y = sp.cos(t), sp.sin(t)
    f = X**2 - 2*Y**2 + 2*X*Y
    assert sp.simplify(f.diff(t) - ((2*X+2*Y)*X.diff(t) + (2*X-4*Y)*Y.diff(t))) == 0
    # x = sin(t), so the integrand becomes t sec(t)^2 on [0, pi/4].
    primitive = t * sp.tan(t) + sp.log(sp.cos(t))
    assert sp.trigsimp(primitive.diff(t) - t / sp.cos(t)**2) == 0
    assert sp.simplify(primitive.subs(t, sp.pi/4) - primitive.subs(t, 0) - (sp.pi/4-sp.log(2)/2)) == 0
    assert example('9.12')['answer']['math'] == [r'\dfrac{\pi}{4}-\dfrac{1}{2}\log 2']
    # Scaling x = a(1+sin(t)) preserves the absolute Jacobian from the root.
    moment = sp.integrate((1+sp.sin(t))**2*sp.cos(t)**2, (t, -sp.pi/2, sp.pi/2))
    assert moment == 5*sp.pi/8 and 'a^3|a|' in example('9.40')['answer']['math'][0]
    radius, distance = sp.symbols('a d', positive=True)
    segment = radius**2*sp.acos(distance/radius) - distance*sp.sqrt(radius**2-distance**2)
    assert sp.simplify(segment.diff(distance) + 2*sp.sqrt(radius**2-distance**2)) == 0
    assert segment.subs(distance, radius) == 0 and segment.subs(distance, 0) == radius**2*sp.pi/2
    assert all('d=|h|' in example('9.57')['answer'][lang] for lang in ('en', 'ta'))
    mu = 1/(x*sp.cos(x))
    assert sp.trigsimp(mu.diff(x)/mu - (sp.tan(x) - 1/x)) == 0
    assert r"\frac{\mu'}{\mu}" in example('10.23')['quick'][1]['math'][0]
    partial_fractions = 2/(3*(2*x+1)) - 1/(3*(x+2))
    assert sp.cancel(partial_fractions - 1/(2*x**2+5*x+2)) == 0
    assert example('9.16')['deep'][0]['math'] == [
        r'\frac{1}{(2u+1)(u+2)}=\frac{2}{3(2u+1)}-\frac{1}{3(u+2)}'
    ]
    assert sp.integrate(sp.Abs(sp.cos(t)), (t, 0, sp.pi)) == 2
    graph = ET.parse(bundle / example('9.53')['figure']['src'])
    verify_absolute_cosine_graph(graph)
    # Each coefficient of the square counts ordered face pairs with that score.
    weights = sp.Poly((x+2*x**2+3*x**3)**2, x)
    counts = [weights.nth(k) for k in range(2, 7)]
    assert counts == [1, 4, 10, 12, 9]
    assert sum(counts[1:4]) == 26 and sum(counts[2:]) == 31
    de = example('12.11')
    assert 'x=3' in de['prompt'][0]['ta'] and 'x=3' not in de['prompt'][0]['en']
    assert '(5)' in de['answer']['ta'] and '(5)' not in de['answer']['en']
    print(f"PASS {len(source['records'])} bilingual page-image transcriptions, symbolic identities, probability counts, cosine geometry and source-language variant.")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    verify(parser.parse_args().bundle)
