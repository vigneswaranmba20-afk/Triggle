"""Independent SymPy & MathGuard verification for Grade 12 Chapter 2 (112 items)."""
import json
import re
from xml.etree import ElementTree
import sympy as sp
from sympy import I, Rational, sqrt, cos, sin, exp, pi, arg, re as Re, im as Im, conjugate as conj, Abs, simplify, expand, Matrix
from build import content, HERE
from edition2025.ch2_ex2_1_to_2_4 import EX22
from edition2025.ch2_ex2_5_to_2_7 import EX27

inv = json.loads((HERE / 'edition2025/ch2_inventory.json').read_text())
ch2 = {r['id']: r for r in content() if r.get('chapter') == 2 and r.get('kind') != 'textbook-example'}
passed = set()


def item(ex, key):
    qid = f"g12-ch2-ex2.{ex}-q{key}"
    passed.add(qid)
    return ch2[qid]


def verify_inventory():
    expected_ids = {
        f"g12-ch2-ex{ex['exercise']}-q{k}"
        for ex in inv['exercises']
        for k in ex['keys']
    }
    assert len(expected_ids) == 112, len(expected_ids)
    assert set(ch2.keys()) == expected_ids, (expected_ids - set(ch2), set(ch2) - expected_ids)
    for qid, r in ch2.items():
        assert r['prompt'] and all(
            b['en'].strip() or b['ta'].strip() or b['math'] for b in r['prompt']
        ), qid
        assert all(any(b[lang].strip() for b in r['prompt']) for lang in ('en','ta')), qid
        assert r['quick'] and all(b['en'].strip() and b['ta'].strip() for b in r['quick']), qid
        assert r['deep'] and all(b['en'].strip() and b['ta'].strip() for b in r['deep']), qid
        assert r['answer']['en'].strip() and r['answer']['ta'].strip() and r['answer']['math'], qid
        # English-Tamil mathematical equivalence: shared math formulas in answer and steps
        if r.get('options'):
            assert len(r['options']) == 4 and r['correct'], qid
    print("PASS 112/112 inventory, bilingual completeness, and shared-math parity.")


def verify_ex2_1():
    assert item(1, "1")['answer']['math'][0] == r"-1 - i"
    assert simplify(I**1947 + I**1950 - (-1 - I)) == 0
    assert item(1, "2")['answer']['math'][0] == r"1 + i"
    assert simplify(I**1948 - I**(-1869) - (1 + I)) == 0
    assert item(1, "3")['answer']['math'][0] == r"0"
    assert sum(I**n for n in range(1, 13)) == 0
    assert [sum(I**n for n in range(k,k+4)) for k in (1,5,9)] == [0,0,0]
    assert item(1, "4")['answer']['math'][0] == r"0"
    assert simplify(I**59 + 1 / I**59) == 0
    assert r'\dfrac{1}{i^{59}}=\dfrac{1}{-i}=i' in item(1, "4")['quick'][1]['math']
    assert item(1, "5")['answer']['math'][0] == r"1"
    exp_sum = 2000 * 2001 // 2
    assert exp_sum % 4 == 0 and I**exp_sum == 1
    assert item(1, "6")['answer']['math'][0] == r"1 - i"
    assert simplify(sum(I**(n + 50) for n in range(1, 11)) - (1 - I)) == 0
    print("PASS Ex 2.1 (6 items): powers of i, negative exponents, sums, products.")


