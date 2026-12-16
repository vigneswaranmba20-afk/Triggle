"""Chapter 1 exact checks against student-facing data, independent of authoring."""
import hashlib
import json
import re
import unittest

import sympy as sp
from sympy import Matrix as M, Rational as Q, eye, zeros
from build import HERE, content
from edition2025 import guru
from socrates_hydra import overlay


def scalar(tex):
    token = re.sub(r'\\frac\{(\d+)\}\{(\d+)\}',r'(\1/\2)',tex.strip())
    token = token.replace(r'\lambda','L').replace(r'\mu','U')
    token = token.replace('^','**')
    token = re.sub(r'([\d)])([abck(])',r'\1*\2',token)
    if not re.fullmatch(r'[abcdkLU\d()+*/ -]+',token):
        raise ValueError(tex)
    return sp.sympify(token, rational=True)


def matrices(tex):
    return [M([[scalar(v) for v in row.split('&')] for row in body.split(r'\\')])
            for body in re.findall(r'\\begin\{(?:array|bmatrix)\}(?:\{[r|]+\})?(.*?)\\end\{(?:array|bmatrix)\}',tex)]


def elementary(label, n):
    change = eye(n)
    dest, op, rest = re.fullmatch(r'R_(\d)\\(leftarrow|leftrightarrow) (.*)',label).groups()
    i, j = int(dest)-1, int(rest[-1])-1
    if op == 'leftrightarrow':
        change.row_swap(i,j)
    else:
        coeff = rest[:-3]
        if i != j:
            assert coeff[:3]==f'R_{i+1}'
            coeff = coeff[3:]
        change[i,j] = scalar(coeff+'1' if coeff in ('+','-') else coeff)
    assert change.det()!=0
    return change


