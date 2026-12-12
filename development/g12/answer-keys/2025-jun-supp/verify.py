from sympy import *
x,y,z,k,t,a,th=symbols('x y z k t a theta',real=True)
res={}
# Q1
A=Matrix([[cos(th),sin(th)],[-sin(th),cos(th)]]); print('Q1',simplify(A*A.adjugate()))
# Q2 numeric
import cmath,random
for _ in range(3):
    w=cmath.exp(1j*random.random()*6); print('Q2',abs((1+w)/(1+w.conjugate())-w)<1e-12)
# Q3
print('Q3',solve(Eq(k**2-36,0),k))
# Q5
print('Q5 r2',  Rational(4)+9-3)
# Q7
print('Q7',Rational(28,5)-6)
# Q9
av=Matrix([2,3,-1]);b=Matrix([1,2,-5]);c=Matrix([3,5,-1])
v=av.dot(c)*b-av.dot(b)*c; print('Q9',v.T, av.dot(v))
# Q10
print('Q10',solve([y**2-x*y+9,2*y-x],[x,y]))
# Q11
c_=symbols('c',positive=True); print('Q11',solve(Eq(-1/c_**2,(Rational(1,9)-1)/8),c_))
# Q13
print('Q13',integrate(Abs(x),(x,-1,2)))
# Q14
f=Function('f'); print('Q14 f(1)=',Rational(1,2))
# Q16
p=symbols('p',positive=True); q=1-p; print('Q16',solve(Eq(p,3*p*q),p), 1-solve(Eq(p,3*p*q),p)[0])
# Q17
print('Q17',4*Rational(2,5)*Rational(3,5))
# Q22
I_=I; print('Q22',I**1947+I**1950)
# Q23
print('Q23',solve(x**4-5*x**2+6,x))
# Q24
print('Q24',acos(cos(7*pi/6)), N(acos(cos(7*pi/6))), N(5*pi/6))
# Q25
print('Q25',Rational(1,4)+1+3)
# Q26
print('Q26',limit((x**2+17*x+29)/x**4,x,oo))
# Q27
w=x**2*y+y**2*z+z**2*x; print('Q27',[diff(w,v_) for v_ in (x,y,z)])
# Q30
print('Q30',integrate(1/(9+x**2),(x,0,a)), solve(Eq(atan(a/3)/3,pi/12),a))
# Q31
print('Q31',solve([2*x-y-8,3*x+2*y+2],[x,y]))
# Q33,34
print('Q34',N(2*atan(Rational(1,2))+atan(Rational(1,7))-atan(Rational(31,17))))
# Q35
f=2*x**3-3*x**2-12*x+5
print('Q35',[(v_,f.subs(x,v_)) for v_ in (-2,-1,2,4)])
# Q36
print('Q36',Matrix([-3,1,1]),Matrix([6,-2,-2]))
# Q37
print('Q37',4*pi*100*Rational(1,10),N(40*pi))
# Q38
print('Q38',N(Integral(sqrt(x)/(sqrt(5-x)+sqrt(x)),(x,2,3)).evalf()))
# Q39
from math import comb
print('Q39',comb(10,2),comb(6,2),6*4,comb(4,2))
# Q41a
print('Q41a',solve([4*x+3*y+6*z-25,x+5*y+7*z-13,2*x+9*y+z-1],[x,y,z]))
M=Matrix([[4,3,6,25],[1,5,7,13],[2,9,1,1]]); print(M.rref())
# 41b
print('Q41b',solve([x**2+4*y**2-8,x**2-2*y**2-4],[x,y]))
# 42a
print('Q42a',simplify((19-7*I)/(9+I)),simplify((20-5*I)/(7-6*I)),expand((2-I)**12+(2+I)**12),expand((2+I)**2),expand((2+I)**4),expand((2+I)**8),expand((2+I)**12))
# 42b
print('Q42b',integrate(3-x-2*sqrt(x),(x,0,1)), integrate(y**2/4,(y,0,2))+integrate(3-y,(y,2,3)))
# 43b
yy=Function('y'); xs=symbols('x',positive=True)
print('Q43b',dsolve(yy(xs).diff(xs)+yy(xs)/(xs*log(xs))-sin(2*xs)/log(xs)))
# 44a
n1=Matrix([1,2,-3]);bb=Matrix([3,-1,1]);n=n1.cross(bb);print('Q44a',n.T,n.dot(Matrix([1,-2,4])))
# 45a
print('Q45a',solve(x**4-10*x**3+26*x**2-10*x+1,x))
# 45b
print('Q45b',sqrt(9*(1-Rational(9,4)/36)),N(sqrt(9*(1-Rational(9,4)/36))))
# 46a
print('Q46a',N(10000*exp(Rational(75,1000)),10))
# 47a
kk=symbols('kk'); print('Q47a',solve(10*kk**2+9*kk-1,kk))
kv=Rational(1,10); fs=[kv,2*kv,3*kv,2*kv,kv**2,2*kv**2,7*kv**2+kv]; print(sum(fs),fs,sum(fs[:3]),sum(fs[2:5]),[sum(fs[:i+1]) for i in range(7)])
# 47b
X,Y=symbols('X Y'); print('Q47b',expand(13*(X+7)**2+49*(Y-1)**2-637))
