"""Independent exact checks for the 2025 Chapter 1 reader, including displayed answers."""
from fractions import Fraction
from itertools import combinations
import json
import random
import re
import sympy as s
from sympy import Matrix as M
from build import content, REPO
from content import matrix
from edition2025.mcq import EX18
from edition2025.systems import SYSTEMS
from trace_exact_rows import reduced_rows

records={q['id'][8:]:q for q in content() if q.get('chapter',1)==1 and q.get('kind')!='textbook-example'}
passed=set()
def row(ex,key):
    return records[f'ex1.{ex}-q{key}']
def passed_item(ex,key):
    passed.add(f'ex1.{ex}-q{key}')
def value_matrix(tex):
    match=re.findall(r'\\begin\{bmatrix\}(.*?)\\end\{bmatrix\}',tex)
    def val(v):
        v=re.sub(r'\\frac\{(-?\d+)\}\{(\d+)\}',r'(\1/\2)',v.strip())
        return s.sympify(v,rational=True)
    return [M([[val(x) for x in line.split('&')] for line in m.split(r'\\')]) for m in match]
def output(ex,key):
    return ' '.join(row(ex,key)['answer']['math'])
def en(ex,key):
    return row(ex,key)['answer']['en']

def check_legacy():
    adj=lambda a:a.adjugate()
    for ex,method in [(1,1),(1,2),(2,1),(2,2),(2,3)]:
        for q in records.values():
            key=q['key']
            if q['exercise']!=f'1.{ex}' or not key.startswith(str(method)+'-'):continue
            a=value_matrix(q['prompt'][0]['en'])[0]
            if ex==1 and key=='1-iii':a/=3
            result=output(ex,key)
            if ex==2 and method<3:
                assert a.rank()==int(re.search(r'= (\d+)',result)[1])
            else:
                expected=adj(a) if (ex,method)==(1,1) else a.inv()
                assert expected==value_matrix(result)[0]
            passed_item(ex,key)
    x=s.symbols('x',real=True);c,sn=s.cos(x),s.sin(x)
    a=M([[c,0,sn],[0,1,0],[-sn,0,c]])
    assert s.simplify(a*a.subs(x,-x))==s.eye(3) and 'F(-' in output(1,3)
    a=M([[5,3],[-1,-2]])
    assert a**2-3*a-7*s.eye(2)==s.zeros(2) and value_matrix(output(1,4))[0]==a.inv()
    a=M([[-8,1,4],[4,4,7],[1,-8,4]])/9
    assert a.T==a.inv()==value_matrix(output(1,5))[0]/9
    a=M([[8,-4],[-5,3]])
    assert a*adj(a)==adj(a)*a==4*s.eye(2) and '4I' in output(1,6)
    a,b=M([[3,2],[7,5]]),M([[-1,-3],[5,2]])
    assert (a*b).inv()==b.inv()*a.inv()==value_matrix(output(1,7))[0]
    for key,given in [(8,[[2,-4,2],[-3,12,-7],[-2,0,2]]),(9,[[0,-2,0],[6,2,-6],[-3,0,6]])]:
        candidate=value_matrix(output(1,key))[0];assert r'\pm' in output(1,key)
        for sign in [-1,1]:
            a=sign*candidate if key==8 else (sign*candidate).inv()
            assert adj(a)==M(given)
    assert adj(M([[1,0,1],[0,2,0],[-1,0,1]]))==value_matrix(output(1,10))[0]
    a=M([[1,s.tan(x)],[-s.tan(x),1]])
    rot=M([[s.cos(2*x),-s.sin(2*x)],[s.sin(2*x),s.cos(2*x)]])
    assert s.trigsimp(a.T*a.inv()-rot)==s.zeros(2) and r'\sin 2x' in output(1,11)
    assert value_matrix(output(1,12))[0]*M([[5,3],[-1,-2]])==M([[14,7],[7,7]])
    assert M([[1,-1],[2,0]])*value_matrix(output(1,13))[0]*M([[3,-2],[1,1]])==M([[1,1],[2,2]])
    a=s.ones(3)-s.eye(3)
    assert a.inv()==(a**2-3*s.eye(3))/2==value_matrix(output(1,14))[0]
    plain=M([[2,-3],[20,4]])*M([[-1,-1],[2,1]]).inv()
    assert ''.join(chr(64+int(i)) for i in plain)==en(1,15)
    for i in range(3,16):passed_item(1,i)
    systems=[
      ([[2,5],[1,2]],[-2,-3]),([[2,-1],[3,2]],[8,-2]),
      ([[2,3,-1],[1,1,1],[3,-1,-1]],[9,9,-1]),
      ([[1,1,1],[6,-4,5],[5,2,2]],[2,31,13]),
      ([[1,1,2],[3,2,1],[2,1,3]],[1,7,2]),
      ([[1,3],[1,9]],[19800,23400]),([[4,4],[2,5]],[s.Rational(1,3),s.Rational(1,4)]),
      ([[2,-4,5],[3,1,-2],[-1,3,1]],[15000,1000,4000])]
    for key,(a,b) in zip(['1-i','1-ii','1-iii','1-iv','2','3','4','5'],systems):
        ans=M(a).inv()*M(b);assert M(a)*ans==M(b)
        if key.startswith('1-') or key=='2':
            vals=re.findall(r'[xyz] = (-?\d+)',output(3,key));assert list(ans)==list(map(int,vals))
            if key=='2':
                other=M([[-5,1,3],[7,1,-5],[1,-1,1]])
                assert other*M(a)==M(a)*other==4*s.eye(3)
        else:
            shown=[int(x.replace(',','')) for x in re.findall(r'\d[\d,]*',en(3,key))]
            assert list(ans if key!='4' else [1/x for x in ans])==shown
        passed_item(3,key)
    cr=json.loads((REPO/'docs/trace/candidates/g12-ex1-4-models.json').read_text())['models']
    rat=lambda v:s.Rational(v['n'],v['d']) if isinstance(v,dict) else s.Integer(v)
    for m in cr:
        mod=m['model'];a=M([[rat(v) for v in r] for r in mod['A']]);b=M([rat(r[0]) for r in mod['B']])
        vec=a.LUsolve(b);assert a*vec==b
        actual=[1/v if spec['transform']=='reciprocal' else v for spec,v in zip(mod['variables'],vec)]
        assert actual==[rat(v) for v in m['expectedValues']]
        key=m['id'].split('-q')[1];rendered=row(4,key)
        assert rendered['answer']['math'] or rendered['answer']['en']==m['answer']
        if key=='5':assert vec.dot(M([3,6,6]))==330 and 350-330==20
        passed_item(4,key)
    print('PASS 46 legacy/TRACE items: inverses, adjoints, ranks, systems, reciprocals and application units.')

