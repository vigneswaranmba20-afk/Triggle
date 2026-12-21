"""Run against a built public reader and its unedited baseline (in that order).

This test binds independent priority checks to visible working and validates
the rest of the register alongside test_worked.py and the exercise suites.
"""
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import sys

import sympy as sp


def read(build):
    records = json.loads((build / 'questions.json').read_text())
    scoped = [r for r in records if 3 <= r['chapter'] <= 6]
    assert len(scoped) == len({r['id'] for r in scoped}) == 488
    return {r['id'][8:]: r for r in scoped}


def check_scope(build, baseline, rows):
    original = read(baseline)
    assert original.keys() == rows.keys()
    assert Counter(r['chapter'] for r in rows.values()) == {3: 86, 4: 110, 5: 134, 6: 158}
    assert len({re.sub(r'(-q\d+)-.*', r'\1', k) for k in rows}) == 421
    assert sum('options' in row for row in rows.values()) == 80
    for name in ('echo-index.js', 'independent-practice.js', 'socrates-ch6-data.js'):
        assert (baseline/name).read_bytes() == (build/name).read_bytes(), name
    overlay = json.loads((build/'socrates-ch6-data.js').read_text().split('=', 1)[1].strip().rstrip(';'))
    both = ['en', 'ta']
    held = {'ex3.7-q7': both, 'ex3.7-q8': both, 'ex3.7-q9': ['ta'], 'ex4.5-q5': both,
            'ex5.6-q6': both, 'ex5.6-q15': ['ta']}
    assert {k: r['assessmentHold'] for k, r in rows.items() if r.get('assessmentHold')} == held
    assert {k for k, r in rows.items() if r.get('detailCorrection')} == held.keys() | {'ex6.10-q3', 'ex6.10-q4'}
    assert {k for k, r in rows.items() if 'examProfiles' in r} == {'example-4.9', 'example-4.17', 'example-4.21'}
    def digest(directory, row):
        if 'figure' in row:
            return hashlib.sha256((directory/row['figure']['src']).read_bytes()).hexdigest()

    changed = Counter()
    for k, r in rows.items():
        old = original[k]
        fields = {a for a in r.keys() | old.keys() if old.get(a) != r.get(a)}
        assert fields <= {'examProfiles', 'examSteps', 'examDisclosure', 'figure'}, (k, fields)
        if digest(baseline, old) != digest(build, r):
            changed['upgraded' if 'figure' in old else 'new'] += 1
            for field in ('alt', 'caption'):
                assert all(r['figure'][field][lang].strip() for lang in both)
            if 'figure' not in old:
                sketch = k in {'ex5.5-q1', 'ex5.5-q3', 'ex5.5-q8'}
                assert bool(r['figure'].get('detailOnly')) != sketch
        if k == 'ex6.1-q9':
            assert not fields
            continue
        if k in held:
            steps = r['examDisclosure']
            assert 'examSteps' not in r and not any('m' in s for s in steps)
        else:
            steps = r['examSteps']
            before = overlay[r['id']]['steps']
            assert [s['m'] for s in steps] == [s['m'] for s in before], k
            assert sum(s['m'] for s in steps) in (1, 2, 3, 5)
        for stage in steps:
            assert stage['math'] and all(tex.strip() and r'\boxed{' not in tex for tex in stage['math']), k
            assert bool(stage['en']) == bool(stage['ta']), k
            assert not re.match(r'(?:use|read|compute|find|apply|calculate|substitute|now|rewrite)\b', stage['en'], re.I), k
            assert re.findall('«(.*?)»', stage['en']) == re.findall('«(.*?)»', stage['ta']), k
    assert changed == {'new': 132, 'upgraded': 21}, changed
    print('PASS 488 records, 421 parents, 80 MCQs, 481 overlays, six disclosures, pilot, 153 external assets')


def check_reflow(build):
    """A line break can move a relation but must not change its operands."""
    src = (build/'worked-example-layout.js').read_text().split('const goldLayouts = new Map([')[1]
    layouts = json.loads('[' + src.split(']);')[0].strip().rstrip(',') + ']')
    assert len(layouts) == len(dict(layouts)) == 59

    def linear(tex):
        for token in (r'\begin{aligned}', r'\end{aligned}', r'\begin{gathered}', r'\end{gathered}',
                      r'\qquad', r'\quad', r'\\', r'\,', r'\;', r'\!', r'\left', r'\right', r'\Big', '&', ' '):
            tex = tex.replace(token, '')
        # Line continuation may make multiplication explicit between factors.
        tex = tex.replace(r'){}\cdot(', ')(').replace(r'}\text{', '')
        if tex.startswith((r'\boxed{x=k\pi,', r'{x=k\pi,')) and tex.endswith('}'):
            tex = tex.split('{', 1)[1][:-1]
        return tex

    for source, display in layouts:
        assert linear(source) == linear(display), (source, display)
    # Example 3.13 must retain one shared equals-sign column on narrow screens.
    discriminant = r'\begin{aligned}\Delta&=(-2p)^2-4(p^2-q^2+2qr-r^2)\\&=4p^2-4p^2+4q^2-8qr+4r^2\\&=4(q-r)^2=[2(q-r)]^2\end{aligned}'
    display = dict(layouts)[discriminant]
    assert display.startswith(r'\begin{aligned}\Delta&=(-2p)^2'), display
    assert display.endswith(r'\end{aligned}'), display
    assert r'\begin{gathered}' not in display, display
    display_rows = display.removeprefix(r'\begin{aligned}').removesuffix(r'\end{aligned}').split(r'\\')
    assert len(display_rows) == 6 and all(row.count('&') == 1 for row in display_rows), display
    assert all(row.startswith('&=') or row.startswith(r'&\quad-') for row in display_rows[1:]), display
    print('PASS 59 narrow layouts preserve signs, factors, relations and text')


