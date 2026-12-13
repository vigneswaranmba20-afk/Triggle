'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const rows=require('../../docs/socrates/coverage.json');
const audits=require('../../docs/socrates/revision-audit.json');
const statements=require('../../docs/socrates/statement-review.json');
const script=fs.readFileSync('site/assets/socrates-study.js','utf8');
const added={
 'types':['mistake','Cardinality of the singleton containing zero'],
 'g9-ch3-what-is-polynomial':['example annotation','Degree and signed linear coefficient of a cubic'],
 'g10-ch3-discriminant':['example','Negative discriminant with real coefficients'],
 'g10-ch3-matrix-ops':['example','Conforming inner dimensions and order of the product'],
 'g10-ch6-trig-ratios':['example','Opposite side and hypotenuse in a right triangle'],
 'lab-0':['example','Signed diagonal products of a two by two matrix'],
 'complex-lab-1':['example annotation','Separate real and imaginary coordinates before addition'],
 'complex-lab-2':['example annotation symbols derivation mistake exploration','Independent factors and distributivity with the square of i'],
 'g12-ch4-reciprocal-trig-inverses':['example','Inverse cotangent of zero on the principal interval'],
 'g12-ch6-vector-projection':['example','Signed component along a unit vector'],
 'g12-ch7-secant-to-tangent':['example annotation','Difference quotient before taking the limit'],
 'g12-ch9-signed-area-and-definite-integral':['example','Equal areas and cancelling integrals on a symmetric interval']
};
const statuses=['rule','annotation','symbols','example','derivation','mistake','exploration','recall'];
const output=[['grade','chapter','id','locale','title','route','source','sheet','section','book_sha256','revision_ids','lab','application',...statuses,'add_on','annotation_decision','reasoning_decision','practice_decision']];
const ids=new Set();
for(const r of rows){
 const key='g'+r.grade+'-ch'+r.chapter;
 const file=(r.grade===12?'development/g12':'site')+'/revision/'+key+'.json';
 const topic=require('../../'+file).topics.find(t=>t.id===r.id);
 const audit=audits.find(a=>a.key===key);
 const sections=r.section||audit.sections.filter(s=>s.editorialLinks.includes(r.id)).map(s=>s.id).join(' | ');
 const [types,note]=added[r.id]||['',''];
 const has=type=>types.split(' ').includes(type);
 if(note)assert(script.includes("case '"+r.id+"'"));
 assert.equal(topic.route,r.route);
 assert(r.explore&&topic.entries.length);
 for(const id of r.revision){assert(statements[id],id);ids.add(id)}
 for(const lang of ['en','ta']){
  assert(topic.intro[lang]&&topic.title[lang]);
  const route=r.grade===12?'/site/g12-preview/?lang='+lang+r.route:'/site/'+r.route+'&lang='+lang;
  const formula=!!topic.rules.length;
  const explanation=r.reasoning==='present';
  const example=r.example==='present';
  const available={rule:true,annotation:false,symbols:r.notation==='present',example,derivation:explanation,mistake:r.transfer!=='present',exploration:true,recall:true};
  const policy=statuses.map(k=>has(k)?'added_verified':available[k]?'existing/reused':'not_applicable');
  const anatomy=has('annotation')?note:!formula?'Definition and '+r.explore+' carry the meaning without a detached key':
    'Keep the rule beside '+r.explore+' without a second overlay'+(r.notation==='present'?'':' or a separate symbol glossary');
  const reason=has('derivation')?'Distribute and replace i squared':explanation?'Reuse lesson reasoning':'Keep '+r.explore+' as the explanation. No additional proof of the activity';
  const practice=(example||has('example')?'Worked example': 'Use the live '+r.explore+' instance instead of a second static example')+
    (r.transfer==='present'?' with native algebra practice. Avoid a duplicate error card':' with existing response feedback');
  output.push([r.grade,r.chapter,r.id,lang,topic.title[lang],route,r.source,file,sections||'See statement review',audit.books[lang].sha256,r.revision.join(' | '),r.explore,r.transfer,...policy,note,anatomy,reason,practice]);
 }
}
assert.equal(output.length,1+rows.length*2);
assert.equal(ids.size,Object.keys(statements).length);
const csv=output.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
const target='docs/signature/SIGNATURE_COVERAGE.csv';
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(target,'utf8'),csv);
else fs.writeFileSync(target,csv);
console.log(rows.length,'lessons',output.length-1,'locale rows',ids.size,'reviewed entries',Object.keys(added).length,'enriched lessons');