class ChapterOne(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = {r['id']:r for r in content() if r['chapter']==1}
        cls.detail = json.loads((HERE/'edition2025/ch1_detail.json').read_text())
        cls.overlay = {k:v for k,v in overlay((HERE/'web/socrates-ch6-data.js').read_text()).items()
                       if k.startswith('g12-ch1-')}
        cls.notes = guru.extra_steps()

    def example(self, n):
        return self.rows[f'g12-ch1-example-1.{n}']

    def test_inventory(self):
        self.assertEqual(len(self.rows),131)
        self.assertEqual(set(self.rows)-set(self.overlay),{'g12-ch1-ex1.8-q1'})
        self.assertEqual(sum(len(guru.methods().get(k,[None])) for k in self.rows),136)
        # The transpose and echelon revisions retain the existing step allocations.
        marks = {k:[b['m'] for b in v['steps']] for k,v in self.overlay.items()}
        self.assertEqual(hashlib.sha256(json.dumps(marks,sort_keys=True).encode()).hexdigest(),
                         'e3b24cd36b5dd15595131fd1d2f43fb6664b47f5ae060fb838f2272f9c418c52')
        exam = {k:v['steps'] for k,v in self.overlay.items()}
        self.assertEqual(hashlib.sha256(json.dumps(exam,sort_keys=True).encode()).hexdigest(),
                         '47a26de6d13c7f85b04d6bcabf6d3d570c7ece46ad70ff35c0754ade340e91a9')
        for rid,item in self.overlay.items():
            for i,b in enumerate(item['steps'],1):
                step = b | self.detail.get(rid,{}).get(str(i),{})
                inline = lambda lang: sorted(re.findall('«([^»]+)»',step[lang]))
                self.assertEqual(inline('en'),inline('ta'),(rid,i))
                end = 0
                for note in self.notes.get(rid,{}).get(i,[]):
                    self.assertLessEqual(end,note.get('at',0))
                    end = note.get('at',0)+note.get('replaceCount',0)
                    self.assertLessEqual(end,len(step['math']))
            if 'example-' in rid:
                for name in ('plan','check'):
                    self.assertEqual(re.findall('«([^»]+)»',item[name+'En']),
                                     re.findall('«([^»]+)»',item[name+'Ta']),rid)
                    self.assertNotIn('Compare the result',item[name+'En'])

    def review_work(self, n):
        from copy import deepcopy
        from edition2025.ch1_review import align_work
        q = self.example(n)
        row = dict(q, derivations=deepcopy(self.notes[q['id']]))
        align_work(row)
        return row

    def test_independent_adjoint_products(self):
        q = self.review_work(1)
        a, = matrices(q['prompt'][0]['en'])
        adj = a.adjugate()
        self.assertEqual(a.det(),0)
        for stage,left,right in [(3,a,adj),(4,adj,a)]:
            work, = q['derivations'][stage][0]['math']
            self.assertIn(r'\times',work)
            self.assertEqual(matrices(work),[left,right,left*right,zeros(3)])
        identity, = q['derivations'][4][1]['math']
        self.assertIn('|A|I_3&=0',identity)
        self.assertEqual(matrices(identity),[eye(3),a.det()*eye(3)])

    def test_odd_order_and_recovery_signs(self):
        self.assertIn(r'|\operatorname{adj} A|=|A|^{n-1}',
                      self.detail['g12-ch1-example-1.4']['2']['math'])
        q = self.review_work(5)
        b, = matrices(q['prompt'][0]['en'])
        self.assertEqual(b.det(),1764)
        formula,work = q['derivations'][2][-1]['math']
        self.assertIn(r'\operatorname{adj}(\operatorname{adj} A)',formula)
        self.assertEqual(work.count(r'&=\pm'),3)
        self.assertEqual(matrices(work),[b.cofactor_matrix(),b.adjugate(),b.adjugate()/42])
        q = self.review_work(6)
        c, = matrices(q['prompt'][0]['en'])
        self.assertEqual(c.det(),9)
        self.assertIn(r'A^{-1}=\pm\dfrac{1}{\sqrt{|\operatorname{adj} A|}}\operatorname{adj} A',
                      q['derivations'][2][0]['math'])
        for sign in (-1,1):
            self.assertEqual((sign*b.adjugate()/42).adjugate(),b)
            self.assertEqual((sign*c/3).inv().adjugate(),c)

    def test_transpose_substitution_and_orthogonality(self):
        from itertools import product
        def source(n):
            return matrices(self.example(n)['prompt'][0]['en'])[0]
        def result(n):
            return matrices(self.example(n)['answer']['math'][0])[0]
        self.assertEqual(source(8).T.inv(),result(8)/5)
        self.assertEqual(source(8).inv().T,result(8)/5)
        a = source(10)
        x,y = sp.symbols('x y')
        residual = a**2+x*a+y*eye(2)
        self.assertEqual(sp.solve(list(residual),(x,y)),{x:-9,y:14})
        self.assertEqual(residual.subs({x:-9,y:14}),zeros(2))
        self.assertEqual(a.inv(),result(10)/14)
        self.assertIn(r'22+4(-9)+y&=0\\22-36+y&=0\\-14+y&=0\\y&=14',
                      ''.join(line for step in self.review_work(10)['derivations'][2] for line in step['math']))
        scaled = source(12)
        actual = scaled*scaled.T
        comparison = self.review_work(12)['derivations'][1][-1]['math'][-1]
        self.assertEqual(matrices(comparison),[49*eye(3),actual])
        cases = [dict(zip(sp.symbols('a b c'),values))
                 for values in product((2,-2),(3,-3),(6,-6))]
        valid = [case for case in cases if actual.subs(case)==49*eye(3)]
        self.assertEqual([tuple(case.values()) for case in valid],[(2,-3,6)])
        self.assertEqual((scaled.subs(valid[0])/7).inv(),result(12)/7)

    def test_operations(self):
        count = routes = 0
        for rid,parts in self.detail.items():
            if not any(line.startswith('R_') for b in parts.values() for line in b.get('math', [])):
                continue
            routes += 1
            original = self.overlay[rid]['steps']
            state = matrices(' '.join(m for b in original for m in b['math']))[0]
            for step,b in parts.items():
                work = b.get('math',[])
                if not work:
                    continue
                if matrices(work[0]):
                    self.assertEqual(state,matrices(work[0])[0],rid)
                for index,line in enumerate(work):
                    if not line.startswith('R_'):
                        continue
                    count += 1
                    state = elementary(line,state.rows)*state
                    self.assertEqual(state,matrices(work[index+1])[0],(rid,step,index,line))
                endpoints = matrices(' '.join(original[int(step)-1]['math']))
                if endpoints:
                    self.assertEqual(state,endpoints[-1],rid)
            if rid.endswith(('.13','.14')):
                self.assertEqual(state,matrices(self.rows[rid]['answer']['math'][0])[0])
            if rid.endswith(('.19','.20','.21')):
                self.assertEqual(state[:,:state.rows],eye(state.rows))
        self.assertEqual(routes,28)
        self.assertEqual(count,132)
        print('Chapter 1 exact operations replayed:',count)

    def test_product_checks(self):
        # Rebuild the final identity checks from the scaled operands in the prompts.
        for part in ('i','ii','iii'):
            for exercise,question in ((1,1),(1,2),(2,3)):
                rid = f'g12-ch1-ex1.{exercise}-q{question}-{part}'
                prompt = self.rows[rid]['prompt'][0]['en']
                source = matrices(prompt)[0]
                check = (guru.methods()[rid][0][-1] if exercise==1 else self.notes[rid][3][-1])
                factors = matrices(check['math'][0])
                self.assertEqual(factors[0],source)
                product = factors[0]*factors[1]
                self.assertEqual(product,matrices(check['math'][-1])[0])
                self.assertEqual(product,eye(source.rows)*(1 if exercise==2 else
                                 9 if question==1 and part=='iii' else source.det()))
                shown = check['math'][1].split(r'\begin{bmatrix}')[1].split(r'\end')[0]
                cells = [row.split('&') for row in shown.split(r'\\')]
                expected = [['+'.join(str(source[i,k]*factors[1][k,j]) for k in range(source.rows)).replace('+-','-')
                             for j in range(source.rows)] for i in range(source.rows)]
                self.assertEqual(cells,expected)
                self.assertEqual(matrices(check['math'][1]),[product])
        self.assertEqual(M([[8,5],[12,16]])*M([[-1,-1],[2,1]]),M([[2,-3],[20,4]]))

    def test_exceptions(self):
        k,t,u = sp.symbols('k t u',real=True)
        a = M([[k,-2,1],[1,-2*k,1],[1,-2,k]])
        b = M([1,-2,1])
        self.assertEqual(sp.factor(a.det()),-2*(k-1)**2*(k+2))
        for value,ranks in ((1,(1,2)),(-2,(2,2))):
            m = a.subs(k,value)
            self.assertEqual((m.rank(),m.row_join(b).rank()),ranks)
        self.assertEqual(a.subs(k,-2)*M([t,-(1+t)/2,t]),b)
        a = M([[1,1,3],[4,3,k],[2,1,2]])
        self.assertEqual(a.det(),k-8)
        self.assertEqual(a.subs(k,8)*M([1,-4,1]),zeros(3,1))
        self.assertEqual(a.subs(k,8)*M([1,4,-1]),M([2,8,4]))
        for part in ('i','ii'):
            self.assertIn(r'=\lambda-8',self.notes['g12-ch1-ex1.7-q2-'+part][1][0]['math'])
        self.assertEqual(sum(b),0)
        for key,sol in [('ii',[(7-5*t)/10,(5*t-1)/10,t]),('iv',[(2+u-t)/2,u,t])]:
            m = matrices(self.overlay['g12-ch1-ex1.6-q1-'+key]['steps'][0]['math'][0])[0]
            self.assertEqual(m[:,:3]*M(sol),m[:,3])

    def test_choices(self):
        mcq = [self.rows[f'g12-ch1-ex1.8-q{i}'] for i in range(1,26)]
        for lang in ('en','ta'):
            self.assertEqual([r['key'] for r in mcq if lang in r.get('assessmentHold',[])],['1'])
        self.assertEqual(mcq[21]['correct'],[2,4])
        for theta,v in [(sp.pi/4,[0,1,1]),(3*sp.pi/4,[2*sp.sqrt(2),-3,-1])]:
            c,s = sp.cos(theta),sp.sin(theta)
            self.assertEqual(M([[1,s,-c],[c,-1,1],[s,1,-1]])*M(v),zeros(3,1))
        a = M([[0,1],[-1,0]])
        self.assertEqual(a.T*a.inv(),-eye(2))
        self.assertEqual(a**2,(a.T)**2)
        self.assertIn('=-I_2',str(self.notes[mcq[10]['id']]))
        a,b = M([[2,-1,1],[-1,2,-1],[1,-1,2]]),M([[3,1,-1],[1,3,1],[-1,1,3]])
        self.assertEqual(a*b,4*eye(3))
        product=self.notes[mcq[23]['id']][1][-1]['math']
        self.assertEqual(matrices(product[0]),[a,b])
        self.assertEqual(matrices(product[1]),[4*eye(3)])
        self.assertEqual(matrices(product[2]),[4*eye(3)])

    def test_examples_matrices(self):
        def given(n):
            row = self.example(n)['prompt'][0]
            self.assertEqual(matrices(row['en']),matrices(row['ta']))
            return matrices(row['en'])
        def answer(n):
            return matrices(self.example(n)['answer']['math'][0])[0]
        a, = given(1)
        self.assertEqual(a*a.adjugate(),zeros(3))
        self.assertEqual(a.adjugate()*a,zeros(3))
        a, = given(2)
        self.assertEqual(a*answer(2),a.det()*eye(2))
        self.assertEqual(given(3)[0].inv(),answer(3))
        m = sp.Symbol('m',integer=True,nonnegative=True)
        d = sp.Symbol('d',real=True,nonzero=True)
        self.assertTrue((d**((2*m+1)-1)).is_positive)
        for sign in [-1,1]:
            self.assertEqual((sign*answer(5)).adjugate(),given(5)[0])
            self.assertEqual((sign*answer(6)/3).inv().adjugate(),given(6)[0])
        # Transposition exchanges deleted row and column, preserving their sign.
        a = M(3,3,sp.symbols('a:9'))
        self.assertEqual(a.adjugate().T,a.T.adjugate())
        a, = given(8)
        self.assertEqual(a.T.inv(),answer(8)/5)
        a,b = given(9)
        self.assertEqual((a*b).inv(),b.inv()*a.inv())
        self.assertEqual((a*b).inv(),answer(9)/6)
        a, = given(10)
        self.assertEqual(a**2-9*a+14*eye(2),zeros(2))
        self.assertEqual(a.inv(),answer(10)/14)
        x = sp.Symbol('x',real=True)
        a = M([[sp.cos(x),-sp.sin(x)],[sp.sin(x),sp.cos(x)]])
        for prod in (a*a.T,a.T*a):
            self.assertEqual(prod.applyfunc(sp.trigsimp),eye(2))
        a, = given(12)
        self.assertEqual(sp.solve(list(a*a.T-49*eye(3)),sp.symbols('a b c'),dict=True),
                         [dict(zip(sp.symbols('a b c'),(2,-3,6)))])
        self.assertEqual(answer(12)**2,49*eye(3))
        for n,ranks in [(13,[2]),(14,[3]),(15,[2,2]),(16,[3,2,2]),(17,[2]),(18,[3])]:
            self.assertEqual([a.rank() for a in given(n)],ranks)
        self.assertEqual(given(19)[0].det(),15)
        self.assertEqual(given(20)[0].inv(),answer(20)/5)
        self.assertEqual(given(21)[0].inv(),answer(21))

    def test_examples_systems(self):
        t,s = sp.symbols('t s')
        for n,a,x in [
            (22,[[5,2,3],[3,2,5]],[-1,4]),
            (23,[[2,3,3,5],[1,-2,1,-4],[3,-1,-2,3]],[1,2,-1]),
            (24,[[1,-1,1,4],[1,-2,-2,9],[2,1,3,1]],[3,-2,-1]),
            (25,[[1,-1,0,3],[2,3,4,17],[0,1,2,7]],[2,-1,4]),
            (26,[[100,10,1,8],[400,20,1,16],[1600,40,1,22]],[Q(-1,60),Q(13,10),Q(-10,3)]),
            (27,[[4,3,6,25],[1,5,7,13],[2,9,1,1]],[4,-1,2]),
            (28,[[9,3,1,64],[36,6,1,133],[81,9,1,208]],[Q(1,3),20,1]),
            (29,[[1,2,-1,3],[3,-1,2,1],[1,-2,3,3],[1,-1,1,-1]],[-1,4,4]),
            (30,[[4,-2,6,8],[1,1,-3,-1],[15,-3,9,21]],[1,3*t-2,t]),
            (31,[[1,-1,1,-9],[2,-2,2,-18],[3,-3,3,-27]],[-9+s-t,s,t]),
            (35,[[1,2,3,0],[3,4,4,0],[7,10,12,0]],[0,0,0]),
            (36,[[1,3,-2,0],[2,-1,4,0],[1,-11,14,0]],[-10*t/7,8*t/7,t]),
            (37,[[1,1,-2,0],[2,-3,1,0],[3,-7,10,0],[6,-9,10,0]],[0,0,0])]:
            m = M(a)
            self.assertEqual(m[:,:-1]*M(x),m[:,-1],n)
            self.assertEqual(m.rank()+len(M(x).free_symbols),len(x),n)
            if n in (26,28):
                u = 70 if n==26 else 15
                self.assertEqual(M([u*u,u,1]).dot(M(x)),6 if n==26 else 376)
        for lang in ('en','ta'):
            self.assertIn('5x+2y=3',self.example(22)['prompt'][0][lang].replace(' ',''))
            self.assertIn('x+2y+3z=0',self.example(35)['prompt'][0][lang].replace(' ',''))
        self.assertEqual(M([[1,2,3],[3,4,4],[7,10,12]]).det(),-2)
        a = M([[1,-1,1,-9],[2,-1,1,4],[3,-1,1,6],[4,-1,2,7]])
        self.assertEqual((a[:,:3].rank(),a.rank()),(3,4))
        a,b,c,k,u = sp.symbols('a b c k u')
        m = M([[1,1,1,a],[1,2,3,b],[3,5,7,c]])
        self.assertEqual(m[:,:3].rank(),2)
        self.assertEqual(m[2,:]-2*m[1,:]-m[0,:],M([[0,0,0,c-a-2*b]]))
        m = M([[1,2,1,7],[1,1,k,u],[1,3,-5,5]])
        self.assertEqual(m[:,:3].det(),7-k)
        self.assertEqual(m[2,:]+m[1,:]-2*m[0,:],M([[0,0,k-7,u-9]]))
        m = (3*k-11)*eye(3)+3*sp.ones(3)
        self.assertEqual(sp.factor(m.det()),(3*k-2)*(3*k-11)**2)
        for v,x in [(Q(2,3),[1,1,1]),(Q(11,3),[1,-1,0])]:
            self.assertEqual(m.subs(k,v)*M(x),zeros(3,1))
        self.assertEqual(M([[5,0,-1,0],[8,0,0,-2],[0,2,-2,-1]])*M([1,7,5,4]),zeros(3,1))
        p,q,r = sp.symbols('p q r')
        m = M([[p,b,c],[a,q,c],[a,b,r]])
        delta = (p-a)*(q-b)*(r-c)
        self.assertEqual(sp.cancel(m.det()/delta-p/(p-a)-q/(q-b)-r/(r-c)+2),0)


if __name__=='__main__':
    unittest.main()