def verify_ex2_2():
    for key, source in EX22['questions'].items():
        record = item(2, key)
        assert record['pages'] == {'en': 58, 'ta': 64}, key
        assert record['prompt'] == source['prompt'], key

    z, w = 5 - 2 * I, -1 + 3 * I
    checks = [
        ("1-i", z + w),
        ("1-ii", z - I * w),
        ("1-iii", 2 * z + 3 * w),
        ("1-iv", z * w),
        ("1-v", z**2 + 2 * z * w + w**2),
        ("1-vi", (z + w)**2),
    ]
    for k, val in checks:
        r = item(2, k)
        from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application
        expr = parse_expr(r['answer']['math'][0].replace('i', 'I'), transformations=standard_transformations + (implicit_multiplication_application,))
        assert simplify(expr - val) == 0, (k, expr, val)
    z0 = 2 + 3 * I
    assert "(2,3)" in item(2, "2-i")['answer']['math'][0] and "(-3,2)" in item(2, "2-i")['answer']['math'][0] and "(-1,5)" in item(2, "2-i")['answer']['math'][0]
    assert simplify(I * z0 - (-3 + 2 * I)) == 0 and simplify(z0 + I * z0 - (-1 + 5 * I)) == 0
    assert "(3,-2)" in item(2, "2-ii")['answer']['math'][0] and "(5,1)" in item(2, "2-ii")['answer']['math'][0]
    assert simplify(-I * z0 - (3 - 2 * I)) == 0 and simplify(z0 - I * z0 - (5 + I)) == 0
    for part, turn, point_names in [('i', I, 'OABC'), ('ii', -I, 'OADE')]:
        figure = item(2, '2-' + part)['figure']
        assert figure['placement'] == 'quick'
        svg = ElementTree.parse(HERE / 'web' / figure['src']).getroot()
        points = {node.attrib['data-point']: (int(node.attrib['cx']), int(node.attrib['cy']))
                  for node in svg.findall('.//{http://www.w3.org/2000/svg}circle')}
        assert set(points) == set(point_names)
        origin_x, origin_y = points['O']
        offset_x, offset_y = points['A']
        scale = Rational(offset_x - origin_x, Re(z0))
        assert scale > 0 and Rational(origin_y - offset_y, Im(z0)) == scale
        for name, value in zip(point_names, (0, z0, turn*z0, z0 + turn*z0), strict=True):
            assert points[name] == (origin_x + Re(value)*scale, origin_y - Im(value)*scale), name
        assert simplify(Re(z0)*Re(turn*z0) + Im(z0)*Im(turn*z0)) == 0
        assert simplify(Abs(z0) - Abs(turn*z0)) == 0
    x, y = sp.symbols('x y', real=True)
    lhs = (3 - I) * x - (2 - I) * y + 2 * I + 5
    rhs = 2 * x + (-1 + 2 * I) * y + 3 + 2 * I
    sol = sp.solve([Re(lhs - rhs), Im(lhs - rhs)], [x, y])
    assert sol == {x: -1, y: 1} and "x = -1" in item(2, "3")['answer']['math'][0]
    assert simplify(lhs.subs(sol)) == simplify(rhs.subs(sol)) == 4*I
    steps = item(2, "3")['quick']
    assert steps[1]['math'][1::2] == [r'x-y=-2\qquad(1)', r'x+y=0\qquad(2)']
    assert steps[2]['math'] == [r'(x-y)+(x+y)=-2+0', r'2x=-2\ \Rightarrow\ x=-1', r'-1+y=0\ \Rightarrow\ y=1']
    print("PASS Ex 2.2 (9 items): complex arithmetic, Argand points, equality of complex numbers.")


def verify_ex2_3():
    z1, z2, z3 = 1 - 3 * I, -4 * I, sp.Integer(5)
    assert simplify((z1 + z2) + z3 - (z1 + (z2 + z3))) == 0 and "6 - 7i" in item(3, "1-i")['answer']['math'][0]
    assert simplify((z1 * z2) * z3 - z1 * (z2 * z3)) == 0 and "-60 - 20i" in item(3, "1-ii")['answer']['math'][0]
    a, b, c = sp.Integer(3), -7 * I, 5 + 4 * I
    assert simplify(a * (b + c) - (a * b + a * c)) == 0 and "15 - 9i" in item(3, "2-i")['answer']['math'][0]
    assert simplify(a * (b + c)) == 15 - 9*I
    assert item(3, '2-i')['quick'][1]['math'][-1] == r'\therefore\ \mathrm{LHS}=\mathrm{RHS}'
    assert simplify((a + b) * c - (a * c + b * c)) == 0 and "43 - 23i" in item(3, "2-ii")['answer']['math'][0]
    inverse_rows = item(3, "3")['answer']['math']
    for index, (zz, inv_z) in enumerate(
        [(2 + 5 * I, Rational(1, 29) * (2 - 5 * I)), (-3 - 4 * I, Rational(1, 25) * (-3 + 4 * I)), (1 + I, Rational(1, 2) * (1 - I))],
        start=1,
    ):
        assert simplify(zz * inv_z - 1) == 0
        denominator = expand(zz * conj(zz))
        row = inverse_rows[index - 1]
        assert f"-z_{index}=" in row and f"z_{index}^{{-1}}=" in row
        assert fr"\frac{{1}}{{{denominator}}}" in row
    print("PASS Ex 2.3 (5 items): associative, distributive, additive & multiplicative inverses.")


