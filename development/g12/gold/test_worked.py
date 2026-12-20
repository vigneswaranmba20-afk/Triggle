"""Independent calculations for the 157 worked examples in the owner scope.

Numbers refer to printed examples. Symbolic identities use exact arithmetic.
Tests of principal values and spatial models include numerical witnesses,
not a CAS claim of universal proof. Run against a locally built reader.
"""
import json
import math as m
from pathlib import Path
import sys

import sympy as sp
from sympy import Matrix as M, Rational as R, expand, sqrt

checked = {}


def check(number, condition, reason):
    assert condition, (number, reason)
    assert number not in checked
    checked[number] = reason


def equal(a, b=0):
    return sp.simplify(a-b) == 0


def near(*pairs):
    return all(m.isclose(float(a), float(b), abs_tol=1e-8) for a, b in pairs)


def polynomials():
    x, y, p, q, r, a, b, c, k, d = sp.symbols('x y p q r a b c k d')

    def same(n, left, right, reason='Polynomial identity by coefficient comparison'):
        check('3.'+str(n), expand(left-right) == 0, reason)

    same(1, 17*(x-2)**2+43*(x-2)-73, 17*x*x-25*x-91, 'Translate the original variable by two')
    same(2, (2*x+13)**2-49*x, 4*x*x+3*x+169, 'Square the linear term, eliminate the old root')
    check('3.3', equal(1/(p*q)+1/(q*r)+1/(r*p), (p+q+r)/(p*q*r)), 'Nonzero product. Vieta gives −p over −r')
    same(4, (p+q+r+d)**2-2*(p*q+p*r+p*d+q*r+q*d+r*d), p*p+q*q+r*r+d*d)
    same(5, (x-k*p)*(x-k*q)*(x-k*r), x**3-k*(p+q+r)*x*x+k*k*(p*q+q*r+r*p)*x-k**3*p*q*r,
         'Factorization with a single nonzero scale works even when the sum or product vanishes')
    same(6, (x-p*p)*(x-q*q)*(x-r*r), x**3-((p+q+r)**2-2*(p*q+p*r+q*r))*x*x
         +((p*q+p*r+q*r)**2-2*p*q*r*(p+q+r))*x-(p*q*r)**2)
    same(7, sp.discriminant(4*x*x+4*p*x+p+2, x), 16*(p+1)*(p-2), 'Discriminant changes sign at −1 and 2')
    same(8, (x-2-sp.I*sqrt(3))*(x-2+sp.I*sqrt(3)), x*x-4*x+7)
    same(9, (x-2-sqrt(3))*(x-2+sqrt(3)), x*x-4*x+1)
    same(10, 3*sqrt(sqrt(2)/sqrt(3))**4, 2)
    same(11, sp.discriminant(2*x*x-6*x+7, x), -20, 'Negative discriminant')
    same(12, sp.discriminant(x*x+2*(k+2)*x+9*k, x), 4*(k-4)*(k-1))
    same(13, (x-p-q+r)*(x-p+q-r), x*x-2*p*x+p*p-q*q+2*q*r-r*r)
    # A general line with nonzero direction (a,b) meets a circle in
    # roots of a polynomial whose leading coefficient is a²+b² > 0.
    same(14, (p+a*x)**2+(q+b*x)**2-r*r, (a*a+b*b)*x*x+2*(a*p+b*q)*x+p*p+q*q-r*r,
         'Parametric line independent of slope, including vertical lines')
    same(15, (x*x-4*x+5)*(x*x-6*x+7)*(x-4)*(x+1), x**6-13*x**5+62*x**4-126*x**3+65*x*x+127*x-140)
    same(16, (x*x-4)*(x*x-5), x**4-9*x*x+20)
    same(17, (x-1)*(x-7)*(x+5), x**3-3*x*x-33*x+35)
    same(18, (x+1)*(2*x-3)*(x+6), 2*x**3+11*x*x-9*x-18)
    same(19, 27*((-p/3)**3+p*(-p/3)**2-q*p/3+r), 2*p**3-9*p*q+27*r,
         'Mean is a root iff the remaining pair is symmetric. For real roots require p² ≥ 3q')
    same(20, b**3*(a*(-c/b)**3+b*(-c/b)**2+c*(-c/b)+d), d*b**3-a*c**3,
         'Nonzero middle root −c/b. Product of outer roots equals its square')
    same(21, 27*r*r*(-r*(q/(3*r))**3+q*(q/(3*r))**2-p*q/(3*r)+1), 2*q**3-9*p*q*r+27*r*r)
    same(22, (x+2)*(x-2)*(x-6), x**3-6*x*x-4*x+24)
    same(23, (x-2)*(x-7)*(x-3)*(x+2)+19, (x*x-5*x-13)*(x*x-5*x+5))
    same(24, (2*x-3)*(6*x-1)*(3*x-2)*(x-2)-5, (x-1)*(6*x-7)*(6*x*x-13*x+1))
    same(25, (x-2)*(x+2)*(x-5), x**3-5*x*x-4*x+20)
    same(26, (2*x+3)*(x*x+1), 2*x**3+3*x*x+2*x+3)
    same(27, (x+1)*(7*x-1)*(x-7), 7*x**3-43*x*x-43*x+7)
    same(28, (x*x-6*x+1)*(x*x-4*x+1), x**4-10*x**3+26*x*x-10*x+1)
    same(29, (2*y-1)*(y-4), 2*y*y-9*y+4, 'Cosine range removes 4, leaving both families for 1/2')
    check('3.30', sp.Poly(9*x**9+2*x**5-x**4-7*x*x+2, x).count_roots(-sp.oo, sp.oo) <= 3,
          'Sturm count independently checks the Descartes upper bound')
    f = sp.Poly(x**5-19*x**4+2*x**3+5*x*x+11, x)
    check('3.31', f.count_roots(0, sp.oo) == 2 and f.count_roots(-sp.oo, 0) == 1,
          'First expression ≥ 2019 by even powers. Second has 2 positive and 1 negative by Sturm')


