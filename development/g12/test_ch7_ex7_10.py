"""Check calculus MCQ scoring against exact computations and both printings."""
import sympy as s

from edition2025.ch7_ex7_10 import SOURCE, records


def verify():
    rows = records()
    x, t, a, b = s.symbols('x t a b', real=True)
    r, h = s.symbols('r h', positive=True)
    pi = s.pi
    volume = 4*pi*r**3/3
    assert (3*pi/s.diff(volume,r)).subs(r,s.Rational(1,2)) == 3
    assert (10*s.diff(s.atan(h/40),h)).subs(h,30) == s.Rational(4,25)
    assert s.solve(s.diff(3*t**2-2*t-8,t),t) == [s.Rational(1,3)]
    height = 80*t-16*t**2
    assert s.solve(s.diff(height,t),t) == [s.Rational(5,2)]
    assert s.diff(height,t,2) < 0
    curve = (x**3+2)/6
    assert [(v,curve.subs(x,v)) for v in s.solve(s.diff(curve,x)-8,x)] == [
        (-4,s.Rational(-31,3)), (4,11),
    ]
    radical = s.sqrt(8-2*x)
    assert s.solveset(s.diff(radical,x)+s.Rational(1,4),x,domain=s.Interval.open(-s.oo,4)) == {-4}
    slope = s.diff(2*s.cos(4*x),x).subs(x,pi/12)
    assert -1/slope == s.sqrt(3)/12
    y = s.Symbol('y',real=True,nonzero=True)
    assert s.solve(s.diff(y+9/y,y),y) == [-3,3]
    tangent_a = s.Matrix([s.diff(y**2,y),1]).subs(y,0)
    tangent_b = s.Matrix([1,s.diff(x**2,x)]).subs(x,0)
    assert tangent_a.dot(tangent_b)==0 and tangent_a.norm()==tangent_b.norm()==1
    assert s.limit(s.cot(x)-1/x,x,0) == 0

    derivative = s.trigsimp(s.diff(s.sin(x)**4+s.cos(x)**4,x))
    assert s.trigsimp(derivative+s.sin(4*x)) == 0
    zeros = s.solveset(s.sin(4*x),x,domain=s.Interval(0,3*pi/4))
    assert zeros == {0, pi/4, pi/2, 3*pi/4}
    intervals = [(5*pi/8,3*pi/4),(pi/2,5*pi/8),(pi/4,pi/2),(0,pi/4)]
    # Continuity and absence of an interior zero prove constant sign on each interval.
    signs = []
    for lo,hi in intervals:
        assert not any(lo < zero < hi for zero in zeros)
        signs.append(s.sign((-s.sin(4*x)).subs(x,(hi+lo)/2)))
    assert signs == [-1,-1,1,-1]

    rolle = x**3-3*x**2
    assert rolle.subs(x,0) == rolle.subs(x,3)
    assert s.solveset(s.diff(rolle,x),x,domain=s.Interval.open(0,3)) == {2}
    reciprocal = 1/x
    mean = (reciprocal.subs(x,9)-reciprocal.subs(x,1))/8
    assert s.solveset(s.diff(reciprocal,x)-mean,x,domain=s.Interval.open(1,9)) == {3}
    minimum = s.Abs(3-x)+9
    assert s.minimum(minimum,x) == 9
    slope = s.diff(s.exp(x)*s.sin(x),x)
    assert s.solveset(s.diff(slope,x),x,domain=s.Interval.open(0,2*pi)) == {pi/2,3*pi/2}
    assert [slope.subs(x,p) for p in (0,pi/2,3*pi/2,2*pi)] == [1,s.exp(pi/2),-s.exp(3*pi/2),s.exp(2*pi)]
    assert all(s.exp(2*pi)>v for v in (1,s.exp(pi/2),-s.exp(3*pi/2)))
    max_curve = x**2*s.exp(-2*x)
    assert s.factor(s.diff(max_curve,x)) == -2*x*(x-1)*s.exp(-2*x)
    assert max_curve.subs(x,1)==s.exp(-2)
    assert s.expand((x-6)**2+(x**2-4)-(2*(x-3)**2+14)) == 0
    assert [(3,ye) for ye in s.solve(9-y**2-4,y)] == [(3,-s.sqrt(5)),(3,s.sqrt(5))]
    assert s.expand((a-b)**2+2*a*b) == a**2+b**2
    assert s.expand((a-b)**2+4*a*b-(a+b)**2) == 0
    assert 10**2+10**2==200 and 100+100==200
    quartic = a*x**4+b*x**2
    assert s.expand(s.diff(quartic,x,2))==12*a*x**2+2*b and s.diff(quartic,x).subs(x,0)==0
    cubic = (x-1)**3
    assert s.expand(s.diff(cubic,x,2)-6*(x-1))==0 and cubic.subs(x,1)==0

    valid = [1,2,2,2,1,2,3,4,3,1,3,4,3,4,None,3,3,1,4,3]
    for row, expected in zip(rows,valid,strict=True):
        paper = SOURCE['questions'][row['key']]
        assert row['options']==paper['options'] and len(row['options'])==4
        assert row['correct']==([] if expected is None else [expected])
        if expected is not None:
            assert paper['printedKey']['en']==expected
        elif row['key']=='15':
            assert paper['printedKey']=={'en':2,'ta':2}
    assert rows[10]['correctByLanguage']=={'ta':[1,2,4]}
    assert rows[17]['correctByLanguage']=={'ta':[]}
    print('PASS 20 bilingual calculus MCQs, exact derivative/endpoint checks and language-specific scoring.')


if __name__ == '__main__':
    verify()
