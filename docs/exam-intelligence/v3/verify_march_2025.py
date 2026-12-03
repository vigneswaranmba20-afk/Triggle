"""Independent oracles for the 49 newly worked March 2025 records."""
import itertools
from fractions import Fraction

import sympy as s


def cases_march_2025():
    x, y, z, t, p, c = s.symbols("x y z t p c", real=True)
    a, b = s.symbols("a b", positive=True)
    f = s.Function("f")
    R = s.Rational
    height = 80*t-16*t*t
    A = s.Matrix([[2,5],[1,2]])
    B = s.Matrix([[-1,2,2],[1,1,2],[2,2,1]])
    candidates = (3*B.inv(), -3*B.inv())
    tangent_matrix = s.Matrix([[1,-1,0],[2,3,4],[0,1,2]])
    rhs = s.Matrix([3,17,7])
    line1 = s.Matrix([3,-2,0])
    line2 = s.Matrix([1,R(3,2),2])
    arch_height = 10-2*x*x/45
    # Keep the real/imaginary oracles separate from the written argument proofs.
    phase = (1+s.sqrt(3)*s.I)/2
    omega = phase**2
    roots = [-1,1-2*omega,1-2*omega**2]
    radial_area = s.pi*x*(a-x)
    curve = s.Matrix([7*s.cos(t),2*s.sin(t)])
    tangent = curve.diff(t)
    normal = s.Matrix([2*s.cos(t),7*s.sin(t)])
    directions = s.Matrix([[2,3,6],[1,1,-1]])
    cross = s.Matrix([-9,8,-1])
    population = s.exp(t*s.log(2)/50)
    volume = s.pi*a*a*t*(1-t/b)**2
    du = s.exp(2*t)*(2*s.sin(t)+s.cos(t)) + 3*s.exp(t)*s.sin(t)**3*(s.sin(t)+4*s.cos(t))
    point = s.Matrix([0,1,-5])
    columns = []
    for j in range(3):
        replacement = tangent_matrix.copy()
        replacement[:,j] = rhs
        columns.append(replacement.det())
    entries = [
        ("01","counterexample in the natural numbers and exact integer, rational and real subtraction",
         (1-2 < 0, s.Integer(-1).is_integer, (R(1,3)-R(3,5)).is_rational,
          (s.sqrt(2)-s.pi).is_real)),
        ("03","inverse of an independent upper-triangular example with determinant five",
         (s.Matrix([[5,7,1],[0,1,2],[0,0,1]]).inv().det() == R(1,5),)),
        ("04","differentiate the height and check the stationary point and strict curvature",
         (s.solve(s.diff(height,t),t) == [R(5,2)], s.diff(height,t,2) < 0,
          height.subs(t,R(5,2)) == 100)),
        ("05","expand the radical-eliminated polynomial and test the original sign restriction",
         (s.Poly((4*p+7*x)**2-p,p).all_coeffs() == [16,56*x-1,49*x*x],
          s.solve(s.sqrt(p)-4*p,p) == [0,R(1,16)],
          (4*p+7*x).subs({p:1,x:-R(5,7)}) < 0)),
        ("07","differentiate all four printed choices and verify initial condition",
         ([candidate for candidate in [3*x**3+4,x**3+2,x**3+5,3*x*x+4]
           if s.diff(candidate,x) == 3*x*x and candidate.subs(x,-1) == 1] == [x**3+2],)),
        ("08","derive real input interval by two inequalities and check both endpoints",
         (s.solve_univariate_inequality(x-1 >= 0,x,relational=False).intersect(
             s.solve_univariate_inequality(x-1 <= 1,x,relational=False)) == s.Interval(1,2),
          s.asin(s.sqrt(1-1)) == 0, s.asin(s.sqrt(2-1)) == s.pi/2)),
        ("09","differentiate explicitly at fixed y",
         (s.diff(s.exp(x*x+y*y),x)==2*x*s.exp(x*x+y*y),)),
        ("11","solve real and imaginary components and verify both square roots",
         (set(s.solve((x*x-y*y,2*x*y-1),(x,y))) ==
          {(s.sqrt(2)/2,s.sqrt(2)/2),(-s.sqrt(2)/2,-s.sqrt(2)/2)},
          s.expand(((1+s.I)/s.sqrt(2))**2) == s.I)),
        ("12","finite sum of exact complex powers without grouping",
         (s.simplify(sum(s.I**j+s.I**(j-1) for j in range(1,14))) == 1+s.I,)),
        ("13","solve exact binomial polynomial, including the degenerate endpoints",
         (s.solveset(9*p**4*(1-p)**2-p*p*(1-p)**4,p,domain=s.Interval(0,1)) ==
          s.FiniteSet(0,R(1,4),1),)),
        ("14","recover both directions from their parametric coordinate equations",
         (s.Matrix([2+3*t,-1-2*t,2]).diff(t)==line1,
          s.Matrix([1+t,(3*t-3)/2,2*t-5]).diff(t)==line2, line1.dot(line2)==0)),
        ("16","integrate up to a variable endpoint, then evaluate its one-sided limit",
         (s.simplify(s.integrate(1/s.sqrt(4-9*x*x),(x,0,R(2,3)))) == s.pi/6,
          s.limit(s.asin(3*t/2)/3,t,R(2,3),dir="-")==s.pi/6)),
        ("17","integrate disk areas and verify orientation for both signs of the parameter",
         (s.integrate(radial_area,(x,0,a)) == s.pi*a**3/6,
          s.integrate(radial_area.subs(a,-a),(x,-a,0)) == s.pi*a**3/6)),
        ("18","independent right-triangle distance and focal eccentricity",
         (s.Matrix([a,-a]).dot(s.Matrix([-a,-a]))==0,
          s.simplify(a/s.sqrt(a*a+a*a))==s.sqrt(2)/2)),
        ("19","compute the determinant directly from the three printed edges",
         (s.Matrix([[1,1,0],[1,2,0],[1,1,s.pi]]).det()==s.pi,)),
        ("20","differentiate log of an arbitrary symbolic function, including the base-change factor",
         (s.diff(s.log(f(x)),x)==s.diff(f(x),x)/f(x),
          s.diff(s.log(f(x),10),x)==s.diff(f(x),x)/(f(x)*s.log(10)))),
        ("21","construct both matrices explicitly and recompute their adjugates and inverses",
         (B.det()==9, {candidate.det() for candidate in candidates}=={-3,3},
          all(candidate.adjugate()==B for candidate in candidates),
          [candidate.inv() for candidate in candidates]==[B/3,-B/3])),
        ("22","extract the real part directly of the complex reciprocal",
         (s.simplify(s.re(1/(x+s.I*y))-x/(x*x+y*y))==0,)),
        ("23","evaluate inverse tangent directly in its principal range",
         (s.atan(-s.sqrt(3))==-s.pi/3,)),
        ("24","require the substituted circle equation to have a double root",
         (set(s.solve(s.discriminant(x*x+(4*x+c)**2-9,x),c))=={-3*s.sqrt(17),3*s.sqrt(17)},)),
        ("25","compute quotient and remainder, then check limits in both directions",
         (s.div(x*x-6*x+7,x+5)==(x-11,62),
          all(s.limit(62/(x+5),x,end)==0 for end in (s.oo,-s.oo)))),
        ("26","verify the scaling identity symbolically and confirm the excluded origin",
         (s.cancel(((t*x)**2+5*(t*x)*(t*y)-10*(t*y)**2)/(3*t*x+7*t*y) -
                   t*(x*x+5*x*y-10*y*y)/(3*x+7*y))==0,
          (3*x+7*y).subs({x:0,y:0})==0)),
        ("27","differentiate the interior and exterior primitives and check both constant branches",
         (s.diff(s.asin(x),x)==1/s.sqrt(1-x*x),
          s.simplify(s.diff(s.acosh(x),x)-1/(s.sqrt(x-1)*s.sqrt(x+1)))==0,
          s.diff(-s.acosh(-x),x)==1/(s.sqrt(-x-1)*s.sqrt(1-x)),
          all(s.sqrt((1-y*y)/(1-x*x)).subs(y,edge)==0 for edge in (-1,1)))),
        ("28","exact integral for the normalized density and check positivity",
         (s.integrate(x*x/21,(x,1,4))==1, (a*a/21).is_positive)),
        ("29","minimal polynomial independently computed from the algebraic number",
         (s.minpoly(-2+s.I,x)==x*x+4*x+5,)),
        ("30","evaluate both definite integrals directly",
         (s.integrate(s.sin(x),(x,0,s.pi))==2,s.integrate(s.sin(x),(x,0,s.pi/2))==1)),
        ("31","independent row reduction and matrix inverse product",
         (A.LUsolve(s.Matrix([-2,-3]))==s.Matrix([-11,4]),
          A*s.Matrix([[-2,5],[1,-2]])==s.eye(2))),
        ("32","parametrize the radius-two circle and check exact extrema and endpoint witnesses",
         (s.expand((6+2*s.cos(t))**2+(8+2*s.sin(t))**2).subs(
            s.cos(t)**2,1-s.sin(t)**2).expand()==104+24*s.cos(t)+32*s.sin(t),
          abs((6+8*s.I)*R(4,5))==8, abs((6+8*s.I)*R(6,5))==12)),
        ("33","solve the complete polynomial and re-expand the factor product",
         (set(s.roots(7*x**3-43*x*x-43*x+7,x))=={-1,R(1,7),7},
          s.expand((x+1)*(7*x-1)*(x-7))==7*x**3-43*x*x-43*x+7)),
        ("34","multiply two first-quadrant complex phase representatives",
         (s.expand((11+2*s.I)*(24+7*s.I))==250+125*s.I,)),
        ("35","evaluate the determinant of the coefficient transformation on three arbitrary vectors",
         (s.Matrix([[1,0,1],[1,1,0],[1,1,1]]).det()==1,)),
        ("36","differentiate the two-variable expression first and use the total chain rule",
         (s.simplify((s.diff(x*x*y+3*x*y**4,x)*s.exp(t) +
                      s.diff(x*x*y+3*x*y**4,y)*s.cos(t)).subs({x:s.exp(t),y:s.sin(t)})-du)==0,)),
        ("37","differentiate an independent angle-domain antiderivative and evaluate its endpoint limit",
         (s.trigsimp(s.diff(s.atan(s.tan(x)/s.sqrt(6))/s.sqrt(6),x) -
                     1/(1+5*s.cos(x)**2))==0,
          s.limit(s.atan(t/s.sqrt(6))/s.sqrt(6),t,s.oo)==s.pi/(2*s.sqrt(6)))),
        ("38","enumerate all net prize outcomes, including nonwinners",
         (R(sum((payout-2)*count for payout,count in [(200,1),(100,4),(50,6),(0,589)]),600)==-R(1,2),)),
        ("39","substitute x=2+h directly and compare the power coefficients",
         (s.Poly(s.expand((t+2)**3+2*(t+2)+1),t).all_coeffs()==[1,6,14,13],)),
        ("40","substitute the proposed rational value into the original operation",
         (R(3,2)-R(2,5)+R(3,5)+7==R(87,10),s.diff(R(3,2)+x-R(3,2)*x+7,x)==-R(1,2))),
        ("41-a","Gaussian solution and independent determinants of all replacement matrices",
         (tangent_matrix.det()==6,columns==[12,-6,24],
          tangent_matrix.LUsolve(rhs)==s.Matrix([2,-1,4]))),
        ("41-b","implicit conic gradient and parametric tangent checks, including intercepts",
         (s.trigsimp(tangent.dot(normal))==0,
          s.trigsimp(tangent.dot(tangent)).subs(s.cos(t)**2,1-s.sin(t)**2).expand()==4+45*s.sin(t)**2,
          s.Matrix([x/49,y/4]).subs(dict(zip((x,y),curve)))==normal/14,
          tangent.subs(t,0)==s.Matrix([0,2]),tangent.subs(t,s.pi/2)==s.Matrix([-7,0]))),
        ("42-a","explicit roots of unity and their substitution into the original cubic",
         (all(s.expand((q-1)**3+8)==0 for q in roots),len(set(map(s.simplify,roots)))==3)),
        ("42-b","integrate horizontal widths independently and confirm both boundary intersections",
         (s.solve(y*y-y-2,y)==[-1,2],s.integrate(y+2-y*y,(y,-1,2))==R(9,2),
          (y+2-y*y).subs(y,0)>0)),
        ("43-b","differentiate the invariant and compare to the original one-form on nonzero x",
         (s.diff(x+c*x*x,x)==1+2*c*x,
          s.expand(x*s.diff(x*x+c*x**3,x)-3*(x*x+c*x**3)+x*x)==0,
          s.simplify(s.diff(x**-1-y*y/x**3,x)+(x*x-3*y*y)/x**4)==0,
          s.simplify(s.diff(x**-1-y*y/x**3,y)+2*x*y/x**4)==0)),
        ("44-a","determine the parabola by interpolation and verify the symmetry",
         (s.interpolate([(-15,0),(0,10),(15,0)],x)==arch_height,
          arch_height.subs(x,-6)==arch_height.subs(x,6)==R(42,5))),
        ("44-b","expand the real part of the relative unit phase",
         (s.simplify(s.re(s.exp(s.I*x)*s.exp(-s.I*y)))==s.cos(x-y),)),
        ("45-a","enumerate all elementary outcomes using exact rational weights",
         (sum(Fraction(8**sum(row),9**6) for row in itertools.product([0,1],repeat=6)
              if sum(row)==3)==Fraction(10240,531441),Fraction(1,9)**4==Fraction(1,6561))),
        ("45-b","verify focal distance and vertical latus-rectum chord geometrically",
         (s.sqrt(16-12)==2,
          s.solve((x*x/16+(y-1)**2/12-1).subs(x,2),y)==[-2,4])),
        ("46-a","check the nullspace for both line directions and incidence of the given point",
         (directions*s.Matrix([-9,8,-1])==s.zeros(2,1),cross.dot(point)==13,
          directions.rank()==2)),
        ("46-b","verify the ODE, doubling, and tripling with the exact time",
         (s.diff(population,t)==s.log(2)/50*population,population.subs(t,50)==2,
          population.subs(t,50*s.log(3)/s.log(2))==3)),
        ("47-a","solve stationary points, check end volumes, and verify ratio at the strict maximum",
         (s.solve(s.diff(volume,t),t)==[b/3,b],
          volume.subs(t,0)==volume.subs(t,b)==0,
          s.diff(volume,t,2).subs(t,b/3).is_negative,
          s.cancel(volume.subs(t,b/3)/(s.pi*a*a*b/3))==R(4,9))),
        ("47-b","exhaust all eight truth assignments and check both result columns",
         (all((p and (q or r))==((p and q) or (p and r))
              for p,q,r in itertools.product([False,True],repeat=3)),
          [int(p and (q or r)) for p,q,r in itertools.product([True,False],repeat=3)]==[1,1,1,0,0,0,0,0])),
    ]
    return [(("2025/"+label,), method, claims) for label, method, claims in entries]