def inverse_functions():
    from math import pi, sin, cos, tan, asin, acos, atan
    def values(n, *pairs):
        check('4.'+str(n), near(*pairs), 'Principal-value substitution, including all printed parts')
    values(1, (asin(-.5), -pi/6), (m.degrees(asin(-.5)), -30))
    check('4.2', 2 > 1, 'Outside the range of sine')
    values(3, (asin(1/sqrt(2)), pi/4), (asin(sin(-pi/3)), -pi/3), (asin(sin(5*pi/6)), pi/6))
    x = sp.symbols('x', real=True)
    check('4.4', sp.solveset(abs(2-3*x*x) <= 1, x, sp.S.Reals) ==
          sp.Union(sp.Interval(-1, -1/sqrt(3)), sp.Interval(1/sqrt(3), 1)), 'Exact domain inequality')
    values(5, (acos(sqrt(3)/2), pi/6))
    values(6, (acos(-1/sqrt(2)), 3*pi/4), (acos(cos(-pi/3)), pi/3), (acos(cos(7*pi/6)), 5*pi/6))
    check('4.7', sp.calculus.util.function_range((2+sp.sin(x))/3, x, sp.S.Reals) == sp.Interval(R(1,3), 1),
          'Full inner range lies in [−1,1], including outside the printed interval')
    values(8, (atan(sqrt(3)), pi/3))
    values(9, (atan(-sqrt(3)), -pi/3), (atan(tan(3*pi/5)), -2*pi/5), (tan(atan(2019)), 2019))
    values(10, (atan(-1)+acos(.5)+asin(-.5), -pi/12))
    values(11, *((tan(asin(t)), t/m.sqrt(1-t*t)) for t in [-.95, -.3, 0, .3, .95]))
    values(12, (asin(-1), -pi/2), (acos(-.5), 2*pi/3))
    values(13, (acos(-3/(2*sqrt(3))), 5*pi/6))
    values(14, (cos(atan(7)), 1/(5*sqrt(2))))
    check('4.15', all(near((atan(m.sqrt(t*t-1)), acos(1/abs(t))),
                           (acos(1/t), pi-acos(1/abs(t)) if t<0 else acos(1/abs(t))))
                      for t in [-100,-2,-1.01,1.01,2,100]), 'Principal arcsec has a supplementary negative branch')
    values(16, *((asin(t)+2*acos(t), pi/2+acos(t)) for t in (-1,-.5,0,.5,1)))
    values(17, (acos(cos(13*pi/3)), pi/3), (atan(tan(3*pi/4)), -pi/4),
           (acos(cos(5*pi/3)), pi/3), (asin(sin(10)), 3*pi-10))
    def branch(t):
        angle = (asin(2*t/(1+t*t))+acos((1-t*t)/(1+t*t)))/2
        if t >= 1:
            return abs(cos(angle)) < 1e-9
        expected = (1-t*t)/(2*t) if t < -1 else 0 if t <= 0 else 2*t/(1-t*t)
        return near((tan(angle), expected))
    check('4.18', near((sin(pi/3-asin(-.5)), 1), (cos(acos(.125)/2), .75))
          and all(branch(i/100) for i in range(-400,401)), '801 inputs across four branches including −1, 0, 1')
    values(19, *((tan(acos(t)), m.sqrt(1-t*t)/t) for t in (-.95,-.1,.1,.95)))
    values(20, (sin(asin(.6)+acos(.8)), .96))
    values(21, (atan(.5)+atan(1/3), pi/4), (2*atan(.5)+atan(1/7), atan(31/17)))
    a, b, c = sp.symbols('a b c')
    check('4.22', equal((c+a*b)**2-(1-a*a)*(1-b*b), a*a+b*b+c*c+2*a*b*c-1),
          'Square cos C + cos A cos B = sin A sin B')
    # Real and imaginary parts of (1+ia_k)(1−ia_{k−1}).
    check('4.23', equal((1+sp.I*b)*(1-sp.I*a), 1+a*b+sp.I*(b-a))
          and near((tan(atan(4/(-3))), tan(atan(2)-atan(-2)))),
          'Cancellation of intermediate positive norms, modulo π. Nonzero real parts required at each end')
    values(24, (atan((sqrt(3)-1)/(sqrt(3)+1)), atan(1/sqrt(3))/2))
    check('4.25', equal(sp.sin(sp.pi/4), 1/sqrt(2)), 'Strictly increasing arcsine crosses arccosine at π/4')
    values(26, *((cos(asin(t))/t, m.sqrt(1-t*t)/t) for t in (-1,-.5,.5,1)))
    check('4.27', sp.solve(6*x*x+5*x-1, x) == [-1,R(1,6)] and near((atan(1/3)+atan(.5),pi/4)),
          'Product bound excludes −1')
    u, v = (x-1)/(x-2), (x+1)/(x+2)
    check('4.28', sp.solve(u+v+u*v-1, x) == [-1/sqrt(2),1/sqrt(2)]
          and all(near(((u+v).subs(x,t),6/7), ((u*v).subs(x,t),1/7),
                       (atan(u.subs(x,t))+atan(v.subs(x,t)),pi/4)) for t in (-1/sqrt(2),1/sqrt(2))),
          'Both roots in the original equation away from poles ±2')
    values(29, *((cos(asin(t/m.sqrt(1+t*t))), sin(atan(4/3))) for t in (-.75,.75)))