def check_milestones(rows):
    # Required tokens refer to the rendered math, independently of authoring indexes.
    def require(route, *tokens):
        row = rows[route]
        steps = row.get('examSteps', row.get('examDisclosure'))
        tex = ''.join(''.join(s['math']) for s in steps)
        for token in tokens:
            assert token in tex, (route, token)

    require('example-3.5', r'k\ne0', '(x-kp)(x-kq)(x-kr)', 'a=-k(p+q+r)', 'b=k^2(pq+qr+rp)', 'c=-k^3pqr')
    require('example-3.14', '1+m^2>0', 'x=k', 'y^2=r^2-k^2', r'N_y\le2')
    require('example-4.15', r'|x|', 'x>1', 'x<-1', r'\pi-\alpha\ne\alpha')
    require('example-4.18', r'\dfrac34', r'|t|', 'a<-1', r'-1\le a\le0', '0<a<1', r'a\ge1', r'\cos S=0')
    require('example-4.23', r'1+a_{k-1}a_k\ne0', r'1+a_1a_n\ne0', r'j_k\in\mathbb Z', r'\theta_n-\theta_1+j\pi')
    require('example-4.28', r'x\ne\pm2', r'x=\pm', r'u+v=\dfrac67', r'uv=\dfrac17<1')
    require('example-5.15', r'a\ge b>0', 'b>a>0', r'L=\dfrac{2a^2}{b}', r'L=\dfrac{2b^2}{a}')
    require('example-5.39', r'11\pm\sqrt{420}', '20.4939', r'\sqrt{420}<20.5')
    require('ex6.3-q7', r'20\ne0', '(l,m,n)=(0,10,-3)')
    require('ex6.4-q8', 'm=1', r't=-\dfrac34', r's=-\dfrac14', r'\ne -1=y_2')
    require('ex6.6-q1', r'\hat{\mathbf n}=7', r'\pm7')
    require('ex3.7-q7', r'(\sin^2x-1)^2=0')
    require('ex3.7-q8', r'a=-1', 'F(x)-F(c)', '2c^3+12c^2=1999')
    require('ex3.7-q9', 'x^2-x+3', '=-11')
    require('example-4.7', r'\forall x\in\mathbb R', r'D=\mathbb R')
    require('ex4.5-q5', r'D>0\iff|S|<', r'\cos S=P')
    assert rows['ex4.6-q10']['correct'] == [1, 4]
    require('ex4.6-q10', r'\cos^{-1}\frac35', r'\tan^{-1}\frac12')
    require('ex5.6-q6', r'4\sqrt7\ne 4')
    require('ex5.6-q14', r'\dfrac{4x}{9y}=2')
    require('ex5.6-q15', r'x^2+(y-3)^2=16')
    require('ex6.10-q3', r'D=\pm')
    require('ex6.10-q4', r'\pm\mathbf b')
    x, c = sp.symbols('x c', positive=True)
    f = lambda t: t**2 + 12*t + (2*c**3 + 12*c**2)/t
    assert sp.factor(f(x)-f(c) - (x-c)**2*(x+2*c+12)/x) == 0
    a, b, v = (sp.Matrix(t) for t in ((1, 2, 3), (2, -1, 1), (3, 2, 1)))
    basis = sp.Matrix.hstack(a, b, v)
    assert basis.det() == 20 and basis.inv()*a.cross(b.cross(v)) == sp.Matrix([0, 10, -3])
    m, t, s = sp.symbols('m t s', real=True)
    d, e = sp.Matrix([5*m+2, -5, 1]), sp.Matrix([1, 2*m, 3])
    assert sp.solve(d.dot(e), m) == [1]
    gap = sp.Matrix([5, sp.Rational(5, 2), 0]) + t*d - s*e
    assert sp.linsolve(gap.subs(m, 1), (t, s)) == sp.EmptySet
    n = sp.Matrix([3, -4, 5])
    for sign in (-1, 1):
        foot = sign*7*n/n.norm()
        assert foot.norm() == 7 and foot.dot(n)/n.norm() == sign*7
    print('PASS 11 major and 11 source-priority milestones, exact minimum, independence, skew and orientation checks')


if __name__ == '__main__':
    build, baseline = map(Path, sys.argv[1:])
    records = read(build)
    check_scope(build, baseline, records)
    check_milestones(records)
    check_reflow(build)