def replay(rows, certificate=None):
    current=M(rows)
    final,ops=reduced_rows(rows) if certificate is None else certificate
    for kind,d,src,k,state in ops:
        e=s.eye(current.rows)
        if kind=='swap':e.row_swap(d,src)
        elif kind=='scale':
            assert k!=0;e[d,d]=s.Rational(k)
        else:
            assert kind=='add' and src!=d
            e[d,src]=s.Rational(k)
        assert e.det()!=0
        current=e*current
        assert current==M(state)
    assert current==M(final)==M(rows).rref()[0]
    return len(ops)

def check_displayed_steps(rows, detail):
    """Decode the actual printed operation and matrix independently of the renderer."""
    pat=r'\\left\[\\begin\{array\}\{[r|]+\}(.*?)\\end\{array\}\\right\]'
    def scalar(tex):
        tex=re.sub(r'\\frac\{(\d+)\}\{(\d+)\}',r'(\1/\2)',tex)
        return s.sympify(tex,rational=True)
    def parse(tex):
        body=re.fullmatch(pat,tex).group(1)
        return M([[scalar(x) for x in line.split('&')] for line in body.split(r'\\')])
    current=M(rows)
    assert parse(detail[0]['math'][0])==current
    performed=0
    for b in detail[1:]:
        if len(b['math'])!=2 or not re.fullmatch(pat,b['math'][1]):continue
        op,state=b['math']
        indices=[int(i)-1 for i in re.findall(r'R_\{(\d+)\}',op)]
        e=s.eye(current.rows)
        if r'\leftrightarrow' in op:e.row_swap(*indices)
        elif len(indices)==2:
            d,source=indices;assert d==source
            coeff=op.split(r'\leftarrow ')[1].split('R_')[0]
            e[d,d]=scalar(coeff)
        else:
            d,repeat,source=indices;assert d==repeat and source!=d
            coeff=re.search(r'\}([+-].*)R_\{\d+\}$',op.split(r'\leftarrow ')[1])[1]
            e[d,source]=scalar(coeff+'1' if coeff in ('+','-') else coeff)
        assert e.det()!=0
        current=e*current;assert parse(state)==current
        performed+=1
    assert current==M(rows).rref()[0]
    return performed

