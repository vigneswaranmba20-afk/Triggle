// Run on the same public data that is about to be fingerprinted for offline use.
const assert = require('node:assert/strict');
const katex = require('../../../site/assets/vendor/katex/katex.min.js');
global.window = {};
require(process.argv[2]);
const books = window.GoldBooks;
const totals = {3:[6,15,10,2],4:[9,17,10,6],5:[8,19,18,4],6:[11,35,31,5]};
const cases = {
  '3/complete': ['a\\prod','P(z+tu)'],
  '3/signs': ['s-p=2k','b_{j-1}-rb_j'],
  '4/sums': ['x+y\\ge0','x\\le y','1\\mp xy>0'],
  '4/reciprocals':['\\cot^{-1}x-\\pi'],
  '4/triples':['3x-4x^3','4x^3-3x'],
  '5/ellipse':['a^2-b^2','a+ex'],
  '5/hyperbola':['a^2+b^2','ex-a'],
  '5/normals':['at^3+(2a-h)t-k'],
  '6/meeting':['\\vec b\\cdot\\vec n\\ne0'],
  '6/determinant':['(\\vec a\\times\\vec b)\\cdot\\vec c'],
  '6/mirror':['\\vec u+2t\\vec n']
};
assert.deepEqual(Object.keys(books),Object.keys(totals));
let count=0;
for(const [n,book] of Object.entries(books)){
  const sizes=['definitions','formulas','theorems'].map(g=>book.filter(i=>g in i.groups).length);
  assert.deepEqual([...sizes,new Set(book.map(i=>i.diagram).filter(Boolean)).size],totals[n]);
  for(const item of book){
    const route=n+'/'+item.id, tex=[];
    for(const block of Object.values(item).flat()){
      if(!block?.tex)continue;
      const markup=katex.renderToString(block.tex,{displayMode:true,throwOnError:true,trust:false});
      assert(markup.includes('<math')&&markup.includes('katex-html'),route);
      assert(!block.tex.includes('\\text{'),route);
      tex.push(block.tex);
      count++;
    }
    for(const token of cases[route]||[])assert(tex.join(' ').includes(token),route+' missing '+token);
    delete cases[route];
  }
}
assert.deepEqual(cases,{});
console.log('PASS Gold library: bilingual source structure, counts, restrictions and',count,'KaTeX displays');