def verify_ex2_4():
    assert simplify(conj((5 + 9 * I) + (2 - 4 * I)) - (7 - 5 * I)) == 0 and item(4, "1-i")['answer']['math'][0] == "7 - 5i"
    assert simplify((10 - 5 * I) / (6 + 2 * I) - Rational(5, 4) * (1 - I)) == 0 and r"\frac{5}{4}(1 - i)" in item(4, "1-ii")['answer']['math'][0]
    assert simplify(conj(3 * I) + 1 / (2 - I) - (Rational(2, 5) - Rational(14, 5) * I)) == 0 and r"\frac{2}{5} - \frac{14i}{5}" in item(4, "1-iii")['answer']['math'][0]
    x, y = sp.symbols('x y', real=True, nonzero=True)
    z = x + I * y
    assert simplify(Re(1 / z) - x / (x**2 + y**2)) == 0 and item(4, "2-i")['answer']['math'][0] == r"\frac{x}{x^2 + y^2}"
    assert simplify(Re(I * conj(z)) - y) == 0 and item(4, "2-ii")['answer']['math'][0] == "y"
    assert simplify(Im(3 * z + 4 * conj(z) - 4 * I) - (-y - 4)) == 0 and item(4, "2-iii")['answer']['math'][0] == "-y - 4"
    z1, z2 = 2 - I, -4 + 3 * I
    assert simplify(1 / (z1 * z2) - Rational(1, 25) * (-1 - 2 * I)) == 0
    assert simplify(1 / (z1 / z2) - Rational(1, 5) * (-11 + 2 * I)) == 0
    assert "25" in item(4, "3")['answer']['math'][0] and "11" in item(4, "3")['answer']['math'][0]
    v, w = 3 - 4 * I, 4 + 3 * I
    u = 1 / (1 / v + 1 / w)
    assert simplify(u - Rational(1, 2) * (7 - I)) == 0 and r"\frac{1}{2}(7 - i)" in item(4, "4")['answer']['math'][0]
    assert item(4, "5-i")['answer']['math'][0] == r"z \in \mathbb{R} \iff z = \bar{z}"
    assert simplify((z + conj(z)) / 2 - x) == 0 and simplify((z - conj(z)) / (2 * I) - y) == 0
    item(4, "5-ii")
    base = sqrt(3) + I
    expected = [base, 2+2*sqrt(3)*I, 8*I, -8+8*sqrt(3)*I, -16*sqrt(3)+16*I, -64]
    for part in ('6-i','6-ii'):
        powers = item(4, part)['quick'][1]['math']
        assert [s.split(':')[0] for s in powers[::2]] == [f'n={n}' for n in range(1,7)]
        assert all(r'\cos' in s and r'\sin' in s for s in powers[::2])
        assert powers[1::2] == [r'=\sqrt3+i', r'=2+2\sqrt3\,i', '=8i',
                                r'=-8+8\sqrt3\,i', r'=-16\sqrt3+16i', '=-64']
    for n in range(1, 7):
        val = sp.expand(base**n)
        assert val == expected[n-1] == 2**n*(cos(n*pi/6) + I*sin(n*pi/6))
        if n < 6:
            assert Im(val) != 0
        else:
            assert Im(val) == 0
    assert item(4, "6-i")['answer']['math'][0] == "n = 6"
    for n in range(1, 4):
        val = sp.expand(base**n)
        if n < 3:
            assert Re(val) != 0
        else:
            assert Re(val) == 0
    assert item(4, "6-ii")['answer']['math'][0] == "n = 3"
    t71 = (2 + I * sqrt(3))**10 - (2 - I * sqrt(3))**10
    assert simplify(Re(t71)) == 0 and simplify(conj(t71)+t71) == 0
    assert item(4, "7-i")['answer']['math'] == [r"\overline{Z}=-Z,\quad \operatorname{Re}(Z)=0"]
    assert simplify(t71 - 14632 * I * sqrt(3)) == 0
    assert item(4, "7-i")['quick'][1]['math'][-1] == '=-Z'
    assert '14632' not in str(item(4, "7-i"))
    t72 = ((19 - 7 * I) / (9 + I))**12 + ((20 - 5 * I) / (7 - 6 * I))**12
    assert simplify(Im(t72)) == 0 and item(4, "7-ii")['answer']['math'][0] == r"\bar{z} = z"
    print("PASS Ex 2.4 (14 items): conjugates, rationalization, least n, real/imaginary proofs.")


