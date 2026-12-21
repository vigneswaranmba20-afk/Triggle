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
        cls.rows = {r['id']:r for r in content() if r['chapter']==2}
        script = """const fs=require('fs'), vm=require('vm'), s={window:{}};
        vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),s);
        const data=Object.entries(s.window.SocratesGrade12)
          .filter(([id])=>id.startsWith('g12-ch2-'));
        console.log(JSON.stringify(Object.fromEntries(data)));"""
        cls.items = json.loads(subprocess.check_output(
            ['node', '-e', script, str(HERE / 'web/socrates-ch6-data.js')]))

    def test_rasipuram_targeted_example_scope(self):
        from edition2025.ch2_examples import records
        from edition2025.rasipuram_ch2_examples import TARGET, RETAIN, EXCLUDED, PREFIX
        old_rows = {r['id']:r for r in records(refinements=False)}
        new_rows = {r['id']:r for r in records()}
        old_work = additions(refinements=False)
        new_work = additions()
        changed = {rid for rid in old_rows if old_rows[rid] != new_rows[rid]}
        changed |= {rid for rid in old_work.keys() | new_work.keys()
                    if old_work.get(rid) != new_work.get(rid)}
        self.assertEqual(changed, {PREFIX+str(n) for n in TARGET})
        self.assertEqual(len(changed), 19)
        self.assertEqual(len(RETAIN), 13)
        self.assertEqual(len(EXCLUDED), 4)
        for rid in old_rows:
            self.assertEqual(
                {k:v for k,v in old_rows[rid].items() if k not in ('deep','detailedSteps')},
                {k:v for k,v in new_rows[rid].items() if k not in ('deep','detailedSteps')}, rid)
        for n in RETAIN | EXCLUDED:
            rid = PREFIX+str(n)
            self.assertEqual(old_rows[rid],new_rows[rid],rid)
            self.assertEqual(old_work.get(rid),new_work.get(rid),rid)
        for n in (32,33,34,35):
            rid=PREFIX+str(n)
            tex=' '.join(new_work[rid][1][0]['math'])
            self.assertIn(r'r>0',tex)
            self.assertIn(r'\theta_{k+',tex)
            self.assertIn(r'k\in\mathbb Z',tex)
        self.assertIn(r'\operatorname{cis}t=\cos t+i\sin t',new_work[PREFIX+'35'][2][0]['math'])
        # The independent equal-side verification is specific to the three vertices.
        a,b,c=1+I*sqrt(3),-2,1-I*sqrt(3)
        for u,v in ((a,b),(b,c),(c,a)):
            self.assertEqual(simplify((u-v)*conjugate(u-v)),12)

    def test_exam_mode_preserved(self):
        # All 142 Exam Mode overlays with horizontal Exercise 2.7 pairs and original marks.
        import hashlib
        exam = {k:v['steps'] for k,v in self.items.items()}
        digest = hashlib.sha256(json.dumps(exam,sort_keys=True).encode()).hexdigest()
        self.assertEqual(digest,"7538042cc73004558ad5ea8ba6c6c1a8f5094d5d4136b3b90d9664f7e6ad310a")
        for rid,row in self.rows.items():
            for i,detail in row.get('detailedSteps',{}).items():
                self.assertTrue(1 <= i <= len(exam[rid]),rid)
                self.assertLessEqual(set(detail),{'en','ta','math'})

    def test_scope_and_offsets(self):
        excluded = json.loads((Path(HERE).parents[1] / 'docs/curriculum/guru/excluded.json').read_text())
        expected = {r['id'] for r in content() if r['chapter'] == 2} - set(excluded)
        self.assertEqual(set(self.work), expected)
        self.assertEqual(len(expected), 148)
        for rid, groups in self.work.items():
            for step, notes in groups.items():
                original = self.items.get(rid, {'steps': self.rows[rid]['quick']})['steps'][step-1]
                source = self.rows[rid].get('detailedSteps',{}).get(step,{}).get('math',original['math'])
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

    def test_factorisation_and_squared_modulus(self):
        # Write each conjugate as its squared modulus divided by the number.
        a, b, c = symbols('a b c', nonzero=True)
        A, B, C = 1/a, 4/b, 9/c
        P, Pbar = 9*a*b+4*a*c+b*c, 9*A*B+4*A*C+B*C
        self.assertEqual(expand(P-a*b*c*(A+B+C)), 0)
        twice_S = a*B+a*C+b*C+A*b+A*c+B*c
        self.assertEqual(expand((a+b+c)*(A+B+C)-14-twice_S), 0)
        self.assertEqual(expand(P*Pbar-504-36*twice_S), 0)
        self.assertEqual(504 + 36*(1-14), 6**2)

        rid = 'g12-ch2-ex2.5-q7'
        exam = [eq for step in self.items[rid]['steps'] for eq in step['math']]
        self.assertIn(r'P=Q\overline{(z_1+z_2+z_3)}', exam)
        self.assertNotIn('504', ''.join(exam))
        method_two = self.work[rid][3]
        self.assertIn('Alternative', method_two[0]['en'])
        self.assertIn('மாற்று முறை', method_two[0]['ta'])
        self.assertIn('504+72S', ''.join(method_two[-1]['math']))
        self.assertEqual(method_two[-1]['math'][-1], r'|P|=\sqrt{36}=6')

    def test_square_root_method_and_signs(self):
        for key, z, product, result in [
            ('ex2.5-q10-i', '4+3i', '3', r'\pm\dfrac{3+i}{\sqrt2}'),
            ('ex2.5-q10-ii', '-6+8i', '8', r'\pm\sqrt2(1+2i)'),
            ('ex2.5-q10-iii', '-5-12i', '-12', r'\pm(2-3i)'),
            ('example-2.17', '6-8i', '-8', r'\pm(2\sqrt2-i\sqrt2)'),
        ]:
            rid = 'g12-ch2-'+key
            exam = [eq for step in self.items[rid]['steps'] for eq in step['math']]
            self.assertEqual(exam[0], 'w^2='+z)
            self.assertIn('2xy='+product, exam[2])
            self.assertIn('x^2+y^2=|w|^2=|w^2|', exam)
            self.assertIn('w='+result, exam)
            self.assertIn(result, exam[-2])
            self.assertEqual(exam[-1], '='+z)
            self.assertEqual(self.rows[rid]['answer']['math'], [result])
            detail = [eq for group in self.work[rid].values() for note in group for eq in note['math']]
            self.assertIn('(-w)^2=w^2', detail)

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

    def test_bilingual_equations_and_print_exceptions(self):
        import re
        def inline(text):
            return sorted(re.findall('«([^»]+)»',text))
        for rid, row in self.rows.items():
            overlay = self.items.get(rid)
            blocks = row['deep'] + [b for notes in self.work[rid].values() for b in notes]
            if overlay:
                for i, step in enumerate(overlay['steps'],1):
                    blocks.append({**step, **row.get('detailedSteps',{}).get(i,{})})
                for field in ['plan','check']:
                    blocks.append(dict(en=overlay[field+'En'],ta=overlay[field+'Ta']))
            else:
                blocks.extend(row['quick'])
            for block in blocks:
                self.assertEqual(inline(block['en']), inline(block['ta']), (rid,block))
        self.assertEqual(len(self.rows),148)
        self.assertEqual(sum(r.get('kind')=='textbook-example' for r in self.rows.values()),36)
        self.assertEqual(set(self.rows)-set(self.items), {
            'g12-ch2-ex2.7-q3-ii','g12-ch2-ex2.9-q3',
            *('g12-ch2-ex2.8-q4-'+i for i in ['i','ii','iii','iv'])})
        self.assertEqual(self.rows['g12-ch2-ex2.9-q8']['correctByLanguage'],{'ta':[3]})
        self.assertEqual(self.rows['g12-ch2-ex2.9-q3']['assessmentHold'],['ta'])

    def test_inverse_tangent_half_turns(self):
        from math import atan, pi, prod
        from itertools import product
        for factors in product([1+1j, -3+2j, -1-1j, -2, 2-3j], repeat=3):
            z=prod(factors)
            if not z.real:
                continue  # Printed quotient is undefined.
            def turns(u):
                return 0 if u.real>0 else 1 if u.imag>=0 else -1
            diff=sum(atan(u.imag/u.real) for u in factors)-atan(z.imag/z.real)
            self.assertAlmostEqual(diff/pi,round(diff/pi))
            self.assertEqual(round(diff/pi)%2,(turns(z)-sum(map(turns,factors)))%2)
        self.assertEqual((1+1j)**3,-2+2j)

    def test_independent_sign_choices(self):
        from math import pi, sin, cos
        from cmath import exp
        from itertools import product
        for a,b in [(pi/3,pi/3),(-pi/5,2*pi/3),(0,pi)]:
            for s,t in product([1,-1],repeat=2):
                x,y=exp(1j*s*a),exp(1j*t*b)
                self.assertAlmostEqual(x+1/x,2*cos(a))
                self.assertAlmostEqual(y+1/y,2*cos(b))
                self.assertAlmostEqual(x/y+y/x,2*cos(s*a-t*b))
                self.assertAlmostEqual(x*y-1/(x*y),2j*sin(s*a+t*b))
                for m,n in [(1,1),(2,3),(-1,0)]:
                    u,v=x**m/y**n,x**m*y**n
                    self.assertAlmostEqual(u-1/u,2j*sin(s*m*a-t*n*b))
                    self.assertAlmostEqual(v+1/v,2*cos(s*m*a+t*n*b))

    def test_circle_and_quotient(self):
        x,y=symbols('x y',real=True)
        form=(x+Rational(1,4))**2+(y-Rational(1,2))**2-Rational(5,16)
        z=x+I*y
        self.assertEqual(expand(2*form),2*x*x+2*y*y+x-2*y)
        self.assertEqual(simplify(((2*z+1)*conjugate(I*z+1)).as_real_imag()[1]+2*form),0)
        self.assertEqual(simplify((2+I)/(-1+2*I)),-I)
        self.assertIn(r'\frac{-5i}{5}=-i', ' '.join(self.work['g12-ch2-example-2.10'][1][-1]['math']))

    def test_worked_example_witnesses(self):
        """Independent checks of the 36 examples. Samples supplement the general proofs."""
        from cmath import exp, phase
        from math import pi, sqrt, prod, sin, cos
        def cis(t):
            return exp(1j*t)
        j=1j
        r=sqrt(3)
        w=(-1+r*j)/2
        def check(index, *cases):
            rid='g12-ch2-example-2.'+str(index)
            self.assertIn(rid,self.work)
            for actual, expected in cases:
                self.assertAlmostEqual(actual,expected,msg=rid)
        check(1,(j**7,-j),(j**(1729%4),j),(j**(-1924%4)+j**(2018%4),0),
              (sum(j**n for n in range(1,103)),j-1),(prod(j**n for n in range(1,41)),1))
        check(2,((2+j)*2+1-j+2*j-3,2-1+2*j+1+j))
        check(3,((5-12j)*(-33+56j)/169,3+4j))
        check(4,(((1+j)/(1-j))**3-((1-j)/(1+j))**3,-2j))
        check(5,((5+3j)/(2-2j),(1+4j)/2))
        check(6,((6+4j)*(5-12j)/26,3-2j))
        check(7,((2+3j)*(1-j)*(5-j)/26,1))
        check(8,(((2+j*r)**10+(2-j*r)**10).imag,0),
              ((19+9j)/(5-3j),2+3j),((8+j)/(1+2j),2-3j))
        a,b,c=3+4j,5-12j,6+8j
        check(9,*zip(map(abs,[a,b,c,a+b,b-c,a+c]),[5,13,10,8*sqrt(2),sqrt(401),15]))
        check(10,((2+j)/(-1+2j),-j),(abs((1-j)*(2+3j)*(-3+4j)),5*sqrt(26)),
              (abs(j*(2+j)**3/(1+j)**2),5*sqrt(5)/2))
        check(11,(max([j,-2+j,3],key=abs),3))
        check(12,(abs(sum(1/x for x in (1,j,-1))),1))
        check(13,*[(abs(3+4j+s*2*(3+4j)/5),5+2*s) for s in (-1,1)])
        check(14,(abs(1-w),r),(abs(w-w*w),r),(abs(w*w-1),r))
        a,b,c=2,2j,-2
        check(15,(abs((a*b+b*c+c*a)/(a+b+c)),2))
        check(16,*[(x*x,x.conjugate()) for x in (0,1,w,w*w)])
        check(17,*[((s*sqrt(2)*(2-j))**2,6-8j) for s in (1,-1)])
        a=3+2j
        check(18,(abs(a)**2,13),(abs(j*a)**2,13),(abs(a-j*a)**2,26))
        for t in (0,pi/7,pi/2,pi):
            check(19,(abs(3*((5-j)/3+4*cis(t)/3)-5+j),4))
            check(20,(abs((-2+j)+2*cis(t)+2-j),2),(abs((-2+j)+2-j),0))
            check(21,(abs(t+.5j),abs(t-.5j)),(abs(2*((3+j)/2+1.5*cis(t))-3-j),3))
        check(22,*[(2*cis(k*pi/6),z) for k,z in zip([1,5,-5,-1],[r+j,-r+j,-r-j,r-j])])
        check(23,(sqrt(2)*cis(-3*pi/4),-1-j),(2*cis(pi/3),1+j*r))
        check(24,(phase(-2/(1+j*r)),2*pi/3))
        check(25,(1.5*cis(pi/3)*6*cis(5*pi/6),-4.5*(r+j)))
        check(26,(2*cis(9*pi/4)/(4*cis(-3*pi/2)),sqrt(2)*(1-j)/4))
        check(27,((j-1)/(j+1),j),((-j-1)/(-j+1),-j))
        for t in (.1,pi/5,-pi/3):
            for n in (-2,0,3):
                u=cis(t)**n
                check(28,(u+1/u,2*cos(n*t)),(u-1/u,2j*sin(n*t)))
            check(30,(((1+cis(2*t))/(1+cis(-2*t)))**30,cis(60*t)))
        check(29,((sin(pi/6)+j*cos(pi/6))**18,1))
        check(31,((1+j)**18,512j),(((-r+3j)/(2*r))**31,w))
        check(32,*[(x**3,1) for x in (1,w,w**2)])
        check(33,*[(x**4,1) for x in (1,j,-1,-j)])
        check(34,*[(x**3,-8j) for x in (r-j,2j,-r-j)])
        check(35,*[((2**(1/3)*cis(k*pi/18))**3,r+j) for k in (1,13,25)])
        check(36,((1+j*r)*w,-2),(-2*w,1-j*r))

    def test_rajeswaran_ex2_8_detailed_mode(self):
        """Rajeswaran Ex 2.8 Detailed Mode scope isolation, methods, and mathematical checks."""
        from edition2025.ch2_ex2_8_to_2_9 import records
        from edition2025.rasipuram_ex2_8 import PREFIX, TARGET_IDS
        old_rows = {r['id']: r for r in records(refinements=False)}
        new_rows = {r['id']: r for r in records()}
        old_work = additions(ex2_8=False)
        new_work = additions()
        changed_rows = {rid for rid in old_rows if old_rows[rid] != new_rows[rid]}
        changed_work = {rid for rid in old_work.keys() | new_work.keys()
                        if old_work.get(rid) != new_work.get(rid)}
        self.assertEqual(changed_work, TARGET_IDS)
        self.assertEqual(len(TARGET_IDS), 15)
        self.assertLessEqual(changed_rows, TARGET_IDS)
        # Only Detailed Mode fields may differ on Exercise 2.8; Exam/quick/answer/hold/Ex 2.9 stay intact.
        detail_keys = {'detailPlan', 'detailedSteps', 'detailCheck', 'detailCommon', 'detailCommonTitle'}
        for rid in old_rows:
            self.assertEqual(
                {k: v for k, v in old_rows[rid].items() if k not in detail_keys},
                {k: v for k, v in new_rows[rid].items() if k not in detail_keys}, rid)
        # No fabricated Q10 in the 2025 textbook dataset.
        self.assertNotIn(PREFIX + '10', self.rows)

        def all_tex(key):
            rid = PREFIX + key
            chunks = [m for grp in new_work[rid].values() for n in grp for m in n['math']]
            for blk in new_rows[rid].get('detailCommon', []):
                chunks.extend(blk.get('math', []))
            return '\n'.join(chunks)

        def all_en(key):
            rid = PREFIX + key
            chunks = [n['en'] for grp in new_work[rid].values() for n in grp]
            for blk in new_rows[rid].get('detailCommon', []):
                chunks.append(blk['en'])
            for k in ('detailPlan', 'detailCheck', 'detailCommonTitle'):
                if k in new_rows[rid]:
                    chunks.append(new_rows[rid][k]['en'])
            for step in new_rows[rid].get('detailedSteps', {}).values():
                chunks.append(step['en'])
            return '\n'.join(chunks)

        # Q1: visible fraction multipliers ω/ω and ω²/ω² + nonzero-denominator condition.
        self.assertIn(r'\frac{\omega}{\omega}', all_tex('1'))
        self.assertIn(r'\frac{\omega^2}{\omega^2}', all_tex('1'))
        self.assertIn(r'b+c\omega+a\omega^2\ne0', all_tex('1'))
        # Q2: modulus, reference angle, quadrant, De Moivre, conjugate, and 2 cos(5π/6) reduction.
        self.assertIn(r'\tan^{-1}\frac{1}{\sqrt3}=\frac{\pi}{6}', all_tex('2'))
        self.assertIn(r'2\cos\left(\pi-\frac{\pi}{6}\right)', all_tex('2'))
        # Q3: sine-then-cosine order, (z+1)/z simplification, cis definition, final value 1.
        self.assertIn(r'\frac{1+z}{\dfrac{z+1}{z}}', all_tex('3'))
        self.assertIn(r'\operatorname{cis}\theta=\cos\theta+i\sin\theta', all_tex('3'))
        self.assertIn(r'\boxed{1}', all_tex('3'))
        # Q4: common quadratic derivation once on 4-i, exact root-choice qualification, nβ, integer m,n.
        self.assertEqual(new_rows[PREFIX + '4-i']['assessmentHold'], ['en', 'ta'])
        self.assertTrue(new_rows[PREFIX + '4-i'].get('detailCommon'))
        for p in ('ii', 'iii', 'iv'):
            self.assertNotIn('detailCommon', new_rows[PREFIX + '4-' + p])
        self.assertIn(
            'The following identities use the positive-sign roots shown above; the reciprocal equations alone allow the other roots as well.',
            all_en('4-i'))
        self.assertIn(r'x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}', all_tex('4-i'))
        self.assertIn(r'y^n&=\cos n\beta+i\sin n\beta', all_tex('4-iii'))
        self.assertIn(r'y^n&=\cos n\beta+i\sin n\beta', all_tex('4-iv'))
        # Q5: all three methods under separate headings with identical root set.
        q5_headings = [new_rows[PREFIX + '5']['detailedSteps'][i]['en'] for i in (1, 2, 3)]
        self.assertTrue(all(f'Method {i}' in h for i, h in enumerate(q5_headings, 1)), q5_headings)
        self.assertIn(r'a^3+b^3=(a+b)(a^2-ab+b^2)', all_tex('5'))
        self.assertIn(r'a^3+b^3=(a+b)(a+b\omega)(a+b\omega^2)', all_tex('5'))
        self.assertIn(r'\omega=\frac{-1+i\sqrt3}{2}', all_tex('5'))
        # Q6: normalized cube equation and three explicit cases without trigonometry.
        self.assertIn(r'\left(\frac{z-1}{-2}\right)^3=1', all_tex('6'))
        self.assertNotIn(r'\cos', all_tex('6'))
        self.assertNotIn(r'\sin', all_tex('6'))
        # Q7: full 9-root sum separating k=0 explicitly; no unapproved GP claim.
        self.assertIn(r'\sum_{k=0}^{8}', all_tex('7'))
        self.assertIn(r'\cos 0+i\sin 0=1+0i=1', all_tex('7'))
        self.assertNotIn('geometric progression', all_en('7').lower())
        # Q8: shared identities once on 8-i; 12 factors = 6 pairs in 8-ii.
        self.assertTrue(new_rows[PREFIX + '8-i'].get('detailCommon'))
        self.assertNotIn('detailCommon', new_rows[PREFIX + '8-ii'])
        self.assertIn(r'\omega^6=(\omega^3)^2=1^2=1', all_tex('8-i'))
        self.assertIn(r'11-0+1=12=6\times 2', all_tex('8-ii'))
        # Q9: common polar/exponential derivation once on 9-i, φ symbol, 5π/4 coterminal note.
        self.assertTrue(new_rows[PREFIX + '9-i'].get('detailCommon'))
        for p in ('ii', 'iii'):
            self.assertNotIn('detailCommon', new_rows[PREFIX + '9-' + p])
        self.assertIn(r'2\sqrt{2}\,e^{-i\pi/4}', all_tex('9-i'))
        self.assertIn(r'\phi=\frac{\pi}{3}', all_tex('9-i'))
        self.assertIn(r'\phi=\frac{2\pi}{3}', all_tex('9-ii'))
        self.assertIn(r'\phi=\frac{3\pi}{2}', all_tex('9-iii'))
        self.assertIn(r'\dfrac{5\pi}{4}', all_en('9-iii'))

