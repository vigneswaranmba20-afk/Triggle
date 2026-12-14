"""Replay the teacher supplement from displayed data with exact SymPy arithmetic."""
import re
import unittest

from sympy import Matrix as M, Rational as Q, eye
from build import HERE, content
from edition2025 import guru
from edition2025.ch1_equations import prepare_reader
from socrates_hydra import overlay
from test_socrates_ch1 import elementary, matrices
from test_socrates_ch1_teacher import decode, pivots, work


def printed(row):
    return matrices(' '.join(b['en']+' '+' '.join(b['math']) for b in row['prompt']))


def determinants(tex):
    return matrices(tex.replace('vmatrix','bmatrix'))


class Supplement(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = content()
        prepare_reader(rows)
        cls.rows = {r['id'][8:]:r for r in rows if r['chapter']==1}
        data = overlay((HERE/'web/socrates-ch6-data.js').read_text())
        cls.steps = {k: data['g12-ch1-'+k]['steps'] for k in cls.rows if 'g12-ch1-'+k in data}
        cls.notes = {k[8:]:v for k,v in guru.extra_steps().items() if k.startswith('g12-ch1-')}

    def test_minor_order_and_selection(self):
        for part,det in zip(('i','ii','iii','iv','v'),(0,-5,1,4,8),strict=True):
            k = 'ex1.2-q1-'+part
            a, = printed(self.rows[k])
            lines = work(self.steps[k])
            self.assertEqual(lines[0],r'\rho(A)\le\min(m,n)')
            self.assertEqual(matrices(lines[2]),[a])
            self.assertEqual(lines[-1],rf'\rho(A)={a.rank()}')
            self.assertIn(r'\rho(A)=0\iff',work(self.rows[k]['deep'])[0])
            minor = {'ii':a[:2,:], 'iii':a[:,[0,3]] if a.cols==4 else None,
                     'v':a[:,[0,1,3]] if a.cols==4 else None}.get(part,a)
            if minor != a:
                self.assertEqual(matrices(lines[3]),[minor])
            self.assertEqual(minor.det(),det)
            self.assertEqual(minor.rows,min(a.shape))
            if not det:
                self.assertEqual(a.shape,(2,2))
                self.assertEqual(a[0,0],2)
        note = self.notes[k][2][0]
        self.assertEqual(note['at'],1)
        self.assertEqual(minor[:,0],M([0,0,8]))
        self.assertEqual(determinants(note['math'][1]),[minor.minor_submatrix(2,0)])
        self.assertEqual(8*minor.cofactor(2,0),8)

    def test_integer_reductions(self):
        for part,ops,columns in (
                ('i',[r'R_2\leftarrow R_2-2R_1',r'R_3\leftarrow R_3-5R_1',r'R_3\leftarrow R_3-2R_2'],[0,1]),
                ('iii',[r'R_1\leftrightarrow R_3',r'R_2\leftarrow R_2+2R_1',
                        r'R_3\leftarrow R_3+3R_1',r'R_3\leftarrow R_3-2R_2'],[0,1,3])):
            key = 'ex1.2-q2-'+part
            lines = work(self.steps[key])
            self.assertEqual(lines,work(self.rows[key]['quick']))
            a, = printed(self.rows[key])
            self.assertEqual(matrices(lines[0]),[a])
            self.assertEqual(lines[1:-1:2],ops)
            self.assertEqual(a.rank(),len(columns))
            for op,result in zip(ops,lines[2:-1:2],strict=True):
                a = elementary(op,a.rows)*a
                self.assertEqual(matrices(result),[a])
                self.assertTrue(all(v.is_Integer for v in a))
            self.assertEqual(pivots(a),columns)
            self.assertEqual(lines[-1],rf'\rho(A)={len(columns)}')

    def test_first_row_expansions(self):
        checked = 0
        for key,stages in self.notes.items():
            for notes in stages.values():
                for note in notes:
                    lines = note['math']
                    if len(lines)!=8 or not lines[1].startswith('M_{11}='):
                        continue
                    a, = determinants(lines[0])
                    for j in range(3):
                        minor, = determinants(lines[2*j+1])
                        self.assertEqual(minor,a.minor_submatrix(0,j),key)
                        self.assertEqual(int(lines[2*j+1].split('=')[-1]),minor.det())
                        self.assertEqual(int(lines[2*j+2].split('=')[-1]),a[0,j]*a.cofactor(0,j))
                    self.assertEqual(int(lines[-1].split('=')[-1]),a.det())
                    checked += 1
        self.assertGreaterEqual(checked,28)

    def test_factored_answers(self):
        for suffix in ('2-i','2-ii','2-iii','4','7','9','14'):
            row = self.rows['ex1.1-q'+suffix]
            answer = row['answer']['math'][-1]
            a,*rest = printed(row)
            if rest:
                a *= rest[0]
            numerator = matrices(answer)[-1]
            self.assertTrue(all(v.is_Integer for v in numerator))
            d = int(re.findall(r'\\[dt]frac1\{?(\d+)',answer)[-1])
            if suffix=='9':
                self.assertEqual(numerator,a)
                for sign in (-1,1):
                    self.assertEqual((sign*numerator/d).inv().adjugate(),a)
            else:
                self.assertEqual(a*numerator,d*eye(a.rows))
        for order in (2,3):
            a = M(order,order,lambda i,j: 3 if i==j else i+j)
            adj,notes = guru.cofactors('A',a.tolist())
            self.assertEqual(M(adj),a.adjugate())
            self.assertEqual('interchange' in notes[0]['en'],order==2)

    def test_inverse_products(self):
        for suffix,values in [('1-i',[-11,4]),('1-ii',[2,-4]),('1-iii',[2,3,4]),
                              ('1-iv',[3,-2,1]),('3',[18000,600]),
                              ('4',[Q(1,18),Q(1,36)]),('5',[2000,1000,3000])]:
            key = 'ex1.3-q'+suffix
            steps = self.steps[key]
            system = steps[0 if '-' in suffix else 1]['math']
            a, = matrices(system[0])
            b, = matrices(system[2])
            self.assertEqual(a*M(values),b,key)
            inverse = steps[-2]['math'][-1]
            adj, = matrices(inverse)
            self.assertEqual(adj,a.adjugate())
            self.assertTrue(all(v.is_Integer for v in adj))
            prefix = '-' if a.det()==-1 else rf'\dfrac1{{{a.det()}}}'
            self.assertTrue(inverse.startswith('A^{-1}='+prefix))
            product,result = steps[-1]['math'][:2]
            self.assertIn(prefix,product)
            self.assertIn(prefix,result)
            self.assertEqual(matrices(product),[adj,b])
            self.assertEqual(matrices(result),[adj*b,M(values)])
        for key,stage,d,c,x in [('ex1.3-q2',3,4,[1,7,2],[2,1,-1]),
                                ('example-1.24',2,8,[4,9,1],[3,-2,-1])]:
            a,b = printed(self.rows[key])
            self.assertEqual(a*b,b*a)
            self.assertEqual(a*b,d*eye(3))
            notes = self.notes[key][stage]
            self.assertEqual(matrices(notes[0]['math'][-1]),[a])
            self.assertEqual(decode(notes[1]['math'][:3],'xyz'),b.row_join(M(c)))
            self.assertEqual(matrices(notes[1]['math'][4]),[M(c)])
            self.assertEqual(notes[2]['math'][-1],'X=B^{-1}C')
            self.assertEqual(a*M(c),d*M(x))
            self.assertEqual(b*M(x),M(c))

    def test_reciprocals_costs_and_percentages(self):
        for suffix,rhs,solution in [('1-ii',[12,13],[2,3]),('1-iv',[1,2,-1],[1,Q(1,3),Q(1,3)]),
                                    ('2',[100,320],[84,16]),('3',[10,16],[6,4]),
                                    ('4',[Q(1,10),Q(1,30)],[Q(1,15),Q(1,30)]),
                                    ('5',[150,200,250],[30,10,30])]:
            key = 'ex1.4-q'+suffix
            lines = work(self.steps[key])
            self.assertNotIn('u_',str(lines))
            a,*replaced = [m for line in lines if 'vmatrix' in line for m in determinants(line)]
            self.assertNotEqual(a.det(),0)
            self.assertEqual(a*M(solution),M(rhs))
            self.assertEqual(len(replaced),a.cols)
            for j,m in enumerate(replaced):
                expected = a.copy()
                expected[:,j] = M(rhs)
                self.assertEqual(m,expected)
                self.assertEqual(m.det()/a.det(),solution[j])
        self.assertEqual(350-(3*30+6*10+6*30),20)
        self.assertEqual(50*6+25*4,40*10)
        self.assertEqual(work(self.steps['ex1.4-q3'])[:4],
                         ['x+y=10',r'\frac{50}{100}x+\frac{25}{100}y=\frac{40}{100}(10)',
                          r'\frac x2+\frac y4=4','2x+y=16'])
        self.assertEqual(M([[1,1,1],[6,8,9],[0,-8,9]])*M([30000,15000,20000]),M([65000,480000,60000]))

    def test_numbered_system(self):
        key = 'ex1.5-q1-i'
        system = self.notes[key][4][0]['math']
        self.assertEqual(system,[r'x+2y-z=3\quad(1)',r'-6y+5z=-4\quad(2)',r'-5z=-20\quad(3)'])
        original, = matrices(work(self.steps[key])[0])
        for aug in (original,decode(system,'xyz')):
            self.assertEqual(aug[:,:3]*M([-1,4,4]),aug[:,3])

    def test_integer_gauss_jordan(self):
        key = 'ex1.2-q3-i'
        a, = printed(self.rows[key])
        state = a.row_join(eye(2))
        lines = work(self.steps[key][:-1])
        self.assertEqual(matrices(lines[0]),[state])
        for op,shown in zip(lines[1::2],lines[2::2],strict=True):
            state = elementary(op,2)*state
            self.assertEqual(matrices(shown),[state])
            self.assertTrue(all(v.is_Integer for v in state))
        self.assertEqual(state,eye(2).row_join(a.inv()))
        for n in (13,14,19,21):
            for line in work(self.steps[f'example-1.{n}']):
                for state in matrices(line):
                    self.assertTrue(all(v.is_Integer for v in state))
