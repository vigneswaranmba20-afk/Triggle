"""Exact checker regression and mutation tests."""
import unittest
from socrates_athena import audit, verify, polynomial, ReviewRequired, unique


def claim(kind, **kw):
    return dict(kind=kind,id=kind,**kw)


class AthenaTests(unittest.TestCase):
    def test_identity_and_arithmetic(self):
        self.assertTrue(verify(claim('identity',lhs='(x+1)**2',rhs='x**2+2*x+1')))
        self.assertFalse(verify(claim('identity',lhs='(x+1)**2',rhs='x**2+1')))
        self.assertTrue(verify(claim('identity',lhs='1/3+1/6',rhs='1/2')))
        self.assertFalse(verify(claim('identity',lhs='1/3+1/6',rhs='2/9')))

    def test_derivative_and_primitive(self):
        self.assertTrue(verify(claim('derivative',expression='x**3-2*x**2+5*x',expected='3*x**2-4*x+5')))
        self.assertFalse(verify(claim('derivative',expression='x**3-2*x**2+5*x',expected='3*x**2-2*x+5')))
        self.assertTrue(verify(claim('antiderivative',integrand='3*x**2-4*x+5',primitive='x**3-2*x**2+5*x+7')))
        self.assertFalse(verify(claim('antiderivative',integrand='3*x**2-4*x+5',primitive='x**3-2*x**2+4*x')))

    def test_definite_integrals_and_orientation(self):
        args=dict(integrand='3*x**2-4*x+5',lower='0',upper='3')
        self.assertTrue(verify(claim('definite_integral',**args,expected='24')))
        self.assertFalse(verify(claim('definite_integral',**args,expected='23')))
        self.assertTrue(verify(claim('definite_integral',integrand='x',lower='2',upper='0',expected='-2')))

    def test_values(self):
        self.assertTrue(verify(claim('value',expression='x**3-2*x**2+5*x',at='3',expected='24')))
        self.assertFalse(verify(claim('value',expression='x**3-2*x**2+5*x',at='0',expected='1')))

    def test_complete_rational_roots_and_multiplicity(self):
        args=dict(expression='2*(x-1)**2*(x+3)')
        self.assertTrue(verify(claim('roots',**args,roots=['1','-3','1'])))
        self.assertFalse(verify(claim('roots',**args,roots=['1','-3'])))
        self.assertFalse(verify(claim('roots',**args,roots=['1','-3','0'])))
        with self.assertRaises(ReviewRequired):
            verify(claim('roots',expression='0',roots=[]))

    def test_unsupported_and_untrusted_input(self):
        for text in ('1/x','x/x','sin(x)','x**-1','x**13','1/0','0.1','__import__("os")','(10**12)**12**12','x.__class__'):
            with self.subTest(text=text),self.assertRaises(ReviewRequired):
                polynomial(text)

    def test_audit_reports_failure_and_review_separately(self):
        checks=[claim('identity',lhs='1',rhs='1'),claim('value',expression='x',at='1',expected='2'),claim('limit',expression='x')]
        result=audit(checks)
        self.assertEqual(result['counts'],{'verified':1,'failed':1,'review_required':1})
        self.assertEqual(result['authority'],'structured_claims_only_not_release_approval')
        with self.assertRaises(ValueError):
            audit([checks[0],checks[0]])
        with self.assertRaises(ValueError):
            unique([('x',1),('x',2)])


if __name__ == '__main__':
    unittest.main()
