"""Exact checks against the review manifest, indexed by review (not print) number."""
import json
from pathlib import Path
import re
import unittest
from sympy import Poly, Rational, expand, prod, simplify, sqrt, symbols
from build import content
from edition2025.guru_equations import teacher_notes

manifest = json.loads((Path(__file__).parent/'edition2025/guru_equations_checks.json').read_text())
checks = {row['q']:row for row in manifest['questions']}
x = symbols('x')


def coefficients(expr):
    return Poly(expand(expr), x).all_coeffs()


class Equations(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = content()
        teacher_notes(rows)
        cls.review = {q['key']: q['guruMethods'] for q in rows if q['exercise']=='3.1'}
        cls.extra = next(q['supplements'] for q in rows if 'supplements' in q)

    def test_review(self):
        self.assertEqual(len(self.review),14)
        self.assertEqual([len(self.review[k]) for k in ('4','6','9','10')],[2,3,2,2])
        for methods in self.review.values():
            for m in methods:
                for block in [m['plan'], *m['steps'], m['why'], *([m['answer']] if m['answer'] else [])]:
                    self.assertRegex(block['ta'],'[அ-ஹ]')
                    self.assertEqual(*[sorted(re.findall('«([^»]+)»',block[l])) for l in ['en','ta']])
                    for tex in block['math']:
                        self.assertLessEqual(tex.count('='),1,tex)
                        self.assertNotRegex(tex,r'\bS_\d')

    def test_volume(self):
        p = (x+1)*(x+2)*(x+3)
        self.assertEqual(coefficients(p-x**3-52),checks[1]['equation_coefficients'])
        self.assertEqual(Poly(p-x**3-52,x).all_roots(),list(map(Rational,checks[1]['candidate_side_lengths'])))
        self.assertEqual((p.subs(x,2),p.subs(x,2)-8),(60,52))

    def test_cubics(self):
        original=x**3+2*x**2+3*x+4
        transformed=[8*original.subs(x,x/2),x**3*original.subs(x,1/x),-original.subs(x,-x)]
        for n in (2,3):
            for i,part in enumerate(checks[n]['parts']):
                p=prod(x-Rational(r) for r in part['roots']) if n==2 else transformed[i]
                a,b,c,d=coefficients(p)
                self.assertEqual([-b/a,c/a,-d/a],list(map(Rational,part.get('sigma') or part['new_sigma'])))
                integer=Poly(expand(p),x).clear_denoms()[1]
                self.assertEqual(integer.all_coeffs(),part['integer_coefficients'])
                tex=str(integer.as_expr()).replace(' ','').replace('**','^').replace('*','')+'=0'
                self.assertEqual(self.review[str(n)+'-'+part['part']][0]['steps'][-1]['math'][-1],tex)

    def test_roots(self):
        for n in (4,6):
            data=checks[n]
            roots=list(map(Rational,data['roots']))
            a,b,c,d=data['original_coefficients']
            self.assertEqual(coefficients(a*prod(x-r for r in roots)),[a,b,c,d])
            table=next(s['division'] for s in self.review[str(n)][1]['steps'] if 'division' in s)
            self.assertEqual([str(table[0]),*table[1:]],[data['synthetic_division'][k] for k in ('root','input','multiply','bottom')])
            self.assertEqual(table[-1][:-1],Poly(a*x**3+b*x**2+c*x+d,x).exquo(Poly(x-table[0],x)).all_coeffs())
        self.assertEqual((a+c,b+d),(15,15))
        self.assertEqual(Poly(19*x*x-45*x+14,x).all_roots(),[Rational(7,19),2])
        for t,expected in [(Rational(7,19),Rational(checks[6]['rejected_beta_product'])),(2,-24)]:
            self.assertEqual(6*(9-5*t)*t**2,expected)
        self.assertEqual(Rational(6,4),Rational(3,2))

    def test_symmetric(self):
        a,b,c,_,e=map(Rational,checks[5]['original_coefficients'])
        self.assertEqual((b/a)**2-2*c/a,10)
        u,v,w,a=symbols('u v w a',nonzero=True)
        a,b,c,d=coefficients(a*(x-u)*(x-v)*(x-w))
        self.assertEqual(simplify((2*a*c-b**2)/(a*d)-u/(v*w)-v/(w*u)-w/(u*v)),0)
        a,b,c,_,e=checks[8]['original_coefficients']
        self.assertEqual(coefficients((a*x+b)*(x-Rational(e,a))),checks[8]['integer_coefficients'])

    def test_exceptions(self):
        for k in ('counterexample','distinct_root_counterexample'):
            case=checks[9][k]
            l,n=case['l'],case['n']
            p,q=Poly(l*x*x+n*x+n,x).all_roots()
            self.assertEqual(simplify(sqrt(p/q)+sqrt(q/p)+sqrt(Rational(n,l))),4 if l==1 else 3*sqrt(2))
        self.assertIn('T=4',self.extra[0]['steps'][1]['math'])
        p,t,r=symbols('p t r')
        q,u=-r*(r+p),-r*(r+t)
        for value in [(p*u-t*q)/(q-u),(q-u)/(t-p)]:
            self.assertEqual(simplify(value-r),0)
            self.assertEqual(value.subs({p:-5,t:-1,r:2}),2)
        self.assertEqual((q-u).subs(r,0),0)
        self.assertEqual((q-u).subs(t,p),0)

    def test_models(self):
        self.assertEqual(coefficients(x-(6-x)**3),checks[11]['formulation_coefficients'])
        self.assertIn('109x',self.extra[1]['steps'][1]['math'][-1])
        standing=x**3+x-12
        self.assertEqual(coefficients(standing),checks[12]['primary']['coefficients'])
        self.assertEqual(coefficients(-standing.subs(x,12-x)),checks[12]['supplemental']['coefficients'])
        self.assertEqual(Poly(standing,x).count_roots(0,12),1)


if __name__=='__main__':
    unittest.main()
