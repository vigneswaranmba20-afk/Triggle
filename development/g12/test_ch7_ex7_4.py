"""Verify exact series coefficients, principal values and shifted expansions."""
from sympy import Rational, atan, cos, diff, exp, factorial, log, pi, series, simplify, sin, sqrt, symbols

from build import content
from edition2025.ch7_ex7_4 import SOURCE


def verify():
    x,h=symbols('x h',real=True)
    rows={r['key']:r for r in content() if r['exercise']=='7.4'}
    assert rows.keys()==SOURCE['questions'].keys() and len(rows)==9
    for key,row in rows.items():
        assert row['prompt']==SOURCE['questions'][key]['prompt']
        assert row['pages']=={'en':25,'ta':26}
        assert row['volume']==2 and row['pdfOffset']==4

    candidates=[
        ('1-i',exp(x),sum(x**n/factorial(n) for n in range(9))),
        ('1-ii',sin(x),sum((-1)**n*x**(2*n+1)/factorial(2*n+1) for n in range(4))),
        ('1-iii',cos(x),sum((-1)**n*x**(2*n)/factorial(2*n) for n in range(5))),
        ('1-iv',log(1-x),-sum(x**n/n for n in range(1,9))),
        ('1-v',atan(x),sum((-1)**n*x**(2*n+1)/(2*n+1) for n in range(4))),
        ('1-vi',cos(x)**2,1+sum((-1)**n*2**(2*n-1)*x**(2*n)/factorial(2*n) for n in range(1,5))),
    ]
    for key,expr,polynomial in candidates:
        assert simplify(series(expr,x,0,9).removeO()-polynomial)==0
        assert len(rows[key]['answer']['math'])==2
    assert simplify(cos(x)**2-(1+cos(2*x))/2)==0
    assert log(1-(-1))==log(2) and atan(-1)==-pi/4 and atan(1)==pi/4
    assert all(diff(log(x),x,n).subs(x,1)/factorial(n)==(-1)**(n-1)*Rational(1,n) for n in range(1,7))
    assert series(log(1+h),h,0,4).removeO()==h-h*h/2+h**3/3
    assert simplify(series(sin(pi/4+h),h,0,3).removeO()-(1+h-h*h/2)/sqrt(2))==0
    assert simplify(((1+h)**2-3*(1+h)+2)-(h*h-h))==0
    assert rows['4']['answer']['math']==['f(x)=(x-1)^2-(x-1)']
    print('PASS nine bilingual Maclaurin and Taylor series solutions.')


if __name__=='__main__':
    verify()