def check_rows():
    t,u=s.symbols('t u',real=True)
    expected={ (5,'1-i'):[-1,4,4],(5,'1-ii'):[3,1,2],(5,'2'):[2,1,6],(5,'3'):[30000,15000,20000],(5,'4'):[1,3,-10],
        (6,'1-i'):[1,1,1],(6,'1-ii'):[(7-5*t)/10,(5*t-1)/10,t],(6,'1-iii'):None,(6,'1-iv'):[(2+u-t)/2,u,t],
        (7,'1-i'):[-t,-2*t,t],(7,'1-ii'):[0,0,0],(7,'3'):[2,7,6,4]}
    # Textual formulas shown to students are separately bound to these independent witnesses.
    displayed=[r'(x,y,z)=(-1,4,4)',r'(x,y,z)=(3,1,2)',r'(a,b,c)=(2,1,6)',r'(x,y,z)=(30000,15000,20000)',r'\begin{gathered}(a,b,c)=(1,3,-10)\\y(7)=49+21-10=60\end{gathered}',
               r'(x,y,z)=(1,1,1)',r'\begin{gathered}(x,y,z)=\left(\frac{7-5t}{10},\frac{5t-1}{10},t\right)\\t\in\mathbb R\end{gathered}',r'0=1',r'\begin{gathered}(x,y,z)=\left(\frac{2+s-t}{2},s,t\right)\\s,t\in\mathbb R\end{gathered}',
               r'(x,y,z)=(-t,-2t,t),\ t\in\mathbb R',r'(x,y,z)=(0,0,0)',r'2\mathrm{C_2H_6}+7\mathrm{O_2}\longrightarrow6\mathrm{H_2O}+4\mathrm{CO_2}']
    count=0
    printed=0
    for (ex,key,rows,_),shown in zip(SYSTEMS,displayed,strict=True):
        printed+=check_displayed_steps(rows,row(ex,key)['deep'])
        assert output(ex,key)==shown
        count+=replay(rows);aug=M(rows);a=aug[:,:-1];b=aug[:,-1]
        v=expected[ex,key]
        if v is None:assert a.rank()<aug.rank()
        else:
            assert s.simplify(a*M(v)-b)==s.zeros(a.rows,1)
            if (ex,key)==(7,'3'):assert s.gcd_list(v)==1 and a.cols-a.rank()==1
            else:assert len(set().union(*(s.sympify(x).free_symbols for x in v)))==a.cols-a.rank()
        passed_item(ex,key)
    rng=random.Random(121106)
    extra=[[[0,1,2],[2,1,3]],[[0,0,1],[0,0,0]],[[0,0],[0,0]],[[Fraction(1,3),Fraction(-2,7)]]]
    for _ in range(160):
        nr,nc=rng.randint(1,4),rng.randint(1,5)
        extra.append([[rng.randint(-4,4) for _ in range(nc)] for _ in range(nr)])
    for augmented in extra:count+=replay(augmented)
    try:reduced_rows([[],[1]])
    except ValueError:pass
    else:raise AssertionError('Ragged matrix accepted')
    witness=[[0,2,4],[1,-1,0]]
    final,ops=reduced_rows(witness)
    for defect in ('zero scale','wrong sign','incorrect row state','wrong pivot'):
        damaged=list(ops)
        pos=next(i for i,step in enumerate(damaged) if step[0]=='scale')
        kind,d,src,k,state=damaged[pos]
        state=[r[:] for r in state]
        if defect=='zero scale':k=0
        if defect=='wrong sign':k=-k
        if defect=='incorrect row state':state[d][0]+=1
        if defect=='wrong pivot':d=1-d
        damaged[pos]=(kind,d,src,k,state)
        try:replay(witness,(final,damaged))
        except AssertionError:pass
        else:raise AssertionError(f'Accepted {defect}')
    print(f'PASS {printed} rendered operations and their printed matrices decoded independently.')
    print('PASS four corrupted certificates rejected: zero scaling, wrong sign, incorrect intermediate state and wrong pivot.')
    print(f'PASS 12 textbook systems and {len(extra)} adversarial/seeded matrices; {count} intermediate transformations replayed independently.')

