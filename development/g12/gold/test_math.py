"""Independent numerical checks for the Gold II reference identities (stdlib)."""
from itertools import combinations, product
from math import acos, asin, atan, atan2, cos, dist, hypot, isclose, pi, prod, sin, sqrt
from random import Random
from unittest import TestCase, main


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def cross(a, b):
    return tuple(a[i]*b[j] - a[j]*b[i] for i, j in [(1, 2), (2, 0), (0, 1)])


def add(a, b, t=1):
    return tuple(x+t*y for x, y in zip(a, b))


class Checks(TestCase):
    def close(self, x, y):
        self.assertTrue(isclose(x, y, abs_tol=3e-8), (x, y))

    def test_polynomials(self):
        for roots in product(range(-2, 3), repeat=4):
            coeff = [3]
            for r in roots:
                coeff = [x-r*y for x, y in zip(coeff+[0], [0]+coeff)]
            for k in range(1, 5):
                self.assertEqual(coeff[k], 3*(-1)**k*sum(prod(c) for c in combinations(roots, k)))
            for s in (-1, 1):
                signs = [c*s**j > 0 for j, c in enumerate(coeff) if c]
                variations = sum(x != y for x, y in zip(signs, signs[1:]))
                self.assertIn(variations-sum(s*r > 0 for r in roots), (0, 2, 4))
            for r in roots:
                y = 3*r-7
                self.assertEqual(sum(c*(y+7)**(4-j)*3**j for j, c in enumerate(coeff)), 0)
                if r:
                    self.close(sum(c*(1/r)**j for j, c in enumerate(coeff)), 0)
        for i, j in product((-1, 1), repeat=2):
            self.close(((i*sqrt(2)+j*sqrt(3))**2-5)**2, 24)

    def test_principal_values(self):
        for i, j in product(range(-20, 21), repeat=2):
            x, y = i/10, j/10
            self.close(atan(x)+atan2(1, x), pi/2)
            if i:
                self.close(atan(1/x), atan2(1, x)-(pi if x < 0 else 0))
            if abs(i) >= 10:
                self.close(asin(1/x)+acos(1/x), pi/2)
            if abs(i) <= 5:
                self.close(3*asin(x), asin(3*x-4*x**3))
            if 5 <= i <= 10:
                self.close(3*acos(x), acos(4*x**3-3*x))
            for s in (-1, 1):
                a = atan(x)+s*atan(y)
                self.close(a, atan2(x+s*y, 1-s*x*y))
                if abs(i) <= 10 and abs(j) <= 10:
                    u, v = sqrt(1-x*x), sqrt(1-y*y)
                    if i*i+j*j <= 100 or s*i*j < 0:
                        self.close(asin(x)+s*asin(y), asin(max(-1, min(1, x*v+s*y*u))))
                    if (i+j >= 0 if s == 1 else i <= j):
                        self.close(acos(x)+s*acos(y), acos(max(-1, min(1, x*y-s*u*v))))

    def test_conics(self):
        for k in range(-30, 31):
            t = k/10
            for a, b, sign in [(5, 3, 1), (3, 4, -1)]:
                c = sqrt(a*a-sign*b*b)
                x, y = ((a*cos(t), b*sin(t)) if sign == 1 else (a/cos(t), b*sin(t)/cos(t)))
                left, right = hypot(x+c, y), hypot(x-c, y)
                self.close(abs(left+sign*right), 2*a)
                self.close(right, c/a*abs(x-a*a/c))
                self.close(x*x/a**2+sign*y*y/b**2, 1)
                if y:
                    m = -sign*b*b*x/(a*a*y)
                    self.close((y-m*x)**2, a*a*m*m+sign*b*b)
            x, y = 2*t*t, 4*t
            self.close(hypot(x-2, y), x+2)
            self.close(t*y, x+2*t*t)
            self.close(y+t*x, 4*t+2*t**3)

    def test_vector_products_and_planes(self):
        rng = Random(637408)
        for _ in range(500):
            a, b, n = [tuple(rng.randint(-8, 8) for _ in range(3)) for _ in range(3)]
            self.assertEqual(dot(a, cross(b, n)), dot(b, cross(n, a)))
            self.assertEqual(cross(a, cross(b, n)),
                             tuple(x*dot(a, n)-y*dot(a, b) for x, y in zip(b, n)))
            self.assertEqual(dot(cross(a, b), cross(a, b)), dot(a, a)*dot(b, b)-dot(a, b)**2)
            if not any(n):
                continue
            p = 3
            t = (p-dot(a, n))/dot(n, n)
            image = add(a, n, 2*t)
            self.close(dot(image, n)+dot(a, n), 2*p)
            self.close(dist(image, a), 2*abs(p-dot(a, n))/hypot(*n))
            if dot(b, n):
                self.close(dot(add(a, b, (p-dot(a, n))/dot(b, n)), n), p)
            if any(cross(b, n)):
                self.assertEqual(dot(add(add(a, b, -4), n, 7), cross(b, n)), dot(a, cross(b, n)))


if __name__ == '__main__':
    main()