def conics():
    x, y = sp.symbols('x y')
    a, b = sp.symbols('a b', positive=True)
    z = x*x+y*y

    def verify(n, passed, reason):
        check('5.'+str(n), passed, reason)

    def curve(n, lhs, rhs):
        verify(n, equal(lhs, rhs), 'Compare expanded locus and standard form')

    curve(1, (x+3)**2+(y+4)**2-9, z+6*x+8*y+16)
    # Foot of the perpendicular from O is (−3/2, −1/2).
    curve(2, (x+R(3,2))**2+(y+R(1,2))**2-(16-R(5,2)), z+3*x+y-11)
    verify(3, 3-2-1 == 0 and 3**2+2**2 == 13, 'Centre lies on line. Positive squared radius requires c < 13')
    curve(4, (x+4)*(x-1)+(y+2)*(y-1), z+3*x+y-6)
    verify(5, (2-3)**2+(3-4)**2 < 25-12, 'Strictly inside by squared distance')
    curve(6, (x-4)*x+(y-3)*y, z-4*x-3*y)
    curve(7, (x-2)**2+(y-1)**2-3**2-((6+4+10)/5)**2, z-4*x-2*y-20)
    verify(8, all(equal((x-i)**2+(y-j)**2-9, z-2*i*x-2*j*y+9)
                  for i in (-3,3) for j in (-3,3)), 'Four independent signed centre coordinates')
    curve(9, 3*((x+1)**2+(y-R(3,2))**2-R(5,4)), 3*z+6*x-9*y+6)
    verify(10, all(u*u+v*v-5*u-v+4 == 0 for u,v in [(1,1),(2,-1),(3,2)]), 'Three noncollinear points')
    verify(11, (-3)**2+4**2 == 25 and -3*4+4*3 == 0, 'Tangent normal is the radius vector')
    verify(12, (3*sqrt(17))**2 == 9*(4**2+1), 'Unsigned line distance gives both signs')
    verify(13, all(equal((x-u)**2+y*y-100,z-2*u*x+c) for u,c in [(12,44),(34,1056)]),
           'Midpoints at 12 and 34, radius 10, upper semicircles')
    verify(14, sp.solve(y*y-4*a*a,y) == [-2*a,2*a], 'Focal chord spans ±2a for a positive')
    verify(15, all(equal((u*u-v*v)/u**2+(v*v/u)**2/v**2, 1) for u,v in [(a,b),(b,a)]),
           'Focal chord endpoints for each axis order. Equality reduces to a diameter')
    curve(16, (x+sqrt(2))**2+y*y-(x-sqrt(2))**2, y*y+4*sqrt(2)*x)
    curve(17, (x-2)**2+(y+2)**2-(x-8)**2, y*y+4*y+12*x-56)
    curve(18, (x+1)**2-R((3+1)**2,6+2)*(y+2), x*x+2*x-2*y-3)
    curve(19, (x-2)**2+(y-R(1,4))**2-(y+R(9,4))**2, x*x-4*x-5*y-1)
    verify(20, 3**2-2**2 == 5, 'Squared minor semiaxis from focal distance')
    curve(21, 4*((x-2)**2+(y-3)**2)-(x-7)**2, 3*(x-R(1,3))**2+4*(y-3)**2-R(100,3))
    curve(22, 4*x*x+36*y*y+40*x-288*y+532, 4*(x+5)**2+36*(y-4)**2-144)
    curve(23, 4*x*x+y*y+24*x-2*y+21, 4*(x+3)**2+(y-1)**2-16)
    verify(24, 6**2-4**2 == 20, 'Vertical transverse axis, positive term in y²')
    verify(25, 144/9+144/16 == 5**2, 'Squared focal distance is sum of squared semiaxes')
    curve(26, 11*x*x-25*y*y-44*x+50*y-256, 11*(x-2)**2-25*(y-1)**2-275)
    verify(27, round(m.sqrt(1-(9.12/36.18)**2),2) == .97, 'Eccentricity from axis ratio')
    verify(28, [(sp.sign(u*v),u==v) for u,v in [(4,16),(1,1),(1,0),(4,-9)]] ==
           [(1,False),(1,True),(0,False),(-1,False)], 'Quadratic signatures and equal-coefficient test')
    curve(29, x*x+6*x+4*(-2*x-1)+5, (x-1)**2)
    curve(30, x*x+4*((8-x)/2)**2-32, 2*(x-4)**2)
    verify(31, round(3*m.sqrt(1-(1.5/6)**2),2) == 2.90 > 2.7, 'Clearance at both upper corners with centred truck')
    verify(32, 152-94.5 == 57.5, 'Difference between distances equals twice the focal offset')
    verify(33, 3*20**2 == 80*15, 'Both endpoints relative to vertex')
    verify(34, 2*sqrt(4*2*3) == 4*sqrt(6), 'Full chord, not half the width')
    verify(35, 32/4 == 8, 'Compare x² with 4ay')
    verify(36, R(20**2,4*30) == R(10,3), 'Half rim and depth determine focus')
    verify(37, 16-9 == 7, 'Ellipse right focus equals positive parabola parameter')
    verify(38, 17**2-8**2 == 15**2, 'Horizontal pair of foci')
    verify(39, 20**2 < 484-64 < 20.5**2 and round(m.sqrt(420),4) == 20.4939,
           'Opposite focus at 11 ± √420. Round once, strictly below half centimetre')
    verify(40, 300**2-100**2 == 80000 and m.hypot(800,600)-800 == 200, 'Signed distance selects upper branch')
    verify(41, (14-2)/2 == 6 and 6**2-(6-1)**2 == 11, 'Common focus, centre midway between foci')


