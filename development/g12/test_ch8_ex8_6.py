"""Check multivariable chain rules against direct symbolic composition."""
import sympy as s

from edition2025.ch8_ex8_6 import SOURCE, records


def verify():
    x,y,z,t,p,u,v=s.symbols('x y z t p u v',real=True)
    for f, substitution, variable, expected in [
        (x*x*y+3*x*y**4,{x:s.exp(t),y:s.sin(t)},t,1),
        (6*x**3-3*x*y+2*y*y,{x:s.exp(p),y:s.cos(p)},p,15),
    ]:
        composed=f.subs(substitution)
        chain=sum(s.diff(f,k).subs(substitution)*s.diff(value,variable) for k,value in substitution.items())
        assert s.expand(s.diff(composed,variable)-chain)==0
        assert chain.subs(variable,0)==expected
    S,C,Z=s.sin(t),s.cos(t),1+s.exp(2*t)
    assert s.expand(s.diff(S*C*C*Z**3,t)-((C**3-2*S*S*C)*Z**3+6*S*C*C*Z**2*s.exp(2*t)))==0
    assert s.trigsimp(s.diff(s.exp(2*t)*(1+S*S+C*C),t))==4*s.exp(2*t)
    assert s.trigsimp(s.diff(s.exp(-2*t)*C*S,t)-s.exp(-2*t)*(s.cos(2*t)-s.sin(2*t)))==0
    A=p*t*t*s.exp(t)
    F=t*t*s.atan(A)
    point={p:1,t:1}
    assert s.diff(F,p).subs(point)==s.E/(1+s.E**2)
    assert s.diff(F,t).subs(point)==2*s.atan(s.E)+3*s.E/(1+s.E**2)
    X,Y=p*t*t,p*p*t
    F=s.exp(X)*s.sin(Y)
    assert s.expand(s.diff(F,p)-t*s.exp(X)*(t*s.sin(Y)+2*p*s.cos(Y)))==0
    assert s.expand(s.diff(F,t)-p*s.exp(X)*(2*t*s.sin(Y)+p*s.cos(Y)))==0
    assert s.expand(s.diff(F,p).subs(point)-s.E*(s.sin(1)+2*s.cos(1)))==0
    assert s.expand(s.diff(F,t).subs(point)-s.E*(2*s.sin(1)+s.cos(1)))==0
    X,Y=p*s.exp(t),p*s.exp(-t)
    F=X**3-3*X*X*Y**3
    assert s.diff(F,p)==3*p*p*s.exp(3*t)-15*p**4*s.exp(-t)
    assert s.diff(F,t)==3*p**3*s.exp(3*t)+3*p**5*s.exp(-t)
    W=(x*y+y*z+z*x).subs({x:u-v,y:u*v,z:u+v})
    assert s.expand(W)==2*u*u*v+u*u-v*v
    point={u:s.Rational(1,2),v:1}
    assert [s.diff(W,a).subs(point) for a in (u,v)]==[3,s.Rational(-3,2)]

    rows=records()
    assert len(rows)==9 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    assert all(r['pages']=={'en':84,'ta':88} and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    answers={row['key']:row['answer']['math'] for row in rows}
    assert answers['1'][0].startswith(r'\begin{aligned}u^{\prime}(t)') and answers['1'][1]==r'u^{\prime}(0)=1'
    assert answers['5'][0].startswith(r'\begin{aligned}w^{\prime}(s)') and answers['5'][1]==r'w^{\prime}(0)=15'
    assert [formula.split('=')[0] for formula in answers['7']]==['U_s','U_t','U_s(1,1)','U_t(1,1)']
    assert [formula.split('=')[0] for formula in answers['9']]==['W_u','W_v','W_u(1/2,1)','W_v(1/2,1)']
    print('PASS nine bilingual chain-rule items, checked by direct symbolic composition.')


if __name__=='__main__':
    verify()
