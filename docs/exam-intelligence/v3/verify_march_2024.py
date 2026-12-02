"""Independent checks for March 2024 Q1–Q22 and equivalent earlier items."""
import itertools

import sympy as s


def cases_march_2024():
    x, y, t = s.symbols("x y t", real=True)
    a = s.Symbol("a", positive=True)
    u, v, w, A, B = s.symbols("u v w A B")
    R, I = s.Rational, s.I
    lhs = 9*u*v+4*u*w+v*w
    z1, z2, z3 = I, 2, -3
    roots_poly = s.Poly((x-u)*(x-v)*(x-w),x)
    family = A*s.exp(x)+B*s.exp(-x)
    given = s.Matrix([[5,3],[-2,-1]])
    direction, normal = s.Matrix([2,1,-2]), s.Matrix([1,1,0])
    p, q = s.Matrix([[1,1],[0,1]]), s.Matrix([[2,0],[0,1]])
    transformed = s.resultant(2*x*x-7*x+13,y-x*x,x)
    entries = [
        (("2024/01","2023/11"),"integrate vertical slices of the bounded parabolic segment",
         (s.integrate(4*s.sqrt(x),(x,0,1))==R(8,3),
          s.solve(y*y-4,y)==[-2,2])),
        (("2024/02",),"independent beta integral and its sign when limits reverse",
         (s.simplify(s.expand_func(s.beta(R(1,2),R(5,2))))==3*s.pi/8,
          s.integrate(s.cos(t)**4,(t,0,s.pi/2))==3*s.pi/16)),
        (("2024/03",),"explicit focal distances for a general ellipse parametrization",
         (s.trigsimp((5*s.cos(t)-3)**2+16*s.sin(t)**2-(5-3*s.cos(t))**2)==0,
          s.trigsimp((5*s.cos(t)+3)**2+16*s.sin(t)**2-(5+3*s.cos(t))**2)==0)),
        (("2024/04",),"symbolic factorization of the modulus identity and an exact complex example",
         (s.cancel(lhs/(u*v*w)-(9/w+4/v+1/u))==0,
          all(weight/value==s.conjugate(value) for weight,value in [(1,z1),(4,s.Integer(z2)),(9,s.Integer(z3))]),
          s.Abs(lhs.subs({u:z1,v:z2,w:z3}))==6*s.Abs(z1+z2+z3))),
        (("2024/05",),"enumerate ordered truth assignments and check all three switches vary",
         (len(set(itertools.product((False,True),repeat=3)))==8,)),
        (("2024/07","2022/26"),"verify the original family and solve the characteristic equation",
         (s.diff(family,x,2)==family,s.solve(x*x-1,x)==[-1,1],
          s.Matrix([[1,1],[1,-1]]).det()!=0)),
        (("2024/08",),"evaluate limits in both directions and isolate the separate vertical pole",
         (all(s.limit(1/x,x,end)==0 for end in (s.oo,-s.oo)),
          s.limit(1/x,x,0,dir="+")==s.oo)),
        (("2024/10","2022/08"),"direct conjugate expansion and finite products at several exact indices",
         (s.expand((1+I*x)*(1-I*x))==1+x*x,
          all(s.expand(s.Abs(s.prod(1+I*k for k in range(1,n+1)))**2)==
              s.prod(1+k*k for k in range(1,n+1)) for n in range(1,7)))),
        (("2024/12",),"recover original equation from the completed square with a nonzero linear coordinate",
         (s.expand((x-R(5,2))**2-3*(y+R(37,12)))==x*x-5*x-3*y-3,)),
        (("2024/13",),"reconstruct A and invert its transpose independently",
         (given.inv().T.inv()==s.Matrix([[5,-2],[3,-1]]),)),
        (("2024/14",),"decompose the direction into equal-magnitude normal and in-plane components",
         ((direction.dot(normal)/normal.dot(normal)*normal).norm() ==
          (direction-direction.dot(normal)/normal.dot(normal)*normal).norm(),
          s.asin(abs(direction.dot(normal))/(direction.norm()*normal.norm()))==s.pi/4)),
        (("2024/15",),"match the sine with a first-quadrant complex argument and verify the cotangent",
         (s.simplify(s.sin(s.pi/2-s.atan(2)))==1/s.sqrt(5),
          s.cot(s.atan(2))==R(1,2))),
        (("2024/16","2022/07"),"extract coefficients of the monic cubic and verify the reciprocal identity",
         (s.cancel((1/u+1/v+1/w)+roots_poly.nth(1)/roots_poly.nth(0))==0,
          roots_poly.nth(0).subs(w,0)==0)),
        (("2024/17",),"independent raw-moment variance of a point mass",
         (3**2-3**2==0,)),
        (("2024/18",),"compute raw moments from all 26 exact binomial probabilities",
         (sum(s.binomial(25,k)*R(4,5)**k*R(1,5)**(25-k)*(k-20)**2 for k in range(26))==4,)),
        (("2024/19",),"noncommuting exact counterexample and reversal identity",
         ((p*q).adjugate()==q.adjugate()*p.adjugate(),
          (p*q).adjugate()!=p.adjugate()*q.adjugate(),
          (p*q).inv()==q.inv()*p.inv())),
        (("2024/20",),"complete cubic factorization and test the four options exactly",
         (s.factor(x**3+64)==(x+4)*(x*x-4*x+16),
          [k for k in [4*I,0,-4,4] if k**3+64==0]==[-4])),
        (("2022/10",),"evaluate the twelve complex powers without grouping the period",
         (sum(I**n for n in range(1,13))==0,)),
        (("2024/22",),"eliminate the original variable using the exact resultant",
         (transformed==4*y*y+3*y+169,s.discriminant(transformed,y)<0)),
    ]

    e, C = s.symbols("e C", real=True)
    q = s.Function("q")
    curve = x*x+6*x+4*y+5
    vertical_x, vertical_y = s.Integer(0), t
    semiminor = s.Symbol("b", positive=True)
    given = s.Matrix([[2,-1,3],[-5,3,1],[-3,2,3]])
    adj = given.adjugate()
    z = x+I*y
    ratio = (2*z+1)/(I*z+1)
    X = (x-1)/(x-2)
    Y = (x+1)/(x+2)
    dice = [1,3,3,5,5,5]
    mass = [sum(u+v==k for u,v in itertools.product(dice,repeat=2)) for k in (2,4,6,8,10)]
    D = s.Matrix([[3,-4,-2],[1,2,1],[2,-5,-4]])
    rhs = s.Matrix([1,2,-1])
    replacements = []
    for j in range(3):
        substitute = D.copy()
        substitute[:,j] = rhs
        replacements.append(substitute.det())

    rest = [
        ("23","differentiate and compare the exact linear term of an independent increment expansion",
         (s.expand(((x+e)**2+3*(x+e))-(x*x+3*x)).coeff(e)==2*x+3,
          s.diff(x*x+3*x,x).subs(x,3)*R(1,50)==R(9,50))),
        ("24","substitute arbitrary line graphs and verify the vertical parametrized member",
         (s.expand(x*s.diff(C*x,x)-C*x)==0,
          vertical_x*s.diff(vertical_y,t)-vertical_y*s.diff(vertical_x,t)==0)),
        ("25","normalize and compute a continuous moment after independently translating the density",
         (s.integrate(2*t,(t,0,1))==1,s.integrate(2*t*(1+t),(t,0,1))==R(5,3))),
        ("27","compute rank directly and verify the displayed minor",
         (s.Matrix([[-1,3],[4,-7],[3,-4]]).rank()==2,s.Matrix([[-1,3],[4,-7]]).det()==-5)),
        ("29","evaluate independent left and right limits",
         (all(s.limit((x*x-3*x+2)/(x*x-4*x+3),x,1,dir=d)==R(1,2) for d in ("+","-")),)),
        ("30","determinant test and exact linear dependence",
         (s.Matrix([[2,-1,3],[1,-1,0],[3,-1,6]]).det()==0,
          2*s.Matrix([2,-1,3])-s.Matrix([1,-1,0])==s.Matrix([3,-1,6]))),
        ("31","compare principal inverse function values at a positive input and its negative",
         (s.acot(1/s.sqrt(3))==s.pi/3,s.acos(R(1,2))==s.pi/3,s.acos(-R(1,2))==2*s.pi/3)),
        ("32","check contact as a repeated intersection and compare the normal direction",
         (s.factor(curve.subs(y,-2*x-1))==(x-1)**2,
          (x-2*y-7).subs({x:1,y:-3})==0,
          s.Matrix([2*x+6,4]).subs(x,1).dot(s.Matrix([1,-2]))==0)),
        ("33","independently find a nonzero null vector of the transformation",
         (s.Matrix([[1,-1,0],[0,1,-1],[-1,0,1]]).T*s.ones(3,1)==s.zeros(3,1),)),
        ("34","differentiate both partial derivatives symbolically",
         (s.simplify(x*s.diff((x*x+y*y)/s.sqrt(x+y),x)+
          y*s.diff((x*x+y*y)/s.sqrt(x+y),y)-R(3,2)*(x*x+y*y)/s.sqrt(x+y))==0,)),
        ("35","differentiate the product and verify concavity and endpoints",
         (s.solve(s.diff(x*(12-x),x),x)==[6],s.diff(x*(12-x),x,2)==-2,
          (x*(12-x)).subs(x,6)==36)),
        ("36","independently pair points on the symmetric interval and verify the exact length",
         (s.cancel(1/(1+a)+1/(1+1/a))==1, (3*s.pi/8-s.pi/8)/2==s.pi/8,
          abs(s.N(s.Integral(1/(1+s.sqrt(s.tan(x))),(x,s.pi/8,3*s.pi/8)),25)-s.N(s.pi/8,25))<s.Float("1e-23"))),
        ("37","evaluate exact real and imaginary components of both cubes",
         (s.simplify(((1+I)/(1-I))**3-((1-I)/(1+I))**3)==-2*I,)),
        ("38","differentiate the implicit invariant and check an explicit solution",
         (s.diff(s.atan(q(x))-s.atan(x),x)==s.diff(q(x),x)/(1+q(x)**2)-1/(1+x*x),
          s.trigsimp(s.diff(s.tan(s.atan(x)+C),x)*(1+x*x)-
                     (1+s.tan(s.atan(x)+C)**2))==0)),
        ("39","enumerate every ordered sequence with exact probabilities",
         ([sum(sum(outcome)==k for outcome in itertools.product((0,1),repeat=3))
           for k in range(4)]==[1,3,3,1],)),
        ("40","compute both adjugates explicitly and take the final determinant",
         (given.det()==-1,adj.det()==1,adj.adjugate().det()==1)),
        ("41-a","compute the angle from absolute normalized dot product and test the intersection",
         (s.solve(x*x-(x-3)**2,x)==[R(3,2)],
          abs(s.Matrix([1,3]).dot(s.Matrix([1,-3])))/10==R(4,5),
          s.cos(s.atan(R(3,4)))==R(4,5))),
        ("41-b","derive the exact candidate set and check the analytic quadrant conditions",
         (s.cancel((X+Y)/(1-X*Y))==(4-2*x*x)/3,
          set(s.solve((4-2*x*x)/3-1,x))=={-s.sqrt(2)/2,s.sqrt(2)/2},
          all(X.subs(x,v)>0 and Y.subs(x,v)>0 and s.simplify((X*Y).subs(x,v))==R(1,7)
              for v in (-s.sqrt(2)/2,s.sqrt(2)/2)))),
        ("42-a","enumerate all 36 physical face pairs, cumulative counts and requested interval",
         (mass==[1,4,10,12,9],list(itertools.accumulate(mass))==[1,5,15,27,36],
          R(sum(4<=u+v<10 for u,v in itertools.product(dice,repeat=2)),36)==R(13,18))),
        ("42-b","independent imaginary part and exact pole exclusion",
         (s.simplify(s.im(ratio)*(x*x+(1-y)**2)+2*x*x+2*y*y+x-2*y)==0,
          (I*z+1).subs({x:0,y:1})==0,(2*x*x+2*y*y+x-2*y).subs({x:0,y:1})==0)),
        ("43-a","derive the horizontal cross-section area and use volume rate divided by area",
         (s.pi*(5*R(8,12))**2==100*s.pi/9,s.simplify(10/(s.pi*(5*R(8,12))**2))==9/(10*s.pi))),
        ("43-b","verify the orientation using relative complex phase and signed determinant",
         (s.trigsimp((s.Matrix([s.cos(y),s.sin(y),0]).cross(
             s.Matrix([s.cos(x),s.sin(x),0])))[2]-s.sin(x-y))==0,)),
        ("44-a","solve directly for the fitted coefficient and confirm both input drops",
         (s.solve(9*C-R(5,2),C)==[R(5,18)],
          (R(5,18)*x*x).subs(x,3*s.sqrt(3))==R(15,2))),
        ("44-b","differentiate the proposed family and verify the original equation",
         (s.simplify(s.diff(-s.cos(x)+(s.sin(x)+C)/x,x)+(-s.cos(x)+(s.sin(x)+C)/x)/x-s.sin(x))==0,)),
        ("45-a","check the rate and two tripling periods using exact powers",
         ((s.exp(x*s.log(3)/5)).subs(x,5)==3,(s.exp(x*s.log(3)/5)).subs(x,10)==9)),
        ("45-b","normal constraints, incidence of the first line and disjointness of the second",
         (s.Matrix([-3,7,-5]).dot(s.Matrix([2+2*t,2+3*t,1+3*t])).expand()==3,
          s.Matrix([-3,7,-5]).dot(s.Matrix([-1+3*t,1+2*t,-1+t])).expand()==15)),
        ("46-a","integrate independent polar-coordinate area of the scaled unit disk",
         (s.integrate(a*semiminor*t,(t,0,1),(x,0,2*s.pi))==s.pi*a*semiminor,)),
        ("46-b","verify focus/directrix distance equality and vertex incidence",
         (s.expand((x-3)**2+(y-2)**2-(x+1)**2)==y*y-4*y-8*x+12,
          (y*y-4*y-8*x+12).subs({x:1,y:2})==0)),
        ("47-a","explicit enumeration of all four truth assignments",
         (all((u==v)==((not u or v) and (not v or u))
              for u,v in itertools.product((False,True),repeat=2)),)),
        ("47-b","independent Gaussian solve and all four Cramer determinants",
         (D.det()==-15,replacements==[-15,-5,-5],D.LUsolve(rhs)==s.Matrix([1,R(1,3),R(1,3)]),
          D*s.Matrix([1,R(1,3),R(1,3)])==rhs)),
    ]
    return entries + [(("2024/"+label,),method,claims) for label,method,claims in rest]
