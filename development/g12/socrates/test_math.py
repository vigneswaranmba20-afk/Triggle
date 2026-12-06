"""Independent exact oracles for the authored Socrates examples and review questions."""
import sympy as sp


x = sp.symbols("x")
i = sp.I

# Negative squares, both complex roots, and the equal-scale coordinates.
assert sp.solveset(x**2 + 1, x, domain=sp.S.Reals) is sp.S.EmptySet
for n in (1, 4, 5):
    assert sp.roots(x**2 + n**2, x) == {-n * i: 1, n * i: 1}
    assert (n * i)**2 == (-n * i)**2 == -(n**2)
for number, point in [
    (3 + 2*i, (3, 2)), (-1 - 2*i, (-1, -2)), (2, (2, 0)),
    (-2 + 3*i, (-2, 3)), (-3 + 2*i, (-3, 2)), (7 - 3*i, (7, -3)),
]:
    assert (sp.re(number), sp.im(number)) == point
for exponent in range(-8, 13):
    _, remainder = divmod(exponent, 4)
    assert sp.simplify(i**exponent - i**remainder) == 0
    assert sp.simplify(sum(i**(exponent + offset) for offset in range(4))) == 0
assert i**10 == -1

# Input and output, expansion, and both directions of the factor theorem.
assert [(x - 3).subs(x, n) for n in (2, 3, 4)] == [-1, 0, 1]
product = (x - 2)*(x + 1)
assert sp.expand(product) == x**2 - x - 2
assert sp.roots(product, x) == {2: 1, -1: 1}
for candidate in (2, -1, 0, 5, i):
    _, remainder = sp.div(product, x - candidate, x)
    assert sp.simplify(remainder - product.subs(x, candidate)) == 0

# Separate the number of distinct roots, the highest degree and local signs.
cubic = (x + 1)**2*(x - 3)
assert sp.expand(cubic) == x**3 - x**2 - 5*x - 3
assert [cubic.subs(x, n) for n in (-2, 0, 2, sp.Rational(7, 2))] == [
    -5, -3, -9, sp.Rational(81, 8),
]
for polynomial, expected in [
    (cubic, {-1: (2, -1, -1), 3: (1, -1, 1)}),
    ((x + 2)**2*(x - 1), {-2: (2, -1, -1), 1: (1, -1, 1)}),
    ((x - 2)**3*(x + 1)**2, {2: (3, -1, 1), -1: (2, -1, -1)}),
    ((x - 4)**2*(x + 2)**3, {4: (2, 1, 1), -2: (3, -1, 1)}),
    (x, {0: (1, -1, 1)}),
    (x**2, {0: (2, 1, 1)}),
    (-x**2, {0: (2, -1, -1)}),
    (x**3, {0: (3, -1, 1)}),
]:
    assert sp.roots(polynomial, x) == {root: evidence[0] for root, evidence in expected.items()}
    assert sp.degree(polynomial, x) == sum(evidence[0] for evidence in expected.values())
    for root, (_, left, right) in expected.items():
        step = sp.Rational(1, 10)
        assert sp.sign(polynomial.subs(x, root - step)) == left
        assert sp.sign(polynomial.subs(x, root + step)) == right

assert sp.diff(x**3, x).subs(x, 0) == 0
assert sp.solveset(7, x, domain=sp.S.Complexes) is sp.S.EmptySet
assert sp.solveset(0, x, domain=sp.S.Complexes) is sp.S.Complexes

print("PASS: exact pilot and learner-review roots, coordinates, powers, factors and signs.")
