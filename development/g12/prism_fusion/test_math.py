"""Independent exact arithmetic for the Fusion worked examples and sign/domain boundaries."""
import sympy as sp


x, y, t = sp.symbols("x y t")
i = sp.I


def sign_changes(poly):
    signs = [sp.sign(coefficient) for coefficient in sp.Poly(poly, x).all_coeffs() if coefficient]
    return sum(left != right for left, right in zip(signs, signs[1:]))


assert (i ** 23, i ** 24, i ** 30) == (-i, 1, -1)
assert {sp.expand((x**2 + 6*x + 13).subs(x, -3 + k*2*i)) for k in (-1, 1)} == {0}
assert (-2+3*i)+(4-i) == 2+2*i
assert sp.expand((2-3*i)*(1+2*i)) == 8+i
assert sp.expand(((-1+7*i)/5)*(2-i)) == 1+3*i
assert abs(12+5*i) == 13
assert sp.expand((2+3*i)**2) == -5+12*i
assert abs((5-i)-(2-i)) == 3
assert sp.arg(-2-2*sp.sqrt(3)*i) == -2*sp.pi/3
assert sp.arg(-4*i) == -sp.pi/2 and sp.arg(-3) == sp.pi
assert sp.arg(0) is sp.nan
for power in range(-8, 13):
    quotient, remainder = divmod(power, 4)
    assert i**power == (i**4)**quotient * i**remainder
    assert sum(i**(power + offset) for offset in range(4)) == 0
assert (3*i)*(2*i) == -6
assert sp.expand((3+2*i)*(-2*i)) == 4-6*i
angles = [sp.pi/6, 5*sp.pi/6, 3*sp.pi/2]
roots = [2*(sp.cos(angle)+i*sp.sin(angle)) for angle in angles]
assert len(set(roots)) == 3 and {sp.expand(root**3) for root in roots} == {8*i}
assert sp.roots((x+1)**2*(x-3)) == {-1: 2, 3: 1}
assert sp.expand((x+4)*(x-7)) == x**2-3*x-28
assert sp.expand((x+1-4*i)*(x+1+4*i)) == x**2+2*x+17
assert {u*u+3*3 for u in (-4, 4)} == {25}
assert sp.factor(2*x**3-5*x**2+4*x-1) == (x-1)**2*(2*x-1)
assert sp.expand((y-4)**2+(y-4)-6) == y*y-7*y+6
q = x**4-7*x**3+13*x*x-7*x+1
assert sp.expand(q/x**2) == sp.expand((t*t-7*t+11).subs(t,x+1/x))
assert all(root > 2 for root in sp.solve(t*t-7*t+11,t))
assert sp.solve(sp.sqrt(2*x+3)-x, x) == [3]
p = x**3-3*x**2-6*x+8
assert (sign_changes(p), sign_changes(p.subs(x,-x))) == (2,1)
assert sp.factor(p) == (x-4)*(x-1)*(x+2)
assert (sign_changes(x**3-4*x), sign_changes((-x)**3+4*x)) == (1,1)

print("PASS: 21 Fusion lessons' representative calculations, roots, signs and domain boundaries")


# Chapter 4 exact principal values and identity branches.
assert sp.asin(-sp.Rational(1,2)) == -sp.pi/6
assert sp.asin(1) == sp.pi/2
assert sp.acos(-sp.sqrt(3)/2) == 5*sp.pi/6
assert sp.acos(-1) == sp.pi
assert sp.atan(-sp.sqrt(3)) == -sp.pi/3
assert sp.acos(-sp.Rational(1,2)) == 2*sp.pi/3
assert sp.pi/2-sp.atan(-1) == 3*sp.pi/4
assert sp.asin(sp.sin(5*sp.pi/6)) == sp.pi/6
assert sp.atan(sp.tan(3*sp.pi/4)) == -sp.pi/4
assert sp.asin(-1)+sp.acos(-1) == sp.pi/2
assert sp.simplify((sp.Rational(1,2)+sp.Rational(1,3))/(1-sp.Rational(1,6))) == 1
for a in [-2,-1,0,1,2]:
    for b in [-2,-1,0,1,2]:
        total = sp.atan(a)+sp.atan(b)
        product = a*b
        if product == 1:
            expected = sp.sign(a)*sp.pi/2
        else:
            expected = sp.atan(sp.Rational(a+b,1-product))
            if product > 1:
                expected += sp.sign(a)*sp.pi
        assert abs(float(total-expected)) < 1e-12, (a,b)
print("PASS: Chapter 4 principal values, reciprocal ranges and positive/negative tangent-sum branches")

# Chapter 5: examples and degenerate circles, plus focus/directrix and latus rectum.
assert sp.expand((x-2)**2+(y+1)**2-25).subs({x:7,y:-1}) == 0
assert sp.expand((x-3)**2+(y+2)**2-25-(x*x+y*y-6*x+4*y-12)) == 0
assert sp.expand((x+2)**2+(y-3)**2-16-(x*x+y*y+4*x-6*y-3)) == 0
a = sp.symbols("a", positive=True)
assert sp.expand((x+a)**2-((x-a)**2+y*y)) == 4*a*x-y*y
assert sp.sqrt((3-3)**2+6**2) == abs(3+3)
assert sp.sqrt((5-5)**2+10**2) == abs(5+5)
assert 2*3-(-2*3)==12 and 2*5-(-2*5)==20
print("PASS: PRISM Chapter 5 exact equations, examples and focus/directrix derivation")