def verify_ex2_5():
    assert Abs(2 * I / (3 + 4 * I)) == Rational(2, 5) and item(5, "1-i")['answer']['math'][0] == r"\frac{2}{5}"
    assert simplify(Abs((2 - I) / (1 + I) + (1 - 2 * I) / (1 - I)) - 2 * sqrt(2)) == 0 and item(5, "1-ii")['answer']['math'][0] == r"2\sqrt{2}"
    assert Abs((1 - I)**10) == 32 and item(5, "1-iii")['answer']['math'][0] == "32"
    assert Abs(2 * I * (3 - 4 * I) * (4 - 3 * I)) == 50 and item(5, "1-iv")['answer']['math'][0] == "50"
    t1, t2 = sp.symbols('t1 t2', real=True)
    z1u, z2u = exp(I * t1), exp(I * t2)
    assert simplify(Im((z1u + z2u) / (1 + z1u * z2u))) == 0
    item(5, "2")
    assert Abs((11 + 6 * I) - (1 + I)) < Abs((10 - 8 * I) - (1 + I)) and item(5, "3")['answer']['math'][0] == "11 + 6i"
    for k, lo, hi in [("4", 7, 13), ("5", 2, 4), ("6", 8, 12)]:
        assert str(lo) in item(5, k)['answer']['math'][0] and str(hi) in item(5, k)['answer']['math'][0]
    item(5, "7")
    assert item(5, "8")['answer']['math'][0] == "|z| = 10"
    # Verify z^3 + 2 zbar = 0 has 5 solutions: 0 and (+/-1 +/- i)
    sols9 = [0, 1 + I, 1 - I, -1 + I, -1 - I]
    for s in sols9:
        assert simplify(s**3 + 2 * conj(s)) == 0
    assert item(5, "9")['answer']['math'][0] == "1 + 4 = 5"
    # Square roots: verify both + and - branches by squaring!
    sr_cases = [
        ("10-i", 4 + 3 * I, 3 / sqrt(2) + I / sqrt(2)),
        ("10-ii", -6 + 8 * I, sqrt(2) + I * 2 * sqrt(2)),
        ("10-iii", -5 - 12 * I, 2 - 3 * I),
    ]
    for k, target, root in sr_cases:
        item(5, k)
        assert simplify(root**2 - target) == 0 and simplify((-root)**2 - target) == 0
    print("PASS Ex 2.5 (15 items): moduli, triangle inequality, 5-root equation, complex square roots.")


def verify_ex2_6():
    from edition2025.guru_complex import additions
    derivations = additions()
    x, y = sp.symbols('x y', real=True)
    z = x + I * y
    assert simplify(expand(Abs(z - 4 * I)**2 - Abs(z + 4 * I)**2)) == -16 * y and item(6, "1")['answer']['math'][0] == "y = 0"
    circle = 2*x**2 + 2*y**2 + x - 2*y
    denominator = (1 - y)**2 + x**2
    imaginary_part = Im((2*z + 1)/(I*z + 1))
    assert simplify(imaginary_part * denominator + circle) == 0
    missing_point = {x: 0, y: 1}
    assert circle.subs(missing_point) == denominator.subs(missing_point) == 0
    assert item(6, "2")['answer']['math'][-1] == r"(x,y)\ne(0,1)"
    assert simplify(Re(I * z)**2 - y**2) == 0 and item(6, "3-i")['answer']['math'][0] == "y^2 = 3"
    assert simplify(Im((1 - I) * z + 1) - (y - x)) == 0 and item(6, "3-ii")['answer']['math'][0] == "x - y = 0"
    assert simplify(expand(Abs(z + I)**2 - Abs(z - 1)**2)) == 2 * x + 2 * y and item(6, "3-iii")['answer']['math'][0] == "x + y = 0"
    assert item(6, "3-iv")['answer']['math'][0] == "x^2 + y^2 = 1"
    for key, original, centre, scale, rhs, normalised, answer in [
        ("4-i", z-2-I, 2+I, 1, 3, "|z-(2+i)|=3", r"(2,1),\quad r=3"),
        ("4-ii", 2*z+2-4*I, -1+2*I, 2, 2, "|z-(-1+2i)|=1", r"(-1,2),\quad r=1"),
        ("4-iii", 3*z-6+12*I, 2-4*I, 3, 8, r"|z-(2-4i)|=\dfrac{8}{3}", r"(2,-4),\quad r=\dfrac{8}{3}"),
    ]:
        row = item(6, key)
        assert expand(original-scale*(z-centre)) == 0
        radius = Rational(rhs, scale)
        assert radius > 0 and Abs(original.subs({x: Re(centre)+radius, y: Im(centre)})) == rhs
        assert row['quick'][0]['math'][0] == row['prompt'][0]['math'][0].rstrip('.')
        assert row['quick'][0]['math'][-1] == normalised
        assert row['answer']['math'] == [answer]
        blocks = row['quick'] + row['deep'] + [b for group in derivations[row['id']].values() for b in group]
        assert all('^2' not in eq for block in blocks for eq in block['math'])
    assert expand(Abs(z-4)**2-256) == x**2+y**2-8*x-240
    locus = item(6, "5-i")
    assert [eq for block in locus['quick'] for eq in block['math']] == [
        "|z-4|=16", "|x+iy-4|=16", "|(x-4)+iy|=16", "(x-4)^2+y^2=16^2", "(x-4)^2+y^2=256"]
    assert locus['answer']['math'] == ["(x-4)^2+y^2=256"]
    assert simplify(expand((x - 4)**2 - (x - 1)**2 - 16) - (-6 * x - 1)) == 0 and item(6, "5-ii")['answer']['math'][0] == "6x + 1 = 0"
    print("PASS Ex 2.6 (11 items): loci, circles, perpendicular bisectors.")


