"""Independent checks of the bilingual Chapter 3 review compiled for Teacher View."""
import copy
import re
import unittest

from sympy import Poly, Rational, expand, sqrt, symbols
from build import content
from edition2025 import guru_ch3, guru_equations

x, k = symbols('x k')


class ChapterThree(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = content()
        guru_equations.teacher_notes(rows)
        cls.original = {q['id']: copy.deepcopy(q) for q in rows}
        guru_ch3.attach(rows)
        cls.methods = {q['id'][8:]:q['guruMethods'] for q in rows if 'guruMethods' in q}
        cls.rows = rows

    def test_scoped_repeatable(self):
        rows = copy.deepcopy(self.rows)
        guru_ch3.attach(rows)
        self.assertEqual(rows, self.rows)
        for q in rows:
            if q['exercise'] != '3.1':
                q.pop('guruMethods', None)
            self.assertEqual(q, self.original[q['id']])
        self.assertEqual([len(self.methods[f'ex3.3-q{i}']) for i in range(1,6)], [2]*5)

    def test_bilingual(self):
        for methods in self.methods.values():
            for m in methods:
                for block in [m['plan'], *m['steps'], m['why']]:
                    self.assertRegex(block['ta'], '[அ-ஹ]')
                    self.assertEqual(*[sorted(re.findall('«([^»]+)»',block[l])) for l in ['en','ta']])
                    for tex in block['math']:
                        self.assertNotRegex(tex, r'[\x00-\x1f]')
                        self.assertNotRegex(tex, r'\bS_\d')

    def test_surd_quadratics(self):
        direct, paired = self.methods['ex3.2-q4']
        a, b = sqrt(5)-sqrt(3), sqrt(5)+sqrt(3)
        p, q = x**2-8+2*sqrt(15), x**2-8-2*sqrt(15)
        self.assertEqual(expand((x-a)*(x+a)), p)
        self.assertEqual(expand((x-b)*(x+b)), q)
        self.assertEqual(expand(p*q), x**4-16*x**2+4)
        steps = [s['math'] for s in paired['steps']]
        first = next(i for i,s in enumerate(steps) if r'P(x)=x^2-8+2\sqrt{15}' in s)
        second = next(i for i,s in enumerate(steps) if r'Q(x)=x^2-8-2\sqrt{15}' in s)
        self.assertLess(first, second)
        self.assertIn('P(x)Q(x)=0', steps[second+1])
        for m in (direct, paired):
            self.assertEqual(m['steps'][-1]['math'][-1], 'x^4-16x^2+4=0')

    def test_horner(self):
        found = {}
        for route, methods in self.methods.items():
            for m in methods:
                for step in m['steps']:
                    if not step.get('division'):
                        continue
                    root, coeff, products, result = step['division']
                    c = Rational({r'\dfrac{1}{3}':'1/3',r'\dfrac{1}{2}':'1/2', r'\dfrac{4}{3}':'4/3'}.get(root,root))
                    p = Poly.from_list([k if n=='k' else n for n in coeff],x)
                    q,r = p.div(Poly(x-c,x))
                    self.assertEqual(products, [c*a for a in q.all_coeffs()])
                    self.assertEqual(result[:-1], q.all_coeffs())
                    self.assertEqual(str(result[-1]), str(r.as_expr()).replace(' ',''))
                    found[route] = c
        self.assertEqual([found['ex3.3-q'+i] for i in ['1','2','3','4','6-i','6-ii']],
                         [Rational(1,2),Rational(4,3),2,2,1,-1])
        self.assertIn('R=k-2', self.math('ex3.3-q4'))

    def math(self, route, index=0):
        return [t for b in self.methods[route][index]['steps'] for t in b['math']]

    def test_signs(self):
        for route,a,b,c in [('ex3.2-q1',2,k,k), ('example-3.7',4,4*k,k+2),
                            ('example-3.12',1,2*(k+2),9*k), ('ex3.7-q6',1,-k,9)]:
            table = next(s['chart'] for s in self.methods[route][0]['steps'] if 'chart' in s)
            self.assertEqual(expand(b*b-4*a*c-b.coeff(k)**2*(k-table['lo'])*(k-table['hi'])),0)
            self.assertLess(table['lo'],table['hi'])

    def test_sign_changes_and_zero_multiplicity(self):
        for i, pairs in enumerate([[(4,3,0)], [(2,0,0),(2,0,0)], [(2,1,0)], [(1,1,7)], [(0,0,1)]],1):
            steps = self.methods[f'ex3.6-q{i}'][0]['steps']
            strips = [s['variations'] for s in steps if 'variations' in s]
            self.assertEqual(len(strips), 2*len(pairs))
            for j, (pos,neg,z) in enumerate(pairs):
                for strip, target in zip(strips[2*j:2*j+2], (pos,neg)):
                    signs = strip['signs']
                    self.assertEqual(sum(a!=b for a,b in zip(signs, signs[1:])), target)
                    self.assertEqual(strip['count'], target)
                self.assertIn(f'z={z}',self.math(f'ex3.6-q{i}'))

    def test_original_equation_and_factorisation(self):
        t = symbols('t', positive=True)
        self.assertEqual(expand((64*t**3-1)*(t**3-64)),64*t**6-4097*t**3+64)
        for n in (-3,-1,1,2,3):
            for v, rhs in [(4,63),(Rational(1,4),-63)]:
                power=(Rational(v)**n)**Rational(3,2*n)
                self.assertEqual(8*power-8/power,rhs)
        self.assertIn(r'=-63\ne63',self.math('ex3.5-q3'))
        for n in (2,3):
            self.assertEqual(4**n-3*2**(n+2)+2**5,0)
        for route, roots in [('5-ii',['1','-1']), ('7',[r'\dfrac{1}{3}','3'])]:
            blocks = self.methods['ex3.5-q'+route][0]['steps']
            self.assertEqual([b['division'][0] for b in blocks if 'division' in b],roots)
        self.assertEqual(len(self.methods['ex3.5-q4']),2)
        a,b,c = symbols('a b c')
        self.assertEqual(expand((a*b+b*c+c*a)**2-2*a*b*c*(a+b+c)),
                         a**2*b**2+b**2*c**2+c**2*a**2)

    def test_six(self):
        for route, q, r, p in [
            ('ex3.3-q5',(x**2-2*x+5)*(x**2-3),x**2-x-9,x**6-3*x**5-5*x**4+22*x**3-39*x**2-39*x+135),
            ('example-3.15',(x**2-4*x+5)*(x**2-6*x+7),x**2-3*x-4,x**6-13*x**5+62*x**4-126*x**3+65*x**2+127*x-140)
        ]:
            self.assertEqual(expand(q*r), p)
            for index in (0,1):
                self.assertIn(str(r).replace(' ','').replace('**','^').replace('*','')+'=0',self.math(route,index))
        for sign in (-1,1):
            z = (1+sign*sqrt(37))/2
            self.assertEqual(expand(z*z-z-9),0)

    def test_quartics(self):
        for route,p,u,scale,a,b in [
            ('ex3.4-q1-i',(x-5)*(x-7)*(x+6)*(x+4)-504,x*x-x,1,6,56),
            ('ex3.4-q1-ii',(x-4)*(x-7)*(x-2)*(x+1)-16,x*x-6*x,1,-9,8),
            ('ex3.4-q2',(2*x-1)*(x+3)*(x-2)*(2*x+3)+20,x*x+x,4,2,Rational(19,4)),
            ('example-3.23',(x-2)*(x-7)*(x-3)*(x+2)+19,x*x-5*x,1,13,-5),
            ('example-3.24',(2*x-3)*(6*x-1)*(3*x-2)*(x-2)-5,6*x*x-13*x,1,-1,-7)
        ]:
            self.assertEqual(expand(p-scale*(u-a)*(u-b)),0)
            math = self.math(route)
            y = 'y='+str(u).replace(' ','').replace('**','^').replace('*','')
            self.assertGreater(math.index(y),math.index(next(t for t in math if 'B_2' in t)))
            for value in (a,b):
                self.assertIn('y='+str(value).replace('19/4',r'\dfrac{19}4'), math)
        self.assertIn('(x-3)^2=0',self.math('ex3.4-q1-ii'))
        self.assertIn('(6x-1)(x-2)=6x^2-13x+2',self.math('example-3.24'))


if __name__ == '__main__':
    unittest.main()
