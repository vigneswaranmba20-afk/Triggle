"""Independent calculations for the eight reader clarifications. Requires SymPy."""
from fractions import Fraction
from math import cos, radians, sin

from sympy import Poly, Rational, expand, symbols


def main():
    # Test every printed multiple-choice angle without assuming that 2θ is acute.
    options = [90, 30, 45, 60]
    assert [angle for angle in options if abs(2 * sin(radians(2 * angle)) - 3**0.5) < 1e-12] == [30, 60]
    # Independently evaluate the literal secant terms without using complementary angles.
    value = 3 * sin(radians(70)) / cos(radians(20)) + 2 * sin(radians(49)) / cos(radians(51))
    assert 5.3984 < value < 5.3986
    assert all(abs(value - option) > 0.39 for option in (2, 3, 5, 6))

    # Rebuild the squared-root polynomial through its elementary symmetric sums.
    x, q, p, r = symbols('x q p r')
    squared_polynomial = Poly(x**2 - ((-p/q)**2 - 2*r/q)*x + (r/q)**2, x)
    printed_polynomial = Poly((q**2*x**2+p**2*x+r**2)/q**2, x)
    assert expand((squared_polynomial - printed_polynomial).coeff_monomial(x) * q**2) == 2*(q*r-p**2)
    assert (squared_polynomial - printed_polynomial).coeff_monomial(1) == 0
    for coefficients in ((1, 2, 4), (-4, 2, -1), (3, 0, 0)):
        vals = dict(zip((q,p,r),coefficients))
        assert squared_polynomial.as_expr().subs(vals) == printed_polynomial.as_expr().subs(vals)
    # The reverse premise has a real counterexample with both equations quadratic.
    assert sorted(root**2 for root in Poly(x**2+x, x).all_roots()) == Poly(x**2-x, x).all_roots()
    assert 2*(-1) != 1+0 and (-1)**2 != 1*0

    a, t, h = symbols('a t h')
    ad2 = h**2 + t**2
    ac2 = h**2 + (a/2-t)**2
    ab2 = h**2 + (a/2+t)**2
    assert expand(ac2-ad2) == a**2/4-a*t
    assert expand(ab2-ad2) == a**2/4+a*t
    for position in (-7,-2,0,2,7):
        values = {a:10,t:position,h:3}
        printed_ac = ad2.subs(values) + 10*abs(position) + 25
        printed_ab = ad2.subs(values) - 10*abs(position) + 25
        assert (ac2.subs(values) == printed_ac) == (position <= 0)
        assert (ab2.subs(values) == printed_ab) == (position <= 0)
        assert (ab2+ac2-2*ad2-a**2/2).subs(values) == 0

    # Use barycentric coordinates for the concurrence point, independent of Ceva.
    # D = (3/8, 5/8, 0) and E = (0, 2/5, 3/5) in (A, B, C) coordinates.
    point = (Rational(6, 31), Rational(10, 31), Rational(15, 31))
    weight_a, weight_b, weight_c = point
    assert weight_b/weight_a == Rational(5,3)
    assert weight_c/weight_b == Rational(3,2)
    assert 21 * weight_a/(weight_a+weight_c) == 6
    assert 0 < 7 < 14 < 21  # Two possible CF values whenever F is free on segment AC.

    event_a, event_b, union = Fraction(2,3), Fraction(2,5), Fraction(1,3)
    assert union < max(event_a,event_b)
    formal_intersection = event_a+event_b-union
    assert formal_intersection == Fraction(11,15) > min(event_a,event_b)
    # Compare the block formula with direct enumeration, including each remainder.
    for n in range(1, 201):
        blocks, leftover = divmod(n,10)
        assert sum(page % 10 < 7 for page in range(1,n+1)) == 7*blocks + min(leftover,6)
    assert Fraction(6,9) != Fraction(7,10)

    alpha, beta = symbols('a b', real=True)
    poly = (alpha-beta)*x**2 - 6*(alpha+beta)*x - 9*(alpha-beta)
    assert expand(Poly(poly,x).discriminant()) == 72*(alpha**2+beta**2)
    assert poly.subs(beta,alpha) == -12*alpha*x
    assert Poly(poly.subs({alpha:1,beta:1}),x).all_roots() == [0]
    assert poly.subs({alpha:0,beta:0}) == 0
    intercept = Fraction(21,8)
    assert intercept != Fraction(26,10) and round(intercept,1) == Fraction(26,10)
    assert Fraction(4,8) == Fraction(1,2)
    print('PASS eight reader clarifications and two existing solution corrections.')


if __name__ == '__main__':
    main()
