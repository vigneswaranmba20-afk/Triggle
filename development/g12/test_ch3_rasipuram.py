"""Regression checks on the bilingual Detailed Mode stages before rendering."""
import unittest

from build import content
from edition2025 import gold_exam, rasipuram


class DetailedEquations(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = content()
        rasipuram.attach(rows)
        gold_exam.attach(rows)
        cls.rows = {q['id'][8:]: q for q in rows if q['chapter'] == 3}

    def test_candidate_before_substitution(self):
        q = self.rows['example-3.25']
        self.assertIn(r'\pm20', q['derivations'][1][0]['math'][0])
        self.assertIn('8-20-8+20=0', q['detailedSteps'][1]['math'][0])
        for lang in ('en', 'ta'):
            self.assertNotIn('P(2)', q['detailedSteps'][1][lang])
            self.assertIn('P(2)=0', q['detailedSteps'][2][lang])

    def test_sign_counts_before_conclusion(self):
        q = self.rows['example-3.31']['derivations']
        signs = q[2][0]['math']
        self.assertIn('(+,-,+,+,+)', signs[0])
        self.assertIn('(-,-,-,+,+)', signs[2])
        self.assertEqual(q[3][0]['math'], ['P(1)=1-19+2+5+11=0'])
        self.assertIn('5-2-1=2', q[3][1]['math'][0])

    def test_ratio_uses_negative_product(self):
        q = self.rows['ex3.1-q6']
        self.assertIn(r'\dfrac{136}{19}>0', q['derivations'][4][0]['math'][-1])
        self.assertIn('>0>-24', q['detailedSteps'][4]['math'][0])
        self.assertIn('5t^3-9t^2-4=0', q['examSteps'][2]['math'])

    def test_choice_after_calculation(self):
        for num in (1, 5):
            q = self.rows[f'ex3.7-q{num}']
            for lang in ('en', 'ta'):
                self.assertNotIn('option', q['detailedSteps'][1][lang])
                self.assertNotIn('விடை (', q['detailedSteps'][1][lang])
        q = self.rows['ex3.7-q5']
        for lang in ('en', 'ta'):
            why = q['detailWhy'][lang]
            self.assertLess(why.index('-10x^3'), why.index('-10^3'))
        self.assertEqual(q['detailWhy']['math'], ['-10^3-5=-1000-5=-1005'])


if __name__ == '__main__':
    unittest.main()