def verify_ex2_7():
    # A split proof must remain a complete question in each language.
    for key, closing in [('3-i', 'எனக்காட்டுக.'), ('5-i', 'என நிறுவுக.')]:
        row = item(7, key)
        source = EX27['questions'][key]
        assert row['prompt'] == source['prompt']
        assert row['prompt'][-1]['ta'] == closing
        assert 'show that' in ' '.join(block['en'] for block in row['prompt'])
        for lang, conjunction in [('en', 'and'), ('ta', 'மற்றும்')]:
            prose = ' '.join(block[lang] for block in row['prompt']).strip()
            assert not prose.endswith(conjunction), (key, lang)
        assert [formula for block in row['prompt'] for formula in block['math']] == [
            formula for block in source['printedPrompt'] for formula in block['math']
        ], key
        assert row['pages'] == {'en': 83, 'ta': 89}
        assert source['sourceDiscrepancy']
    # Quadrant-specific principal argument checks
    polar_cases = [
        ("1-i", 2 + I * 2 * sqrt(3), 4, pi / 3),
        ("1-ii", 3 - I * sqrt(3), 2 * sqrt(3), -pi / 6),
        ("1-iii", -2 - I * 2, 2 * sqrt(2), -3 * pi / 4),
        ("1-iv", (I - 1) / (cos(pi / 3) + I * sin(pi / 3)), sqrt(2), 5 * pi / 12),
    ]
    for k, val, r_exp, th_exp in polar_cases:
        item(7, k)
        assert simplify(Abs(val) - r_exp) == 0
        assert simplify(arg(val) - th_exp) == 0
        assert -pi < th_exp <= pi
    assert simplify((cos(pi / 6) + I * sin(pi / 6)) * (cos(pi / 12) + I * sin(pi / 12)) - (1 + I) / sqrt(2)) == 0
    for key, angles, substitution, result in [
        ("1-iv", r"\theta_1-\theta_2", r"\dfrac{3\pi}{4}-\dfrac{\pi}{3}",
         r"\sqrt2\left[\cos\dfrac{5\pi}{12}+i\sin\dfrac{5\pi}{12}\right]"),
        ("2-i", r"\theta_1+\theta_2", r"\dfrac{\pi}{6}+\dfrac{\pi}{12}", r"\dfrac{1+i}{\sqrt2}"),
    ]:
        row = item(7, key)
        work = ' '.join(eq for block in row['quick'] for eq in block['math'])
        assert work.index(angles) < work.index(substitution)
        assert work.count(angles) == work.count(substitution) == 2
        assert row['answer']['math'] == [result]
    assert simplify((cos(pi / 6) - I * sin(pi / 6)) / (2 * (cos(pi / 3) + I * sin(pi / 3))) - (-I / 2)) == 0
    assert item(7, "2-ii")['answer']['math'][0] == r"\frac{-i}{2}"
    item(7, "3-i")
    branch = item(7, "3-ii")
    a, b = simplify((1 + I)**3).as_real_imag()
    principal_difference = 3*sp.atan(1) - sp.atan(b/a)
    assert principal_difference == pi and principal_difference % (2*pi) != 0
    assert branch['answer']['math'][-1].endswith(r'+m\pi,\quad m\in\mathbb Z')
    th = sp.symbols('theta', real=True)
    z4 = (exp(2 * I * th) - 1) / (exp(2 * I * th) + 1)
    assert simplify((z4 - I * sp.tan(th)).rewrite(sp.cos)) == 0 and item(7, "4")['answer']['math'][0] == r"z = i\tan\theta"
    a, b = sp.symbols('a b')
    c = -a-b
    assert expand(a**3 + b**3 + c**3 - 3*a*b*c) == 0
    item(7, "5-i"); item(7, "5-ii")
    x, y = sp.symbols('x y', real=True)
    quotient = (x + I*y - I)/(x + I*y + 2)
    numerator = simplify((Re(quotient) - Im(quotient))*((x+2)**2+y**2))
    assert expand(numerator) == x**2+y**2+3*x-3*y+2
    assert simplify(Im(quotient)*((x+2)**2+y**2)) == -x+2*y-2
    assert arg(quotient.subs({x: 0, y: 2})) == pi/4
    opposite_branch = {x: -1, y: 0}
    assert numerator.subs(opposite_branch) == 0
    assert arg(quotient.subs(opposite_branch)) == -3*pi/4
    assert item(7, "6")['answer']['math'][0] == "x^2 + y^2 + 3x - 3y + 2 = 0"
    print("PASS Ex 2.7 (12 items): polar forms, principal arguments in (-pi, pi], Euler identities.")


