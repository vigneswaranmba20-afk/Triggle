"""Additional exact checks for the older/bundled cards in exercises 2.6–2.10 and Unit 2."""
from fractions import Fraction as F
from math import gcd, lcm
from itertools import accumulate

# Exercise 2.6. The earlier release test covers five newer records separately.
assert sum(range(3, 3 + 4*40, 4)) == 3240
assert sum(102 - 5*k for k in range(27)) == 999
assert sum(range(5, 5 + 2*20, 2)) == 480
d = F(125, 104 - 4)
assert sum((n-4)*d for n in range(1,36)) == F(1225,2)
assert sum(range(1,450,2)) == 50625
assert sum(n for n in range(603,902) if n % 4) == 168448
payments = [4800 - 50*k for k in range(10)]
assert (sum(payments), sum(payments)-40000) == (45750,5750)
assert list(accumulate(400 + 300*k for k in range(20)))[-1] == 65000
bricks = [100 - 2*k for k in range(30)]
assert (bricks[-1], sum(bricks)) == (42,2130)

# Exercise 2.7. Compare consecutive ratios before classifying a sequence.
def ratios(xs):
    return {F(b,a) for a,b in zip(xs,xs[1:])}
assert ratios([3,9,27,81]) == {3}
assert len(ratios([4,44,444,4444])) > 1
assert ratios([F(5,10), F(5,100), F(5,1000)]) == {F(1,10)}
assert ratios([F(1,3),F(1,6),F(1,12)]) == {F(1,2)}
assert len(ratios([120,60,30,18])) > 1
assert [6*3**k for k in range(3)] == [6,18,54]
assert [1000*F(2,5)**k for k in range(3)] == [1000,400,160]
assert 729*F(1,3)**6 == 1
# (x+12)^2 - (x+6)(x+15) simplifies to 3x+54.
assert (F(-18)+12)**2 == (-18+6)*(-18+15)
assert (4*2**11, F(1,3)**7) == (8192,F(1,2187))
assert F(32805**2,1215) == 885735
assert 768*2**2 == 3072
# Equal differences of exponents give equal successive ratios of powers of three.
for a,d in [(0,0),(1,2),(-5,-3)]:
    assert ratios([F(3)**(a+k*d) for k in range(3)]) == {F(3)**d}
a,b = 20000*F(106,100)**3,22000*F(103,100)**3
assert a == F(2382032,100) and round(b,2) == F(2403999,100) and round(b-a,2) == F(21967,100)
# Q12 is a false unrestricted assertion. d=1/2 gives the three exponents -1/2, 1, -1/2.
assert ratios([1,-1,1]) == {-1}
assert 1**(-.5)*(-1)**1*1**(-.5) == -1

# Exercise 2.8. Infinite sums use |r|<1.
assert sum(5*3**k for k in range(6)) == 1820
assert F(46872,sum(5**k for k in range(6))) == 12
assert (9/(1-F(1,3)),21/(1-F(2,3))) == (F(27,2),63)
assert 1-F(8)/F(32,3) == F(1,4)
assert 3*2**9 == 1536 and sum(3*2**i for i in range(10)) == 3069

# Exercise 2.9. Rectangular areas and cube identities can be checked by enumerating the sums.
assert sum(range(1,26)) == 325 and sum(k**3 for k in range(1,26)) == 105625
assert sum(k**3 for k in range(1,21)) == 44100 and sum(range(1,21)) == 210
assert sum(k**3 for k in range(1,16)) == 14400
assert sum(k**3 for k in range(1,10)) == 2025
assert sum(k*k for k in range(10,25)) == 4615

# Exercise 2.10. Check all fifteen source choices, including zero-remainder cases.
for b in range(1,10):
    for a in range(1,40):
        q,r=divmod(a,b)
        assert a == q*b+r and 0<=r<b
assert divmod(6,3)==(2,0)
assert {k**3%9 for k in range(9)} == {0,1,8}
assert (gcd(65,117)+117)//65 == 2
assert 7*13*19 == 1729
assert lcm(*range(1,11))==2520
assert pow(7,4,100)==1
fib=[1,3]
while len(fib)<5:
    fib.append(sum(fib[-2:]))
assert fib[-1]==11
assert [x for x in [4551,10091,7881,13531] if (x-1)%4==0] == [7881]
for d in [-7,0,3]:
    a=-12*d
    assert 6*(a+5*d)==7*(a+6*d) and a+12*d==0
    assert sum(a+k*d for k in range(31))==31*(a+15*d)
    assert (a+11*d)-(a+5*d)==6*d==(a+17*d)-(a+11*d)
assert sum(1+4*k for k in range(8))==120
assert 2**65-sum(2**k for k in range(65))==1
assert F(1,18)*F(2,3)==F(1,27)
assert sum(k**3-k for k in range(1,16))==14280

# Unit cases extending the release gate. Tamil Q7 requests equality with d, which can fail.
assert 4*26+3==107 and 4*0+3!=107
assert sorted((q for q in range(-100,101) if 4*q+3==107))==[26]
for d in [1,5,9]:
    gap=lambda n: (7+(n-1)*d)-(2+(n-1)*d)
    assert gap(10)==gap(21)==5 and (gap(10)==d)==(d==5)
for k in range(1,20):
    capacity=F(35,k)
    assert 175/capacity==5*k and 105/capacity==3*k
assert round(45000*F(85,100)**3)==27636
print("Passed exact and enumerative checks for earlier cards and the language-specific source exceptions.")
