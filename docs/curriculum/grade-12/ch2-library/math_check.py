"""Independent symbolic and numerical verification for Grade 12 Chapter 2 library."""
import cmath
import math
import sympy as sp

x, y, x1, y1, x2, y2, a, b, r, r1, r2, t, t1, t2 = sp.symbols(
    'x y x1 y1 x2 y2 a b r r1 r2 t t1 t2', real=True
)
I = sp.I
z = x + I * y
z1 = x1 + I * y1
z2 = x2 + I * y2

# 1. Powers of i cycle and sum of four consecutive powers
for n in range(-12, 13):
    assert I**n == I**(n % 4)
    assert sp.simplify(I**n + I**(n + 1) + I**(n + 2) + I**(n + 3)) == 0
assert I**7 == -I

# 2. Rectangular arithmetic, rotation by i, and multiplicative inverse
assert sp.simplify(z * (x / (x**2 + y**2) - I * y / (x**2 + y**2)) - 1) == 0
assert sp.expand(I * z - (-y + I * x)) == 0
assert sp.re(5 - 7 * I) == 5 and sp.im(5 - 7 * I) == -7

# 3. Conjugate properties (1)–(10)
assert sp.simplify(sp.conjugate(z1 + z2) - (sp.conjugate(z1) + sp.conjugate(z2))) == 0
assert sp.simplify(sp.conjugate(z1 - z2) - (sp.conjugate(z1) - sp.conjugate(z2))) == 0
assert sp.simplify(sp.conjugate(z1 * z2) - sp.conjugate(z1) * sp.conjugate(z2)) == 0
assert sp.simplify(sp.conjugate(z1 / z2) - sp.conjugate(z1) / sp.conjugate(z2)) == 0
assert sp.simplify((z + sp.conjugate(z)) / 2 - x) == 0
assert sp.simplify((z - sp.conjugate(z)) / (2 * I) - y) == 0
assert sp.simplify(sp.conjugate(sp.conjugate(z)) - z) == 0
for n in (-3, -2, -1, 0, 1, 2, 3, 4):
    assert sp.simplify(sp.conjugate(z**n) - sp.conjugate(z)**n) == 0
assert sp.expand(z * sp.conjugate(z) - (x**2 + y**2)) == 0
assert sp.expand((2 + 5 * I) * (2 - 5 * I)) == 29

# 4. Modulus properties, triangle inequalities, and examples
assert sp.Abs(12 - 5 * I) == 13
samples = [3 + 4j, -5 + 12j, -1 - 1j, 2 - 7j, 0 + 5j, -6 + 0j, 1.5 - 2.25j]
for u in samples:
    assert math.isclose(abs(u), abs(u.conjugate()), rel_tol=1e-12)
    assert u.real <= abs(u) + 1e-12 and u.imag <= abs(u) + 1e-12
    for n in (-3, -1, 0, 2, 5):
        if u != 0:
            assert math.isclose(abs(u**n), abs(u)**n, rel_tol=1e-11)
    for v in samples:
        assert abs(u + v) <= abs(u) + abs(v) + 1e-12
        assert abs(u - v) >= abs(abs(u) - abs(v)) - 1e-12
        assert math.isclose(abs(u * v), abs(u) * abs(v), rel_tol=1e-12)
        if v != 0:
            assert math.isclose(abs(u / v), abs(u) / abs(v), rel_tol=1e-12)

# 5. Square root formula (both b > 0 and b < 0)
for ca, cb in [(6, -8), (-6, 8), (4, 3), (-5, -12), (0, 2), (0, -2), (3, -4)]:
    mag = math.hypot(ca, cb)
    sgn = 1 if cb > 0 else -1
    root = complex(math.sqrt((mag + ca) / 2), sgn * math.sqrt((mag - ca) / 2))
    assert cmath.isclose(root**2, complex(ca, cb), rel_tol=1e-12, abs_tol=1e-12)
    assert cmath.isclose((-root)**2, complex(ca, cb), rel_tol=1e-12, abs_tol=1e-12)

