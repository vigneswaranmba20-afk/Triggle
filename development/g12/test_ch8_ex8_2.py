"""Verify symbolic derivatives, exact differences and modelled increments."""
import sympy as s

from edition2025.ch8_ex8_2 import SOURCE, records


def verify():
    x, r, t, diameter, edge = s.symbols('x r t D s', real=True)
    quotient = (1-2*x)**3/(3-4*x)
    assert s.simplify(s.diff(quotient,x)-2*(1-2*x)**2*(8*x-7)/(3-4*x)**2) == 0
    u = 3+s.sin(2*x)
    assert s.simplify(s.diff(u**s.Rational(2,3),x)-4*s.cos(2*x)/(3*u**s.Rational(1,3))) == 0
    u, v = x*x-5*x+7, x*x-1
    product = s.exp(u)*s.cos(v)
    assert s.expand(s.diff(product,x)-s.exp(u)*((2*x-5)*s.cos(v)-2*x*s.sin(v))) == 0

    f = x*x+3*x
    assert s.diff(f,x).subs(x,2)*s.Rational(1,10)==s.Rational(7,10)
    assert s.diff(f,x).subs(x,3)*s.Rational(1,50)==s.Rational(9,50)
    for function, start, step, exact, delta in [
        (x**3-2*x*x, 2, s.Rational(1,2), s.Rational(25,8), 2),
        (x*x+2*x+3, s.Rational(-1,2), s.Rational(1,10), s.Rational(11,100), s.Rational(1,10)),
    ]:
        assert function.subs(x,start+step)-function.subs(x,start)==exact
        assert s.diff(function,x).subs(x,start)*step==delta
        assert exact>delta

    assert s.diff(s.log(x)/s.log(10),x)==1/(x*s.log(10))
    assert 3+s.Rational(4343,10000)*s.Rational(3,1000)==s.Rational(30013029,10000000)
    tree_c, tree_a = s.pi*diameter, s.pi*diameter**2/4
    increase = 6/s.diff(tree_c,diameter)
    assert increase==6/s.pi
    assert 100*(s.diff(tree_a,diameter)*increase/tree_a).subs(diameter,30)==40/s.pi
    exact_percentage=100*(tree_a.subs(diameter,30+increase)-tree_a.subs(diameter,30))/tree_a.subs(diameter,30)
    assert s.simplify(exact_percentage-40/s.pi-4/s.pi**2)==0
    area, volume = s.pi*r*r, 4*s.pi*r**3/3
    assert s.diff(volume,r).subs(r,5)*s.Rational(3,10)==30*s.pi
    assert s.diff(area,r).subs(r,2)*s.Rational(1,10)==2*s.pi/5
    voters=30+12*t*t-t**3
    assert s.diff(voters,t).subs(t,4)*s.Rational(1,6)*1000==8000
    words=s.diff(52*s.sqrt(x),x)/10
    assert (words.subs(x,1),words.subs(x,4))==(s.Rational(13,5),s.Rational(13,10))
    start, step = s.Rational(21,2), s.Rational(1,4)
    plate = s.diff(area,r).subs(r,start)*step
    assert plate == 21*s.pi/4 and 100*plate/area.subs(r,start)==s.Rational(100,21)
    cube=edge**3
    coating=s.Rational(1,5)
    assert s.diff(cube,edge).subs(edge,10)*2*coating==120
    assert cube.subs(edge,10+2*coating)-cube.subs(edge,10)==s.Rational(15608,125)
    assert SOURCE['questions']['11']['sourceDiscrepancy']

    rows=records()
    assert len(rows)==17 and {row['key'] for row in rows}==SOURCE['questions'].keys()
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
    print('PASS 17 bilingual differentials with exact symbolic derivatives, changes and coating geometry.')


if __name__=='__main__':
    verify()
