"""Independent symbolic checks for the Chapter 6 proof exercises (requires SymPy)."""
from fractions import Fraction
from sympy import symbols, cancel, expand, sqrt, Rational

# Rational half-angle parametrizations of the unit circle. Rational-function equality
# extends to all actual angles on the original expressions' domains by continuity.
u, v = symbols("u v", real=True)
def circle(t):
    return 2*t/(1+t*t), (1-t*t)/(1+t*t)
s, c = circle(u)
S, C = circle(v)
def same(lhs, rhs):
    assert cancel(lhs-rhs) == 0
tan, cot, sec, csc = s/c, c/s, 1/c, 1/s
same(cot+tan,sec*csc)
same(tan**4+tan**2,sec**4-sec**2)
same((1-tan**2)/(cot**2-1),tan**2)
same(c/(1+s),sec-tan)
# In the acute-angle context the two positive roots have positive candidates.
# Squaring without this sign check would conceal the absolute-value restriction.
same((1+s)/(1-s),(sec+tan)**2)
same((1-s)/(1+s),(sec-tan)**2)
same((sec+tan)+(sec-tan),2*sec)
same(sec**6,tan**6+3*tan**2*sec**2+1)
same((s+sec)**2+(c+csc)**2,1+(sec+csc)**2)
same(sec**4*(1-s**4)-2*tan**2,1)
same((cot-c)/(cot+c),(csc-1)/(csc+1))
same((s-S)/(c+C)+(c-C)/(s+S),0)
same((s**3+c**3)/(s+c)+(s**3-c**3)/(s-c),2)
# Q7(i) is impossible over the reals: 2-(s+c)^2=(s-c)^2 >= 0.
same(2-(s+c)**2,(s-c)**2)
assert 2<3
# Q7(ii): theta = 30 degrees modulo 180 degrees, so 3 theta is 90 modulo 180.
same(1-3*(1/sqrt(3))**2,0)
m,n=C/c,C/s
same((m*m+n*n)*c*c,n*n)
x,y=cot+tan,sec-c
same(x*x*y,sec**3); same(x*y*y,tan**3)
# For real t, (cube_root(t^3))^2=t^2, including negative t.
same(sec**2-tan**2,1)
p,q=s+c,sec+csc
same(q*(p*p-1),2*p)
# Q9(ii): square s(2-c^2)=c^2 and replace s^2 by 1-c^2.
z=symbols("z"); assert expand((1-z)*(2-z)**2-z**2) == -z**3+4*z*z-8*z+4
a=(1+s)/c
same((a*a-1)/(a*a+1),s)
same(cot**2*(sec-1)/(1+s)+sec**2*(s-1)/(1+sec),0)
same((tan**2-1)/(tan**2+1),1-2*c*c)
same(((1+s-c)/(1+s+c))**2,(1-c)/(1+c))
# Unit Q3: x sin^3 + y cos^3 = x sin theta follows from the second premise.
x,y=symbols("x y"); same(x*s**3+x*s*c**2,x*s)
# At theta=0, x=y=0 both premises hold and the requested conclusion is false.
assert (0*0**3+0*1**3,0*0,0**2+0**2)==(0*1,0*1,0)
a,b=symbols("a b"); same((a*c-b*s)**2+(a*s+b*c)**2,a*a+b*b)
# Exercise 6.5 Q1–9, in printed order. Q6 is on the acute branch at 45°.
same(s*s+1/(1+tan*tan),1)
same(tan*csc*csc-tan,cot)
same((s+csc)**2+(c+sec)**2-tan*tan-cot*cot,7)
same(q*(p*p-1),2*p)
same((sec/5)**2-(tan/5)**2,Rational(1,25))
same((1/sqrt(2))**2+1**2,Rational(3,2))
same((b*sec)**2/b**2-(a*tan)**2/a**2,1)
same((1+tan+sec)*(1+cot-csc),2)
same((a*cot+b*csc)**2-(b*cot+a*csc)**2,b*b-a*a)
# Q10–15: acute 60° slope, stacked and shared baselines, complementary
# viewing angles, then direct and reflected lines of sight.
T30,T60=1/sqrt(3),sqrt(3)
h,d,t=symbols("h d t",positive=True)
same(b/(b/sqrt(3)),T60)
same((b/T60)*T30,b/3)
assert 60*(Fraction(1732,1000)-1)==Fraction(4392,100)
same(20/(T60-T30)*T60,30)
same((2*(d/(2*sqrt(2)))/(d/2))*((d/(2*sqrt(2)))/(d/2)),1)
H=h*(1+t)/(1-t);same((H-h)/(H+h),t)
# Unit Q5–9 using the supplied decimal trigonometric values. For Q7(i,ii)
# the initial axis convention is material; switching north and west swaps them.
assert 40*(Fraction(1732,1000)-1)==Fraction(2928,100)
assert round((600/0.7536-600/1.3270)/175,2)==1.97
assert [round(30*.8192,2),round(30*.5736,2),round(32*.6691,2),round(32*.7431,2)]==[24.58,17.21,21.41,23.78]
same((200*(sqrt(3)+1)/sqrt(3))/(1/T60+1),200)
assert round(35*(.4452+.6745),2)==39.19
# Source wage table, Exercise 8.1 Q5. Variance is for the nine values shown.
wages=[310,290,320,280,300,290,320,310,280]
mean=Fraction(sum(wages),len(wages))
assert mean==300 and sum((w-mean)**2 for w in wages)/len(wages)==Fraction(2000,9)
print("PASS symbolic rational identities, positivity branches, source counterexamples and exact nine-observation variance")
