"""Independent exact contact, slope and multiplicity checks for Exercise 5.4."""
from sympy import Rational, discriminant, expand, simplify, solve, symbols

from build import content
from edition2025.ch5_ex5_4 import SOURCE


def verify():
    x, y, m, c, t, u, v, a = symbols('x y m c t u v a', real=True)
    rational = Rational
    rows = [row for row in content() if row['exercise'] == '5.4']
    answers = [
        [r'y=x-3', r'x-9y+13=0'],
        [r'10x-3y+32=0', r'10x-3y-32=0'],
        [r'(-3,1)'],
        [r'y=x+4'],
        [r'x-2y+8=0'],
        [r'4x-3y=6', r'3x+4y=42'],
        [r'(at_1t_2,\ a(t_1+t_2))'],
        [r't_2=-\left(t_1+\dfrac2{t_1}\right),\quad t_1\ne0'],
    ]
    for row, answer in zip(rows, answers, strict=True):
        prompt = SOURCE['questions'][row['key']]
        assert row['prompt'] == prompt['prompt']
        assert row['pages'] == {'en': prompt['enPage'], 'ta': 225}
        assert row['answer']['math'] == answer

    ellipse = 2*x*x + 7*y*y - 14
    assert solve(discriminant(ellipse.subs(y, m*(x-5)+2), x), m) == [rational(1, 9), 1]
    assert not solve(ellipse.subs(x, 5), y)
    for line in (x-3, (x+13)/9):
        assert line.subs(x, 5) == 2
        assert discriminant(ellipse.subs(y, line), x) == 0

    hyperbola = x*x/16 - y*y/64 - 1
    assert solve(discriminant(hyperbola.subs(y, rational(10, 3)*x+c), x), c) == [-rational(32, 3), rational(32, 3)]
    assert expand((x*x + 3*(x+4)**2 - 12) - 4*(x+3)**2) == 0
    assert expand((x+4)**2-16*x-(x-4)**2) == 0
    assert expand(((x+8)/2)**2-8*x-(x-8)**2/4) == 0

    hyperbola = 12*x*x - 9*y*y - 108
    contact = {x: 6, y: 6}
    assert hyperbola.subs(contact) == 0
    slope = (-hyperbola.diff(x)/hyperbola.diff(y)).subs(contact)
    assert slope == rational(4, 3)
    assert (4*x-3*y-6).subs(contact) == (3*x+4*y-42).subs(contact) == 0
    assert slope*rational(-3, 4) == -1

    tangents = [u*y-x-a*u*u, v*y-x-a*v*v]
    for tangent in tangents:
        assert expand(tangent.subs({x: a*u*v, y: a*(u+v)})) == 0
    assert expand((tangents[0]-tangents[1]) - (u-v)*(y-a*(u+v))) == 0

    normal = y+u*x-a*(2*u+u**3)
    substitution = normal.subs({x: a*t*t, y: 2*a*t})
    assert expand(substitution - a*(t-u)*(u*t+u*u+2)) == 0
    assert simplify(substitution.subs(t, -u-2/u)) == 0
    assert expand(substitution.subs(u, 0)) == 2*a*t
    assert expand((u*(-u-2/u-u)) + 2*(u*u+1)) == 0
    assert (u*u+1).is_positive
    print('PASS eight bilingual conic tangent and normal solutions, including the vertex exception.')


if __name__ == '__main__':
    verify()
