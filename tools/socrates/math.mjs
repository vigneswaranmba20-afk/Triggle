// Independent models for the authored numerical tasks, in chapter journey order.
// null marks a lesson with its own existing question bank.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {polar, roots} from '../../site/revision/explore.mjs';
const require=createRequire(import.meta.url);
const inventory=require('../../docs/socrates/coverage.json');
const items=require('./applications.cjs');
const gcd=(a,b)=>b?gcd(b,a%b):a;
const sum=a=>a.reduce((x,y)=>x+y,0);
const distinct=a=>new Set(a).size;
const {sqrt,hypot,abs,PI}=Math;
const expected={
'9-1':[[31,28,31,30,31,30,31,31,30,31,30,31].filter(d=>d===30).length,
[4,8,12,16].filter(n=>n<16).length,distinct('555'),[4,0,3].filter(x=>[6,3,0].includes(x)).length,
distinct('abcde'),[1,2,3,4,5,6].filter(x=>x%2&&x%3).length,13+14-20],
'9-2':[(-3+17)/2,(1/8).toString().split('.')[1].length,(2317-2310),Math.cbrt(64),(sqrt(8)+sqrt(18))/sqrt(2),(3+sqrt(2))*(3-sqrt(2)),Math.floor(Math.log10(.000032)),abs(-6)],
'9-3':[null,[-1,2,0,.5].filter(x=>x>=0&&Number.isInteger(x)).length,null,null,2**2-1,null,null,null,null,null],
'9-4':[360/4,50+65,14/2,9*2,2*sqrt(25-9),180-112,8/2],
'9-5':[7-2,3,hypot(3,4),2*4+2,1+2*(13-1)/3,15*2/5,(-2+5+9)/3],
'9-6':[12/4,12*Math.sin(PI/6),90-37,60*2+30],
'9-7':[6*sqrt(25-9)/2,10*(3+4)/2,5*3**2,2*3*4],
'9-8':[distinct(['red','blue','red']),sum([2,3,4]),(4+6+8)/3,30-7-9,(4+6)/2,8],
'9-9':[1*100,6*2,2/8*100,12/20*100,100-25],
'10-1':[2,7-2,3*4,distinct([1,1,4]),2**2,9,3,-6,4*2+3,distinct([sqrt(4),-sqrt(4)])],
'10-2':[53%8,gcd(42,30),(gcd(15,7)-7*13)/15,12*18/gcd(12,18),(9+17)%12,32%7,4**2+1,2*(2*4-1)-1,26-30,12+7*2,10*11/2,3*2**3,1+2+4+8,10/(1-.5),1+4+9+16],
'10-3':[(4+6+8)/2,2+1,2*(2+1),distinct([2,-2]),(4/5)/(1/5),abs(-3-2),-3-4,sqrt(36)-1,distinct([3,3]),2**2+3**2,6*4/12,3,5,3+2*4],
'10-4':[9/3*5,180-45-70,3**2,8*3/4,4*3/2,4*5/2,6*6/9,70/2,10/2,hypot(5,12),sqrt(169-25),1/(.5/3)],
'10-5':[(1+11)/2,6*4/2,1+3*2,5*2,-6/3,-1/.5,-3,4+3,3+2*4,6*(1-2/4),(3*2+2)/2,-(2+3)],
'10-6':[sqrt(100-36),1/.5,90-62,2*Math.sin(PI/6)+1/Math.cos(PI/3),25*(1-(3/5)**2),1+3**2,3/3,20*Math.tan(PI/4),32,12+12],
'10-7':[.75*1000,2*3*5,hypot(8,15),3*3**2,hypot(6-3,4),2**2,2**3,2*6-2,6**3/2**3],
'10-8':[(5*2+11)/3,12+3,3-5,(4+4)/2,2*3,sqrt(36/4),sqrt((5*4+5*4)/10),8/40*100,3,3*2,0,100*4/5,40-15,40+30-10,3*20-3*5+1],
'12-2':[null,4**2<4*5?2:0,null,null,null,null,hypot(3,4)-1,null,null,null,null,null],
'12-3':[null,null,-3,null,null,1+2*3,3**2-2,[1,4].filter(x=>sqrt(x)===x-2).length,2],
'12-4':[null,Math.acos(-.5)*180/PI,Math.atan(-1)*180/PI,null,Math.asin(Math.sin(5*PI/6))*180/PI,null]
};
const checked=new Set();
for(const [key,values] of Object.entries(expected)){
 const rows=inventory.filter(r=>r.grade+'-'+r.chapter===key);
 assert.equal(rows.length,values.length,key);
 rows.forEach(({id},i)=>{
  const q=items[id];
  if(values[i]===null)return assert.equal(q,undefined,id);
  assert(abs(q.answer-values[i])<1e-9,id);
  assert(Number.isFinite(q.trap),id);
  assert.notEqual(q.answer,q.trap,id);
  assert(q.feedback.en&&/\p{Script=Tamil}/u.test(q.feedback.ta),id);
  for(const obj of Object.values(q))if(typeof obj==='object'){
    for(const lang of ['en','ta']){
      assert(obj[lang]?.trim(),id);
      const parts=obj[lang].split(/[«»]/);
      assert.equal(parts.length%2,1,id);
      for(let j=1;j<parts.length;j+=2)require('katex').renderToString(parts[j],{strict:'error'});
    }
  }
  checked.add(id);
 });
}
assert.equal(checked.size,Object.keys(items).length);
assert.equal(polar(0,0).arg,null);
assert.equal(polar(-1,0).arg,PI);
assert.equal(polar(-1,-0).arg,PI);
assert.equal(polar(0,-0).arg,null);
for(const invalid of [0,-1,2.5,NaN,Infinity])assert.throws(()=>roots(1,0,invalid),RangeError);
for(let n=1;n<=36;n++){
 const points=roots(1,0,n);
 assert.equal(points.length,n);
 for(const [i,[x,y]] of points.entries()){
   const [u,v]=points[(i+1)%n];
   assert(abs(hypot(x,y)-1)<1e-11);
   assert(abs(hypot(x-u,y-v)-2*Math.sin(PI/n))<1e-11);
 }
}
for(let degree=1;degree<90;degree++){
 const a=degree*PI/180,b=(90-degree)*PI/180;
 const s=Math.sin(a),c=Math.cos(a);
 close(Math.sin(b),c);close(Math.cos(b),s);close(Math.tan(b),c/s);
 close(1+Math.tan(a)**2,1/(c*c));close(1+(c/s)**2,1/(s*s));
}
console.log('PASS principal endpoints, invalid root indices, 36 roots-of-unity polygons and 89 acute angles');
let cases=0;
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let n=2;n<=6;n++){
 const list=roots(x,y,n);
 assert.equal(distinct(list.map(([a,b])=>[a.toFixed(7),b.toFixed(7)].join(','))),x||y?n:1);
 for(const [a,b] of list){
   let u=1,v=0;
   for(let i=0;i<n;i++)[u,v]=[u*a-v*b,u*b+v*a];
   assert(hypot(u-x,v-y)<1e-8);
 }
 cases++;
}
console.log('PASS',checked.size,'authored answers, distinct error cases and bilingual rendering,',cases,'root cases');

