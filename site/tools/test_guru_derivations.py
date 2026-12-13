"""Recompute the Grade 9 and 10 derivations from the actual displayed operands."""
from fractions import Fraction
import json
import re
from subprocess import check_output

from sympy import Matrix, eye, symbols, cos, sin, trigsimp


def equations(grade, chapter):
    js = """
    const fs=require('fs'),vm=require('vm'),ctx={window:{}};
    vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),ctx);
    console.log(JSON.stringify(Object.values(ctx.window)[0]));
    """
    data = json.loads(check_output(['node','-e',js,
        f'site/data/textbook-exercises/g{grade}-socrates-ch{chapter}.js']))
    return {key: [x['latex'] for step in row['derivations'].values() for x in step['math']]
            for key,row in data.items() if 'derivations' in row}


def decimals():
    inputs = {'1-i': (2,7), '1-ii': (-58,11), '1-iii': (22,3), '1-iv': (327,200), '2': (1,13)}
    data = equations(9,2)
    assert len(data)==len(inputs)
    for key,(n,d) in inputs.items():
        steps = data['g9-ch2-ex2-q'+key]
        dividend, seen, digits = abs(n), set(), ''
        for line in steps[int(n<0):-1]:
            x,y,q,r = map(int,re.fullmatch(r'(\d+)=(\d+)\\cdot (\d+)\+(\d+)',line).groups())
            assert x==dividend and y==d and (q,r)==divmod(x,d)
            if digits:
                assert x//10 not in seen
                seen.add(x//10)
            digits += str(q)
            dividend = r*10
        part = digits[1:]
        value = int(digits[0]) + Fraction(int(part),10**len(part)-int(bool(dividend)))
        assert value == abs(Fraction(n,d))
        if dividend:
            assert dividend//10==abs(n)%d
            part = r'\overline{'+part+'}'
        assert steps[-1]==rf'\dfrac{{{n}}}{{{d}}}='+('-' if n<0 else '')+digits[0]+'.'+part


def matrices():
    a,b,c,d,t = symbols('a b c d t')
    def matrix(body, trig):
        names = {'a':a,'b':b,'c':cos(t) if trig else c,'d':d,'s':sin(t),'-s':-sin(t)}
        return Matrix([[names[x] if x in names else int(x) for x in row.split('&')]
                       for row in body.split(r'\\')])
    data = equations(10,3)
    assert len(data)==13
    products = {}
    transfers = 0
    for rid,lines in data.items():
        key = rid.split('-q')[-1]
        for line in lines:
            bodies = re.findall(r'\\begin{bmatrix}(.+?)\\end{bmatrix}',line)
            if len(bodies)!=2:
                continue
            left,right = [matrix(s,key in ('8','9')) for s in bodies]
            if r'\longmapsto' in line:
                assert left.T==right
                transfers += 1
            elif r'\end{bmatrix}\begin{bmatrix}' in line:
                label = line.split('=')[0]
                products[key,label] = left*right
    p=products
    assert transfers==3+6+2+7,transfers
    assert p['4','AB']==Matrix([[12,19],[10,3]])
    assert p['4','BA']==Matrix([[-10,-4],[24,25]])
    assert p['5','A(B+C)']==p['5','AB']+p['5','AC']==Matrix([[-1,20,19],[11,4,15]])
    assert p['6','AB']==p['6','BA']==-5*eye(2)
    assert p['7-i','A(BC)']==p['7-i','(AB)C']==Matrix([[22,20],[29,30]])
    assert p['7-ii','(A-B)C']==p['7-ii','AC']-p['7-ii','BC']==Matrix([[-4,4],[-2,-4]])
    assert (p['8','A^2']+p['8','B^2']).applyfunc(trigsimp)==eye(2)
    assert p['9','AA^T'].applyfunc(trigsimp)==eye(2)
    assert p['10','A^2']==eye(2)
    assert (p['11','A^2']-(a+d)*Matrix([[a,b],[c,d]])).expand()==(b*c-a*d)*eye(2)
    assert p['12','AB'].T==p['12','B^TA^T']==Matrix([[52,43],[30,3]])
    assert p['13','A^2']+7*eye(2)==5*Matrix([[3,1],[-1,2]])
    print('PASS 5 decimals and 13 matrix routes,',len(p),'products and',transfers,'row transfers')


if __name__=='__main__':
    decimals()
    matrices()
