"""Check the student-facing fixtures independently of the arithmetic generator."""
import unittest

from sympy import Matrix, eye, symbols, cos, sin, trigsimp
from build import content
from edition2025 import guru

PREFIX = 'g12-ch1-ex1.1-q'


def tex(m):
    return r'\begin{bmatrix}' + r'\\'.join('&'.join(map(str, row)) for row in m.tolist()) + r'\end{bmatrix}'


class TeacherFixtures(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = {q['id']: q for q in content()}
        cls.methods = guru.methods()

    def work(self, key, *matrices):
        rid = PREFIX + str(key)
        for medium in ('en', 'ta'):
            prompt = ''.join(self.rows[rid]['prompt'][0][medium].split())
            for m in matrices:
                self.assertIn(tex(m), prompt)
        return [' '.join(eq for step in method for eq in step['math'])
                for method in self.methods[rid]]

    def test_routes_and_languages(self):
        approved = {PREFIX + k for k in ('3', '5', '8', '9', '14')}
        self.assertEqual(set(guru.alternative_plans), approved)
        for rid, methods in self.methods.items():
            self.assertEqual(len(methods), 2 if rid in approved else 1)
        for rid, groups in (self.methods | {k: list(v.values()) for k, v in guru.extra_steps().items()}).items():
            self.assertIn(rid, self.rows)
            for group in groups:
                self.assertTrue(group)
                for step in group:
                    self.assertRegex(step['en'], '[a-z]')
                    self.assertRegex(step['ta'], '[஀-௿]')
                    self.assertTrue(step['math'])
        self.assertIn(r'=112\ne0', self.work('2-ii', Matrix([[5,1,1],[1,5,1],[1,1,5]]))[0])
        self.assertIn(r'\frac{|\operatorname{adj} B|}{|C|}', str(self.rows['g12-ch1-ex1.8-q3']['prompt'][0]['en']))

    def test_rotation(self):
        x = symbols('x', real=True)
        f = Matrix([[cos(x),0,sin(x)],[0,1,0],[-sin(x),0,cos(x)]])
        neg = f.subs(x, -x)
        self.assertEqual(trigsimp(f.det()), 1)
        self.assertEqual(f.adjugate().applyfunc(trigsimp), neg)
        self.assertEqual((f*neg).applyfunc(trigsimp), eye(3))
        for lang in ('en', 'ta'):
            self.assertIn(r'\cos\alpha&0&\sin\alpha\\0&1&0\\-\sin\alpha&0&\cos\alpha',
                          ''.join(self.rows[PREFIX+'3']['prompt'][0][lang].split()))
        m1, m2 = self.work(3)
        f = f.xreplace({cos(x):symbols('c'),sin(x):symbols('s')})
        self.assertIn(tex(f)+tex(f.T), m2)
        self.assertIn(tex(f)+'^{T}',m1)
        self.assertIn(tex(f.T),m1)
        for i in range(3):
            for j in range(3):
                minor = tex(f.minor_submatrix(i,j)).replace('bmatrix','vmatrix')
                self.assertIn(('-' if (i+j)%2 else '+')+minor,m1)
        self.assertIn(r'c^2+s^2&0&-cs+sc\\0&1&0\\-sc+cs&0&s^2+c^2',m2)
        self.assertIn(tex(eye(3)),m2)
        self.assertIn(r'F(-\alpha)=F(\alpha)^{-1}',m2)

    def test_orthogonal_proofs(self):
        a = Matrix([[-8,1,4],[4,4,7],[1,-8,4]])
        self.assertEqual(a*a.T,81*eye(3))
        first,second = self.work(5,a)
        self.assertIn(tex(a.T)+tex(a),first)
        self.assertIn(tex(a)+tex(a.T),second)
        self.assertIn(r'A^{-1}AA^T=A^{-1}I_3',second)
        self.assertIn(r'A^T=A^{-1}',second)
        self.assertNotEqual(first,second)

    def test_adj_product(self):
        a = Matrix([[8,-4],[-5,3]])
        adj = Matrix([[3,4],[5,8]])
        self.assertEqual(a.adjugate(), adj)
        self.assertEqual(a.det(), 4)
        (work,) = self.work(6, a)
        for l,r in ((a,adj),(adj,a)):
            self.assertEqual(l*r, 4*eye(2))
            self.assertIn(tex(l)+tex(r), work)
        self.assertEqual(work.count(tex(4*eye(2))), 3)
        self.assertIn('4'+tex(eye(2)), work)

    def test_reverse(self):
        a,b = Matrix([[3,2],[7,5]]), Matrix([[-1,-3],[5,2]])
        ab = Matrix([[7,-5],[18,-11]])
        self.assertEqual(a*b, ab)
        self.assertEqual((a.det(), b.det(), ab.det()), (1,13,13))
        self.assertEqual(ab.adjugate(), Matrix([[-11,5],[-18,7]]))
        self.assertEqual(ab.inv(), b.inv()*a.inv())
        self.assertNotEqual(ab.inv(), a.inv()*b.inv())
        (work,) = self.work(7,a,b)
        for pair in [tex(a)+tex(b),tex(13*b.inv())+tex(a.inv()),tex(ab.adjugate())]:
            self.assertIn(pair, work)

    def test_reconstruction(self):
        for key,b,d in [(8,Matrix([[2,-4,2],[-3,12,-7],[-2,0,2]]),4),
                        (9,Matrix([[0,-2,0],[6,2,-6],[-3,0,6]]),6)]:
            self.assertEqual(b.det(), d*d)
            for sign in (-1,1):
                a = sign*d*b.inv()
                self.assertEqual(a.det(), sign*d)
                self.assertEqual(a.adjugate(), b)
                self.assertEqual(a.inv(), sign*b/d)
            if key == 8:
                self.assertEqual(b.adjugate(), 4*Matrix([[6,2,1],[5,2,2],[6,2,3]]))
            for work in self.work(key,b):
                self.assertIn(r'\pm '+str(d), work)
                self.assertIn(tex(b.adjugate()), work)
                self.assertIn(r'\pm\dfrac16'+tex(b) if key==9 else r'\pm'+tex(b.adjugate()/4), work)

    def test_powers(self):
        a = Matrix([[0,1,1],[1,0,1],[1,1,0]])
        self.assertEqual(a**2, a+2*eye(3))
        self.assertEqual(a**3-3*a, 2*eye(3))
        self.assertEqual((a**2-3*eye(3))/2, a.inv())
        for work in self.work(14, a):
            for m in (a, a**2):
                self.assertIn(tex(m)+tex(a), work)
                self.assertIn(tex(m*a), work)
            self.assertIn(r'A^{-1}=\dfrac12(A^2-3I_3)',work)

    def test_bad_inputs(self):
        for bad in ([], [[1,2]], [[1,1],[2,2]], eye(4).tolist()):
            with self.assertRaises(ValueError):
                guru.inverse('X',bad)
        with self.assertRaises(ValueError):
            guru.multiply('XY',[[1,2]],[[1]])

    def test_cramer_minors(self):
        for a, rhs, solution in (
            ([[3,3,-1],[2,-1,2],[4,3,2]], [11,9,25], [2,3,4]),
            ([[3,-4,-2],[1,2,1],[2,-5,-4]], [1,2,-1], [1,'1/3','1/3']),
            ([[2,3,2],[2,2,4],[5,4,2]], [150,200,250], [30,10,30]),
            ([[1,-1,0],[2,3,4],[0,1,2]], [3,17,7], [2,-1,4]),
            ([[100,10,1],[400,20,1],[1600,40,1]], [8,16,22], ['-1/60','13/10','-10/3']),
        ):
            work = guru.cramer_steps(a, rhs, '123')
            self.assertEqual(Matrix(a)*Matrix(solution), Matrix(rhs))
            for index in range(4):
                m = Matrix(a)
                if index:
                    m[:, index-1] = Matrix(rhs)
                lines = work[index+1][0]['math']
                self.assertTrue(lines[0].endswith(tex(m).replace('bmatrix','vmatrix')))
                expected = arithmetic = '='
                for j in range(3):
                    value = (-1)**j*m[0,j]
                    coefficient = ('+' if j and value>=0 else '')+str(value)
                    sub = m.minor_submatrix(0,j)
                    expected += coefficient+tex(sub).replace('bmatrix','vmatrix')
                    a1,b1,c1,d1 = sub
                    negative = f'({b1*c1})' if b1*c1<0 else str(b1*c1)
                    arithmetic += f'{coefficient}({a1*d1}-{negative})'
                    self.assertEqual(value*sub.det(),m[0,j]*m.cofactor(0,j))
                self.assertEqual(lines[1:3],[expected,arithmetic])
                self.assertEqual(int(lines[-1].split('=')[-1]),m.det())
            self.assertIn(rf'\Delta={Matrix(a).det()}\ne0', work[5][0]['math'])
        with self.assertRaises(ValueError):
            guru.cramer_steps([[1,2,3]]*3, [1,2,3], '123')
