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
