"""Verify exact rectangle sums and symbolic limits for Exercises 9.1–9.2."""
import sympy as s

from edition2025 import ch9_ex9_1, ch9_ex9_2


def verify():
    x=s.Symbol('x')
    width=s.Rational(1,10)
    points=[1+k*width for k in range(6)]
    rectangles=[
        width*sum(points[:-1]),
        width*sum(p**2 for p in points[1:]),
        width*sum(2-(a+b)/2 for a,b in zip(points[:-1],points[1:],strict=True)),
    ]
    assert rectangles==[s.Rational(3,5),s.Rational(171,200),s.Rational(3,8)]
    assert rectangles[0]<s.integrate(x,(x,1,s.Rational(3,2)))
    assert rectangles[1]>s.integrate(x*x,(x,1,s.Rational(3,2)))
    assert rectangles[2]==s.integrate(2-x,(x,1,s.Rational(3,2)))

    i,n=s.symbols('i n',positive=True,integer=True)
    for integrand, lower, expected in [
        (5*x+4,0,s.Rational(13,2)),
        (4*x*x-1,1,s.Rational(25,3)),
    ]:
        finite=s.summation(s.expand(integrand.subs(x,lower+i/n)),(i,1,n))/n
        assert s.limit(finite,n,s.oo)==expected
        assert s.integrate(integrand,(x,lower,lower+1))==expected
    for module,count in [(ch9_ex9_1,3),(ch9_ex9_2,2)]:
        records=module.records()
        source=module.SOURCE['questions']
        assert len(records)==count and {r['key'] for r in records}==source.keys()
        for row in records:
            evidence=source[row['key']]
            assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
            assert row['prompt']==evidence['prompt']
    print('PASS five bilingual Riemann-sum items, exact rectangle sums and limits.')


if __name__=='__main__':
    verify()
