"""Chapter 5 Detailed Mode regression checks."""
import json
from pathlib import Path
import unittest

from build import content
from edition2025 import gold_exam, rasipuram


class DetailedConics(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = content()
        rasipuram.attach(rows)
        gold_exam.attach(rows)
        cls.items = {q['id'][8:]: q for q in rows if q['chapter'] == 5}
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

    def test_direct_forms(self):
        self.assertEqual(len(self.items), 134)
        circle = self.working('example-5.12', 1)
        self.assertEqual(len(circle), 2)
        self.assertIn(r'\pm3\sqrt{17}', circle[-1])
        self.assertIn(r'y^2=-4ax', self.working('example-5.16', 1)[1])
        self.assertIn(r'y^2=4a_{\text{par}}x', self.working('example-5.37', 2)[0])
        tangent = self.working('ex5.4-q4', 2)
        self.assertIn(r'y=mx+\dfrac am', tangent)
        self.assertNotIn(r'\Delta', ''.join(tangent))

    def test_focal_distance_and_tangent(self):
        for n, square, factor in [(22, 32, 16), (23, 12, 4)]:
            key = f'example-5.{n}'
            lines = self.working(key, 2)
            self.assertTrue(lines[0].endswith(f'={square}'))
            self.assertIn(fr'\sqrt{{{factor}\cdot', lines[1])
            self.assertTrue(self.items[key]['detailedSteps'][2]['ta'])
        lines = self.working('example-5.29', 1)
        self.assertLess(lines.index(r'XX_1=-2a(Y+Y_1)'), len(lines)-1)

    def test_signed_branch(self):
        key = 'ex5.5-q10'
        self.assertIn('2a=|PB-PA|=6', self.working(key, 2)[1])
        self.assertIn('25-9=16', self.working(key, 3)[-1])
        self.assertIn(r'PA<PB\Rightarrow x<0', self.working(key, 5))
        self.assertIn(r'x\le-3', self.working(key, 5)[-1])

    def test_focus_directrix(self):
        key = 'ex5.6-q20'
        lines = self.working(key, 1)
        self.assertIn('PD=|y|', lines[0])
        self.assertIn('y=0', lines[-2])
        self.assertTrue(lines[-1].endswith(r'=\dfrac13'))
        self.assertEqual(self.items[key]['correct'], [2])


if __name__ == '__main__':
    unittest.main()
