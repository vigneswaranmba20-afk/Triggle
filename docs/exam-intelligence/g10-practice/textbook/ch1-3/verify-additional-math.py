"""Exact cross-checks for extra roots, original restrictions, systems and sequence examples."""
import sympy as s
from math import gcd, lcm

a,b,c,x,y,z,t = s.symbols('a b c x y z t', real=True)
F=s.Rational
def solve3(eqs):
    return s.linsolve(eqs,(x,y,z))
# The reciprocal unknowns in (ii) are 2, 3 and 4, all nonzero.
assert solve3([x+y+z-5,2*x-y+z-9,x-2*y+3*z-16]) == {(2,-1,4)}
assert solve3([x-2*y+4,y-z+1,2*z+3*x-14]) == {(2,3,4)}
assert solve3([x+20-3*y/2-10,3*y/2+10-2*z-5,2*z+5-110+y+z]) == {(35,30,25)}
assert solve3([x+2*y-z-6,-3*x-2*y+5*z+12,x-2*z-3]) == {(2*z+3,(3-z)/2,z)}
assert solve3([2*y+z-3*(-x+1),-x+3*y-z+4,3*x+2*y+z+F(1,2)]) == s.EmptySet
assert len(solve3([(y+z)/4-(z+x)/3,(z+x)/3-(x+y)/2,x+y+z-27]).free_symbols) == 0
assert solve3([x+y+z-159,z/2+y/3+x/4-65,z-4-4*(x-4)]) == {(24,51,84)}
assert solve3([x+y+z-11,100*z+10*y+x-5*(100*x+10*y+z)-46,x+2*y-z]) == {(1,3,7)}
assert solve3([x+y+z-12,5*x+10*y+20*z-105,5*y+10*x+20*z-125]) == {(7,3,2)}

# 3.7/3.8. Lost input exclusions cannot be recovered from the reduced numerator.
assert s.factor(100*x**8*y**4*z**4) == 100*x**8*y**4*z**4
assert s.factor(x*x-x/2+F(1,16)) == (4*x-1)**2/16
assert s.factor(81*(b-c)**4*(a-b)**12*(b-c)**4) == 81*(a-b)**12*(b-c)**8
assert s.expand((x*x-4*x+4)**2) == x**4-8*x**3+24*x*x-32*x+16
assert s.expand((x*x-4*x-4)**2) == x**4-8*x**3+8*x*x+32*x+16
# 3.13 Q4 is conditional. Classify the non-quadratic inputs explicitly.
f=(a-b)*x*x-6*(a+b)*x-9*(a-b)
assert s.expand(s.discriminant(f,x) - 72*(a*a+b*b)) == 0
assert f.subs(a,b) == -12*b*x and f.subs({a:0,b:0}) == 0
# 3.13 Q3 and Q5. Double-root necessities factor to the stated conclusions.
assert s.factor(s.discriminant((a-b)*x*x+(b-c)*x+c-a,x)) == (2*a-b-c)**2
assert s.expand(s.discriminant((c*c-a*b)*x*x-2*(a*a-b*c)*x+b*b-a*c,x)-4*a*(a**3+b**3+c**3-3*a*b*c))==0

# 2.2. Cross-check the complete integer solution or the exceptional literal reading.
assert [pow(4,n,10) for n in range(1,5)] == [4,6,4,6]
assert all((2**n*5**m)%10==0 for n in range(1,5) for m in range(1,5))
assert gcd(252525,363636)==10101 and 13824==2**9*3**3
assert s.factorint(113400)=={2:3,3:4,5:2,7:1}
assert (lcm(408,170),gcd(408,170))==(2040,34)
assert (999999//lcm(24,15,36))*lcm(24,15,36)==999720
assert 7+lcm(35,56,91)==3647 and all(7%d==7 for d in [35,56,91])
assert lcm(*range(1,11))==2520
print('Passed exact systems, repeated-root proofs, domain checks and complete Ex 2.2 arithmetic.')

# 2.3 to 2.5. Verify retained questions as well as the new release batches.
assert [(n) for n in range(1,9) if (71-n)%8==0] == [7]
assert (78 + 5) % 5 == 3 and (89-(2+3))%4 == 0
assert [n for n in range(1,36) if n%7==0 and (96-n//7)%5==0] == [7]
assert [n for n in range(6) if (5*n-4)%6==0] == [2]
assert (7*13-3)%17==3 and [n for n in range(11) if (3*n-2)%11==0]==[8]
assert (7+100)%24==11 and (23-15)%24==8 and (1+45)%7==4
assert 9%7==2 and (1+6)%7==0 and pow(2,81,17)==2
assert (23*60+30 + 11*60 - 270) == 24*60+360
assert [8*3**i for i in range(3,6)] == [216,648,1944]
assert [5-4*i for i in range(3,6)] == [-7,-11,-15]
assert [F(n,(n+1)**2) for n in range(4,7)] == [F(4,25),F(5,36),F(6,49)]
assert [n**3-2 for n in range(1,5)]==[-1,6,25,62]
assert [(-1)**(n+1)*n*(n+1) for n in range(1,5)]==[2,-6,12,-20]
assert [2*n*n-6 for n in range(1,5)]==[-4,2,12,26]
assert [n*n+1 for n in range(1,5)]==[2,5,10,17]
assert [F(n-1,n) for n in range(1,4)] == [0,F(1,2),F(2,3)]
assert [5*n-2 for n in range(1,5)]==[3,8,13,18]
assert [F(5*n,n+2) for n in [6,13]] == [F(15,4),F(13,3)]
assert [4-n*n for n in [4,11]]==[-12,-117]
assert F(8**2-1,8+3)==F(63,11) and F(15**2,2*15+1)==F(225,31)
r=[1,1]
for n in range(4): r.append(2*r[-1]+r[-2])
assert r==[1,1,3,7,17,41]
def difference(values):
    return {s.simplify(v-u) for u,v in zip(values,values[1:])}
assert difference([a-3,a-5,a-7])=={-2} and len(difference([F(1,n) for n in range(2,6)]))>1
assert difference([9,13,17,21,25])=={4} and difference([-F(1,3),0,F(1,3),F(2,3)])=={F(1,3)}
assert len(difference([1,-1,1,-1]))>1
for initial,step,values in ((5,6,[5,11,17,23]),(7,-5,[7,2,-3,-8]),(F(3,4),F(1,2),[F(3,4),F(5,4),F(7,4),F(9,4)])):
    assert [initial+i*step for i in range(4)]==values
assert (-3+2,4-7)==(-1,-3) and 4-14-(4-7)==-7
assert -11-18*4==-83 and 16+(15-1)*(-5)==-54
ap=list(range(9,184,6)); assert ap[14:16]==[93,99] and len(ap)==30
d=s.symbols('d')
assert s.expand(9*(a+8*d)-15*(a+14*d)) == s.expand(-6*(a+23*d))
assert s.solve(2*(18-x)-(3+x)-(5*x+1),x)==[4]
assert [3+7*i for i in range(5)]==[3,10,17,24,31] and 20+29*2==78
assert s.solve(9*(9-d)*(9+d)-288,d)==[-7,7]
assert s.solve(9*(a+5*d)-7*(a+7*d),a)==[2*d] and s.cancel((2*d+8*d)/(2*d+12*d))==F(5,7)
assert sum([-3,0,3])==0 and sum([3,6,9])==18
assert 15000-13000+30*(1500-900)==20000
print('Passed source-specific arithmetic for 48 additional Ex 2.3–2.5 task leaves.')
