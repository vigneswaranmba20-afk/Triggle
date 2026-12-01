"""Verify linear estimates, approximation error and relative sensitivity."""
import sympy as s

from edition2025.ch8_ex8_1 import SOURCE, records


def verify():
    x, r, l, g, y, n = s.symbols('x r l g y n', positive=True)

    def linear(function, center):
        return function.subs(x, center) + s.diff(function, x).subs(x, center)*(x-center)

    cube_root = x**s.Rational(1,3)
    assert linear(cube_root,27).subs(x,s.Rational(272,10))==s.Rational(406,135)
    assert linear(x**s.Rational(2,3),125).subs(x,123)==s.Rational(371,15)
    assert linear(x**s.Rational(1,4),16).subs(x,15)==s.Rational(63,32)
    assert linear(cube_root,27).subs(x,26)==s.Rational(80,27)
    for f,a,expected in [
        (x**3-5*x+12,2,7*x-4),
        (s.sqrt(x**2+9),-4,(9-4*x)/5),
        (x/(x+1),1,(x+1)/4),
    ]:
        tangent=linear(f,a)
        assert s.expand(tangent-expected)==0
        assert tangent.subs(x,a)==f.subs(x,a)
        assert s.diff(tangent,x)==s.diff(f,x).subs(x,a)

    area=s.pi*r**2
    base, measured=s.Rational(25,2),s.Rational(253,20)
    exact=area.subs(r,measured)-area.subs(r,base)
    estimate=s.diff(area,r).subs(r,base)*(measured-base)
    assert exact==s.Rational(1509,400)*s.pi
    assert estimate==s.Rational(15,4)*s.pi
    absolute=abs(exact-estimate)
    assert absolute==s.Rational(9,400)*s.pi
    assert absolute/exact==s.Rational(3,503)
    assert 100*absolute/exact==s.Rational(300,503)

    volume, sphere_area=4*s.pi*r**3/3,4*s.pi*r**2
    shrink=s.Rational(-1,5)
    assert shrink*s.diff(volume,r).subs(r,10)==-80*s.pi
    assert shrink*s.diff(sphere_area,r).subs(r,10)==-16*s.pi
    period=2*s.pi*s.sqrt(l/g)
    assert s.simplify(l*s.diff(period,l)/period)==s.Rational(1,2)
    assert s.simplify(s.diff(y**n,y)*y/y**n)==n
    rows=records()
    assert {row['key'] for row in rows}==SOURCE['questions'].keys() and len(rows)==14
    assert all(row['pages']=={'en':64,'ta':67} and row['pdfOffset']==4 for row in rows)
    assert all(row['prompt']==SOURCE['questions'][row['key']]['prompt'] for row in rows)
    print('PASS 14 bilingual linear approximations, exact error ratios and signed differentials.')


if __name__=='__main__':
    verify()
