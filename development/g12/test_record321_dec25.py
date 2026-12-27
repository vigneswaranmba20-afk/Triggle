"""Independent maths and release checks. Pass the production reader directory."""
import cmath
import json
import sys
from pathlib import Path
from math import pi, sqrt, isclose

from sympy import I, symbols, expand, simplify, sqrt as radical, Rational
from review_gate import snapshot, REGISTRY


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
    public = json.loads((directory/'questions.json').read_text())
    full = json.loads((directory/'teacher/questions.json').read_text())
    pending = json.loads((REGISTRY.parent/'edition2025/guru_dec27_review.json').read_text())
    assert set(pending) == {'g12-ch2-'+key for key in [
        'example-2.16', *(f'example-2.{i}' for i in range(29,37)),
        'ex2.5-q9', 'ex2.8-q5', 'ex2.8-q6', 'ex2.9-q22']}
    student = [q for q in full if q['chapter'] in (1, 2, 3, 4, 5, 6)]
    assert [q['id'] for q in public] == [q['id'] for q in student]
    for old, new in zip(public, student):
        if old['id'] not in pending:
            assert old == new, old['id']
        else:
            changed = {key for key in old.keys() | new.keys() if old.get(key) != new.get(key)}
            assert changed and changed <= {'walkthroughs','quick','examSteps','alternativePlan','derivations','detailWhy'}, old['id']

    approved = json.loads(REGISTRY.read_text())['chapters']['2']['reviewedContentVersion']
    assert len(approved) == 148 and snapshot(directory, 2) == approved
    assert snapshot(directory/'teacher', 2) == {**approved, **pending}
    figure = 'ex2-27-upper.svg'
    assert figure in (directory/'sw.js').read_text()
    assert (directory/figure).read_bytes() == (directory/'teacher'/figure).read_bytes()
    assert next(q for q in public if q['id'] == 'g12-ch2-example-2.27')['figure']['src'] == figure


if __name__ == '__main__':
    check_mathematics()
    check_release(Path(sys.argv[1]))
    print('PASS Record 321 mathematics, 148 approved routes, 13 isolated teacher revisions and offline diagram')
