from sympy import *
a,b,c,d,t=symbols('a b c d t',real=True)
A=Matrix([[a,b],[c,d]])
assert A.adjugate()==Matrix([[d,-b],[-c,a]])
W=Matrix([[cos(t),-sin(t)],[sin(t),cos(t)]])
assert trigsimp(W.T*W)==eye(2) and trigsimp(W*W.T)==eye(2)
M=Matrix([[1,sin(t),-cos(t)],[cos(t),-1,1],[sin(t),1,-1]])
assert [i+1 for i,v in enumerate([2*pi/3,3*pi/4,5*pi/6,pi/4]) if simplify(M.det().subs(t,v))==0]==[2,4]
for n in range(2,5):
 X=Matrix(n,n,symbols(f'x:{n*n}'))
 if n<=3:
  assert (X*X.adjugate()).expand()==(X.adjugate()*X).expand()==eye(n)*X.det().expand()
 for s in [-2,0,3]:
  A=eye(n);A[0,0]=s;A[0,1]=3;B=eye(n);B[1,0]=4
  J=A.adjugate()
  assert J*A==A*J==eye(n)*s and J.det()==s**(n-1)
  assert J.T==A.T.adjugate() and (A*B).adjugate()==B.adjugate()*J
  assert (-3*A).adjugate()==(-3)**(n-1)*J
  assert J.adjugate()==s**(n-2)*A and J.adjugate().det()==s**((n-1)**2)
  if s:
   assert (A*B).inv()==B.inv()*A.inv() and A.inv().T==A.T.inv()
   assert J.inv()==A.inv().adjugate()==A/s and (-3*A).inv()==-A.inv()/3
   assert A.inv().det()==Rational(1,s) and A.inv().inv()==A
   if n==3:
    assert sign(s)*J/sqrt(J.det())==A.inv() and sign(s)*J.adjugate()/sqrt(J.det())==A
   y=ones(n,1)
   for j in range(n):
    D=A.copy();D[:,j]=y
    assert D.det()/s==(A.inv()*y)[j]
for m,n,r in [(2,3,2),(3,2,2),(3,3,3),(2,2,0),(3,3,1),(3,3,2)]:
 A=zeros(m,n)
 for i in range(r):A[i,i]=1
 assert A.rank()==r==A.T.rank()==len(A.rref()[1])
 assert len(A.nullspace())==n-r
 assert A.row_join(zeros(m,1)).rank()==r
 if m>r:assert A.row_join(ones(m,1)).rank()==r+1
print('PASS symbolic cofactors, rotation, Q22 options, signed adjoints, inverses, singular cases, Cramer, ranks and solution dimensions')
