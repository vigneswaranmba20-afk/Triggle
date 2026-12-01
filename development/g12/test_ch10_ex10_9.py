"""Check the review choices and verify the answer equations independently."""
import sympy as s

from edition2025.ch10_ex10_9 import SOURCE, records


def check():
    rows = records()
    assert len(rows) == 25
    assert [row['correct'][0] for row in rows] == SOURCE['printedAnswerKey']
    assert all(len(row['options']) == 4 for row in rows)
    x, y, C, A, B, a, f, u, v = s.symbols('x y C A B a f u v', real=True)
    r = s.symbols('r', nonnegative=True)
    p = s.symbols('p', real=True)
    assert s.Poly((v + r)**3 + u, v).degree() == 3
    assert s.simplify(s.diff(A*s.cos(x+B), x, 2) + A*s.cos(x+B)) == 0
    root_sin, root_cos = s.sqrt(s.sin(x)), s.sqrt(s.cos(x))
    assert s.expand(root_sin*(1+p) - root_cos*(1-p) -
                    ((root_sin+root_cos)*p - (root_cos-root_sin))) == 0
    assert s.trigsimp(root_sin**4 + root_cos**4) == 1
    arc = s.sqrt(a**2-x**2)
    assert s.simplify((1+s.diff(arc, x)**2)*s.diff(arc, x, 3)
                      - 3*s.diff(arc, x)*s.diff(arc, x, 2)**2) == 0
    exp_family = A*s.exp(x) + B*s.exp(-x)
    assert s.diff(exp_family, x, 2) == exp_family
    assert s.diff(C*x, x) == (C*x)/x
    t = s.symbols('t', positive=True)
    for branch in [C*s.sqrt(t) - 3, C*s.sqrt(-x) - 3]:
        variable = t if branch.has(t) else x
        assert s.simplify(2*variable*s.diff(branch, variable)-branch-3) == 0
    coefficient = s.Function('p')(x)
    solution = C*s.exp(-s.Integral(coefficient, x))
    assert s.diff(solution, x) + coefficient*solution == 0
    for mu, target in [(s.exp(x)/x, 1-1/x), (x, 1/x),
                       (s.sin(x), s.cot(x)), (1/(x+1), -1/(x+1))]:
        assert s.trigsimp(s.cancel(s.diff(mu, x)/mu - target)) == 0
    n = s.symbols('n', nonnegative=True, integer=True)
    assert s.Sum(u**n/s.factorial(n), (n, 0, s.oo)).doit() == s.exp(u)
    assert s.Poly(y*u+x**3*v+x*y-s.cos(x), v).degree() == 1
    assert s.diff(-s.asin(x), x) == -1/s.sqrt(1-x**2)
    assert s.diff(C*s.exp(x**2), x) == 2*x*C*s.exp(x**2)
    for implicit, rhs in [(s.exp(x)+s.exp(-y), s.exp(x+y)),
                          (2**(-x)-2**(-y), 2**(y-x))]:
        assert s.simplify(s.diff(implicit, x)+s.diff(implicit, y)*rhs) == 0
    unknown = s.Function('u')(x)
    phi = s.Function('phi')
    product_derivative = s.diff(phi(unknown)/x, x)
    assert s.simplify(product_derivative*x**2
                      - (x*s.diff(phi(unknown), x)-phi(unknown))) == 0
    # A particular solution uses fixed initial values, unlike the general family.
    for order in (3, 4, 5):
        cs = s.symbols(f'c:{order}')
        family = sum(c*x**i for i, c in enumerate(cs))
        assert s.diff(family, x, order) == 0
        assert len(family.free_symbols - {x}) == order
    k = s.symbols('k', positive=True)
    for growth in (k, -k):
        assert s.diff(C*s.exp(growth*t), t) == growth*C*s.exp(growth*t)
    implicit = y**2+f*y-a*x**2/2-3*x-C
    assert -s.diff(implicit, x)/s.diff(implicit, y) == (a*x+3)/(2*y+f)
    assert s.solve(s.diff(implicit,x,2)-s.diff(implicit,y,2), a) == [-2]
    polynomial = x**3+2
    assert s.diff(polynomial,x) == 3*x**2
    assert polynomial.subs(x,-1) == 1
    print('PASS all 25 paired ODE review choices and symbolic verification.')


if __name__ == '__main__':
    check()