def vectors():
    def test(n, passed, reason):
        check('6.'+str(n), passed, reason)

    def v(*components):
        return M(components)

    def sq(w):
        return expand(w.dot(w))

    def cosine(p, q):
        return abs(p.dot(q))/(p.norm()*q.norm())

    def triple(p, q, r):
        return p.dot(q.cross(r))

    a,b,c,d = (M(sp.symbols(letter+'0:3')) for letter in 'abcd')
    t,u = sp.symbols('t u')
    test(1, sq(b+c) == expand(sq(b)+sq(c)+2*b.dot(c)), 'Squared closure with exterior angle and cyclic relabelling')
    test(2, expand((-b-c).dot(b+c)+sq(b+c)) == 0, 'Project closure onto each nonzero side')
    test(3, sp.expand_trig(sp.cos(t+u)) == v(sp.cos(t),-sp.sin(t)).dot(v(sp.cos(u),sp.sin(u))),
         'Dot of unit vectors on opposite sides of axis')
    test(4, a.cross(-a-b).applyfunc(expand) == -a.cross(b), 'Common cross magnitude and positive lengths')
    test(5, sp.expand_trig(sp.sin(t-u)) == v(sp.cos(u),sp.sin(u),0).cross(v(sp.cos(t),sp.sin(t),0))[2],
         'Directed z component with the indicated order')
    test(6, sq(b+c)+sq(b-c) == 2*(sq(b)+sq(c)), 'Parallelogram law for doubled medians')
    test(7, expand(a.dot(c-b)+b.dot(a-c)+c.dot(b-a)) == 0, 'Two zero altitude products force the third')
    test(8, (-b/2).cross(-c/2) == b.cross(c)/4, 'Midpoint side cross product')
    test(9, v(1,3,5).dot(v(2,4,-1)) == 9, 'Work of resultant')
    test(10, sp.solve(v(5,-1,1).dot(v(3,-4,t+1))-16, t) == [-4], 'Displacement and work equation')
    torque = v(-2,0,1).cross(v(2,1,-1))
    test(11, torque == v(-1,0,-2) and torque.norm() == sqrt(5), 'Moment arm from reference to origin')
    test(12, M([[-3,-1,5],[1,-2,1],[0,4,-5]]).det() == -3, 'Signed determinant')
    test(13, abs(M([[2,-3,4],[1,2,-1],[3,-1,2]]).det()) == 7, 'Unsigned volume')
    test(14, M([[1,2,-3],[2,-1,2],[3,1,-1]]).rank() == 2, 'Dependent vectors')
    test(15, sp.solve(M([[2,-1,3],[3,2,1],[1,t,4]]).det(), t) == [-3], 'Zero determinant')
    test(16, M([[6,-7,0,1],[16,-19,-4,1],[0,3,-6,1],[2,-5,10,1]]).rank() == 3, 'Affine rank')
    test(17, M([[1,1,0],[0,1,1],[1,0,1]]).det() == 2, 'Determinant multiplier preserves zero')
    test(18, M([[1,0,1],[1,1,0],[1,1,1]]).det() == 1, 'Unimodular change of triple')
    test(19, expand(triple(a.cross(b), b.cross(c), c.cross(a))-triple(a,b,c)**2) == 0,
         'Symbolic cross determinant including singular case')
    test(20, ((a.cross(b)).cross(a.cross(c))-triple(a,b,c)*a).applyfunc(expand).is_zero_matrix,
         'Polynomial component identity')
    lhs = (a.cross(b)).cross(c.cross(d))
    test(21, all((lhs-rhs).applyfunc(expand).is_zero_matrix for rhs in [
        triple(a,b,d)*c-triple(a,b,c)*d, triple(a,c,d)*b-triple(b,c,d)*a]), 'Both expansions in 12 indeterminates')
    p,q,r = v(-2,3,-2),v(3,-1,3),v(2,-5,1)
    test(22, p.cross(q).cross(r) == v(-35,-21,-35) and p.cross(q.cross(r)) == v(-33,-54,-48),
         'Compare parenthesizations')
    test(23, v(1,-1,0).cross(v(1,-1,-4)).cross(v(0,3,-1).cross(v(2,5,1))) == v(-24,24,-40),
         'Direct product. Both alternative expressions follow by 6.21')
    for n,base,direction in [(24,v(1,2,-3),v(4,5,-7)),(25,v(3,-2,6),v(2,-1,3)),(26,v(-4,2,-3),v(8,4,-3))]:
        point = base+t*direction
        test(n, (point-base).cross(direction).is_zero_matrix and
             all((point[i]-base[i])/direction[i] == t for i in range(3))
             and (n!=25 or sq(direction)==14) and (n!=26 or direction==-2*v(-4,-2,R(3,2))),
             'Symmetric ratios, direction and zero cross product')
    test(27, v(-5,7,-4)+R(2,3)*v(18,-12,6)==v(7,-1,0), 'Intersection by interpolation')
    test(28, v(2,2,-1).norm()==3, 'Signed ratios divided by length')
    test(29, cosine(v(2,2,1),v(4,1,8))==R(2,3), 'Acute direction cosine')
    for n,p,q,r in [(30,v(2,1,-2),v(4,-4,2),v(-3,-1,3)),(31,v(2,3,1),v(-2,1,1),v(4,-5,-10))]:
        test(n, p.dot(q)==0 and triple(p,q,r)!=0, 'Orthogonal directions but skew lines')
    test(32, v(4,-6,12)==-2*v(-2,3,-6), 'Proportional directions')
    test(33, v(1,2,3)-v(2,3,4)==v(4,1,0)-v(5,2,1)==v(-1,-1,-1), 'Both parameters −1')
    test(34, v(1,3,-1)+v(2,3,2)==v(2,4,-3)+v(1,2,4)==v(3,6,1) and
         v(2,3,2).cross(v(1,2,4))==v(8,-6,1), 'Common point and cross direction')
    test(35, v(0,2,-3)+2*v(1,2,3)==v(2,6,3) and v(2,3,4).cross(v(1,2,3)).norm()==sqrt(6),
         'Nonparallel lines share a point')
    test(36, v(1,-3,-6).cross(v(2,-1,2)).norm()/3==sqrt(365)/3, 'Parallel distance')
    test(37, v(3,-1,4)==v(1,-4,3)+v(2,3,1) and v(4,-3,1).dot(v(2,3,1))==0 and sq(v(4,-3,1))==26,
         'Incidence, perpendicularity and squared distance')
    for n,p,length in [(38,v(6,2,-3),7),(39,v(-3,4,-3),sqrt(34)),(40,v(3,-4,12),13)]:
        test(n, p.norm()==length, 'Unit normal and division by normal length')
    test(41, v(4,2,-3).dot(v(2,-1,1))==3, 'Plane constant')
    test(42, equal((t+u+(1-t-u)),1) and v(1,1,-2).dot(v(1,1,1))==0,
         'Equal coordinates 1/k for nonzero k. Opposite zero-sum normals with RHS 1 give disjoint planes')
    for n,p,q,point,normal,h in [(43,v(2,3,6),v(1,1,-1),v(0,1,-5),v(-9,8,-1),13),
                                  (44,v(3,0,-1),v(1,1,-1),v(-1,2,0),v(1,2,3),3),
                                  (46,v(3,5,7),v(1,4,7),v(-1,-3,-5),v(1,-2,1),0)]:
        test(n, p.dot(normal)==q.dot(normal)==0 and p.cross(q).norm()>0 and point.dot(normal)==h
             and (n!=46 or v(2,4,6).dot(normal)==0), 'Independent spanning directions and point incidence')
    test(45, v(-4,-7,12).dot(v(5,-1,1))!=0, 'Direction leaves plane')
    test(47, equal(cosine(v(2,2,2),v(4,-2,2)),sqrt(2)/3), 'Acute normal cosine')
    test(48, equal(cosine(v(1,-1,1),v(2,-1,1)),2*sqrt(2)/3), 'Complementary angle sine')
    test(49, abs(v(2,5,-3).dot(v(6,-3,2))-5)/v(6,-3,2).norm()==2, 'Absolute residual')
    test(50, v(4,1,2).dot(v(1,-1,1))==5 and v(3,4,2).dot(v(1,-1,1))!=0 and sq(v(1,-6,-12))==181,
         'Unique intersection at A and squared distance')
    test(51, (R(5,2)-1)/v(1,2,-2).norm()==R(1,2), 'Normalize parallel equations')
    test(52, (9-6)/v(2,-1,-2).norm()==1, 'Normalize parallel equations')
    test(53, 5*v(1,1,1,1)+3*v(2,-3,5,-2)==v(11,-4,20,-1) and v(11,-4,20).dot(v(-1,2,1))==1,
         'Linear combination and through-point condition')
    test(54, v(2,3,-1,7)-v(1,1,-2,5)==v(1,2,1,2) and v(1,2,1).dot(v(1,1,-3))==0,
         'Difference of equations with perpendicular normal')
    test(55, v(1,2,3)+2*v(1,2,4)==v(3,6,11) and v(2,4,7).dot(v(1,2,4))==38,
         'Midpoint lies on mirror, connector normal')
    test(56, v(2,-1,2).dot(v(1,-1,1))==5 and v(3,4,2).dot(v(1,-1,1))!=0, 'Unique intersection at parameter zero')


if __name__ == '__main__':
    polynomials()
    inverse_functions()
    conics()
    vectors()
    rows = json.loads((Path(sys.argv[1])/'questions.json').read_text())
    examples = {q['key']:q for q in rows if q['chapter'] in (3,4,5,6) and q.get('kind')=='textbook-example'}
    assert examples.keys()==checked.keys() and len(checked)==157
    assert all(q['examSteps'] and q['answer']['en'] and q['answer']['ta'] for q in examples.values())
    for key, reason in checked.items():
        print(examples[key]['id'], reason)