// Check canonical IDs from both directions. A missing link is a hard failure.
const audit=require('../../docs/socrates/revision-audit.json');
const reviewed=require('../../docs/socrates/statement-review.json');
const refs=new Set();
for(const ch of audit){
 const file=(ch.grade===12?'../../development/g12':'../../site')+'/revision/'+ch.key+'.json';
 const data=require(file);
 assert.equal(data.grade,ch.grade);
 assert.equal(data.chapter,ch.chapter);
 for(const section of ch.sections){
   const ids=[...section.candidates,...section.editorialLinks];
   assert(ids.length,section.id);
   for(const id of ids)assert(data.topics.some(t=>t.id===id),id);
 }
 for(const {topic,id,record,comparison,sourceReview} of ch.entries){
   assert(!refs.has(id),id);refs.add(id);
   const t=data.topics.find(x=>x.id===topic);
   const field=record.split('/').reduce((v,k)=>v[k],t);
   assert(field,id);
   // A change to either wording, the provisos or the expression invalidates the old note.
   const [,index]=record.split('/');
   const translated=record.startsWith('rules/')?t.rulesTa?.[index]:undefined;
   const sha256=createHash('sha256').update(JSON.stringify([t.title,t.intro,t.conditions,field,translated])).digest('hex');
   assert.equal(reviewed[id]?.sha256,sha256,'Repeat statement review for '+id);
   assert(comparison?.reason || reviewed[id]?.reason,'Missing reasoning for '+id);
   assert.equal(sourceReview.edition,2025,id);
   assert.equal(reviewed[id].reason,sourceReview.argument,id);
   assert.equal(reviewed[id].sourceSha256,createHash('sha256')
     .update(JSON.stringify([ch.books,sourceReview])).digest('hex'),'Repeat page review for '+id);
   for(const lang of ['en','ta']){
     const b=ch.books[lang],loc=sourceReview[lang];
     assert(loc.length && loc.every(p=>Number.isInteger(p.pdf)&&p.printed>0&&
       p.pdf-p.printed===b.pdfStart-b.printedStart),id+' '+lang);
   }
   if(field.supplement){
     assert.equal(reviewed[id].cohort,'addition',id);
     if(field.tex) require('katex').renderToString(field.tex,{strict:'error'});
     for(const v of [field.title,field.text]){
       for(const lang of ['en','ta']){
         const parts=v[lang].split(/[«»]/);
         assert.equal(parts.length%2,1,id);
         for(let j=1;j<parts.length;j+=2)require('katex').renderToString(parts[j],{strict:'error'});
       }
       assert(v.en.trim()&&/\p{Script=Tamil}/u.test(v.ta),id);
       assert(!v.en.includes('[[')&&!v.ta.includes('[['),id);
     }
   }
   assert(inventory.find(x=>x.id===topic).revision.includes(id));
   assert.equal(t.rules.length,(t.rulesTa||t.rules).length);
 }
}
assert.deepEqual(new Set(Object.keys(reviewed)),refs);
console.log('PASS',refs.size,'statement review fingerprints in both languages');
assert.deepEqual(new Set(inventory.flatMap(x=>x.revision)),refs);
console.log('PASS',refs.size,'registry references and',audit.flatMap(x=>x.sections).length,'section links');