def check_parameters():
    k,l,u=s.symbols('k lambda mu',real=True)
    a=M([[k,-2,1],[1,-2*k,1],[1,-2,k]]);b=M([1,-2,1])
    assert s.factor(a.det())==-2*(k-1)**2*(k+2)
    for val,ranks in [(1,(1,2)),(-2,(2,2))]:
        aa=a.subs(k,val);assert (aa.rank(),aa.row_join(b).rank())==ranks
    a=M([[2,3,5],[7,3,-5],[2,3,l]]);b=M([9,8,u])
    assert s.expand(a.det()+15*(l-5))==0 and a[:2,:2].det()==-15
    assert a.subs(l,5).rank()==2
    aug=a.row_join(b);assert aug[2,:]-aug[0,:]==M([[0,0,l-5,u-9]])
    assert aug.subs({l:5,u:9}).rank()==2
    assert s.expand(aug[:,[0,1,3]].det()+15*(u-9))==0
    a=M([[1,1,3],[4,3,l],[2,1,2]]);assert a.det()==l-8 and a[:2,:2].det()==-1
    assert a.subs(l,8).nullspace()==[M([1,-4,1])]
    cases=[(6,'2',[r'k=1',r'k\notin\{1,-2\}',r'k=-2']),(6,'3',[r'\lambda=5,\ \mu\ne9',r'\lambda\ne5,\ \mu\in\mathbb R',r'\lambda=5,\ \mu=9']),(7,'2',[r'\lambda\ne8',r'\lambda=8'])]
    for ex,q,answers in cases:
        for part,expected in zip(['i','ii','iii'],answers):
            key=q+'-'+part;assert output(ex,key)==expected;passed_item(ex,key)
    print('PASS 8 parameter outcomes; polynomial factors, exceptional ranks, constant minors and null spaces.')

