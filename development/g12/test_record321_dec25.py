"""Independent maths and release checks. Pass the production reader directory."""
import cmath
import json
import sys
from pathlib import Path
from math import pi, sqrt, isclose

from sympy import I, symbols, expand, simplify, sqrt as radical, Rational
from review_gate import load_data, snapshot, REGISTRY


def check_mathematics():
    for a, b, root in [(6, -8, (2-I)*radical(2)), (4, 3, (3+I)/radical(2)),
                       (-6, 8, (1+2*I)*radical(2)), (-5, -12, 2-3*I)]:
        modulus = radical(a*a+b*b)
        w = radical((modulus+a)/2) + I*Rational(b, abs(b))*radical((modulus-a)/2)
        assert simplify(root-w) == 0
        assert all(expand(v*v) == a+b*I for v in (w, -w))

    for scale, shift, distance, centre, radius in [
            (3, -5+I, 4, (5-I)/3, Rational(4, 3)), (1, 2-I, 2, -2+I, 2),
            (1, -2-I, 3, 2+I, 3), (2, 2-4*I, 2, -1+2*I, 1),
            (3, -6+12*I, 8, 2-4*I, Rational(8, 3)), (1, -2+I, 2, 2-I, 2)]:
        assert simplify(scale*centre+shift) == 0 and scale*radius == distance

    x, y = symbols('x y', real=True)
    z = x + I*y
    for numerator, denominator, real, imag in [
            (z-1, z+1, x*x+y*y-1, 2*y), (z-I, z+2, x*x+2*x+y*y-y, 2*y-x-2)]:
        assert expand(numerator * denominator.conjugate() - real - I*imag) == 0
    assert expand(real-imag) == x*x+y*y+3*x-3*y+2
    for z, value in [(1j, 1j), (-1j, -1j), (1, 0)]:
        assert (z-1)/(z+1) == value
    assert (2j-1j)/(2j+2) == (1+1j)/4
    assert (-1-1j)/(-1+2) == -1-1j

    for z, angle in [(1, 0), (-1, pi), (1j, pi/2), (-1j, -pi/2), (-1-1j, -3*pi/4),
                     (sqrt(3)+1j, pi/6), (-sqrt(3)+1j, 5*pi/6), (-sqrt(3)-1j, -5*pi/6),
                     (sqrt(3)-1j, -pi/6), (1+1j*sqrt(3), pi/3), (1-1j*sqrt(3), -pi/3),
                     (-sqrt(3)+3j, 2*pi/3), (2-2j, -pi/4), (3/(-1+1j), -3*pi/4),
                     (-2/(1+1j*sqrt(3)), 2*pi/3), ((1j-1)*cmath.exp(-1j*pi/3), 5*pi/12),
                     (cmath.exp(1j*50*pi/180)**5, -110*pi/180)]:
        assert isclose(cmath.phase(z), angle, abs_tol=1e-12)

    for n, w, roots in [
        (3, 1, [1, (-1+I*radical(3))/2, (-1-I*radical(3))/2]),
        (4, 1, [1, I, -1, -I]),
        (3, -27, [Rational(3, 2)*(1+I*radical(3)), -3, Rational(3, 2)*(1-I*radical(3))]),
        (3, -8*I, [radical(3)-I, 2*I, -radical(3)-I]),
        (4, -4, [1+I, -1+I, -1-I, 1-I]),
        (4, -1, [z/radical(2) for z in (1+I, -1+I, -1-I, 1-I)])]:
        assert len(set(roots)) == n
        for k, root in enumerate(roots):
            assert expand(root**n) == w
            expected = cmath.rect(abs(complex(w))**(1/n), (cmath.phase(complex(w))+2*k*pi)/n)
            assert abs(complex(root)-expected) < 1e-12
            if n == 3 and w == 1:
                assert expand((-2*root)**3+8) == 0
    values = [cmath.rect(2**(1/3), j*pi/18) for j in (1, 13, 25)]
    assert len(set(values)) == 3 and all(abs(v**3-sqrt(3)-1j) < 1e-12 for v in values)


def check_release(directory):
    from edition2025.record321_dec25 import attach

    released = json.loads((directory/'questions.json').read_text())
    full = json.loads((directory/'teacher/questions.json').read_text())
    # Enforce exact parity, including ordering, after applying only the pending revision.
    # Authored step maps are integer-indexed before JSON serialisation.
    expected = json.loads((directory/'questions.json').read_text(),
                          object_hook=lambda obj: {int(k) if k.isdecimal() else k: v for k, v in obj.items()})
    attach(expected, directory/'teacher')
    assert json.loads(json.dumps(expected)) == [q for q in full if q['chapter'] in (1, 2, 3, 4, 5, 6)]
    public = {q['id']: q for q in released}
    teacher = {q['id']: q for q in full}
    old = json.loads(REGISTRY.read_text())['chapters']['2']['reviewedContentVersion']
    assert len(old) == 148 and snapshot(directory, 2) == old
    changed = {k for k in public if public[k] != teacher[k]}
    ledger = REGISTRY.parents[2]/'docs/curriculum/guru/reviews.json'
    reviewed = {k for k, entry in json.loads(ledger.read_text()).items()
                if entry['reason'].startswith('Record 321 (25 Dec, teacher reader)')}
    assert len(changed) == 42 and changed == reviewed and changed <= old.keys()
    overlay = load_data(directory/'teacher')
    for key in changed:
        q = teacher[key]
        for field in ('prompt', 'key', 'id', 'pages', 'options', 'correct', 'correctByLanguage',
                      'assessmentHold', 'difficulty', 'examProfiles'):
            assert q.get(field) == public[key].get(field), (key, field)
        def marks(row):
            return [s['m'] for s in row.get('examSteps', overlay[key]['steps'])]
        assert marks(q) == marks(public[key]), key
    assert 'ex2-27-upper.svg' not in (directory/'sw.js').read_text()
    assert (directory/'teacher/ex2-27-upper.svg').is_file()
    assert not (directory/'ex2-27-upper.svg').exists()


if __name__ == '__main__':
    check_mathematics()
    check_release(Path(sys.argv[1]))
    print('PASS Record 321 mathematics, 148 approved routes, 42 teacher changes and release separation')
