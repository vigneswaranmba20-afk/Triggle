"""Check the assembled reader against independently transcribed textbook regressions."""
import argparse
import json
import re
from pathlib import Path
import xml.etree.ElementTree as ET

import sympy as sp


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
    points = graph.find('{http://www.w3.org/2000/svg}polyline').get('points').split()
    ordinates = [float(pair.split(',')[1]) for pair in points]
    assert max(ordinates) == 100 and ordinates[0] == ordinates[-1] == 45
    assert ordinates == sorted(ordinates[:11]) + sorted(ordinates[11:], reverse=True)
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