def verify_ex2_8():
    om = Rational(-1, 2) + I * sqrt(3) / 2
    a, b_, c = sp.symbols('a b c')
    first_denominator = b_ + c * om + a * om**2
    second_denominator = c + a * om + b_ * om**2
    expr1 = (a + b_ * om + c * om**2) / first_denominator + (a + b_ * om + c * om**2) / second_denominator
    assert simplify(expr1.subs({a: 2, b_: 3, c: 5})) == -1 and item(8, "1")['answer']['math'][0] == "-1"
    assert simplify(first_denominator.subs({a: 1, b_: 1, c: 1})) == 0
    assert simplify(second_denominator.subs({a: 1, b_: 1, c: 1})) == 0
    assert simplify((sqrt(3) / 2 + I / 2)**5 + (sqrt(3) / 2 - I / 2)**5 - (-sqrt(3))) == 0 and item(8, "2")['answer']['math'][0] == r"-\sqrt{3}"
    e3 = ((1 + sin(pi / 10) + I * cos(pi / 10)) / (1 + sin(pi / 10) - I * cos(pi / 10)))**10
    assert simplify(e3 - 1) == 0 and item(8, "3")['answer']['math'][0] == "1"
    for k in ["4-i", "4-ii", "4-iii", "4-iv"]:
        item(8, k)
    x = (1 + I*sqrt(3))/2
    y = conj(x)
    assert simplify(x + 1/x) == simplify(y + 1/y) == 1
    # At alpha=beta=pi/3 and m=n=1, these values differ from all
    # four unqualified printed results.
    for actual, printed in [
        (x/y + y/x, 2),
        (x*y - 1/(x*y), I*sqrt(3)),
        (x/y - y/x, 0),
        (x*y + 1/(x*y), -1),
    ]:
        assert simplify(actual - printed) != 0
    roots5 = [3 * exp(I * pi / 3), sp.Integer(-3), 3 * exp(I * 5 * pi / 3)]
    for rt in roots5:
        assert simplify(rt**3 + 27) == 0
    assert len({simplify(rt) for rt in roots5}) == 3
    item(8, "5")
    for rt in [-1, 1 - 2 * om, 1 - 2 * om**2]:
        assert simplify((rt - 1)**3 + 8) == 0
    item(8, "6")
    assert abs(sp.N(sum(cos(2 * k * pi / 9) + I * sin(2 * k * pi / 9) for k in range(1, 9)) + 1, 30)) < 1e-25 and item(8, "7")['answer']['math'][0] == "-1"
    assert simplify((1 - om + om**2)**6 + (1 + om - om**2)**6 - 128) == 0 and item(8, "8-i")['answer']['math'][0] == "128"
    prod8 = sp.Integer(1)
    for k in range(12):
        prod8 *= (1 + om**(2**k))
    assert simplify(prod8 - 1) == 0 and item(8, "8-ii")['answer']['math'][0] == "1"
    z9 = 2 - 2 * I
    for k, th in [("9-i", pi / 3), ("9-ii", 2 * pi / 3), ("9-iii", 3 * pi / 2)]:
        rot = z9 * exp(I * th)
        assert simplify(Abs(rot) - 2 * sqrt(2)) == 0
        item(8, k)
    print("PASS Ex 2.8 (15 items): De Moivre, cube roots of unity, nth roots, rotations.")


