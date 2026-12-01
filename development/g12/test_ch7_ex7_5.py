"""Exact real limits and convergence for the introductory indeterminate forms."""
from sympy import E, Rational, cos, exp, limit, log, oo, pi, sec, sin, sqrt, symbols, tan

from build import content
from edition2025.ch7_ex7_5 import SOURCE


def verify():
    x,n,r,t=symbols('x n r t',real=True)
    rows={row['key']:row for row in content() if row['exercise']=='7.5'}
    assert rows.keys()==SOURCE['questions'].keys() and len(rows)==12
    for key,row in rows.items():
        source=SOURCE['questions'][key]
        assert row['prompt']==source['prompt']
        assert row['pages']=={'en':source['enPage'],'ta':source['taPage']}
        assert row['volume']==2 and row['pdfOffset']==4
    cases=[
        (1,(1-cos(x))/x**2,0,'+-',Rational(1,2),r'\dfrac12'),
        (2,(2*x*x-3)/(x*x-5*x+3),oo,'-',2,'2'),
        (3,x/log(x),oo,'-',oo,r'+\infty'),
        (4,sec(x)/tan(x),pi/2,'+-',1,'1'),
        (5,exp(-x)*sqrt(x),oo,'-',0,'0'),
        (6,1/sin(x)-1/x,0,'+-',0,'0'),
        (7,2/(x*x-1)-x/(x-1),1,'+',-Rational(3,2),r'-\dfrac32'),
        (8,x**x,0,'+',1,'1'),
        (9,(1+1/x)**x,oo,'-',E,'e'),
        (10,sin(x)**tan(x),pi/2,'+-',1,'1'),
        (11,cos(x)**(1/x**2),0,'+',exp(-Rational(1,2)),r'e^{-1/2}'),
    ]
    for number,expr,point,direction,value,answer in cases:
        assert limit(expr,x,point,dir=direction)==value
        assert rows[str(number)]['answer']['math']==[answer]
    assert limit(log(1+r*x)/x,x,0,dir='+-')==r
    assert limit(n*t*log(1+r/n),n,oo)==r*t
    assert rows['12']['answer']['math']==[r'A=A_0e^{rt}']
    print('PASS twelve bilingual exact limits, both approaches where applicable, and compounding.')


if __name__=='__main__':
    verify()
