"""Coverage, method order, bilingual prompts and independent checks for the 19 parents."""
from cmath import phase, rect
from copy import deepcopy
import json
from math import atan, pi, sqrt
import unittest

from build import REPO, content
from edition2025 import rajeswaran
from edition2025.ch2_exam_revision import attach_revision
from edition2025.ch2_ex2_5_to_2_7 import EX26, EX27
from edition2025.guru_complex import additions
from socrates_inventory import load_data


class Rajeswaran(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = json.loads((REPO / 'docs/curriculum/guru/rajeswaran-ch2.json').read_text())['records']
        cls.examples = json.loads((REPO / 'site/data/textbook-fidelity/g12-ch2-rajeswaran-examples-2025.json').read_text())
        cls.overlay = load_data(REPO / 'development/g12/web/socrates-ch6-data.js')
        cls.rows = {q['id']:q for q in content() if q['chapter']==2}
        attach_revision(cls.rows.values())
        for rid, notes in additions().items():
            cls.rows[rid]['derivations'] = notes
        cls.original = deepcopy(cls.rows)
        rajeswaran.attach(cls.rows.values())

    def test_coverage_and_sources(self):
        self.assertEqual(len(self.rows), 148)
        self.assertEqual(len({r['id'] for r in self.records}), 19)
        ids = [rid for r in self.records for rid in r['routes']]
        self.assertEqual(len(ids), 27)
        self.assertCountEqual(ids, [rid for rid,q in self.rows.items() if q != self.original[rid]])
        self.assertEqual(self.examples['driveIds'], EX26['driveIds'])
        self.assertEqual(EX26['driveIds'], EX27['driveIds'])
        self.assertEqual(len(self.examples['examples']), 9)
        for rid in ids:
            q = self.rows[rid]
            key = q['key']
            if 'example-' in rid:
                record = self.examples['examples'][key]
            else:
                record = (EX26 if q['exercise']=='2.6' else EX27)['questions'][key]
            self.assertEqual(q['pages'], {'en':record['enPage'], 'ta':record['taPage']})
            if 'ex2.7-q5-' in rid:
                self.assertEqual([f for b in q['prompt'] for f in b['math']],
                                 EX27['questions']['5-i']['prompt'][0]['math'] +
                                 [EX27['questions']['5-'+p]['prompt'][1]['math'][0] for p in ('i','ii')])
                self.assertEqual(q['prompt'][3],EX27['questions']['5-i']['printedPrompt'][-1])
            else:
                self.assertEqual(q['prompt'], record['prompt'],rid)
            for field in ['figure','difficulty','key','assessmentHold','examProfiles']:
                self.assertEqual(q.get(field), self.original[rid].get(field), (rid,field))
            if q.get('assessmentHold'):
                self.assertEqual(rid, 'g12-ch2-ex2.7-q3-ii')
                self.assertNotIn('examSteps',q)
                continue
            for method in [q]+([q['alternativeMethod']] if 'alternativeMethod' in q else []):
                baseline = self.original[rid].get('examSteps',self.overlay[rid]['steps'])
                self.assertEqual([s['m'] for s in baseline],[s['m'] for s in method['examSteps']],rid)
                for i, step in enumerate(method['examSteps'],1):
                    note = method['derivations'][i][0]
                    for b in (step,note):
                        self.assertRegex(b['en'],'[a-zA-Z]')
                        self.assertRegex(b['ta'],'[஀-௿]')
                    self.assertEqual(note['math'][-len(step['math']):],step['math'])

    def test_method_sequence(self):
        def sequence(key,*terms,alt=False):
            q = self.rows['g12-ch2-ex2.'+key]
            if alt:
                q = q['alternativeMethod']
            text = ' '.join(eq for b in q['examSteps'] for eq in b['math'])
            cursor = 0
            for t in terms:
                cursor = text.index(t,cursor)+len(t)
            return text
        self.assertNotIn(r'\operatorname{Re}',sequence('6-q2','(1-y)-ix','2y(1-y)-x(2x+1)','2y-2y^2-2x^2-x','2x^2+2y^2+x-2y'))
        sequence('6-q3-iii','|x+iy-1|',r'\sqrt{(x-1)^2+y^2}','x+y=0')
        sequence('6-q5-i','|z-4|=16',r'\sqrt{(x-4)^2+y^2}','16^2=256','-240')
        sequence('6-q5-ii','|z-1|^2','-6x+15=16','6x+1=0')
        sequence('7-q1-iv','i-1=',r'\dfrac{i-1}',r'\dfrac1d=\bar d',r'\cos(-t)',r'\sin(-t)',r'(u+v)',r'9\pi-4\pi',r'5\pi')
        sequence('7-q2-ii',r'-\dfrac\pi6','(u-v)',r'-\dfrac\pi2',r'-\dfrac i2')
        sequence('7-q3-i','|u||v|',r'\sqrt{x_1',r'\prod_{r=1}^n(x_r')
        sequence('7-q4',r'1+\dfrac{1+z}',r'\cos^2',r'\cos\theta-i\sin',r'z=i\tan')
        sequence('7-q4','e^{it}',r'z(1+e^{2i\theta})',r'e^{-i\theta}',r'i\tan',alt=True)
        self.assertEqual(self.rows['g12-ch2-ex2.7-q5-i']['examSteps'],self.rows['g12-ch2-ex2.7-q5-ii']['examSteps'])
        sequence('7-q5-i','-3xyz','x+y+z=0',r'(\cos\alpha',r'=3\cos',r'=3\sin')
        sequence('7-q6','(x+2)-iy',r'\operatorname{Re}',r'\operatorname{Im}',r'\tan^{-1}',r'2y-x-2>0')

    def test_examples_and_branch(self):
        z = 3+2j
        a,b,c = z,z+1j*z,1j*z
        self.assertEqual([round(abs(u)**2) for u in (a-b,b-c,c-a)],[13,13,26])
        self.assertAlmostEqual(abs(3*(5/3-1j/3+4/3)-5+1j),4)
        self.assertEqual(abs((-2+1j)+2-1j),0)
        self.assertEqual(abs(1j+2-1j),2)
        for x in (-2,0,1,4):
            for y in (-1,.5,1,3):
                z=x+1j*y
                self.assertAlmostEqual(abs(z)**2-abs(z-1j)**2,2*y-1)
                self.assertAlmostEqual(abs(2*z-3-1j)**2-9,4*(x*x+y*y)-12*x-4*y+1)
        self.assertAlmostEqual(abs(rect(sqrt(2),-3*pi/4)-(-1-1j)),0)
        self.assertAlmostEqual(abs(rect(2,pi/3)-(1+1j*sqrt(3))),0)
        self.assertAlmostEqual(phase(-2/(1+1j*sqrt(3))),2*pi/3)
        self.assertAlmostEqual(abs(rect(1.5,pi/3)*rect(6,5*pi/6)+4.5*(sqrt(3)+1j)),0)
        self.assertAlmostEqual(abs(rect(2,9*pi/4)/rect(4,-3*pi/2)-sqrt(2)*(1-1j)/4),0)
        for sign in (-1,1):
            z=sign*1j
            self.assertEqual(phase((z-1)/(z+1)), sign*pi/2)
        w=(1+1j)**3
        self.assertAlmostEqual(3*atan(1)-atan(w.imag/w.real),pi)