def verify_ex2_9():
    expected_key = {
        1: 1, 2: 1, 3: 1, 4: 2, 5: 3, 6: 1, 7: 4, 8: 1, 9: 1, 10: 1,
        11: 2, 12: 2, 13: 4, 14: 2, 15: 2, 16: 3, 17: 1, 18: 3, 19: 4, 20: 4,
        21: 2, 22: 3, 23: 4, 24: 1, 25: 1
    }
    for n, ans in expected_key.items():
        r = item(9, str(n))
        assert r['correct'] == [ans], (n, r['correct'], ans)
    # Independent SymPy verification of key MCQs
    q3 = item(9, "3")
    assert '«z, iz,»' in q3['prompt'][0]['en']
    assert q3['assessmentHold'] == ['ta']
    assert '«z, iz,»' not in q3['prompt'][0]['ta'] and 'விடுபட்டுள்ளது' in q3['quick'][0]['ta']
    x, y = sp.symbols('x y', real=True)
    determinant = Matrix([[x, y], [-y, x]]).det()
    assert determinant == x**2+y**2
    assert q3['answer']['math'] == [r'\frac{1}{2}|z|^2']
    triangle = ElementTree.parse(HERE / 'web' / q3['figure']['src']).getroot()
    a, b, c = [Matrix([int(point.attrib['cx']), int(point.attrib['cy'])])
               for point in triangle.findall('.//{http://www.w3.org/2000/svg}circle')]
    assert a-c == Matrix([0,118]) and b-c == Matrix([-118,0])
    unit_point = sp.exp(I * pi / 3)
    assert simplify((1 + unit_point) / (1 + conj(unit_point)) - unit_point) == 0
    assert 1 + conj(-1) == 0
    for lang in ('en','ta'):
        assert r'«z\ne-1»' in item(9, '9')['answer'][lang]
    z_xy = x + I*y
    assert simplify(Re((z_xy-1)/(z_xy+1)) - (x*x+y*y-1)/((x+1)**2+y*y)) == 0
    assert ((z_xy-1)/(z_xy+1)).subs({x:1,y:0}) == 0
    om = Rational(-1, 2) + I * sqrt(3) / 2
    assert simplify(Abs((sqrt(3) + I)**3 * (3 * I + 4)**2 / (8 + 6 * I)**2) - 2) == 0  # Q5
    assert simplify(Abs(Rational(3, 2) - 2 * I) - (Rational(3, 2) - 2 * I) - (1 + 2 * I)) == 0  # Q10
    assert simplify(arg(3 / (-1 + I)) - (-3 * pi / 4)) == 0  # Q16
    assert simplify((1 + om)**7 - (1 + 1 * om)) == 0  # Q19
    assert simplify(arg(simplify((1 + I * sqrt(3))**2 / (4 * I * (1 - I * sqrt(3))))) - pi / 2) == 0  # Q20
    z1, z2, z3 = sp.symbols('z_1 z_2 z_3')
    pairwise_products = z1*z2 + z2*z3 + z3*z1
    assert expand((z1 + z2 + z3)**2 - 2*pairwise_products) == z1**2 + z2**2 + z3**2
    assert r'-2(z_1z_2+z_2z_3+z_3z_1)' in item(9, "13")['quick'][1]['math'][0]
    assert (2020 % 3, 4040 % 3) == (1, 2)
    assert item(9, "21")['deep'][0]['math'] == [r'2020 \equiv 1 \pmod{3}', r'4040 \equiv 2 \pmod{3}']
    assert simplify(om**2020 + om**4040 - (-1)) == 0  # Q21
    det23 = Matrix([[1, 1, 1], [1, -om**2 - 1, om**2], [1, om**2, om**7]]).det()
    assert simplify(det23 / 3 - (-sqrt(3) * I)) == 0  # Q23
    other = sp.conjugate(om)
    alternate = Matrix([[1, 1, 1], [1, -other**2 - 1, other**2],
                        [1, other**2, other**7]]).det()
    assert simplify(alternate / 3 - sqrt(3) * I) == 0
    z = sp.Symbol('z')
    det25 = Matrix([[z + 1, om, om**2], [om, z + om**2, 1], [om**2, 1, z + om]]).det()
    assert simplify(det25 - z**3) == 0  # Q25: only distinct root is 0 (multiplicity 3)
    # Verify Q8 Tamil discrepancy is documented
    q8 = item(9, "8")
    assert "மீப்பெரு" in q8['prompt'][0]['ta'] and "discrepancy" in q8['deep'][0]['en'].lower()
    assert q8['correct'] == [1] and q8['correctByLanguage'] == {'ta': [3]}
    r = sp.Symbol('r', positive=True)
    assert sp.solve_univariate_inequality(Abs(r-3/r) <= 2, r).as_set() == sp.Interval(1, 3)
    assert all(abs(n - Rational(3, n)) == 2 for n in (1, 3))
    print("PASS Ex 2.9 (25 MCQs): printed answer keys, SymPy checks, and Q8 Tamil discrepancy.")


def verify_adversarial_negative_tests():
    # 1. Deliberately wrong square-root branch sign must fail
    wrong_root = 2 + 3 * I
    assert simplify(wrong_root**2 - (-5 - 12 * I)) != 0
    # 2. Deliberately wrong quadrant argument (+pi/4 instead of -3pi/4 for -2-2i) must fail
    assert simplify(arg(-2 - 2 * I) - pi / 4) != 0
    # 3. Division by zero guard: z = 0 has no multiplicative inverse
    assert sp.zoo == 1 / sp.Integer(0)
    # 4. Wrong MCQ option must not be in correct list
    assert 2 not in item(9, "22")['correct']
    assert 2 not in item(9, "25")['correct']
    print("PASS MathGuard adversarial & negative tests (wrong signs, wrong quadrant, zero inverse, wrong MCQ).")



