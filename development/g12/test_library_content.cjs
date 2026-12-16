'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const katex = require('../../site/assets/vendor/katex/katex.min.js');
global.window = {};
require('./library-data.js');
const book = window.ChapterOneBook;
const rows = fs.readFileSync(path.resolve(__dirname, '../../docs/curriculum/grade-12/ch1-library/coverage.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
const inventory = new Set(rows.map(row=>row.split(',')[0]));
assert.equal(inventory.size, rows.length);
const subparts = ['i','ii','iii','iv','v','vi','vii'];
[1,1,1,3,2,7,2,2,3,3,2].forEach((count,i)=>{
  for(let j=0;j<count;j++) assert(inventory.has('S'+(i+1)+(count===1?'':'('+subparts[j]+')')));
});
const destinations = new Set(), definitions = [], formulas = new Map();
for(const [group,entries] of Object.entries(book)){
  assert.equal(entries.length,14);
  for(const [index,item] of entries.entries()){
    destinations.add('#library-1/'+group+'/'+item.id);
    if(group==='theorems'){
      assert.equal(item.id,'1.'+(index+1));
      assert(inventory.has('T'+item.id));
      assert.deepEqual(item.sections.map(s=>s.en),index<10?['Statement','Proof']:['Statement']);
      assert.deepEqual(item.sections.map(s=>s.ta),index<10?['கூற்று','நிரூபணம்']:['கூற்று']);
    }
    const blocks = item.sections.flatMap(s=>s.blocks);
    const expressions = blocks.flatMap(b=>b.tex?[b.tex]:b.slots);
    for(const block of [item,...item.sections,...blocks.filter(b=>!b.tex)]){
      assert(block.en && /[\u0b80-\u0bff]/.test(block.ta));
      if(block.en.startsWith('Definition 1.')) definitions.push(block.en.slice(-3));
      for(const text of [block.en,block.ta]){
        const slots = [...text.matchAll(/@(\d+)/g)].map(m=>Number(m[1]));
        assert.deepEqual([...new Set(slots)].sort(),(block.slots||[]).map((_,i)=>i));
      }
    }
    for(const latex of expressions) katex.renderToString(latex,{throwOnError:true,trust:false});
    formulas.set(item.id,expressions.join('\n'));
  }
}
assert.equal(destinations.size,28);
for(const row of rows)assert(destinations.has(row.match(/#library-1\/[^,]+/)[0]));
assert.deepEqual(definitions,Array.from({length:8},(_,i)=>'1.'+(i+1)));
assert.deepEqual(book.formulas.slice(0,2).map(i=>i.id),['adjoint','inverse']);
for(const [id,tokens] of Object.entries({
  adjoint:['d=\\pm\\sqrt{|J|}','d>0','d<0','|J|=d^2'],
  inverse:['AB=BA=I_n','|A|\\ne0','ad-bc\\ne0','(AB)^{-1}=B^{-1}A^{-1}'],
  '1.1':['AJ=|A|I_n','JA=|A|I_n','i\\ne j'],
  '1.9':['(vi)','d^{n(n-2)+1}','d^{(n-1)^2}','\\lambda\\ne0'],
  cramer:['\\Delta\\ne0','\\Delta_3=\\det[A_1\\ A_2\\ B]'],
  homogeneous:['m<n','m=n','m>n','|A|=0','|A|\\ne0']
})){
  for(const token of tokens)assert(formulas.get(id).includes(token),id+' missing '+token);
}
console.log('PASS 69 register rows, 27 summary entries, 8 definitions, 14 theorems, 10 proofs, slots, KaTeX, domains');
