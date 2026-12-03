"""Verify the first-order linear solutions by symbolic substitution."""
import sympy as s

from edition2025.ch10_ex10_7 import SOURCE, records


def verify():
    x,y,a,C=s.symbols('x y a C',real=True)
    t=s.Symbol('t',positive=True)
    for solution,M,N,Q in [
        (s.sin(x)+C*s.cos(x),s.cos(x),s.sin(x),1),
        ((s.asin(x)+C)/s.sqrt(1-x*x),1-x*x,-x,1),
        ((C-s.log(x+s.sqrt(x*x-1)))/s.sqrt(x*x-1),1-x*x,-x,1),
        ((-x*s.cos(x)+s.sin(x)+C)/x,1,1/x,s.sin(x)),
        ((x*s.sqrt(x*x+4)/2+2*s.log(x+s.sqrt(x*x+4))+C)/(x*x+1),x*x+1,2*x,s.sqrt(x*x+4)),
        ((C-s.cos(x))/(x*s.sin(x)),x*s.sin(x),x*s.cos(x)+s.sin(x),s.sin(x)),
        (s.exp(s.asin(x))/2+C*s.exp(-s.asin(x)),s.sqrt(1-x*x),1,s.exp(s.asin(x))),
        ((1-s.sqrt(x))/(1+s.sqrt(x))*(x+s.Rational(2,3)*x**s.Rational(3,2)+C),1,1/((1-x)*s.sqrt(x)),1-s.sqrt(x)),
        ((C-s.cos(2*x)/2)/s.log(x),1,1/(x*s.log(x)),s.sin(2*x)/s.log(x)),
        ((x+a)**4/2+C*(x+a)**2,x+a,-2,(x+a)**4),
        ((x/2-s.sin(2*x)/4+C)/(1+x**3),1+x**3,3*x*x,s.sin(x)**2),
        (x*s.log(x)/2-x/4+C/x,x,1,x*s.log(x)),
        (x*x*s.log(x)/4-x*x/16+C/(x*x),x,2,x*x*s.log(x)),
        (1/(2*x)+3/(2*x**3),1,3/x,1/(x*x)),
    ]:
        remainder=M*s.diff(solution,x)+N*solution-Q
        assert s.trigsimp(s.simplify(remainder))==0,solution
    left=(C-s.log(-x-s.sqrt(x*x-1)))/s.sqrt(x*x-1)
    assert s.simplify((1-x*x)*s.diff(left,x)-x*left-1)==0
    for endpoint, direction in ((-1,'+'),(1,'-')):
        regular_numerator=s.asin(x)-s.asin(endpoint)
        assert s.limit(regular_numerator/s.sqrt(1-x*x),x,endpoint,dir=direction)==-endpoint
    assert s.limit((1-s.cos(x))/(x*s.sin(x)),x,0)==s.Rational(1,2)
    assert s.limit((-1-s.cos(x))/(x*s.sin(x)),x,s.pi)==0
    for endpoint in (-1,1):
        constant=s.Integer(endpoint)
        assert (y-s.exp(s.asin(constant)))*s.diff(constant,y)+s.sqrt(1-constant**2)==0
    shifted=(x+a)**4/2+C*(x+a)**2
    assert shifted.subs(x,-a)==s.diff(shifted,x).subs(x,-a)==0
    H=x*y*y-2*y**5
    assert s.diff(H,x)==y*y and s.expand(s.diff(H,y)-y*(2*x-10*y**3))==0
    H=x*y+s.atan(y)
    assert s.expand((1+y*y)*s.diff(H,x))==y+y**3
    assert s.simplify((1+y*y)*s.diff(H,y))==1+x*(1+y*y)
    assert (1/(2*t)+3/(2*t**3)).subs(t,1)==2
    rows=records()
    assert len(rows)==15 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    assert all(r['pages']=={'en':169,'ta':179} and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    answer=next(row['answer'] for row in rows if row['key']=='7')
    assert answer['math'][-1]==r'x(y)\equiv1\quad\text{or}\quad x(y)\equiv-1'
    print('PASS 15 bilingual linear ODE solutions, exact substitutions and initial condition.')


if __name__=='__main__':
    verify()
