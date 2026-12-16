"""December Chapter 1 review. Decode displayed operations and equation blocks."""
from copy import deepcopy
import json
import re
import unittest

import sympy as s
from build import content, HERE
from edition2025 import guru
from edition2025.ch1_equations import prepare_reader
from socrates_hydra import overlay
from test_socrates_ch1 import matrices, elementary

M = s.Matrix
k, L, U, t, u = s.symbols('k L U t u')
PREFIX = 'g12-ch1-'


def expr(tex):
    word = tex.translate(str.maketrans('ABCD','abcd')).replace(r'\lambda','L').replace(r'\mu','U').replace(' ','')
    word = re.sub(r'x_([1-4])',lambda m:'abcd'[int(m[1])-1],word)
    if not re.fullmatch(r'[0-9abcdkLUxyz()+*/-]+',word):
        raise ValueError(tex)
    word = re.sub(r'(?<=[0-9abcdkLU)])(?=[a-zLU(])','*',word)
    return s.sympify(word,rational=True)


def decode(lines, names):
    symbols = s.symbols(' '.join(names))
    polynomials = []
    for line in lines:
        left,right = line.split(r'\quad(')[0].split('=')
        polynomials.append(expr(left)-expr(right.split(r'\ne')[0]))
    a,b = s.linear_eq_to_matrix(polynomials,symbols)
    return a.row_join(b)


def work(steps):
    return [line for step in steps for line in step['math']]


def pivots(matrix):
    starts = [next((j for j,c in enumerate(row) if c!=0),matrix.cols)
              for row in matrix.tolist()]
    nonzero = [i for i in starts if i<matrix.cols]
    assert sorted(starts)==starts and sorted(set(nonzero))==nonzero, starts
    return nonzero


class TeacherReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = overlay((HERE/'web/socrates-ch6-data.js').read_text())
        rows = content()
        untouched = deepcopy([r for r in rows if r['chapter']!=1])
        prepare_reader(rows)
        assert untouched == [r for r in rows if r['chapter']!=1]
        cls.rows = {r['id'][8:]:r for r in rows if r['chapter']==1}
        cls.notes = {key[8:]:v for key,v in guru.extra_steps().items() if key.startswith(PREFIX)}
        cls.detail = json.loads((HERE/'edition2025/ch1_detail.json').read_text())
        cls.exam = {key[8:]:v for key,v in data.items() if key.startswith(PREFIX)}

    def stages(self,key):
        return [step | self.detail.get(PREFIX+key,{}).get(str(i),{})
                for i,step in enumerate(self.exam[key]['steps'],1)]

    def test_scope(self):
        others = [{'chapter':1,'id':'g10-ch1-ex1.6-q1-i'},
                  {'chapter':2,'id':'g12-ch2-ex1.6-q1-i'},
                  {'chapter':2,'id':'g12-ch1-ex1.6-q1-i'}]
        before = deepcopy(others)
        prepare_reader(others)
        self.assertEqual(others,before)
        self.assertNotIn('Read each row as an equation',str(self.notes.get('example-1.10')))
        self.assertIn('det',str(self.notes['ex1.7-q2-i']))
        self.assertEqual(len(self.rows),131)
        self.assertEqual(len(self.exam),130)

    def test_transpose(self):
        key = 'ex1.2-q2-ii'
        a = matrices(self.rows[key]['prompt'][0]['en'])[0]
        lines = work(self.stages(key))
        self.assertEqual(lines,work(self.exam[key]['steps']))
        self.assertEqual(lines,work(self.rows[key]['quick']))
        self.assertEqual(matrices(lines[0]),[a])
        self.assertEqual(lines[1],r'\rho(A)=\rho(A^T)')
        self.assertEqual(matrices(lines[2]),[a.T])
        self.assertEqual(a.T.shape,(3,4))
        state = a.T
        for op,shown in zip(lines[3:-2:2],lines[4:-2:2],strict=True):
            state = elementary(op,3)*state
            self.assertTrue(all(x.is_Integer for x in state))
            self.assertEqual(matrices(shown),[state])
        self.assertEqual(pivots(state),[0,1,2])
        self.assertEqual(a.rank(),3)
        self.assertEqual(lines[-1],r'\rho(A)=\rho(A^T)=3')
        self.assertNotIn('frac',str(lines))

    def test_compact_orthogonality(self):
        a = M([[-8,1,4],[4,4,7],[1,-8,4]])/9
        self.assertEqual(a.T*a,a*a.T)
        self.assertEqual(a.inv(),a.T)
        proofs = guru.methods()[PREFIX+'ex1.1-q5']
        self.assertEqual(len(proofs),2)
        for steps in proofs:
            original, transposed = steps[0]['math']
            self.assertTrue(original.startswith(r'A=\dfrac19'))
            self.assertTrue(transposed.startswith(r'A^T=\dfrac19'))
            self.assertEqual(matrices(original)[0]/9,a)
            self.assertEqual(matrices(transposed)[0]/9,a.T)

    def test_homogeneous_reductions(self):
        # Replay the displayed operations on independent coefficient matrices.
        p,q,r,a,b,c,h = s.symbols('p q r a b c s')
        P,Q,R = p-a,q-b,r-c
        D = P*b+p*Q
        K = P*Q*c+R*D
        X,Y,Z = s.symbols('X Y Z')
        symbols = dict(zip('pqrabcsPQRDKudLXYZ',
                           [p,q,r,a,b,c,h,P,Q,R,D,K,3*L-11,1+c*h,L,X,Y,Z],strict=True))

        def parse(text):
            text = text.replace(r'\lambda','L').replace('^','**')
            for i,name in enumerate('XYZ',1):
                text = text.replace(f'R_{i}',name)
            self.assertRegex(text,r'^[pqrabcsPQRDKudLXYZ0-9()+*-]+$')
            text = re.sub(r'(?<=[a-zA-Z0-9)])(?=[a-zA-Z(])','*',text)
            return s.sympify(text,locals=symbols)

        def shown(line):
            body = line.split('{rrr|r}')[1].split(r'\end')[0]
            return M([[parse(x) for x in row.split('&')] for row in body.split(r'\\')])

        lam = M([[1,1,3],[4,3,L],[2,1,2]])
        trig = M([[1,h,-c],[c,-1,1],[h,1,-1]])
        sym = s.ones(3)*3+(3*L-11)*s.eye(3)
        originals = {
            'ex1.7-q1-i': M([[3,2,7],[4,-3,-2],[5,9,23]]),
            'ex1.7-q1-ii': M([[2,3,-1],[1,-1,-2],[3,1,3]]),
            'ex1.7-q2-i': lam, 'ex1.7-q2-ii': lam,
            'example-1.38': sym, 'example-1.40': M([[p,b,c],[a,q,c],[a,b,r]]),
            'ex1.8-q22': trig,
        }
        self.assertEqual({k for k,v in self.rows.items() if 'echelonMethod' in v}, set(originals))
        for key,original in originals.items():
            method = self.rows[key]['echelonMethod']
            self.assertNotIn('vmatrix',str(method))
            self.assertNotIn(r'\det',str(method))
            state = original.row_join(s.zeros(3,1))
            self.assertEqual(shown(method['steps'][0]['math'][-1]),state)
            for step in method['steps'][1:]:
                if 'begin{array}' not in step['math'][-1]:
                    continue
                ops, result = step['math']
                for op in ops.replace(r'\begin{aligned}','').replace(r'\end{aligned}','').split(r'\\'):
                    if r'\leftrightarrow' in op:
                        state.row_swap(int(op[2])-1,int(op[-1])-1)
                        continue
                    target,formula = op.split(r'\to ')
                    index = int(target[-1])-1
                    change = s.eye(3)
                    change[index,:] = M([parse(formula)]).jacobian([X,Y,Z])
                    # P and Q are nonzero by hypothesis. 1+cs >= 1/2.
                    self.assertIn(change.det(),(1,3,P,Q,1+c*h))
                    state = change*state
                difference = (state-shown(result)).applyfunc(
                    lambda v:s.rem(v,h**2+c**2-1,h).expand())
                self.assertEqual(difference,s.zeros(3,4),(key,ops))
                state = shown(result)
            self.assertTrue(all(s.expand(state[i,j])==0 for i in range(3) for j in range(i)))
        self.assertEqual(originals['ex1.7-q1-i'].nullspace(),[M([-1,-2,1])])
        self.assertEqual(originals['ex1.7-q1-ii'].rank(),3)
        self.assertEqual(lam.subs(L,8).nullspace(),[M([1,-4,1])])
        self.assertEqual(lam.det(),L-8)
        self.assertEqual(self.rows['ex1.7-q2-i']['echelonMethod'],self.rows['ex1.7-q2-ii']['echelonMethod'])
        self.assertEqual(sym.subs(L,s.Rational(11,3)).rank(),1)
        self.assertEqual(sym.subs(L,s.Rational(2,3)).rank(),2)
        self.assertEqual(s.factor(sym.det()),(3*L-11)**2*(3*L-2))
        self.assertEqual(s.cancel(K/(P*Q*R)-(p/P+q/Q+r/R-2)),0)
        self.assertEqual(s.expand(originals['example-1.40'].det()-K),0)
        self.assertEqual(s.expand(trig.det()),h**2-c**2)
        for sign in (1,-1):
            self.assertEqual(trig.subs({h:s.sqrt(2)/2,c:sign*s.sqrt(2)/2}).rank(),2)

    def test_conditions(self):
        for key,name,points,at in [
            ('ex1.5-q2','f',[(-3,21),(5,61),(1,9)],1),
            ('ex1.5-q4','y',[(-6,8),(-2,-12),(3,8)],0),
            ('example-1.26','y',[(10,8),(20,16),(40,22)],1),
            ('example-1.28','v',[(3,64),(6,133),(9,208)],1)]:
            first,second = self.notes[key][1]
            self.assertEqual((first['at'],first['replaceCount'],second['at']),(0,at,at))
            lines = first['math'][-9:]
            rows = M([[x*x,x,1,y] for x,y in points])
            for i,(x,y) in enumerate(points):
                self.assertEqual(lines[i*3:i*3+2],[f'{name}({x})={y}',f'a({x})^2+b({x})+c={y}'])
            self.assertEqual(lines[2::3],second['math'])
            self.assertEqual(decode(second['math'],'abc'),rows)
            if key!='example-1.26':
                self.assertEqual(matrices(' '.join(work(self.stages(key))))[0],rows)
            if name=='f':
                self.assertEqual(matrices(self.stages(key)[0]['math'][at]),[rows])
                self.assertEqual(rows[:,:3]*M([2,1,6]),rows[:,3])
                self.assertIn('f(x)=2x^2+x+6',work(self.notes[key][4]))

    def test_equations(self):
        # All new transitions, including zero rows and systems with four unknowns.
        expected = ({'example-1.'+str(n) for n in [*range(27,34),36,39]} |
                    {k for k in self.rows if k.startswith(('ex1.5-','ex1.6-q1-'))} | {'ex1.7-q3'})
        found = set()
        for key,parts in self.notes.items():
            for stage,notes in parts.items():
                for i,note in enumerate(notes):
                    if not note['en'].startswith('Read each row as an equation'):
                        continue
                    found.add(key)
                    steps = self.stages(key)
                    prior = work(steps[:stage-1])+steps[stage-1]['math'][:note['at']]
                    matrix = matrices(' '.join(prior))[-1]
                    if key in ('ex1.6-q3-i','ex1.6-q3-iii'):
                        matrix = matrix.subs(L,5)
                        if key.endswith('iii'):
                            matrix = matrix.subs(U,9)
                    names = ('abcd' if matrix.cols==5 else 'abc' if key in
                             ('ex1.5-q2','ex1.5-q4','example-1.28') else 'xyz')
                    self.assertEqual((decode(note['math'],names)-matrix).applyfunc(s.expand),
                                     s.zeros(*matrix.shape),key)
                    pivots(matrix)
                    self.assertEqual(i,0,key)
                    for after in notes[i+1:]:
                        self.assertGreaterEqual(after['at'],note['at']+note['replaceCount'])
                    if key.startswith('ex1.6-'):
                        self.assertIn(r'\rho([A\mid B])',' '.join(prior))
        self.assertEqual(found,expected)
        self.assertEqual(self.notes['ex1.6-q1-i'][4][0]['math'],['x-y+2z=2','3y=3','-7z=-7'])
        self.assertEqual(self.notes['ex1.6-q1-iii'][3][0]['math'][-1],'0=-2')
        row = self.rows['ex1.7-q1-i']
        self.assertEqual(decode(row['deep'][-1]['math'][:3],'xyz'),
                         matrices(' '.join(work(row['deep'][:-1])))[-1])

    def test_echelon_only(self):
        keys = {key for key in self.rows if key.startswith('ex1.6-')}
        self.assertEqual(len(keys),10)
        for key in sorted(keys):
            q = self.rows[key]
            methods = guru.methods().get(PREFIX+key,[])
            for method in methods:
                trace = work(method)
                self.assertTrue(any(line.startswith('R_') for line in trace))
                self.assertTrue(any(r'\rho(' in line for line in trace))
                state = decode(q['prompt'][0]['math'],'xyz')
                for i,line in enumerate(trace):
                    if line.startswith('R_'):
                        state = elementary(line,3)*state
                        self.assertEqual(matrices(trace[i+1]),[state])
                pivots(state)
            captions = str([q,self.exam[key],self.notes.get(key),methods]).lower()
            self.assertNotRegex(captions,r'det|minor|inverse|vmatrix|அணிக்கோவை|நேர்மாற்று')
            lines = work(self.stages(key))
            self.assertEqual(lines,work(q['quick']))
            self.assertEqual(lines,work(self.exam[key]['steps']))
            state = decode(q['prompt'][0]['math'],'xyz')
            original = state
            special = {'2-i':{k:1},'2-iii':{k:-2},'3-i':{L:5},'3-iii':{L:5,U:9}}.get(q['key'],{})
            seen = 0
            pending = False
            for line in lines:
                if line in ('k=1','k=-2'):
                    state = state.subs(special)
                if line.startswith('R_'):
                    self.assertFalse(pending)
                    state = elementary(line,3)*state
                    pending = True
                if 'array' in line:
                    self.assertIn('{rrr|r}',line)
                    self.assertEqual((matrices(line)[0]-state).applyfunc(s.expand),s.zeros(3,4),key)
                    seen += 1
                    pending = False
            self.assertFalse(pending)
            self.assertGreaterEqual(seen,3)
            state = state.subs(special)
            p = pivots(state)
            a,b = sum(j<3 for j in p),len(p)
            src = original.subs(special)
            self.assertEqual((a,b),(src[:,:3].rank(),src.rank()),key)
            expected = (rf'\rho(A)=\rho([A\mid B])={a}'+('<3' if a<3 else '') if a==b
                        else rf'\rho(A)={a},\quad\rho([A\mid B])={b}')
            self.assertIn(expected,lines)
            if a!=b:
                self.assertEqual(p[-1],3)
                self.assertFalse(any('parameter to each' in note['en'] for note in self.notes.get(key,{}).get(3,[])))
            if key.startswith('ex1.6-q2'):
                last = matrices(self.stages(key)[1]['math'][1])[0]
                self.assertEqual(s.solve(last[1,1]*last[2,2],k),[-2,1])
                self.assertEqual(s.expand(last[2,2]+(k-1)*(k+2)),0)

    def test_classification(self):
        for key,q in self.rows.items():
            if 'rankCases' not in q:
                continue
            cases = q['rankCases']
            homogeneous = key.startswith('ex1.7-')
            column = 'O' if homogeneous else 'B'
            expected = [(3,3),(2,2)] if homogeneous else [
                (1 if key.startswith('ex1.6-q2') else 2,2 if key.startswith('ex1.6-q2') else 3),(3,3),(2,2)]
            for case,(a,b) in zip(cases,expected,strict=True):
                self.assertEqual(case['math'][-2],rf'\rho(A)={a},\quad\rho([A\mid {column}])={b}')
                self.assertIn('no solution' if a!=b else 'unique' if a==3 else 'infinitely many',case['en'])
                self.assertRegex(case['ta'],'[஀-௿]')
            if key.startswith('ex1.6-q3') or key=='example-1.34':
                threshold = 5 if key.startswith('ex') and 'q3' in key else 7
                self.assertEqual(cases[1]['math'][0],rf'\lambda\ne{threshold},\quad\mu\in\mathbb R')
            self.assertNotRegex(str(self.notes.get(key)), 'Read each row as an equation|free parameter')
        for key in ('example-1.35','example-1.37','ex1.7-q1-ii'):
            self.assertIn(r'\rho(A)=\rho([A\mid O])=3=n',work(self.notes[key][2]))
            self.assertNotIn('Substitute',str(self.notes[key][2]))

    def test_last_pivot_factorisation(self):
        for part in ('i','ii','iii'):
            key = 'ex1.6-q2-'+part
            pivot = matrices(self.stages(key)[1]['math'][1])[0][2,2]
            split,check = self.notes[key][2]
            self.assertEqual((split['at'],split['replaceCount'],check['at']),(2,2,4))
            self.assertEqual(split['math'][:3],['2-k-k^2=2-2k+k-k^2','=2(1-k)+k(1-k)','=(1-k)(2+k)'])
            for line in split['math']+check['math'][:2]:
                for term in line.split('='):
                    if term:
                        self.assertEqual(s.expand(expr(term.replace('^','**'))-pivot),0)
            self.assertEqual(check['math'][2],'(1-k)(k+2)=0')
            self.assertEqual(s.solve(pivot,k),[-2,1])
            self.assertEqual(check['math'][-1],r'k=1\quad\lor\quad k=-2')

    def test_atom_conservation(self):
        for key,counts,solution,totals in [
            ('ex1.7-q3',[[2,0,0,-1],[6,0,-2,0],[0,2,-1,-2]],[2,7,6,4],[4,12,14]),
            ('example-1.39',[[5,0,-1,0],[8,0,0,-2],[0,2,-2,-1]],[1,7,5,4],[5,8,14])]:
            start,*elements,combined = self.notes[key][1]
            self.assertEqual(start['replaceCount'],len(self.stages(key)[0]['math']))
            self.assertIn(r'\longrightarrow',start['math'][0])
            self.assertEqual([b['en'] for b in elements],['Carbon','Hydrogen','Oxygen'])
            raw,simple = zip(*(b['math'] for b in elements),strict=True)
            for line,row in zip(raw,counts,strict=True):
                self.assertEqual(line.count('0'),row.count(0))
            for lines in (raw,simple):
                self.assertEqual(decode(lines,'abcd'),M(counts).row_join(s.zeros(3,1)))
            self.assertEqual(combined['math'][:3],list(simple))
            system = combined['math'][3:]
            if key=='example-1.39':
                self.assertEqual(system[1:3],['8x_1-2x_4=0',r'\xrightarrow{\div 2}\ 4x_1-x_4=0'])
                system = [system[0],'4x_1-x_4=0',system[-1]]
            augmented = matrices(self.stages(key)[1]['math'][0])[0]
            self.assertEqual(decode(system,'abcd'),augmented)
            self.assertEqual(augmented.rank(),3)
            self.assertEqual(augmented[:,:4]*M(solution),s.zeros(3,1))
            self.assertEqual(s.gcd_list(solution),1)
            self.assertEqual(M(counts)[:,:2]*M(solution[:2]),M(totals))
            self.assertEqual(-M(counts)[:,2:]*M(solution[2:]),M(totals))

    def test_matrix_polynomial(self):
        key = 'example-1.10'
        a = matrices(self.rows[key]['prompt'][0]['en'])[0]
        product,relation = self.notes[key][1]
        self.assertEqual(matrices(product['math'][-1]),[a*a])
        symbolic,substitution,expanded = relation['math']
        self.assertEqual(symbolic,'A^2+xA+yI_2=O_2')
        self.assertEqual(matrices(substitution),[a*a,a,s.eye(2),s.zeros(2)])
        x,y = s.symbols('x y')
        entries = a*a+x*a+y*s.eye(2)
        left,right = expanded.split('=')
        rows = left.removeprefix(r'\begin{bmatrix}').removesuffix(r'\end{bmatrix}').split(r'\\')
        self.assertEqual(M([[expr(cell) for cell in row.split('&')] for row in rows]),entries)
        self.assertEqual(matrices(right),[s.zeros(2)])
        conditions = self.notes[key][2][0]['math']
        self.assertEqual([expr(line.split('=')[0]) for line in conditions],list(entries))
        self.assertTrue(all(line.endswith('=0') for line in conditions))
        self.assertEqual(s.solve(list(entries),(x,y)),{x:-9,y:14})
        self.assertEqual(a.det(),14)
        self.assertEqual((9*s.eye(2)-a)/14,a.inv())

    def test_witnesses(self):
        z=(U-9)/(L-5)
        witnesses = {
            'ex1.6-q2-ii':[1/(k-1)]*3, 'ex1.6-q2-iii':[t,-(1+t)/2,t],
            'ex1.6-q3-ii':[2*z-s.Rational(1,5),s.Rational(47,15)-3*z,z],
            'ex1.6-q3-iii':[2*t-s.Rational(1,5),s.Rational(47,15)-3*t,t],
            'example-1.27':[4,-1,2], 'example-1.28':[s.Rational(1,3),20,1],
            'example-1.29':[-1,4,4], 'example-1.30':[1,3*t-2,t],
            'example-1.31':[-9+u-t,u,t], 'example-1.35':[0,0,0],
            'example-1.36':[-10*t/7,8*t/7,t], 'example-1.37':[0,0,0],
            'example-1.39':[1,7,5,4]}
        for key,values in witnesses.items():
            src = matrices(' '.join(work(self.stages(key))))[0]
            if key.endswith('2-iii'):
                src = src.subs(k,-2)
            if key.endswith('3-iii'):
                src = src.subs({L:5,U:9})
            a,b = src[:,:-1],src[:,-1]
            self.assertEqual(s.simplify(a*M(values)-b),s.zeros(src.rows,1),key)
            if key.endswith('1.39'):
                self.assertEqual(s.gcd_list(values),1)
            else:
                self.assertEqual(a.cols-a.rank(),len(M(values).free_symbols & {u,t}),key)


if __name__ == '__main__':
    unittest.main()
