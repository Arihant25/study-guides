"""Recomputes every number used in the worked answers. Run: python tools/verify.py"""
from math import comb, gcd, log, sqrt, exp, isqrt
import cmath, itertools, random
ok=lambda n,c:(print(('ok   ' if c else 'FAIL ')+n), c)[1]
R=[]
t=lambda n,c:R.append(ok(n,bool(c)))
# PS1.5b: a period that fits the first 2*tmax letters of a periodic stream fits the whole stream
good=True
for tt in range(1,6):
  for key in itertools.product(range(2),repeat=tt):
    s=[key[i%tt] for i in range(60)]
    for p in range(1,6):
      if all(s[i]==s[i+p] for i in range(10-p)): good&=all(s[i]==s[i+p] for i in range(60-p))
t('PS1.5 period from 2*tmax letters',good)
# PS1.3 perfect msb oracle, and the (r+1)th lsb oracle
def order_gen(p):
  return next(g for g in range(2,p) if len({pow(g,i,p) for i in range(p-1)})==p-1)
for p in (41,97,113):
  g=order_gen(p); M=p-1; L={pow(g,x,p):x for x in range(M)}
  r=0; s=M
  while s%2==0: s//=2; r+=1
  a=b=True
  for x in range(M):
    y=pow(g,x,p); bits=[int(2*L[pow(y,2**i,p)]>=M) for i in range(12)]
    lo=sum(v/2**(i+1) for i,v in enumerate(bits)); a&= (int(-(-lo*M//1))==x) or abs(lo*M-x)<1
    k=x>>r; yy=pow(g,(k<<r),p); h=pow(g,2**r,p); rec=0
    for i in range(s.bit_length()):
      bit=(L[yy]>>r)&1; rec|=bit<<i; yy=pow(yy*pow(h,-bit,p)%p,(s+1)//2,p)
    b&=rec==k
  t(f'PS1.3 msb and (r+1)th lsb, p={p}',a and b)
# PS1.10
t('PS1.10 affine is 2-time secure',all(len({(a*m1+b)%23*23+(a*m2+b)%23 for a in range(23) for b in range(23)})==529 for m1,m2 in ((0,1),(3,17),(22,5))))
# PS2
U=[x for x in range(1,21) if gcd(x,21)==1]; t('PS2.3',U==[1,2,4,5,8,10,11,13,16,17,19,20] and 11*2%21==1 and pow(2,2403,21)==8)
q=.5+sqrt(.25+2*3500*log(2)); P=1;k=0
while P>.5: P*=1-k/3500;k+=1
print('   birthday estimate',q,'exact smallest',k, 'P(no repeat)',P); 
# Q2.1 fraction of squares a with a+1 a square
for p in (23,47,59,83,107):
  S={x*x%p for x in range(1,p)}; t(f'Q2.1 p={p}',sum((a+1)%p in S for a in S)==(p-3)//4)
t('Q2.10 factors',47*53==2491)
v=1;tr=[]
for bit in bin(1245)[2:]:
  v=v*v%2491; 
  if bit=='1': v=v*2%2491
  tr.append(v)
print('   1245 =',bin(1245),'left-to-right powers of 2:',tr)
sq=[2]
for i in range(10): sq.append(sq[-1]**2%2491)
print('   2^(2^i):',sq,'2^1245 =',pow(2,1245,2491),'square',pow(2,2490,2491))
f=lambda x:(7+2*x+3*x*x)%19
def rec(xs):
  s=0
  for i in xs:
    l=1
    for j in xs:
      if j!=i:l=l*j*pow(j-i,-1,19)%19
    s+=l*f(i)
  return s%19
t('Q2.15',[f(i) for i in range(1,6)]==[12,4,2,6,16] and all(rec(c)==7 for c in itertools.combinations(range(1,6),3)))
# PS4.13 exact hypergeometric value against the printed and the corrected bound
bad=0;good=True
for n in range(2,30):
  for a in range(0,n+1):
    for c in range(a,n+1):
      mu=a+c
      exact=comb(mu,a)*comb(2*n-mu,n-a)/comb(2*n,n); printed=comb(mu,a)*comb(2*n-mu,c)/comb(2*n,n)
      bad+=exact>printed*(1+1e-9); good&=exact<=(2*n+1)*exp(-((c-a)/n)**2*n)*(1+1e-9)
print('   PS4.13 cases where the printed bound is below the exact probability:',bad, '; n=3,a=0,c=1:',comb(5,3)/20,comb(5,1)/20); t('PS4.13 (2n+1)exp(-eps^2 n)',good)
# quantum
def K(*a): 
  o=[[1]]
  for m in a: o=[[x*y for x in r for y in s] for r in o for s in m]
  return o
def mul(a,b): return [[sum(a[i][k]*b[k][j] for k in range(len(b))) for j in range(len(b[0]))] for i in range(len(a))]
h=1/sqrt(2);I=[[1,0],[0,1]];H=[[h,h],[h,-h]];C=[[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]];X=[[0,1],[1,0]];Z=[[1,0],[0,-1]]
bell=[[h,0,0,h],[0,h,h,0],[h,0,0,-h],[0,h,-h,0]]
W=mul(K(H,I),C);W2=mul(C,K(H,I))
app=lambda M,v:[r[0] for r in mul(M,[[x] for x in v])]
t('PS4.15 CNOT then H sends Bell j to |j>',all(abs(app(W,b)[j]-1)<1e-9 for j,b in enumerate(bell)))
t('PS4.15 H then CNOT does not',not all(abs(abs(app(W2,b)[j])-1)<1e-9 for j,b in enumerate(bell)))
lin=lambda a,A,b,B:[[a*A[i][j]+b*B[i][j] for j in range(2)] for i in range(2)]
S=lin(-h,Z,-h,X);T=lin(h,Z,-h,X);psi=bell[3]
ev=lambda A,B:sum(x*y for x,y in zip(psi,app(K(A,B),psi)))
e=[ev(Z,S),ev(X,S),ev(X,T),ev(Z,T)];print('   CHSH terms',e);t('PS4.24',abs(e[0]+e[1]+e[2]-e[3]-2*sqrt(2))<1e-9)
t('PS4.25',[pow(5,i,21) for i in range(1,7)]==[5,4,20,16,17,1])
t('PS4.28',[pow(4,i,91) for i in range(1,7)]==[4,16,64,74,23,1] and gcd(63,91)==7 and gcd(65,91)==13)
# PS4.32
def rev(al,N=400000,seed=1):
  rnd=random.Random(seed);lead=0;tie=False;p=ho=0
  for _ in range(N):
    me=rnd.random()<al
    if tie:
      if me:p+=2
      else:ho+=2
      tie=False;lead=0
    elif me:lead+=1
    elif lead==0:ho+=1
    elif lead==1:tie=True;lead=0
    elif lead==2:p+=2;lead=0
    else:p+=1;lead-=1
  return p/(p+ho)
F=lambda a:(lambda rp,rh:rp/(rp+rh))(a*a*(4-2*a+a/(1-2*a)),(1-a)*(1+2*a-2*a*a))
for a in (.25,1/3,.4): print('   selfish',round(a,3),F(a),rev(a))
t('PS4.32 threshold 1/3',abs(F(1/3)-1/3)<1e-12 and F(.32)<.32 and F(.35)>.35 and abs(F(.4)-rev(.4))<.01)
print(sum(R),'of',len(R),'checks pass')
raise SystemExit(0 if all(R) else 1)