// Check all 60 displayed cells against direct trigonometric evaluation,
// using a deliberately narrow parser for the standard-angle table.
const t9=require('../../site/revision/g9-ch6.json').topics[1].rules[0];
const t10=require('../../site/revision/g10-ch6.json').topics[3].rules[0];
assert.equal(t9,t10);
const fractions={'0':0,'1':1,'2':2,'\\frac12':.5,'\\sqrt3':sqrt(3),'\\sqrt2':sqrt(2),
 '\\frac{\\sqrt3}2':sqrt(3)/2,'\\frac1{\\sqrt2}':1/sqrt(2),
 '\\frac1{\\sqrt3}':1/sqrt(3),'\\frac2{\\sqrt3}':2/sqrt(3)};
const angles=[0,30,45,60,90];
const trigRows=t9.split('\n').slice(2,-1);
assert.equal(trigRows.length,6);
for(const [row,line] of trigRows.entries()){
 const [label,...cells]=line.replace(/\\\\$/,'').split('&');
 assert.equal(label,['\\sin ','\\cos ','\\tan ','\\cot ','\\sec ','\\operatorname{cosec}'][row]);
 assert.equal(cells.length,5);
 for(const [i,str] of cells.entries()){
  const v=angles[i]*PI/180;
  const {sin,cos,tan}=Math;
  const result=[sin(v),cos(v),tan(v),1/tan(v),1/cos(v),1/sin(v)][row];
  if(abs(result)>1e12)assert.equal(str,'-');
  else assert(abs(result-fractions[str])<1e-12,str);
 }
}
const g12=n=>require('../../development/g12/revision/g12-ch'+n+'.json').topics;
assert(g12(8)[2].rules.some(x=>x.includes("f=g(u)")&&x.includes("g'(u)\\ne0")));
assert(g12(10)[1].rules.some(x=>x.includes('+C')&&x.includes('h(y)\\ne0')));
assert(g12(5)[0].rules.some(x=>x.includes('d=\\dfrac{|c|}')&&x.includes('d=a')));
function close(a,b){assert(abs(a-b)<1e-8,[a,b].join(' vs '))}
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){
 // f=x²+y²=g(u), g(u)=exp(u). Compare Euler's rule with direct differentiation.
 if(x||y)close((2*x*x+2*y*y)/(x*x+y*y),2);
 // foot of the perpendicular to y=mx+c
 const m=x,c=y,px=-m*c/(1+m*m),py=m*px+c;
 close(hypot(px,py),abs(c)/sqrt(1+m*m));
 for(let z=-4;z<=4;z++){
  const a=[x,y,z],b=[z,x,y],d=[-y,z,x];
  const cross=([i,j,k],[l,m,n])=>[j*n-k*m,k*l-i*n,i*m-j*l];
  const dot=(u,v)=>sum(u.map((n,i)=>n*v[i]));
  close(dot(cross(a,b),cross(a,b)),dot(a,a)*dot(b,b)-dot(a,b)**2);
  for(let k=0;k<3;k++)close(cross(a,cross(b,d))[k]+cross(b,cross(d,a))[k]+cross(d,cross(a,b))[k],0);
  const p=x+1,q=y+1,r=z+1;
  close((p+q+r)**2,p*p+q*q+r*r+2*(p*q+q*r+r*p));
 }
}
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
 const count=n=>n.toString(2).replaceAll('0','').length;
 assert.equal((a|b)|c,a|(b|c));
 assert.equal((a&b)&c,a&(b&c));
 assert.equal((a&~b)|(b&~a),a^b);
 assert.equal(a&~(b|c),(a&~b)&(a&~c));
 assert.equal(a&~(b&c),(a&~b)|(a&~c));
 const subset=(a&b)===a;
 assert.equal(subset&&a!==b,subset&&(b&~a)!==0);
 assert.equal((a&b)===0,count(a|b)===count(a)+count(b));
 assert.equal(a&(b|c),(a&b)|(a&c));
 assert.equal(a|(b&c),(a|b)&(a|c));
 assert.equal((a|b)^15,(a^15)&(b^15));
 assert.equal((a&b)^15,(a^15)|(b^15));
 assert.equal(count(a|b|c),count(a)+count(b)+count(c)-count(a&b)-count(a&c)-count(b&c)+count(a&b&c));
}
console.log('PASS angle tables, calculus and geometry witnesses, 729 vector triples, 4096 set triples');
// Exercise the extra theorem hypotheses and a counterexample to dropping one.
for(let a=2;a<=100;a++)for(let b=1;b<a;b++)assert.equal(gcd(a,b),gcd(a-b,b));
let combinations=0;
for(let m=1;m<=12;m++)for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
  const b=a+i*m,d=c+j*m;
  for(const v of [a+c-b-d,a-c-b+d,a*c-b*d,a+c-(b+c),a*c-b*c])assert(v%m===0);
  combinations++;
 }
}
for(let x=-4;x<=4;x++)for(let y=1;y<=4;y++)for(let base=1;base<=4;base++){
 // A=(0,0), B=(base,0), C=(x+base,y), D=(x,y).
 const C=[x+base,y],D=[x,y],B=[base,0];
 assert.deepEqual(C.map(v=>v/2),D.map((v,i)=>(v+B[i])/2));
 assert.equal(hypot(C[0]-B[0],C[1]),hypot(...D));
 assert.equal(C[0]*D[1]-C[1]*D[0],base*y);
}
// Two-sided unit 0. Nonunits have multiple inverses when reassociation fails.
const product=(a,b)=>a&&b?0:a+b;
for(const a of [0,1,2]){
 assert.equal(product(0,a),a);
 assert.equal(product(a,0),a);
}
assert.equal(product(1,1),0);
assert.equal(product(1,2),0);
assert.equal(product(2,1),0);
assert.notEqual(product(product(1,1),2),product(1,product(1,2)));
console.log('PASS 4950 subtraction cases, '+combinations+' congruence tuples, 144 parallelograms and nonassociative counterexample');