# 6. Principal argument quadrant corrections & axis values
for px, py in [(2, 3), (-2, 3), (-2, -3), (2, -3), (1, math.sqrt(3)), (-1, -1), (math.sqrt(3), -1)]:
    alpha = math.atan(abs(py / px))
    if px > 0 and py > 0:
        theta = alpha
    elif px < 0 and py > 0:
        theta = math.pi - alpha
    elif px < 0 and py < 0:
        theta = alpha - math.pi
    else:
        theta = -alpha
    assert -math.pi < theta <= math.pi
    assert math.isclose(theta, cmath.phase(complex(px, py)), rel_tol=1e-12, abs_tol=1e-12)
for val, expected in [(1, 0), (1j, math.pi / 2), (-1, math.pi), (-1j, -math.pi / 2)]:
    assert math.isclose(cmath.phase(val), expected, rel_tol=1e-12, abs_tol=1e-12)

# 7. Polar Form Properties 1, 2, 3
c1, s1 = sp.cos(t1), sp.sin(t1)
c2, s2 = sp.cos(t2), sp.sin(t2)
assert sp.simplify(1 / (r * (sp.cos(t) + I * sp.sin(t))) - (sp.cos(t) - I * sp.sin(t)) / r) == 0
assert sp.trigsimp(sp.expand((r1 * (c1 + I * s1)) * (r2 * (c2 + I * s2)) - r1 * r2 * (sp.cos(t1 + t2) + I * sp.sin(t1 + t2)))) == 0
assert sp.trigsimp(sp.simplify((r1 * (c1 + I * s1)) / (r2 * (c2 + I * s2)) - (r1 / r2) * (sp.cos(t1 - t2) + I * sp.sin(t1 - t2)))) == 0

# 8. De Moivre's Theorem and all 4 Corollaries
for n in (-4, -2, -1, 0, 1, 2, 3, 5):
    assert sp.trigsimp(sp.simplify((sp.cos(t) + I * sp.sin(t))**n - (sp.cos(n * t) + I * sp.sin(n * t)))) == 0
    assert sp.trigsimp(sp.simplify((sp.cos(t) - I * sp.sin(t))**n - (sp.cos(n * t) - I * sp.sin(n * t)))) == 0
    assert sp.trigsimp(sp.simplify((sp.cos(t) + I * sp.sin(t))**(-n) - (sp.cos(n * t) - I * sp.sin(n * t)))) == 0
    assert sp.trigsimp(sp.simplify((sp.cos(t) - I * sp.sin(t))**(-n) - (sp.cos(n * t) + I * sp.sin(n * t)))) == 0
assert sp.expand(I * (sp.cos(t) - I * sp.sin(t)) - (sp.sin(t) + I * sp.cos(t))) == 0

# 9. nth roots & nth roots of unity identities (n = 2..8)
for n in range(2, 9):
    omega = cmath.exp(2j * math.pi / n)
    roots = [omega**k for k in range(n)]
    assert cmath.isclose(sum(roots), 0, abs_tol=1e-12)
    prod = 1 + 0j
    for w in roots:
        prod *= w
    assert cmath.isclose(prod, (-1)**(n - 1), abs_tol=1e-12)
    for k in range(n):
        assert cmath.isclose(omega**(n - k), omega**(-k), abs_tol=1e-12)
        assert cmath.isclose(omega**(n - k), (omega.conjugate())**k, abs_tol=1e-12)
    # General nth roots of z = 2 * cis(pi/3)
    target = 2 * cmath.exp(1j * math.pi / 3)
    nth = [(2**(1 / n)) * cmath.exp(1j * (math.pi / 3 + 2 * k * math.pi) / n) for k in range(n)]
    assert len({(round(w.real, 8), round(w.imag, 8)) for w in nth}) == n
    for w in nth:
        assert cmath.isclose(w**n, target, rel_tol=1e-11, abs_tol=1e-11)

print('PASS independent SymPy and numerical verification of all Chapter 2 definitions, formulas, inequalities, polar laws, De Moivre corollaries, square roots, and nth roots of unity')
