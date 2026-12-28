"""Run with a --curriculum-check or --production reader directory."""
import cmath
import json
import sys
from pathlib import Path
from math import pi, sqrt
from sympy import I, Rational, expand, simplify, sqrt as radical
from test_record321_dec25 import check_mathematics


def check_values():
    check_mathematics()  # includes every distinct root in the enumeration table
    assert expand((Rational(1, 2)+I*radical(3)/2)**18) == 1
    assert expand((1+I)**18) == 512*I
    assert simplify(expand((-radical(3)+3*I)**31)-(2*radical(3))**31*(-1+I*radical(3))/2) == 0
    a = 1+I*radical(3)
    w = (-1+I*radical(3))/2
    b, c = expand(a*w), expand(a*w**2)
    assert b == -2 and c == 1-I*radical(3) and expand(b*w) == c
    for u, v in ((a,b), (b,c), (c,a)):
        assert abs(u)**2 == 4 and simplify(abs(u-v)**2) == 12

    for k in range(-48,49):
        t = k*pi/12
        z = cmath.exp(2j*t)
        if k % 12 == 6:
            assert abs(1+z.conjugate()) < 1e-13
        else:
            assert abs(((1+z)/(1+z.conjugate()))**30-cmath.exp(60j*t)) < 1e-12

    for u in (0, 3, 3+1j, -1j, 1+2j):
        for v in (0, u, -u, 2*u, 1+2j):
            for d in (abs(u-v), abs(u+v)):
                assert abs(abs(u)-abs(v)) <= d+1e-12 and d <= abs(u)+abs(v)+1e-12
            if u and v:
                r, t = cmath.polar(u)
                s, h = cmath.polar(v)
                assert abs(u*v-cmath.rect(r*s,t+h)) < 1e-12
                assert abs(u/v-cmath.rect(r/s,t-h)) < 1e-12
                assert abs(1/u-cmath.rect(1/r,-t)) < 1e-12
    assert abs((sqrt(3)+1j)*cmath.rect(1.5,pi/3)-3j)<1e-12


def check_reader(directory):
    rows = [q for q in json.loads((directory/'questions.json').read_text()) if q['chapter']==2]
    by = {q['id'].removeprefix('g12-ch2-'):q for q in rows}
    assert len(rows) == len(by) == 148
    examples = {n: by[f'example-2.{n}'] for n in range(29,37)}
    assert r'\sin\dfrac{\pi}{6}' in examples[29]['prompt'][0]['en']
    for n, q in examples.items():
        assert len(q['walkthroughs']) == (2 if n in (32,33,36) else 1)
        assert sum(s['m'] for s in q['examSteps']) == (5 if n==34 else 2)
        assert all(b['en'] and b['ta'] for walk in q['walkthroughs'] for b in walk)
    def math(blocks):
        return '\n'.join(m for b in blocks for m in b['math'])
    for n, token in [(29,'1^4'),(30,r'\bar z=\dfrac1z'),(31,'512i'),(34,r'-\pi+4k\pi')]:
        assert all(token in math(blocks) for blocks in [examples[n]['examSteps'],examples[n]['walkthroughs'][0]])
    for n, token in [(31,'512i^9'),(32,'b^2-4ac'),(33,'(z^2-1)(z^2+1)'),(36,r'z_2e^{i\frac{2\pi}3}')]:
        assert token in math(examples[n]['walkthroughs'][-1])
    for walk in examples[36]['walkthroughs']:
        assert '-2' in math(walk) and r'1-i\sqrt3' in math(walk)
    for q, count in [(examples[n],4 if n==33 else 3) for n in range(32,36)]+[(by['ex2.8-q5'],3),(by['ex2.9-q22'],4)]:
        for blocks in (q['examSteps'],q['walkthroughs'][0] if 'walkthroughs' in q else q['derivations']['1']):
            text = math(blocks)
            assert 'k='+','.join(str(i) for i in range(count)) in text
            for k in range(count):
                lines = [m for m in text.splitlines() if f'z_{k}&=' in m]
                assert any(m.split(r'\\')[0].count(f'({k})') == 2 for m in lines), (q['id'],k)
    assert len(by['ex2.8-q5']['derivations']) == 3


if __name__ == '__main__':
    check_values()
    root = Path(sys.argv[1])
    check_reader(root)
    if (root/'teacher'/'questions.json').is_file():
        check_reader(root/'teacher')
    print('PASS GURU · exact powers, roots, domain, rotations, bounds, polar laws and bilingual reader')
