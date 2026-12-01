"""Check every Exercise 3.3–3.4 root exactly, including multiplicity."""
from collections import Counter
import re

from sympy import I, Poly, Rational, expand, prod, sqrt, symbols

from build import content
from edition2025.ch3_ex3_3 import SOURCE as EX33
from edition2025.ch3_ex3_4 import SOURCE as EX34

x = symbols('x')
half = Rational(1, 2)


def verify():
    cases = {
        '3.3': (EX33, {
            '1': (2*x**3-x**2-18*x+9, [-3, half, 3], r'x=-3,\ \dfrac12,\ 3'),
            '2': (9*x**3-36*x**2+44*x-16, [Rational(2, 3), Rational(4, 3), 2],
                  r'x=\dfrac23,\ \dfrac43,\ 2'),
            '3': (3*x**3-26*x**2+52*x-24, [Rational(2, 3), 2, 6], r'x=\dfrac23,\ 2,\ 6'),
            '4': (2*x**3-6*x**2+3*x+2, [2, (1+sqrt(3))/2, (1-sqrt(3))/2],
                  r'k=2,\quad x=2,\ \dfrac{1\pm\sqrt{3}}{2}'),
            '5': (x**6-3*x**5-5*x**4+22*x**3-39*x**2-39*x+135,
                  [1+2*I, 1-2*I, sqrt(3), -sqrt(3), (1+sqrt(37))/2, (1-sqrt(37))/2],
                  r'1\pm2i,\quad \pm\sqrt3,\quad \dfrac{1\pm\sqrt{37}}2'),
            '6-i': (2*x**3-9*x**2+10*x-3, [half, 1, 3], r'x=\dfrac12,\ 1,\ 3'),
            '6-ii': (8*x**3-2*x**2-7*x+3, [-1, half, Rational(3, 4)], r'x=-1,\ \dfrac12,\ \dfrac34'),
            '7': (x**4-14*x**2+45, [-sqrt(5), sqrt(5), -3, 3], r'x=\pm\sqrt5,\quad \pm3'),
        }),
        '3.4': (EX34, {
            '1-i': ((x-5)*(x-7)*(x+6)*(x+4)-504, [-7, -2, 3, 8], r'x=-7,\ -2,\ 3,\ 8'),
            '1-ii': ((x-4)*(x-7)*(x-2)*(x+1)-16, [3, 3, 3-sqrt(17), 3+sqrt(17)],
                     r'x=3,\ 3,\ 3-\sqrt{17},\ 3+\sqrt{17}'),
            '2': ((2*x-1)*(x+3)*(x-2)*(2*x+3)+20, [-2, 1, -half-sqrt(5), -half+sqrt(5)],
                  r'x=-2,\ 1,\ -\dfrac12\pm\sqrt5'),
        }),
    }
    questions = content()
    for exercise, (source, expected) in cases.items():
        actual = {q['key']: q for q in questions if q['exercise'] == exercise}
        assert list(actual) == list(expected) == list(source['questions'])
        for key, (polynomial, roots, answer) in expected.items():
            item = actual[key]
            evidence = source['questions'][key]
            assert item['prompt'] == evidence['prompt']
            assert item['pages'] == {'en': evidence['enPage'], 'ta': evidence['taPage']}
            assert item['answer']['math'] == [answer], item['id']
            assert expand(Poly(polynomial, x).LC() * prod(x-root for root in roots) - polynomial) == 0
            for block in item['prompt'] + item['quick'] + item['deep'] + [item['answer']]:
                assert block['en'].strip() and re.search('[\u0b80-\u0bff]', block['ta'])
                expressions = [Counter(re.findall('«([^»]+)»', block[lang])) for lang in ('en', 'ta')]
                assert expressions[0] == expressions[1], (item['id'], expressions)
    _, one, three = cases['3.3'][1]['1'][1]
    assert -three + three == 0 and one == half
    lo, mid, hi = cases['3.3'][1]['2'][1]
    assert mid - lo == hi - mid
    lo, mid, hi = cases['3.3'][1]['3'][1]
    assert mid**2 == lo * hi
    first, *others = cases['3.3'][1]['4'][1]
    assert first == 2 * sum(others)
    print('PASS 11 bilingual source records, exact polynomial reconstruction, root conditions and multiplicities.')


if __name__ == '__main__':
    verify()
