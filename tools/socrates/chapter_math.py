"""Independent checks for specific chapter statements and edge cases."""
import sys
from fractions import Fraction as Q
from itertools import product, combinations, permutations
import math as m
import sympy as s

def chapter(key):
    x, y, z = s.symbols('x y z', real=True)
    n = s.symbols('n', integer=True, positive=True)
    a, b, c = s.symbols('a b c', positive=True)
    def same(left, right):
        assert s.simplify(s.trigsimp(left-right)) == 0, (left, right)
    def close(left, right):
        assert m.isclose(float(left), float(right), rel_tol=1e-9, abs_tol=1e-9), (left, right)
    if key == '12.1':
        A=s.Matrix([[2,3,5],[7,3,-5],[2,3,x]])
        same(A.det(),-15*(x-5))
        assert A.subs(x,5).row_join(s.Matrix([9,8,9])).rank()==2
        assert A.subs(x,5).row_join(s.Matrix([9,8,8])).rank()==3
        for k in [2,3,4]:
            A=s.diag(*range(2,2+k)); A[0,1]=3
            B=A.T
            J=A.adjugate()
            assert J.det()==A.det()**(k-1) and J.adjugate()==A.det()**(k-2)*A
            assert (A*B).adjugate()==B.adjugate()*J
            assert A.row_join(s.eye(k)).rref()[0][:,k:]==A.inv()
        print('PASS chapter', key)
        return
    if key == '12.2':
        for u,v in product(range(-3,4),repeat=2):
            w=complex(u,v)
            assert 1j*w==complex(-v,u)
            close(((abs(w)+u)/2)*((abs(w)-u)/2),v*v/4)
            if w:close(abs(w*w.conjugate()/abs(w)**2-1),0)
        for k in range(2,13):
            roots=[s.exp(2*s.pi*s.I*j/k).evalf() for j in range(k)]
            close(abs(complex(sum(roots))),0)
        print('PASS chapter', key)
        return
    if key == '12.3':
        P=(x-2)**2*(2*x-1)
        for sign in (-1,1):assert s.expand(x**3*P.subs(x,1/x)-sign*P)!=0
        for sign in (-1,1):
            P=x**3+2*x**2+sign*(2*x+1)
            same(x**3*P.subs(x,1/x),sign*P)
            same(P.subs(x,-sign),0)
        same((x-2-s.sqrt(3))*(x-2+s.sqrt(3)),x**2-4*x+1)
        same(s.discriminant(x**2+(a*x+b)**2-c**2,x),4*((1+a**2)*c**2-b**2))
        print('PASS chapter', key)
        return
    if key == '12.4':
        for v in [-.5,-.25,0,.25,.5]:close(3*m.asin(v),m.asin(3*v-4*v**3))
        for v in [.5,.75,1]:close(3*m.acos(v),m.acos(4*v**3-3*v))
        for u,v in product([-3,-1,-.5,0,.5,1,3],repeat=2):
            close(m.atan(u)+m.atan(v),m.atan2(u+v,1-u*v))
            if abs(u)<=1 and abs(v)<=1:
                close(m.sin(m.asin(u)+m.asin(v)),u*m.sqrt(1-v*v)+v*m.sqrt(1-u*u))
                close(m.acos(-u),m.pi-m.acos(u))
        close(m.asin(m.sin(2)),m.pi-2)
        print('PASS chapter', key)
        return
    if key == '12.5':
        for u,v,count in [(0,0,1),(5,-2,2),(3,0,3)]:
            assert len(set(s.real_roots(x**3+(2-u)*x-v)))==count
        for t in range(-4,5):
            same((a*t*t-a)**2+4*a*a*t*t,(a*t*t+a)**2)
            X,Y=5*m.cos(t),3*m.sin(t)
            close(m.hypot(X+4,Y)+m.hypot(X-4,Y),10)
            X,Y=3*m.cosh(t),4*m.sinh(t)
            close(abs(m.hypot(X+5,Y)-m.hypot(X-5,Y)),6)
        print('PASS chapter', key)
        return
    if key == '12.6':
        A,B,C,D=map(s.Matrix,([2,3,1],[1,4,-2],[0,3,2],[2,-1,1]))
        assert A.cross(B).dot(C.cross(D))==A.dot(C)*B.dot(D)-A.dot(D)*B.dot(C)
        assert A.cross(B.cross(C))==A.dot(C)*B-A.dot(B)*C
        assert A.cross(B).dot(C)==s.Matrix.hstack(A,B,C).det()
        P=lambda p:p-2*(p.dot(A)-3)*A/A.dot(A)
        assert P(P(B))==B and ((P(B)+B)/2).dot(A)==3
        print('PASS chapter', key)
        return
    if key == '12.7':
        same(s.series(s.sin(x),x,0,5).removeO(),x-x**3/6)
        for k in [3,4]:
            D=s.diff(x**k,x,2)
            assert D.subs(x,0)==0 and (D.subs(x,-1)*D.subs(x,1)<0)==s.sympify(k==3)
        same(s.limit((1+x)**(1/x),x,0),s.E)
        same(s.limit(s.sqrt(x*x+1)-x,x,s.oo),0)
        print('PASS chapter', key)
        return
    if key == '12.8':
        f=x**3+x*x*y+y**3
        same(x*f.diff(x)+y*f.diff(y),3*f)
        same(f.diff(x,y),f.diff(y,x))
        for sign in (-1,1):
            u=x*x+sign*y*y
            same(u.diff(x,2)+u.diff(y,2),2+2*sign)
            same(s.limit((x*y/(x*x+y*y)).subs(y,sign*x),x,0),s.Rational(sign,2))
        print('PASS chapter', key)
        return
    if key == '12.9':
        for i,j in product(range(4),repeat=2):
            same(s.integrate(x**i*(1-x)**j,(x,0,1)),s.factorial(i)*s.factorial(j)/s.factorial(i+j+1))
        same(s.integrate(s.sin(x)**4*s.cos(x)**6,(x,0,s.pi/2)),3*s.pi/512)
        same(s.integrate(x**2*s.exp(-3*x),(x,0,s.oo)),s.Rational(2,27))
        assert s.integrate(1/x,(x,1,s.oo))==s.oo
        print('PASS chapter', key)
        return
    if key == '12.10':
        f=b+(c-b)*s.exp(-a*x)
        same(f.diff(x),-a*(f-b))
        same(s.exp(-a*x).subs(x,s.log(2)/a),s.Rational(1,2))
        u=s.Function('u')(x)
        same(s.diff(u*x,x),u+x*u.diff(x))
        same(s.diff(x*x+c,x),2*x)
        print('PASS chapter', key)
        return
    if key == '12.11':
        for k,p in product(range(1,8),[Q(0),Q(1,3),Q(1)]):
            weights=[m.comb(k,i)*p**i*(1-p)**(k-i) for i in range(k+1)]
            assert sum(weights)==1
            assert sum((i-k*p)**2*w for i,w in enumerate(weights))==k*p*(1-p)
            assert sum((3*i+1)*w for i,w in enumerate(weights))==3*k*p+1
        print('PASS chapter', key)
        return
    if key == '12.12':
        for p,q in product([False,True],repeat=2):
            assert (p!=q)==((p or q) and not (p and q))
            assert ((not p) or q)==(q or (not p))
            assert (not(p and q))==((not p) or (not q))
        for k in range(2,16):
            for u in range(k):
                assert (m.gcd(u,k)==1)==any(u*v%k==1 for v in range(k))
        print('PASS chapter', key)
        return
    if key == '10.1':
        for A,B,C in product([set(),{0},{0,1}],repeat=3):
            for op in (set.union,set.intersection,set.difference):
                assert set(product(A,op(B,C)))==op(set(product(A,B)),set(product(A,C)))
        assert 2*(0+1)!=2*0+1
        print('PASS chapter', key)
        return
    if key == '10.2':
        for h,k in product(range(1,18),repeat=2):
            assert m.gcd(h,k)*m.lcm(h,k)==h*k
            assert m.gcd(h,k,12)==m.gcd(m.gcd(h,k),12)
            assert sum(j**3 for j in range(1,h+1))==(h*(h+1)//2)**2
            assert sum(5-3*j for j in range(k))==k*(10-3*(k-1))//2
        assert 2%6==8%6 and 1%6!=4%6
        print('PASS chapter', key)
        return
    if key == '10.3':
        same((2*a*x+b)**2-b**2+4*a*c,4*a*(a*x*x+b*x+c))
        for k in (-3,1,2):
            P=x*x;T=k*x*x-2*x+3
            assert s.degree(P-T/k,x)==1
        assert s.diag(1,0)*s.diag(0,1)==s.zeros(2)
        assert s.sqrt(x*x).subs(x,-2)==2
        for last,r in [(0,1),(1,2)]:assert s.Matrix([[1,2,3,0],[2,4,6,last]]).rank()==r
        print('PASS chapter', key)
        return
    if key == '10.4':
        for R,r,d in [(5,3,8),(4,2,7),(2,2,6)]:
            L=m.sqrt(d*d-(R-r)**2)
            close(m.hypot(L,R-r),d)
        assert Q(1,2)*Q(2,3)*Q(3,1)==1
        assert Q(-1,2)*Q(2,3)*Q(3,1)==-1
        same((a*b)**2,a**2*b**2)
        print('PASS chapter', key)
        return
    if key == '10.5':
        for u,v,w in [(1,2,3),(1,1,4),(5,3,-8)]:
            assert s.Matrix([[2,u,1],[2,v,1],[2,w,1]]).det()==0
        points=[(0,0),(4,0),(1,1),(0,3)]
        area=lambda pts:sum(u*v-r*t for (u,t),(r,v) in zip(pts,pts[1:]+pts[:1]))
        assert area(points)==7 and area(points[::-1])==-7
        same((a*y+b*x)/(a+b)-x,a*(y-x)/(a+b))
        print('PASS chapter', key)
        return
    if key == '10.6':
        for deg in [0,30,45,60,90]:
            u=s.pi*deg/180
            same(s.sin(u)**2+s.cos(u)**2,1)
            same(s.sin(s.pi/2-u),s.cos(u))
            if deg<90:same(s.cos(u)/(1+s.sin(u)),1/s.cos(u)-s.tan(u))
        assert s.cos(s.pi/2)==0 and s.sin(0)==0
        close(2+3*m.tan(m.pi/4),5)
        print('PASS chapter', key)
        return
    if key == '10.7':
        same(2*s.pi*a*(a+b)+3*s.pi*a*a-2*s.pi*a*a,s.pi*a*(2*b+3*a))
        V=s.pi*c*(a*a+a*b+b*b)/3
        same(V.subs(b,a),s.pi*a*a*c)
        same(V.subs(b,0),s.pi*a*a*c/3)
        assert 100**3==1000*1000
        print('PASS chapter', key)
        return
    if key == '10.8':
        vals=[1,1,4,8,8,8]
        for A in [-10,0,3,40]:
            U=[v-A for v in vals]
            assert Q(sum(v*v for v in U),6)-Q(sum(U),6)**2==Q(sum((v-5)**2 for v in vals),6)
        for i,j,k in product([0,1],repeat=3):
            assert (i or j or k)==i+j+k-i*j-i*k-j*k+i*j*k
            assert i*(1-j)==i-i*j
        print('PASS chapter', key)
        return
    if key == '9.1':
        for k in range(6):
            A=set(range(k))
            assert sum(set(v)<A for j in range(k+1) for v in combinations(A,j))==2**k-1
        for i,j,k in product([0,1],repeat=3):
            assert i*(1-j)*(1-k)==i-i*j-i*k+i*j*k
            assert (not(i or j))==((not i) and (not j))
        print('PASS chapter', key)
        return
    if key == '9.2':
        assert Q(126,990)==Q(1,10)+Q(27,990)
        for k in range(-5,6):same(s.sqrt(k*k),abs(k))
        for i in range(1,15):
            for j in range(1,15):
                same(s.sqrt(i*j),s.sqrt(i)*s.sqrt(j))
        for i,j in product(range(1,5),repeat=2):
            same(s.root(s.root(a,i),j),s.root(a,i*j))
        same(s.sqrt(12),2*s.sqrt(3))
        print('PASS chapter', key)
        return
    if key == '9.3':
        same((x+a)*(x+b)*(x+c),x**3+(a+b+c)*x**2+(a*b+b*c+c*a)*x+a*b*c)
        assert (1-1)**3==1+(-1)**3 and (1-1)**2!=1+(-1)**2
        assert s.rem(x**3+2,2*x+4,x)==-6
        for t in [0,1]:
            assert s.Matrix([[1,0,2],[2,0,4+t]]).rank()==1+t
        print('PASS chapter', key)
        return
    if key == '9.4':
        for u,v in [(3,4),(6,8),(5,12)]:
            O=s.Point(Q(u,2),Q(v,2))
            T=s.Triangle((0,0),(u,0),(0,v))
            assert T.orthocenter==s.Point(0,0) and T.circumcenter==O
            assert T.centroid==s.Point(Q(u,3),Q(v,3))
            assert T.inradius==(u+v-s.sqrt(u*u+v*v))/2
            same(2*s.sqrt(O.distance((0,0))**2-(v/2)**2),u)
        print('PASS chapter', key)
        return
    if key == '9.5':
        same(((x+y)/2+(y+z)/2+(z+x)/2)/3,(x+y+z)/3)
        T=s.Triangle((1,1),(7,1),(3,6))
        assert T.centroid==T.orthocenter+(T.circumcenter-T.orthocenter)*s.Rational(2,3)
        assert s.Point(-3,4).distance((0,0))==5
        print('PASS chapter', key)
        return
    if key == '9.6':
        for degree in [0,30,45,60,90]:
            u=s.pi*degree/180
            same(s.sin(s.pi/2-u),s.cos(u))
        for minute in range(60):
            base,extra=divmod(minute,6)
            assert base<=9 and extra<=5 and base*6+extra==minute
        assert round(m.cos(m.radians(19+59/60)),4)==.9398
        print('PASS chapter', key)
        return
    if key == '9.7':
        for u,v,w in [(3,4,5),(5,12,13),(6,8,10)]:
            h=Q(u+v+w,2)
            assert h*(h-u)*(h-v)*(h-w)==Q(u*v,2)**2
        assert (2*3)**3==8*3**3 and 100**3==1000**2
        print('PASS chapter', key)
        return
    if key == '9.8':
        from statistics import median, multimode
        assert median([2,2,2,5,9,9])==3.5
        assert set(multimode([1,1,5,5,7]))=={1,5}
        assert 3*1-2*sum([1,1,1,1,96])/5==-37
        assert 10+10*(5-2)/5==16
        assert 10+10*(5-2)/(10-2-3)==16
        print('PASS chapter', key)
        return
    if key == '9.9':
        S=set(range(1,7));A={1,3,5};B={1,2,3}
        assert len(A)+len(B)==len(S) and A&B=={1,3} and S-A-B=={4,6}
        assert len(set(product('RB',repeat=2)))==4 and len(set(permutations('RB')))==2
        for k in range(1,20):
            for j in range(k+1):assert 0<=Q(j,k)<=1 and Q(j,k)+Q(k-j,k)==1
        print('PASS chapter', key)
        return
    raise ValueError(key)


if __name__ == '__main__':
    from pathlib import Path
    files = Path(__file__).with_name('chapters').glob('*.json')
    names = sorted((p.stem for p in files), key=lambda k: (-int(k.split('.')[0]), int(k.split('.')[1])))
    if len(names) != 29:
        raise ValueError('Expected all 29 chapter packs')
    for name in sys.argv[1:] or names:
        chapter(name)
