// Open checks from the chapter review. These identify review scope, not a
// claim that every listed fact is absent or that this is a full syllabus.
const pages=require('./section-pages.json');
const checks={
 9:[
  'Check every named set class, properties including associativity, and Venn region conventions against sections 1.4–1.8.',
  'Check decimal expansions and surd classifications, including non-terminating rational decimals and the radical domain.',
  'Reconcile the full identity list and zero-polynomial convention, and the exceptional linear-system cases.',
  'Check circle theorem hypotheses, converses and all four triangle centre constructions.',
  'Confirm coordinate orientation and ordered section ratios in each medium.',
  'Compare the printed table lookup method, including minute conversion, against 6.4.',
  'Review the opening recall material in 7.1 and which diagonals yield two interior triangles in 7.3.',
  'Reconcile grouped data, tie conventions for mode, and sorted positions for even sample counts.',
  'Compare definitions of event types and conditional assumptions about equal likelihood.'
 ],
 10:[
  'Check coverage of special functions and all prescribed graph families, including restrictions.',
  'Reconcile prime factorisation, congruence properties and all special series conventions.',
  'Check polynomial normalisation, branches of square roots, exceptional quadratic cases and matrix operations.',
  'Review similarity constructions, tangent configurations, converse statements and signed versus unsigned ratios.',
  'Check excluded slopes and intercepts, horizontal or vertical lines and polygon vertex order.',
  'Compare the angle table and observer-height sign conventions in both media.',
  'Reconcile solid and hollow surfaces, open ends and volume-conservation conditions.',
  'Review population weights, nonzero means and sample-space assumptions for addition laws.'
 ],
 12:[
  'Ten matrix labs lack native section tags. Reconcile applications with 1.4 and homogeneous systems in 1.5.2.',
  'Confirm argument conventions on the negative real axis and all geometric locus cases.',
  'Check higher-degree root formulas, transformation exceptions and zero coefficients in sign changes.',
  'Check all six inverse branches and quadrant restrictions on addition formulas.',
  'Check 5.1 recall, normal and tangent exceptional directions and all conic orientations.',
  'Compare 6.1 recall, triple products, parallel lines, plane images and intersections.',
  'Check 7.1 recall, sufficient hypotheses for expansions and limits, and all curve-sketch cases.',
  'Check 8.1 recall, mixed partial hypotheses and the implicit form of Euler’s theorem.',
  'Review 9.1 recall, the general versus terminating Bernoulli formula, convergence and reduction base cases.',
  'Check 10.1 recall, solution families, equilibrium cases and physical domains in applications.',
  'Check 11.1 recall, density endpoints and the conditions for binomial sampling.',
  'Review 12.1 recall, closure and identity tests, duality and every required truth table.'
 ]
};
const sectionCounts={9:[8,8,8,7,7,4,5,6,5],10:[10,11,9,6,6,3,5,6],12:[5,8,9,10,7,10,10,6,9,8,6,3]};
function audit(grade,chapter,topics){
 const sections=[];
 for(let i=1;i<=sectionCounts[grade][chapter-1];i++){
   const id=chapter+'.'+i;
   const candidates=topics.filter(t=>{
     const chunks=(t.section||'').split(/[, &]+/);
     return chunks.some(s=>{
       const numbers=s.split('–').map(v=>Number(v.split('.')[1]));
       return numbers[0]<=i&&numbers.at(-1)>=i;
     });
   }).map(t=>t.id);
   // Keep supplemental references distinguishable from tags found on existing lessons.
   const extra=grade===12&&chapter===1?{
     1:['lab-0','lab-7'],2:['lab-0','lab-1','lab-2','lab-3','lab-4','lab-9'],3:['lab-5','lab-6'],
     4:['lab-1','lab-5','lab-7'],5:['lab-7','lab-8']
   }[i]:i===1&&!candidates.length?[topics[0].id]:[];
   const page=pages['g'+grade+'-ch'+chapter];
   sections.push({id,candidates,editorialLinks:extra,
     headingPdfPage:{en:page.en[i-1],ta:page.ta[i-1]},
     status:candidates.length?'source tag only':i===1?'introductory context mapped':'section linked by topic'});
 }
 return {sections,coverageGaps:[checks[grade][chapter-1],'Source headings do not certify every item. Complete bilingual verification remains open.']};
}
module.exports=audit;
