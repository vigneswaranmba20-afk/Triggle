'use strict';
// Direct page-image comparisons of individual revision statements.
// Indexes below refer to the matched 2025 edition hashes in revision-audit.
// These references must be reviewed again if the statement changes.
const comparisons={
 'g10-ch6-trig-ratios-r1':['6.1',[246],[254],'For an acute angle, scaling all sides by a positive factor cancels in each of the six ratios.'],
 'g10-ch6-quotient-reciprocal-r1':['6.1',[246],[254],'Dividing sine by cosine cancels the hypotenuse. Inverting the two ratios gives cosecant and secant, where defined.'],
 'g10-ch6-complementary-angles-r1':['6.1',[246],[254],'Exchanging the acute angles swaps the two legs and keeps the hypotenuse fixed.'],
 'g10-ch6-standard-angles-r1':['6.1',[247],[255,256],'Compared values by function name, including the four undefined cases. Direct numerical checks cover all 30 cells.'],
 'g10-ch6-identity-sin-cos-r1':['6.2',[248,249],[256,257],'Divide the Pythagorean identity by the squared hypotenuse.'],
 'g10-ch6-identity-sec-cosec-r1':['6.2',[249],[257],'Divide the sum of the squares of sine and cosine by the corresponding nonzero squared denominator.'],
 'complex-lab-6-r1':['2.7.1',[84],[90],'The coordinates are the radius times cosine and sine. At the origin the angle is undetermined.'],
 'complex-lab-6-r2':['2.7.1',[84],[90],'A single turn includes π and excludes −π. Both describe the same negative real ray.'],
 'complex-lab-8-r1':['2.8.1',[91],[97],'Multiply moduli and add angles. Taking reciprocals extends the power rule to negative integers for nonzero bases.'],
 'complex-lab-8-r2':['2.8.2',[94,95],[100,101],'Raising each root to the nth power restores the radius and the argument modulo a whole turn.'],
 'complex-lab-8-r3':['2.8.2',[94,95],[100,101],'A second index gives the same root only when the difference is a multiple of n, for nonzero input.'],
 'complex-lab-8-unity':['2.8.3',[95],[101],'Set the modulus to one and the argument to zero. The step is one nth of a full turn.'],
 'types-r1':['1.4.1–1.4.2',[12],[13],'The empty roster has size zero. A roster containing zero has size one.'],
 'types-empty':['1.4.1',[12],[13],'Zero elements give a finite count.'],
 'types-singleton':['1.4.2',[12],[13],'One distinct member gives size one, including the case where the member is zero.'],
 'types-finite':['1.4.3–1.4.4',[12,13],[13],'A putative last positive integer n is followed by n + 1.'],
 'types-r3':['1.4.9',[16],[17],'Proper inclusion requires inclusion and inequality. The book uses the strict subset symbol.'],
 'types-proper':['1.4.9',[16],[17],'No element can violate inclusion for an empty set. The displayed singleton has one extra member.'],
 'types-disjoint':['1.4.10',[16],[17],'Empty intersection is equivalent to no shared member.'],
 'operations-symmetric-difference':['1.5.5',[22],[24],'A member survives exactly when its two membership bits differ.'],
 'properties-associative':['1.6.2',[27],[29],'Union needs any of the three membership bits and intersection needs all three, independently of grouping.'],
 'demorgan-difference':['1.7.1',[30],[32],'Intersecting A with the complement of a union requires neither membership. For an intersection it excludes only double membership.']
};
module.exports=function evidence(id,books){
 if(!Object.hasOwn(comparisons,id))return {};
 const [section,en,ta,reason]=comparisons[id];
 const locations=(pages,b)=>pages.map(pdf=>({pdf,printed:pdf-b.pdfStart+b.printedStart}));
 return {comparison:{section,en:locations(en,books.en),ta:locations(ta,books.ta),reason,
   status:'Bilingual page images compared for this statement only. Lesson review pending.'}};
};
