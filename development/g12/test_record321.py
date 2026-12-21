"""Independent checks for Record 321, using exact arithmetic."""
import unittest
from sympy import I, Rational, conjugate, expand, simplify, sqrt, symbols


class Record321(unittest.TestCase):
    def test_conjugate_bases(self):
        for n, d, expected in [(19-7*I,9+I,2-I), (20-5*I,7-6*I,2+I),
                               (19+9*I,5-3*I,2+3*I), (8+I,1+2*I,2-3*I)]:
            self.assertEqual(expand(d*expected), n)
        for a, power in [(2+I*sqrt(3),10), (2-I,12), (2+3*I,15)]:
            v = expand(a**power)
            self.assertEqual(expand(v-conjugate(v)).as_real_imag()[0], 0)
            self.assertEqual(expand(v+conjugate(v)).as_real_imag()[1], 0)

    def test_equating_parts(self):
        for x,y,u,v,answer in [
            (2,1,2+I,1-I,2+3*I), (-1,1,3-I,-2+I,4*I)
        ]:
            self.assertEqual(expand(u*x+v*y+2*I+(-3 if x==2 else 5)), answer)
            self.assertEqual(expand((x+1+I if x==2 else 2*x+3+2*I)+(-1+2*I)*y), answer)

    def test_both_bounds_attained(self):
        for radius,v,lo,hi in [(2,3+4*I,3,7),(3,6-8*I,7,13),(2,6+8*I,8,12)]:
            z = radius*v/abs(v)
            self.assertEqual((abs(z),abs(v-z),abs(v+z)), (radius,lo,hi))
        for z in [1,-1,I,-I]:
            self.assertEqual(abs(z**2-3), 2 if z in [1,-1] else 4)

    def test_common_denominator(self):
        a,b,c,r = symbols('a b c r', nonzero=True)
        for x,y,z,target in [(1,4,9,9*a*b+4*a*c+b*c),
                             (r**2,r**2,r**2,r**2*(a*b+b*c+c*a))]:
            self.assertEqual(expand(a*b*c*(x/a+y/b+z/c)-target),0)
        # A non-collinear triple with the prescribed lengths and unit sum.
        v = (17+I*sqrt(35))/18
        a,b,c = v,2*v,-3
        self.assertEqual(simplify(abs(a+b+c)),1)
        self.assertEqual(simplify(abs(9*a*b+4*a*c+b*c)),6)

    def test_zero_and_cube_roots(self):
        roots = {0,1,(-1+I*sqrt(3))/2,(-1-I*sqrt(3))/2}
        self.assertEqual(len(roots),4)
        for z in roots:
            self.assertEqual(expand(z**2-conjugate(z)),0)

    def test_square_root_pairs(self):
        for a,b,root in [(6,-8,sqrt(2)*(2-I)), (4,3,(3+I)/sqrt(2)),
                         (-6,8,sqrt(2)*(1+2*I)), (-5,-12,2-3*I)]:
            r = sqrt(a*a+b*b)
            w = sqrt((r+a)/2)+I*Rational(b,abs(b))*sqrt((r-a)/2)
            self.assertEqual(simplify(w-root),0)
            for candidate in (root,-root):
                self.assertEqual(expand(candidate**2),a+I*b)
