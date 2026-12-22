"""Chapter 6 Detailed Mode regression checks."""
import json
from pathlib import Path
import unittest

from build import content
from edition2025 import gold_exam, rasipuram


class DetailedVectors(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = content()
        rasipuram.attach(rows)
        gold_exam.attach(rows)
        cls.items = {q['id'][8:]: q for q in rows if q['chapter'] == 6}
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

    def test_work_and_torque(self):
        self.assertEqual(len(self.items), 158)
        work = self.working('example-6.10', 3)
        self.assertEqual(work[-2:], [r'\lambda+20-20=16-20', r'\lambda=-4'])
        torque = self.working('example-6.11', 3)
        self.assertIn(r'(l,m,n)=\dfrac{\boldsymbol\tau}{|\boldsymbol\tau|}', torque)
        self.assertIn(r'(-1,0,-2)', torque[-2])

    def test_connector_and_parallel_distance(self):
        connector = self.working('example-6.35', 2)
        self.assertEqual(connector[1], r'\mathbf w=(-2,-4,-6)')
        self.assertIn(r'\mathbf w\cdot\mathbf n', connector[2])
        cross = self.working('example-6.36', 2)
        self.assertEqual(cross[-1], r'\mathbf n=(12,14,-5)')
        distance = ''.join(self.working('example-6.36', 3))
        self.assertEqual(distance.count(r'\sqrt{4+1+4}'), 1)
        self.assertIn(r'\dfrac{\sqrt{365}}3', distance)

    def test_intersection_and_altitude(self):
        lines = self.working('example-6.50', 2)
        self.assertIn('(4-1+2)+(3-4+2)t=5', lines)
        self.assertEqual(lines[-2:], ['t=0', 'P=(4,1,2)'])
        altitude = ''.join(self.working('ex6.2-q5', 3))
        self.assertEqual(altitude.count('-28+10+30'), 1)
        self.assertIn(r'V=|12|=12', altitude)

    def test_skew_distance(self):
        for key, step, product, result in [('ex6.5-q2', 3, '-7', r'\dfrac7{\sqrt5}'),
                                           ('ex6.5-q5', 4, '14', '=2')]:
            self.assertIn(product, self.working(key, step-1)[-1])
            lines = self.working(key, step)
            self.assertIn(r'\mathbf w\cdot\mathbf n', lines[0])
            self.assertTrue(lines[-1].endswith(result))
            self.assertNotIn(r'\mathbf h', ''.join(lines))

    def test_planes(self):
        first, second = [self.working('ex6.8-q4', i) for i in (4, 5)]
        self.assertEqual((first[-1], second[-1]), ('y+z+1=0', 'y-z+1=0'))
        self.assertIn(r'\overrightarrow{OP}=-1', second[-2])
        lines = self.working('ex6.9-q6', 2)
        self.assertIn(r'\dfrac{|F(P)|}{|\mathbf n|}', lines[0])
        self.assertTrue(lines[-1].endswith(r'\dfrac1{\sqrt3}'))


if __name__ == '__main__':
    unittest.main()