def check_mcq():
    k,l,u,z=s.symbols('k l u z',real=True)
    a,b,c,d=s.symbols('a b c d',real=True);A=M([[a,b],[c,d]]);D=A.det()
    adj=lambda a:a.adjugate()
    def option(n,expected):
        opts=row(8,str(n))['options'];found=[i+1 for i,o in enumerate(opts) if o['math']==[expected]]
        assert found==row(8,str(n))['correct'] and len(found)==1,(n,expected,found);passed_item(8,n)
    def option_mat(n,expected):
        opts=row(8,str(n))['options'];found=[i+1 for i,o in enumerate(opts) if value_matrix(o['math'][0])[0]==expected]
        assert found==row(8,str(n))['correct'];passed_item(8,n)
    option(1,str([n for n in (3,4,2,5) if (n-1)**2==9][0]))
    for order in (2,3,4,5):
        identity=s.eye(order)
        assert adj(adj(identity)).det()==identity.det()**9
    for key,source in EX18['questions'].items():
        assert row(8,key)['prompt']==source['prompt']
        assert row(8,key)['pages']=={'en':source['enPage'],'ta':source['taPage']}
        assert row(8,key)['options']==source['options']
        assert row(8,key).get('assessmentHold')==source.get('assessmentHold')
        assert source['printedChoice']['en']==source['printedChoice']['ta']
    assert len(EX18['questions'])==25
    assert row(8,'1')['assessmentHold']==['en','ta']
    # Invertible A commuting with its transpose implies (A^-1 A^T)(A(A^T)^-1)=I.
    P=s.MatrixSymbol('P',3,3);assert s.simplify(P**-1*P*P.T*(P.T)**-1)==s.Identity(3);option(2,'I_3')
    A3=M([[3,5],[1,2]]);assert adj(adj(A3)).det()/(3*A3).det()==s.Rational(1,9);option(3,r'\frac19')
    option_mat(4,6*M([[1,-2],[1,4]]).inv())
    A5=M([[7,3],[4,2]]);assert (9*s.eye(2)-A5)*A5==2*s.eye(2);option(5,r'2A^{-1}')
    option(6,str(adj(M([[2,0],[1,5]])*M([[1,4],[2,0]])).det()))
    option(7,str(s.solve(M([[1,z,0],[1,3,0],[2,4,-2]]).det()-4**2,z)[0]))
    option(8,str(M([[3,1,-1],[2,-2,0],[1,2,-1]]).inv()[1,2]))
    aa,bb=M([[1,1],[0,1]]),M([[1,0],[1,1]])
    assert adj(aa*bb)!=adj(aa)*adj(bb) and adj(aa*bb)==adj(bb)*adj(aa)
    option(9,r'\operatorname{adj}(AB)=(\operatorname{adj} A)(\operatorname{adj} B)')
    option_mat(10,M([[12,-17],[-19,27]])*M([[1,-1],[-2,3]]).inv())
    # Entrywise multiplication of the symmetry difference derives the claimed matrix identity.
    E=A.T*A.inv();assert s.simplify(A.T*(E-E.T)*A-((A.T)**2-A**2))==s.zeros(2)
    option(11,r'(A^T)^2');option_mat(12,M([[5,3],[-2,-1]]).T)
    a13=M([[s.Rational(3,5),s.Rational(4,5)],[z,s.Rational(3,5)]])
    assert s.solve((a13*a13.T-s.eye(2))[0,1],z)==[-s.Rational(4,5)];option(13,r'-\frac45')
    a14=M([[1,z],[-z,1]]);assert s.simplify(a14*a14.T/(1+z**2))==s.eye(2)
    assert s.trigsimp(1/(1+s.tan(z/2)**2)-s.cos(z/2)**2)==0;option(14,r'\cos^2(\theta/2)A^T')
    option(15,str(s.trigsimp(M([[s.cos(z),s.sin(z)],[-s.sin(z),s.cos(z)]]).det())))
    sq=M([[2,3],[5,-2]])**2;assert sq==sq[0,0]*s.eye(2);option(16,str(sq[0,0]))
    option_mat(17,M([[1,-2],[-3,1]])*M([[2,3],[4,-1]]))
    option(18,str(M([[1,2,3,4],[2,4,6,8],[-1,-2,-3,-4]]).rank()))
    m,n=s.symbols('m n');assert s.simplify(A*M([(m*d-b*n)/D,(a*n-m*c)/D])-M([m,n]))==s.zeros(2,1)
    option(19,r'e^{(\Delta_1/\Delta_3)},e^{(\Delta_2/\Delta_3)}')
    assert adj(M([[a,b],[b,c]])).is_symmetric() and adj(s.diag(a,b)).is_diagonal()
    assert adj(2*s.eye(2))!=4*s.eye(2) and s.simplify(A*adj(A)-D*s.eye(2))==s.zeros(2)
    assert row(8,'20')['options'][3]['en']=='(i), (ii) and (iv)' and row(8,'20')['correct']==[4];passed_item(8,20)
    assert aa.rank()==aa.row_join(M([0,0])).rank()==2 and s.zeros(2).rank()==0
    assert row(8,'21')['options'][1]['en']=='consistent' and row(8,'21')['correct']==[2];passed_item(8,21)
    assert en(8,22)=='Options 2 and 4' and row(8,22)['answer']['ta']=='விடைகள் 2 மற்றும் 4'
    ss,cc=s.sin(z),s.cos(z)
    det=M([[1,ss,-cc],[cc,-1,1],[ss,1,-1]]).det()
    assert s.trigsimp(det+s.cos(2*z))==0
    options=[2*s.pi/3,3*s.pi/4,5*s.pi/6,s.pi/4]
    assert [i+1 for i,v in enumerate(options) if s.simplify(det.subs(z,v))==0]==row(8,'22')['correct']==[2,4]
    assert s.solveset(s.cos(2*z),z,domain=s.Interval(0,s.pi))==s.FiniteSet(s.pi/4,3*s.pi/4);passed_item(8,22)
    aug=M([[1,2,7,3],[0,1,4,6],[0,0,l-7,u+5]])
    assert aug[:,:3].det()==l-7 and aug[:,[0,1,3]].det()==u+5
    option(23,r'\lambda=7,\ \mu=-5')
    a24=M([[2,-1,1],[-1,2,-1],[1,-1,2]]);option(24,str((4*a24.inv())[1,2]))
    a25=M([[3,-3,4],[2,-3,4],[0,-1,1]]);option_mat(25,adj(adj(a25)))
    print('PASS 25 MCQ answer selections; Q22 includes both and only the two exact roots in the specified interval.')

if __name__=='__main__':
    check_legacy();check_rows();check_parameters();check_mcq()
    assert passed==set(records),(set(records)-passed,passed-set(records))
    print('PASS 91/91 canonical answer checks. Symbolic/reference calculations and exact displayed-choice checks have distinct scopes.')
