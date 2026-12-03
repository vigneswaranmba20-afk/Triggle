"""Exact answer oracles for the verified bilingual Exercise 3.1 pages."""
from collections import Counter
from itertools import combinations
import re

from sympy import I, Poly, Rational, expand, factor, gcd, simplify, sqrt, symbols

from build import content
from edition2025.ch3_ex3_1 import SOURCE


def verify():
    rows = {q['key']: q for q in content() if q['exercise'] == '3.1'}
    assert list(rows) == ['1', '2-i', '2-ii', '2-iii', '3-i', '3-ii', '3-iii', '4', '5', '6', '7', '8', '9', '10']
    assert Counter(q['key'].split('-')[0] for q in rows.values()) == {
        '1': 1, '2': 3, '3': 3, '4': 1, '5': 1, '6': 1, '7': 1, '8': 1, '9': 1, '10': 1,
    }
    for key, row in rows.items():
        source = SOURCE['questions'][key]
        assert row['prompt'] == source['prompt']
        assert row['pages'] == {'en': source['enPage'], 'ta': source['taPage']}
        for block in row['prompt'] + row['quick'] + row['deep'] + [row['answer']]:
            assert block['en'].strip()
            assert re.search(r'[\u0b80-\u0bff]', block['ta'])
            for lang in ('en', 'ta'):
                assert not any(ord(c) < 32 for c in block[lang])
            english = Counter(re.findall(r'«([^»]+)»', block['en']))
            tamil = Counter(re.findall(r'«([^»]+)»', block['ta']))
            if key == '4' and block in source['prompt']:
                assert source['sourceDiscrepancy']
                assert english == {'3x^3-16x^2+23x-6=0': 1}
                assert tamil == {'3x^3-16x^2+23x=0': 1}
            else:
                assert english == tamil

    def rendered(key, *tex):
        assert rows[key]['answer']['math'] == list(tex), key

    x = symbols('x')
    change = expand((x + 1) * (x + 2) * (x + 3) - x**3 - 52)
    assert factor(change) == (x - 2) * (6*x + 23)
    assert Poly(change, x).all_roots() == [Rational(-23, 6), 2]
    rendered('1', r'3\cdot4\cdot5=60')

    def polynomial_answer(expr):
        # All answers using this helper have integer coefficients and powers from 1 to 3.
        p = Poly(expr, x)
        tex = str(p.as_expr()).replace(' ', '').replace('**', '^').replace('*', '')
        return tex + '=0'

    for key, roots, scale in (
        ('2-i', (1, 2, 3), 1),
        ('2-ii', (1, 1, -2), 1),
        ('2-iii', (2, Rational(1, 2), 1), 2),
    ):
        a, b, c = roots
        rendered(key, polynomial_answer(scale * (x-a) * (x-b) * (x-c)))

    original = x**3 + 2*x**2 + 3*x + 4
    rendered('3-i', polynomial_answer(8 * original.subs(x, x/2)))
    rendered('3-ii', polynomial_answer(expand(x**3 * original.subs(x, 1/x))))
    rendered('3-iii', polynomial_answer(-original.subs(x, -x)))

    cubic = Poly(3*x**3-16*x**2+23*x-6, x)
    assert cubic.all_roots() == [Rational(1, 3), 2, 3]
    tamil_cubic = Poly(3*x**3-16*x**2+23*x, x)
    tamil_roots = [0, (8+I*sqrt(5))/3, (8-I*sqrt(5))/3]
    assert all(simplify(tamil_cubic.eval(root)) == 0 for root in tamil_roots)
    assert all(simplify(first * second - 1) != 0 for first, second in combinations(tamil_roots, 2))
    rendered('4', r'x=\dfrac13,\ 2,\ 3', r'x=0,\ \dfrac{8+i\sqrt5}{3},\ \dfrac{8-i\sqrt5}{3}')

    lead, cubic_coefficient, quadratic_coefficient, *_ = Poly(2*x**4-8*x**3+6*x**2-3, x).all_coeffs()
    rendered('5', str((-cubic_coefficient/lead)**2 - 2*quadratic_coefficient/lead))

    assert gcd(19*x**2-45*x+14, 5*x**3-9*x**2-4) == x-2
    assert Poly(x**3-9*x**2+14*x+24, x).all_roots() == [-1, 4, 6]
    rendered('6', r'x=-1,\ 4,\ 6')

    a, b, c, lead = symbols('a b c lead', nonzero=True)
    polynomial = Poly(lead * (x-a) * (x-b) * (x-c), x)
    lead, s1, s2, constant = polynomial.all_coeffs()
    assert simplify((2*lead*s2-s1**2)/(lead*constant) - (a/(b*c)+b/(a*c)+c/(a*b))) == 0
    rendered('7', r'\dfrac{2ac-b^2}{ad}')

    lead, cubic_coefficient, _, _, constant = Poly(2*x**4+5*x**3-7*x**2+8, x).all_coeffs()
    rendered('8', polynomial_answer(lead * (x+cubic_coefficient/lead) * (x-constant/lead)))

    p, pp, r = symbols('p pp r')
    q, qp = -r*(r+p), -r*(r+pp)
    assert simplify((q-qp)/(pp-p)-r) == 0
    assert simplify((p*qp-pp*q)/(q-qp)-r) == 0
    assert (q-qp).subs(r, 0) == 0  # For this distinct-equation case, use only the first fraction.
    assert (q-qp).subs(pp, p) == 0  # Identical equations require separate treatment.
    rendered('9', r'r=\dfrac{q-q^{\prime}}{p^{\prime}-p}', r'r=\dfrac{pq^{\prime}-p^{\prime}q}{q-q^{\prime}}')

    model = Poly(x**3+x-12, x)
    assert model.count_roots(0, 12) == model.count_roots(2, 3) == 1
    assert model.eval(2) == -2 and model.eval(3) == 18
    rendered('10', r'x^3+x-12=0,\qquad 0<x<12')
    print('PASS Exercise 3.1: all 14 source records, bilingual formula parity, exact answer oracles, domains and exceptional cases.')


if __name__ == '__main__':
    verify()
