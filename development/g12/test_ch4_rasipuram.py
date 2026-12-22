"""Chapter 4 Detailed Mode regression checks."""
import json
from pathlib import Path
import unittest

from build import content
from edition2025 import gold_exam, rasipuram


class DetailedTrigonometry(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = content()
        rasipuram.attach(rows)
        gold_exam.attach(rows)
        cls.items = {q['id'][8:]: q for q in rows if q['chapter'] == 4}
        data = (Path(__file__).parent / 'web/socrates-ch6-data.js').read_text()
        cls.overlay = json.loads(data.split('=', 1)[1].strip().removesuffix(';'))

    def working(self, key, number):
        q = self.items[key]
        original = self.overlay[q['id']]['steps'][number-1]['math']
        lines, cursor = [], 0
        for note in q['derivations'][number]:
            at = note.get('at', 0)
            lines.extend(original[cursor:at])
            lines.extend(note['math'])
            cursor = at + note.get('replaceCount', 0)
        self.assertLessEqual(cursor, len(original))
        return lines + original[cursor:]

    def test_tamil_substitutions(self):
        self.assertEqual(len(self.items), 110)
        for n, term in [(5, r'\cos y=\frac{\sqrt3}{2}'), (7, r'-1\le\dfrac{2+\sin x}{3}\le1'),
                        (8, r'\tan y=\sqrt3'), (21, r'uv=\frac12\cdot\frac13'), (27, 'uv=(2x)(3x)')]:
            step = self.items[f'example-4.{n}']['detailedSteps'][1]
            self.assertEqual(set(step), {'ta'})
            self.assertIn(term, step['ta'])
            if n in (21, 27):
                self.assertIn(r'\dfrac{u+v}{1-uv}', step['ta'])
                self.assertIn('uv<1', step['ta'])

    def test_double_angle(self):
        lines = self.working('example-4.20', 2)
        self.assertIn(r'\sin(2\theta)=2\sin\theta\cos\theta', lines)
        self.assertTrue(lines[-1].endswith(r'\dfrac{24}{25}'))
        self.assertNotIn(r'\sin^{-1}', ''.join(lines[1:]))

    def test_period_and_complement(self):
        period = self.working('ex4.3-q2-i', 1)
        self.assertIn(r'\tan(t+\pi)=\tan t', period[0])
        self.assertNotIn(r'\sqrt2', ''.join(period))
        complement = self.working('ex4.6-q7', 1)
        self.assertEqual(''.join(complement).count(r'\dfrac\pi{10}'), 1)
        self.assertIn(r'\dfrac{2\pi}5', complement[-2])


if __name__ == '__main__':
    unittest.main()
