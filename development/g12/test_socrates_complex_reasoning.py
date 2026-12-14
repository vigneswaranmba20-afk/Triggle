"""Chapter 2 explanation order and independent checks of sensitive transitions."""
import json
import subprocess
import unittest
from pathlib import Path

from sympy import I, Matrix, Rational, conjugate, expand, simplify, sqrt, symbols

from build import HERE, content
from edition2025.guru_complex import additions


class ComplexReasoning(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.work = additions()
        script = """const fs=require('fs'), vm=require('vm'), s={window:{}};
        vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),s);
        const data=Object.entries(s.window.SocratesGrade12)
          .filter(([id])=>id.startsWith('g12-ch2-'));
        console.log(JSON.stringify(Object.fromEntries(data)));"""
        cls.items = json.loads(subprocess.check_output(
            ['node', '-e', script, str(HERE / 'web/socrates-ch6-data.js')]))

    def test_scope_and_offsets(self):
        excluded = json.loads((Path(HERE).parents[1] / 'docs/curriculum/guru/excluded.json').read_text())
        expected = {r['id'] for r in content() if r['chapter'] == 2} - set(excluded)
        self.assertEqual(set(self.work), expected)
        self.assertEqual(len(expected), 142)
        for rid, groups in self.work.items():
            for step, notes in groups.items():
                source = self.items[rid]['steps'][step-1]['math']
                cursor = 0
                for note in notes:
                    offset = note.get('at', 0)
                    self.assertGreaterEqual(offset, cursor, rid)
                    cursor = offset + note.get('replaceCount', 0)
                    self.assertLessEqual(cursor, len(source), rid)
                    self.assertRegex(note['ta'], '[஀-௿]', rid)
                    self.assertRegex(note['en'], '[a-z]', rid)
                    self.assertTrue(note['math'], rid)

    def test_imaginary_coefficient_before_squaring(self):
        rid = 'g12-ch2-ex2.9-q10'
        notes = self.work[rid][1]
        tex = [eq for note in notes for eq in note['math']]
        self.assertEqual(notes[-1]['replaceCount'], len(self.items[rid]['steps'][0]['math']))
        positions = [next(i for i,s in enumerate(tex) if token in s) for token in
                     (r'-(x+iy)', r'-x-iy', r'+(-y)i', r'-y=2', r'(-2)^2',
                      r'x\ge-1', r'1+2x+x^2', r'z=\frac32', r'\frac{5-3}{2}')]
        self.assertEqual(positions, sorted(positions))
        x, y = symbols('x y', real=True)
        lhs = sqrt(x*x + y*y) - (x + I*y)
        self.assertEqual(lhs.as_real_imag()[1], -y)
        self.assertEqual(lhs.subs({x:Rational(3,2), y:-2}), 1+2*I)

    def test_signed_roots_and_reciprocals(self):
        for z, root in [(4+3*I, (3+I)/sqrt(2)), (-6+8*I, (1+2*I)*sqrt(2)),
                        (-5-12*I, 2-3*I), (6-8*I, (2-I)*sqrt(2))]:
            for sign in [1,-1]:
                self.assertEqual(expand((sign*root)**2), z)
                self.assertNotEqual(expand((sign*conjugate(root))**2), z)
        for z, d in [(2+5*I,29),(-3-4*I,25),(1+I,2)]:
            self.assertEqual(expand(z*conjugate(z)), d)
        for a in [-1,1]:
            for b in [-1,1]:
                z = a+b*I
                self.assertEqual(expand(z**3+2*conjugate(z)),0)

    def test_extrema_and_both_unity_roots(self):
        for t in [1,3]:
            self.assertEqual(abs(t-Rational(3,t)),2)
        c = 2-I
        z = c*(1+2/sqrt(5))
        self.assertEqual(simplify(abs(z-c)),2)
        self.assertEqual(simplify(abs(z)**2-(sqrt(5)+2)**2),0)
        x = symbols('x')
        for sign in [-1,1]:
            w = (-1+sign*I*sqrt(3))/2
            det = Matrix([[1,1,1],[1,-w**2-1,w**2],[1,w**2,w**7]]).det()
            self.assertEqual(simplify(det/3), -sign*I*sqrt(3))
            D = Matrix([[x+1,w,w**2],[w,x+w**2,1],[w**2,1,x+w]]).det()
            self.assertEqual(expand(D), x**3)
