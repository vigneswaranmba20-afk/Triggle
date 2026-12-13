'use strict';
// Direct page-image comparisons of individual revision statements.
// Indexes below refer to the matched 2025 edition hashes in revision-audit.
// These references must be reviewed again if the statement changes.
const comparisons={
 'g9-ch4-section-4.5-r1':["Theorem 7", [169], [180], "Only the perpendicular from the centre to a chord. M must be the foot on AB. The right triangles have equal radii and share OM, giving AM = MB."],
 'g9-ch4-section-4.6-r1':["Theorem 12", [177], [188], "For a convex cyclic quadrilateral in boundary order, opposite inscribed angles intercept arcs totalling 360 degrees, so each opposite pair sums to 180 degrees."],
 'g10-ch4-bpt-thales-r1':["Theorem 1", [178], [183], "For interior D and E, parallelism gives similar triangles ADE and ABC. Write AD/AB = AE/AC = k with 0 < k < 1. The three displayed ratios are k/(1-k), 1/k and 1/(1-k). Check Tamil label order separately."],
 'g10-ch4-converse-bpt-r1':["Theorem 2", [179], [185], "For interior D and E, equal partition ratios give AD/AB = AE/AC. With angle A common, similarity yields equal corresponding angles and parallel lines. Check Tamil label order separately."],
 'g10-ch4-angle-bisector-r1':["Theorem 3", [180], [186], "For the internal bisector, the two triangle areas are in ratio BD/DC by the shared altitude, and AB/AC by the shared AD and equal included angles."],
 'g10-ch4-converse-abt-r1':["Theorem 4", [181], [187], "The actual internal bisector gives this same positive ratio. There is a unique such dividing point on the open segment BC, giving the converse."],
 'g10-ch4-pythagoras-r1':["Theorem 5", [190], [196], "Compared the forward direction only. The edition uses a different right-angle vertex. With legs a,b and hypotenuse c, projecting the legs onto c gives projections a²/c and b²/c summing to c. The reverse direction requires a separate check."],
 'g10-ch4-circles-tangents-r1':["Theorem 6", [196], [203], "Compared the alternate-segment line only. In the printed figure PB is tangent at P and the inscribed angle PSQ subtends chord PQ on the corresponding side. The first line uses separate diagram labels."],
 'g12-ch7-mean-value-theorem-rolle':["Theorem 7.2", [19], [20], "For a < b, continuity on the closed interval guarantees extrema. If endpoint values coincide, a nonconstant function has an interior extremum and differentiability gives zero derivative there. Constants satisfy the result too."],
 'g12-ch7-mean-value-theorem-r1':["Theorem 7.3", [22], [23], "Subtract the secant line from the function. The difference meets the stated Rolle hypotheses, so its derivative vanishes at an interior point. The strict interval condition keeps the denominator nonzero."],
 'g12-ch6-lines-planes-and-reflection-r1':["6.7.6 Theorem 6.13", [259], [282], "For parallel lines the parallelogram area divided by the length of a nonzero direction gives their separation. Adding a multiple of that direction leaves the cross product unchanged."],
 'g12-ch6-lines-planes-and-reflection-r2':["6.7.6 Theorem 6.14", [259], [283], "For skew lines the absolute scalar projection of their displacement onto a common unit normal gives the distance. The cross product must be nonzero."],
 'g12-ch6-lines-planes-and-reflection-r6':["6.9.1", [282], [308], "Compared the vector reflection formula only. The displacement is parallel to the nonzero normal, the midpoint satisfies the plane equation and a second reflection restores the point. See the independent witness. Do not infer the component expansion from this check."],
 'g12-ch12-binary-operations-and-modular-arithmetic-r1':["12.2.2", [232], [245], "Compared associativity only. Verified both parenthesizations of addition modulo 3 on all 27 triples. Closure and associativity are distinct properties."],
 'g12-ch12-binary-operations-and-modular-arithmetic-r2':["12.2.2", [232], [245], "Compared two-sided identity and inverse definitions. Addition modulo 3 has identity 0 and respective inverses 0, 2 and 1, tested on both sides. Do not infer uniqueness from closure."],
 'g9-ch4-section-4.3-opposite-sides':["4.3 Theorem 1", [159], [170], "Parallel sides give equal alternate angles. ASA across diagonal AC matches AB with CD and BC with DA."],
 'g9-ch4-section-4.3-diagonal':["4.3 Theorem 2", [159], [171], "The endpoint angles on the shared diagonal agree in reverse order by parallelism. ASA gives ABC congruent to CDA."],
 'g9-ch4-section-4.3-opposite-angles':["4.3 Theorem 3", [160], [171], "Adjacent angles have sum 180 degrees by parallelism, so angles opposite each other are supplements of the same angle."],
 'g9-ch4-section-4.3-midpoint':["4.3 Theorem 4", [160], [172], "Take vertices 0, u, u+v and v for noncollinear u and v. Both diagonal midpoints are (u+v)/2."],
 'g9-ch4-section-4.3-equal-areas':["4.3 Theorem 5", [161], [173], "With a common horizontal base and parallel opposite edge, each horizontal section has constant length b over the same height h."],
 'g10-ch2-gcd-subtract':["Chapter 2 Theorem 3", [47], [48], "The sets of common positive divisors agree by subtracting and then adding b. Their maxima coincide."],
 'g10-ch2-primes-unique-product':["Chapter 2 Theorem 4", [50], [50], "Induct by splitting composites into smaller factors. Euclid’s lemma matches each prime in one factorization to an equal prime in the other. Cancel until none remain."],
 'g10-ch2-congruence-combine':["Chapter 2 Theorem 5", [54], [55], "The new differences are sums and differences of multiples of m. For multiplication use ac-bd = c(a-b)+b(c-d)."],
 'g10-ch2-congruence-shift':["Chapter 2 Theorem 6", [54], [55], "The differences are a-b and c(a-b), both divisible by m even for negative c. Multiplication by 2 modulo 4 cannot distinguish 0 from 2."],
 'g12-ch12-binary-operations-and-modular-arithmetic-unique-unit':["12.2.2 Theorem 12.1", [232], [246], "Apply the right identity f to e, then the left identity e to f. No associativity needed."],
 'g12-ch12-binary-operations-and-modular-arithmetic-unique-inverse':["12.2.2 Theorem 12.2", [232], [246], "The published proof uses reassociation. The statement here supplies that hypothesis. Without it, take a unit e and distinct a,b with every product of two nonunits equal to e. Then both a and b invert a."],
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
