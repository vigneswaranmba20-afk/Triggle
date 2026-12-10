"""Independent geometric and fail-closed draft generator checks."""
import math
import unittest
import xml.etree.ElementTree as ET

from socrates_daedalus import NS, generate, curve_points, intersects


class DaedalusTests(unittest.TestCase):
    def test_absolute_cosine_and_shading(self):
        curve = {'kind':'curve','function':'abs_cos','domain':[0,math.pi],'baseline':0}
        spec = {'bounds':[-0.4,3.6,-0.3,1.4],'shapes':[curve]}
        svg = generate(spec)
        self.assertEqual(svg,generate(spec))
        root = ET.fromstring(svg)
        ns = {'s':NS}
        points = [tuple(map(float,p.split(','))) for p in root.find('s:polyline',ns).get('points').split()]
        x0,y0 = points[0]
        width = points[-1][0]-x0
        scale = width/math.pi
        for x,y in points:
            self.assertAlmostEqual(1-(y-y0)/scale,abs(math.cos((x-x0)/scale)),places=4)
        self.assertIsNotNone(root.find('s:polygon',ns))
        self.assertTrue(any(abs(x-math.pi/2)<1e-12 and y<1e-12 for x,y in curve_points(curve)))

    def test_polynomial_extrema_and_crossing_rejection(self):
        curve = {'kind':'curve','function':'polynomial','coefficients':[1,-2,1],'domain':[0,2]}
        self.assertIn((1.,0.),curve_points(curve))
        self.assertRaises(ValueError,generate,{'bounds':[0,2,0.1,2],'shapes':[curve]})
        curve.update(coefficients=[-1,1],baseline=0)
        self.assertRaises(ValueError,generate,{'bounds':[0,2,-2,2],'shapes':[curve]})

    def test_equal_scale_circle_and_triangle(self):
        spec = {'bounds':[-4,4,-3,3],'shapes':[{'kind':'circle','center':[0,0],'radius':2},
                {'kind':'triangle','points':[[0,0],[3,0],[0,2]]}]}
        root = ET.fromstring(generate(spec))
        ns = {'s':NS}
        radius = float(root.find('s:circle',ns).get('r'))
        p = [tuple(map(float,s.split(','))) for s in root.find('s:polygon',ns).get('points').split()]
        self.assertAlmostEqual(p[1][0]-p[0][0],radius*1.5,places=2)
        self.assertAlmostEqual(p[0][1]-p[2][1],radius,places=2)
        spec['shapes'][1]['points']=[[0,0],[1,1],[2,2]]
        self.assertRaises(ValueError,generate,spec)

    def test_label_placement_and_xml_escaping(self):
        spec = {'bounds':[-4,4,-3,3],'shapes':[{'kind':'segment','a':[-2,0],'b':[2,0]}],
                'labels':[{'at':[-2,0],'text':'A & B'},{'at':[2,0],'text':'C'}]}
        root = ET.fromstring(generate(spec))
        ns={'s':NS}
        self.assertEqual([e.text for e in root.findall('s:text',ns)],['A & B','C'])
        spec['labels'].append({'at':[-2,0],'text':'D'})
        self.assertRaises(ValueError,generate,spec)
        self.assertTrue(intersects((0,0),(10,10),(4,4,6,6)))
        self.assertFalse(intersects((0,0),(10,10),(4,7,5,8)))

    def test_invalid_geometry_and_function_rejected(self):
        for shape in [{'kind':'circle','center':[0,0],'radius':10},
                      {'kind':'segment','a':[0,0],'b':[0,0]},
                      {'kind':'curve','function':'eval','domain':[0,1]},
                      {'kind':'circle','center':[0,0],'radius':float('nan')}]:
            with self.subTest(shape=shape),self.assertRaises(ValueError):
                generate({'bounds':[-2,2,-2,2],'shapes':[shape]})


if __name__ == '__main__':
    unittest.main()