// Cross-check the summary additions against independent finite computations.
{
 const series = require('../../site/revision/g10-ch2.json').topics.at(-1);
 const stats = require('../../site/revision/g9-ch8.json').topics;
 const rule = (list,topic,id)=>list.find(x=>x.id===topic).ideas.find(x=>x.id===id).tex;
 assert.equal(rule(stats,'g9-stats-median','grouped'),String.raw`M=L+c\frac{N/2-F}{f}`);
 assert.equal(rule(stats,'g9-stats-mode','grouped'),String.raw`Z=L+c\frac{f-f_1}{2f-f_1-f_2}`);
 assert.equal(series.ideas.find(x=>x.id==='odds').tex,String.raw`\sum_{k=1}^n(2k-1)=n^2`);
 for(let n=1;n<=100;n++){
  const values=Array.from({length:n},(_,i)=>i+1);
  assert.equal(sum(values.map(x=>2*x-1)),n*n);
  const mean=sum(values)/n;
  close(sqrt(sum(values.map(x=>(x-mean)**2))/n),sqrt((n*n-1)/12));
 }
 for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let f=Math.max(a,b)+1;f<=9;f++){
  const N=a+f+b;
  // Median bisects the area of the histogram. Modal interpolation is
  // the meeting of opposite diagonals drawn from the two shoulder heights.
  const median=10+10*(N/2-a)/f;
  close(10*a+(median-10)*f,(20-median)*f+10*b);
  const z=(f-a)/(2*f-a-b);
  assert(z>0&&z<1);close(a+(f-a)*z,f+(b-f)*z);
  const midpoints=[5,15,25],freq=[a,f,b];
  const data=midpoints.flatMap((v,i)=>Array(freq[i]).fill(v));
  close(sum(data)/N,15+10*sum(midpoints.map((m,i)=>freq[i]*(m-15)/10))/N);
 }
 for(let a=0;a<360;a+=5)for(let b=5;b<360;b+=5){
  if(a===b||a===0)continue;
  const angle=t=>t*PI/180;
  const u=angle(a),v=angle(b);
  // Endpoints at 0 and b, observer at a. Measure vectors from the observer.
  const x=1-Math.cos(u),y=-Math.sin(u),s=Math.cos(v)-Math.cos(u),t=Math.sin(v)-Math.sin(u);
  const inscribed=Math.atan2(abs(x*t-y*s),x*s+y*t);
  close(2*inscribed,a<b?2*PI-v:v);
  const chord=hypot(1-Math.cos(v),Math.sin(v));
  close(sqrt(Math.max(0,1-(chord/2)**2)),hypot(1+Math.cos(v),Math.sin(v))/2);
 }
 for(const p of [true,false])for(const q of [true,false])for(const r of [true,false]){
  assert.equal(p||!p,true);assert.equal(p&&!p,false);
  assert.equal(p||p,p);assert.equal(p&&p,p);assert.equal(!!p,p);
  assert.equal(p&&true,p);assert.equal(p||false,p);
  assert.equal(p&&false,false);assert.equal(p||true,true);
  assert.equal(p&&q,q&&p);assert.equal(p||q,q||p);
  assert.equal((p&&q)&&r,p&&(q&&r));assert.equal((p||q)||r,p||(q||r));
  assert.equal(p&&(q||r),(p&&q)||(p&&r));assert.equal(p||(q&&r),(p||q)&&(p||r));
  assert.equal(p||(p&&q),p);assert.equal(p&&(p||q),p);
 }
 console.log('PASS grouped estimates, 100 odd sums and standard deviations, 4970 inscribed angles and 8 truth assignments');
}

// The CSV has four unquoted identifier fields before the quoted page lists
// and prose. Only use this prefix to tie the extra evidence to a statement.
{
 const {readFileSync}=require('node:fs');
 const support=readFileSync(new URL('../../docs/socrates/summary-support.csv',import.meta.url),'utf8').trimEnd().split(/\r?\n/).slice(1);
 const distinctSupport=new Set();
 for(const row of support){
  const [grade,chapter,id,hash]=row.split(',',4);
  const ch=audit.find(c=>c.grade===Number(grade)&&c.chapter===Number(chapter));
  const record=ch?.entries.find(e=>e.id===id);
  assert(record&&!record.comparison&&!distinctSupport.has(id),id);
  assert.equal(reviewed[id].sha256,hash,id);
  distinctSupport.add(id);
 }
 assert.equal(distinctSupport.size,163);
 console.log('PASS summary evidence matches',distinctSupport.size,'additional statement fingerprints');
}