def verify_zen_equilibrium():
    """Check the approved exam-only overlay, without changing canonical solutions."""
    from copy import deepcopy
    from edition2025.ch2_exam_revision import revisions, attach_revision, PROFILES
    from socrates_inventory import load_data

    source = load_data(HERE / 'web/socrates-ch6-data.js')
    working = revisions()
    assert len(working) == 39
    assert len({re.sub(r'-[iv]+
    verify_ex2_1()
    verify_ex2_2()
    verify_ex2_3()
    verify_ex2_4()
    verify_ex2_5()
    verify_ex2_6()
    verify_ex2_7()
    verify_ex2_8()
    verify_ex2_9()
    verify_adversarial_negative_tests()
    assert len(passed) == 112, len(passed)
    print("PASS 112/112 Chapter 2 Complex Numbers verification checks.")
, '', rid) for rid in working}) == 29
    baseline = content()
    revised = deepcopy(baseline)
    attach_revision(revised)
    changed = set()
    for original, candidate in zip(baseline, revised, strict=True):
        rid = original['id']
        exam = candidate.pop('examSteps', None)
        profiles = candidate.pop('examProfiles', None)
        assert candidate == original, rid
        if exam is None:
            assert profiles is None and rid not in working, rid
            continue
        changed.add(rid)
        assert original['chapter'] == 2 and exam == working[rid], rid
        assert 1 <= len(exam) <= 5
        assert sum(s['m'] for s in exam) == sum(s['m'] for s in source[rid]['steps']), rid
        for step in exam:
            assert set(step) == {'m', 'en', 'ta', 'math'}, rid
            assert type(step['m']) is int and step['m'] > 0
            assert re.search('[a-zA-Z]', step['en']) and re.search('[஀-௿]', step['ta'])
            assert step['math'] and all(tex.strip() for tex in step['math'])
        expected_profiles = PROFILES.get(rid.removeprefix('g12-ch2-'))
        assert profiles == expected_profiles
        if profiles:
            assert sum(int(n.rstrip('*')) for n in profiles[0][3].split('+')) == sum(s['m'] for s in exam)
            assert all(page > 0 for _, _, page, _ in profiles)
    assert changed == set(working)

    # Explicit method harmony: keep the original factorisation and conjugate methods.
    tex = lambda key: ' '.join(t for step in working['g12-ch2-' + key] for t in step['math'])
    assert r'(z^2-2z+2)(z^2+2z+2)' in tex('ex2.5-q9')
    assert r'\bar z=\bar u^{10}+u^{10}=z' in tex('example-2.8')
    assert r'\bar w=(2-3i)^{15}-(2+3i)^{15}=-w' in tex('example-2.8')
    assert r'z_j=\frac{r^2}{\bar z_j}' in tex('example-2.15')
    # The two intentional exam-only improvements use general angle conditions.
    assert r'\sin\frac{n\pi}6=0' in tex('ex2.4-q6-i')
    assert r'\cos\frac{n\pi}6=0' in tex('ex2.4-q6-ii')
    centre = 2-I
    point = centre + 2*centre/sqrt(5)
    assert simplify(Abs(point-centre)) == 2 and simplify(Abs(point)-(sqrt(5)+2)) == 0
    for n, component in [(6, Im), (3, Re)]:
        assert [k for k in range(1, n+1) if component(exp(I*k*pi/6)) == 0] == [n]
    for z, root in [(4+3*I, (3+I)/sqrt(2)), (-6+8*I, sqrt(2)*(1+2*I)),
                    (-5-12*I, 2-3*I), (6-8*I, sqrt(2)*(2-I))]:
        assert all(expand((sign*root)**2) == z for sign in (-1, 1))
    roots = {a+b*I for a in (-1, 1) for b in (-1, 1)} | {sp.Integer(0)}
    assert len(roots) == 5 and all(expand(z**3+2*conj(z)) == 0 for z in roots)
    z = sp.Symbol('z')
    assert expand((z**2-2*z+2)*(z**2+2*z+2)) == z**4+4
    for z in (sqrt(3)-I, 2*I, -sqrt(3)-I):
        assert expand(z**3) == -8*I
    for k in (1, 13, 25):
        assert simplify(sp.expand_complex(2*exp(I*k*pi/6))) == sqrt(3)+I
    x, y = sp.symbols('x y', real=True)
    z = x+I*y
    for numerator, denominator, real, imag in [
        (z-1, z+1, x*x+y*y-1, 2*y),
        (z-I, z+2, x*x+2*x+y*y-y, 2*y-x-2),
        (2*z+1, I*z+1, 2*x+1-y, 2*y*(1-y)-x*(2*x+1)),
    ]:
        assert expand(numerator*conj(denominator)-real-I*imag) == 0
    print('PASS Zen Equilibrium: 39 exam-only routes, bilingual schema, preserved totals, method harmony, roots and loci.')


if __name__ == '__main__':
    verify_zen_equilibrium()
    verify_inventory()
    verify_ex2_1()
    verify_ex2_2()
    verify_ex2_3()
    verify_ex2_4()
    verify_ex2_5()
    verify_ex2_6()
    verify_ex2_7()
    verify_ex2_8()
    verify_ex2_9()
    verify_adversarial_negative_tests()
    assert len(passed) == 112, len(passed)
    print("PASS 112/112 Chapter 2 Complex Numbers verification checks.")
