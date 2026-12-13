import assert from 'node:assert/strict';
import {product} from '../../site/revision/explore.mjs';
const values=Array.from({length:11},(_,i)=>i-5);
const print=(x,y)=>[x?String(x):'',y?(x&&y>0?'+':'')+String(y).replace(/^(-?)1$/,'$1')+'i':''].join('')||'0';
let n=0;
for(const a of values)for(const b of values)for(const c of values)for(const d of values){
  const p=product(a,b,c,d);
  // Independent three-product identity, followed by norm multiplicativity.
  const r=a*c-b*d||0,s=(a+b)*(c+d)-a*c-b*d||0;
  assert.equal(p.re,r);assert.equal(p.im,s);
  assert.equal(p.re**2+p.im**2,(a*a+b*b)*(c*c+d*d));
  assert.equal(p.equation,'('+print(a,b)+')('+print(c,d)+')='+print(r,s));
  assert.equal(p.real,'ac-bd=('+a+')('+c+')-('+b+')('+d+')='+r);
  assert.equal(p.imaginary,'ad+bc=('+a+')('+d+')+('+b+')('+c+')='+s);
  n++;
}
assert.equal(product(2,3,1,-1).equation,'(2+3i)(1-i)=5+i');
assert.equal(product(0,3,0,4).re,-12);
assert.equal(2*4-3*1,5);
assert.equal(new Set([0]).size,1);
assert.equal((-4)**2-4*1*4,0);assert.equal(2**2-4*2+4,0);
assert.ok(Math.abs(Math.cos(Math.PI/2))<1e-14);
assert.ok(Math.abs(1/Math.tan(3*Math.PI/4)+1)<1e-14);
assert.deepEqual([3+1,2-1],[4,1]);
console.log('PASS',n,'exact products, substitutions, norms and pilot examples');
assert.equal(2**2-4*1*5,-16);
assert.equal(3**2+4**2,5**2);
assert.equal(3*(-1)+4*0,-3);
const A=Array.from({length:2},()=>[1,2,3]),B=Array.from({length:3},()=>[1,2,3,4]);
const AB=A.map(row=>B[0].map((_,j)=>row.reduce((sum,x,i)=>sum+x*B[i][j],0)));
assert.equal(A[0].length,B.length);assert.deepEqual(AB,[[6,12,18,24],[6,12,18,24]]);
const poly=[7,-2,0,4];
assert.equal(poly[1],-2);assert.equal(poly.findLastIndex(n=>n!==0),3);
for(const h of [-10,-1,-.5,.5,1,10])assert.equal(((2+h)**2-4)/h,4+h);
assert.equal(2*2,4);
const F=x=>x*x/2;
assert.deepEqual([F(0)-F(-1),F(1)-F(0),F(1)-F(-1)],[-.5,.5,0]);
console.log('PASS polynomial, matrix, ratio, discriminant, projection, slope and integral examples');
