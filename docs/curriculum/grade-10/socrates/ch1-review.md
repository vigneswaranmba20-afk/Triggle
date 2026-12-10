# Chapter 1 · Relations and Functions

The Grade 10 SOCRATES overlay covers all 12 routes in Exercise 1.1, all 15 multiple-choice questions in Exercise 1.6, and worked Examples 1.1–1.3, 1.10 and 1.11. The chapter inventories identify 24 worked examples and 122 exercise tasks across seven sections. The exercise tasks map to 74 distinct existing student IDs. Some existing routes teach multiple printed subparts together. This batch covers 27 of those distinct exercise routes and 32 learning records in total.

## Source evidence

Inspected page images from the user’s 2025 Tamil Nadu SCERT Standard Ten Mathematics editions. Both SHA-256 checksums matched the checked-in [book register](../../../reference-library/2025-user-textbook-manifest.json). No textbook page art was copied into the repository.

| Material | English printed / PDF | Tamil printed / PDF | Comparison |
|---|---|---|---|
| Exercise 1.1 Q1(i–iii), Q2–5, Q6(i–iii), Q7(i–ii) | 6 / 12 | 6 / 12 | Checked all sets, bounds, operations and ordered-pair data. Canonical English and Tamil number and subpart ordering retained. The Tamil exercise prompts have wording differences, so literal fidelity remains pending. |
| Exercise 1.6 Q1–4 | 32 / 38 | 33 / 39 | Checked data, option order and correct choices. The canonical Tamil prompts recast the printed sentence endings as direct questions. Literal fidelity remains pending. |
| Exercise 1.6 Q5–8 | 32 / 38 | 34 / 40 | Checked data and option order. The canonical Tamil wording differs from the printed wording. Literal fidelity remains pending. |
| Exercise 1.6 Q9–15 | 33 / 39 | 34 / 40 | Checked data and option order. The canonical Tamil wording differs from the printed wording. Literal fidelity remains pending. |
| Example 1.1 | 4 / 10 | 4 / 10 | Checked both set definitions, all three tasks and ordered-pair data. Mathematical content matches both page images. |
| Examples 1.2–1.3 | 4–5 / 10–11 | 5 / 11 | Checked the ordered-pair product, all set-builder bounds and both distributive identities. |
| Example 1.10 | 15–16 / 21–22 | 16–17 / 22–23 | Checked the prompt and four parts of Figure 1.18. The repository records English figure letters and Tamil Roman numerals. |
| Example 1.11 | 16 / 22 | 17 / 23 | Checked the rule, domain, codomain, four representations and both diagrams. The English PDF writes the fourth substitution as 4(3) while the stated rule and Tamil PDF use 3(4). Both products equal 12. The solution uses 3(4) to follow the rule directly. |

The site’s existing Exercise 1.1 Q1 Tamil text omits the introductory “பின்வருவனவற்றிற்கு” and shortens the connective phrasing. Q2 and Q3 condense the request to find the two sets or products. Q5 replaces “என்பது உண்மையா எனச் சோதிக்கவும்” with “சரியா எனச் சரிபார்க்கவும்”. Q6 and Q7 shorten the sentence introducing the identities. These are source-wording gaps and do not change operands, required operations or task order.

The site’s Exercise 1.6 Tamil wording changes include “இன் மதிப்பு எது?” in Q1–2 for the printed “ஆனது”, “(a,b) எது?” in Q6 for the printed “(a,b) என்பது”, and “என்பது எவ்வகைச் சார்பு?” in Q15 for the printed “குறிப்பிடும் சார்பானது”. Source choice labels and ordering are preserved. These legacy MCQs present choices in the question text and provide a worked answer. Their canonical records have no interactive choices array.

## Mathematics and marking

- Reconstructed the Cartesian products, intersections and differences by enumerating pairs from independent sets. Compared tuple membership against the rendered LaTeX source. Recovered the two factors of the given product by projecting its coordinates.
- In Example 1.1, used direct membership of (1, 2) to establish that the products differ. Reversing every pair gives a bijection between the products, which explains the equal cardinalities. The source’s pair reversal shows order matters. Set inequality specifically requires a pair present in only one of the two products.
- Preserved the existing four-panel Example 1.10 schematic. Checked the displayed intersections on the closed curve’s horizontal sides, the upward and sideways quadratic Bézier paths and the increasing-x zigzag. The four panels have 2, 1, 2 and 1 intersections at the marked test lines. The upward quadratic has increasing x along its path, as does the zigzag, so no other vertical line can intersect either twice.
- Solved the MCQs independently by set enumeration, coordinate equations, substitution, subset counting or algebraic identities. Correct choices in textbook order are C, C, A, B, C, D, C, A, C, C, A, D, C, B, D.
- Independently computed the four images in Example 1.11 and compared them against the plotted points, rendered arrow paths and written ordered pairs. The existing graph contains four discrete points and no connecting line. Both diagrams were preserved.
- Used ECHO whole-exam-question totals for 15 routes. The source subpart matches for Exercise 1.1 Q6(i), Q6(ii) and Q7(i) are entire questions in the cited exam appearances. The verified comparison records identify the corresponding identity. Variant tags do not supply a total. All existing tags remain registered by the unchanged ECHO index. The allocations within a question are suggested teaching allocations.

Run `node docs/curriculum/grade-10/socrates/ch1-review.cjs` from the repository root. The check covers route inventory, the bilingual overlay schema, scores, 264 localized KaTeX displays, displayed finite-set claims, the schematic geometry and MCQ answers. For the four integration routes, headless Chromium passed at 320, 360, 390 and 412 px in both languages. The checks covered mode switching, mark totals, final answer rendering, page width and opening and closing the four-panel figure dialog. Full route browser validation, offline testing and independent human Tamil editorial review remain pending for this chapter review.

## Exercise 1.2

Additional overlay coverage includes the five existing Question 1–5 routes in Exercise 1.2 (nine printed tasks). Checked the complete English prompt images at printed pp. 9–10 / PDF pp. 15–16, and Tamil printed p. 10 / PDF p. 16. All mathematical data and subpart ordering match. The Tamil runtime uses editorial punctuation, modernized spacing, equivalent wording and an explicit Tamil rendering of “less than 10”. Literal prompt fidelity remains pending.

- Q1: Verified the membership of each complete pair against the Cartesian product. R₁, R₂ and R₄ each have specific counterexamples. All three of R₃'s pairs pass.
- Q2: Enumerated pairs with both entries between 1 and 45. Squares of 1 through 6 qualify and 7² = 49 fails. The source phrase leaves the direction implicit. The English appendix lists domain first and range second in increasing-square order, matching the solution's pair direction.
- Q3: Evaluated all six inputs under the given shift and reversed the shift on the resulting range. The historical 2 marks match ECHO March 2026 Q15.
- Q4: Computed both relations from the published allowed sets and checked the arrow endpoints, plot coordinates and discrete-point counts in the existing source figure. Both plot layouts use independent per-axis scale values as marked.
- Q5: Mapped each of the 14 employees to the specified salary and checked the ordered-pair roster and salary-to-employee arrow counts of 5, 4, 3 and 2. The English and Tamil salary figures use the same mapping. The example labeled Figure 1.11 on the following textbook page presents a different, reversed employee-to-salary relation and was not used.

This brings the chapter overlay to 37 records, including 32 exercise routes and five examples.

## Exercise 1.3

All ten existing questions covered, preserving the grouped subparts. Compared English printed pp. 13–15 / PDF pp. 19–21 and Tamil printed pp. 14–15 / PDF pp. 20–21. Cross-checked the Fig. 1.16 graph, Fig. 1.17 folded box, and Q10's table against both media. The TRACE section-level page summary lists the opening Tamil page and omits the continuation. Q10(iii–iv) are also on English PDF p. 21. Existing register and route identities are preserved. Canonical bilingual forms have editorial spacing and formatting differences. Literal fidelity remains pending.

- Q1 and Q2: Verified the natural-number mapping and codomain restriction and independently evaluated the four finite inputs in Q2.
- Q3, Q5, Q6 and Q8: Checked substitutions by independent evaluation, coefficient multiplication and algebra. The quotient in Q5 uses the stated nonzero condition. Q8 has exactly one solution because the equation reduces to a positive constant times a square equal to zero.
- Q4: Recomputed all requested function readings and the inverse reading using linear interpolation from the four visual vertices. Confirmed the rendered SVG path decodes to those four vertices using its axis scales.
- Q7: Checked that the SVG net has four equal square corners and a central square of dimensions reduced by twice the corner width. Independent expansion gives the displayed cubic. A nondegenerate open box requires strictly positive cut size and base dimensions.
- Q9: Confirmed the units, nonnegative elapsed time, and the direct proportionality from constant speed.
- Q10: Recomputed the affine coefficients using arithmetic in tenths of an inch. Independently confirmed all four table values and the forward and inverse predictions. The English book calls the measurement “forehand”. The explanatory prose uses “forearm” for the same measured length, while the original prompt and table remain intact.

This brings the chapter overlay to 47 records, including 42 exercise routes and five examples.

## Exercise 1.4

All twelve existing routes covered. Checked English printed pp. 24–25 / PDF pp. 30–31 and Tamil printed pp. 26–27 / PDF pp. 32–33. Tamil Q11–12 continue on p. 33 beyond the TRACE page summary. Verified panel shapes, all grouped subparts, the strict and inclusive endpoint conditions in Q9–10 and temperature units in Q12. The canonical prompt formatting and legacy wording differ in places from the printed source. Literal fidelity remains pending.

- Q1: Rechecked vertical lines against reconstructed SVG curve paths. Panels (i) and (iii) have repeated x-values across distinct heights. For (ii), the successive quadratic control x-coordinates increase, including the reflected control point. Panel (iv) rises along a nonvertical straight line. The Tamil caption for this preserved exercise SVG mentions Fig. 1.18, which is actually the worked-example figure reference. The exercise itself has four unnumbered panels. Caption repair remains pending.
- Q2–3: Recomputed all output pairs and checked the English and Tamil SVG graph points and both table rows. Existing arrow figures remain available.
- Q4–8: Independently checked equal-output equations, exact counterexamples, the range of the cube mapping and both onto affine assignments.
- Q9–10: Evaluated each input in its specified branch, including boundary values 2 and 6 in Q10. Verified the nonzero denominator and reduced fraction by exact cross multiplication.
- Q11: The proof uses nonnegative elapsed time and positive gravitational acceleration as a physical magnitude. The quadratic would not be injective if the input domain were all real times.
- Q12: Confirmed three direct conversions and both inverse/equal-reading calculations using tenths of a degree.
- ECHO verified the complete five-mark Q2 and Q10 matches. These scores are used without changing existing examination tags.

This brings the chapter overlay to 59 records, including 54 exercise routes and five examples.

## Exercise 1.5

All ten existing routes covered. Checked English printed pp. 31–32 / PDF pp. 37–38 and Tamil printed pp. 32–33 / PDF pp. 38–39. Verified all printed subparts and the order of the functions in every composition. The canonical prompts reorganize some printed punctuation and grouped parts. Literal fidelity remains pending.

- Q1: Compared each composition on allowed inputs and independently checked denominator restrictions in part (ii). The different domains alone distinguish the functions in that part.
- Q2–4: Checked both affine commutation values, the inverse-function cancellation and both solutions to the quadratic composition. The verified complete ECHO appearance supplies two marks for Q4.
- Q5: The reverse composition may have a domain smaller than B because the problem supplies no assumption that every square from B lies in A. The existing solution correctly uses inputs in B whose squares lie in A. The printed key's natural-number range is recovered when A, B and C are all the natural numbers. Checked both directions on explicit finite examples.
- Q6–7: Checked the repeated polynomial compositions, the strictly increasing fifth power and the counterexamples for the two even powers.
- Q8: Confirmed the three symbolic groupings lead to the same ordered chain. An ECHO five-mark question matches only textbook part (i). The grouped student route receives practice marks and retains the historical subpart tag.
- Q9–10: Confirmed each given integer pair, the constant slope, and expansion of the weighted input for the superposition identity.

This brings the chapter overlay to 69 records, including 64 exercise routes and five examples.

## Unit Exercise 1

All ten grouped Unit Exercise routes covered. Visually inspected English printed pp. 33–34 / PDF pp. 39–40 and Tamil printed pp. 34–35 / PDF pp. 40–41. The correct Tamil question pages are 40–41. The TRACE manifest lists 41–42, where p. 42 contains an ICT activity. Checked the complete ordered-pair data, all radical nesting, conditions and subpart order. The existing canonical formatting and combined subpart presentation differ from the printed source. Literal fidelity remains pending.

- Q1–2: Recomputed both independent factorizations, substituted every combination of the allowable coordinate values and compared the Cartesian square minus the two given pairs.
- Q3–5: Recomputed the piecewise evaluations at and away from the boundary, enumerated the highest prime divisor for each of 9–17 and checked the bounds on all three radicands. The domain includes both endpoints because all three roots stay real there.
- Q6–7: Checked the two equal compositions and the proper subset inclusion by Cartesian enumeration.
- Q8–10: Checked the two independent exclusions for the repeated fractional function, the composed fraction under both orders asked, and the four formula domains. In Q8, 0 becomes −1 after the first application. The second application is therefore undefined, as required.

The cumulative overlay covers 79 learning records. This includes all 74 existing Chapter 1 exercise routes and five of 24 worked examples. The chapter's remaining 19 records are worked examples. Mode, language, and figure regression for the expanded cohort remains pending.

## Exercise 1.2

Additional overlay coverage includes the five existing Question 1–5 routes in Exercise 1.2 (nine printed tasks). Checked the complete English prompt images at printed pp. 9–10 / PDF pp. 15–16, and Tamil printed p. 10 / PDF p. 16. All mathematical data and subpart ordering match. The Tamil runtime uses editorial punctuation, modernized spacing, equivalent wording and an explicit Tamil rendering of “less than 10”. Literal prompt fidelity remains pending.

- Q1: Verified the membership of each complete pair against the Cartesian product. R₁, R₂ and R₄ each have specific counterexamples. All three of R₃'s pairs pass.
- Q2: Enumerated pairs with both entries between 1 and 45. Squares of 1 through 6 qualify and 7² = 49 fails. The source phrase leaves the direction implicit. The English appendix lists domain first and range second in increasing-square order, matching the solution's pair direction.
- Q3: Evaluated all six inputs under the given shift and reversed the shift on the resulting range. The historical 2 marks match ECHO March 2026 Q15.
- Q4: Computed both relations from the published allowed sets and checked the arrow endpoints, plot coordinates and discrete-point counts in the existing source figure. Both plot layouts use independent per-axis scale values as marked.
- Q5: Mapped each of the 14 employees to the specified salary and checked the ordered-pair roster and salary-to-employee arrow counts of 5, 4, 3 and 2. The English and Tamil salary figures use the same mapping. The example labeled Figure 1.11 on the following textbook page presents a different, reversed employee-to-salary relation and was not used.

This brings the chapter overlay to 37 records, including 32 exercise routes and five examples.

## Exercise 1.3

All ten existing questions covered, preserving the grouped subparts. Compared English printed pp. 13–15 / PDF pp. 19–21 and Tamil printed pp. 14–15 / PDF pp. 20–21. Cross-checked the Fig. 1.16 graph, Fig. 1.17 folded box, and Q10's table against both media. The TRACE section-level page summary lists the opening Tamil page and omits the continuation. Q10(iii–iv) are also on English PDF p. 21. Existing register and route identities are preserved. Canonical bilingual forms have editorial spacing and formatting differences. Literal fidelity remains pending.

- Q1 and Q2: Verified the natural-number mapping and codomain restriction and independently evaluated the four finite inputs in Q2.
- Q3, Q5, Q6 and Q8: Checked substitutions by independent evaluation, coefficient multiplication and algebra. The quotient in Q5 uses the stated nonzero condition. Q8 has exactly one solution because the equation reduces to a positive constant times a square equal to zero.
- Q4: Recomputed all requested function readings and the inverse reading using linear interpolation from the four visual vertices. Confirmed the rendered SVG path decodes to those four vertices using its axis scales.
- Q7: Checked that the SVG net has four equal square corners and a central square of dimensions reduced by twice the corner width. Independent expansion gives the displayed cubic. A nondegenerate open box requires strictly positive cut size and base dimensions.
- Q9: Confirmed the units, nonnegative elapsed time, and the direct proportionality from constant speed.
- Q10: Recomputed the affine coefficients using arithmetic in tenths of an inch. Independently confirmed all four table values and the forward and inverse predictions. The English book calls the measurement “forehand”. The explanatory prose uses “forearm” for the same measured length, while the original prompt and table remain intact.

This brings the chapter overlay to 47 records, including 42 exercise routes and five examples.

## Exercise 1.4

All twelve existing routes covered. Checked English printed pp. 24–25 / PDF pp. 30–31 and Tamil printed pp. 26–27 / PDF pp. 32–33. Tamil Q11–12 continue on p. 33 beyond the TRACE page summary. Verified panel shapes, all grouped subparts, the strict and inclusive endpoint conditions in Q9–10 and temperature units in Q12. The canonical prompt formatting and legacy wording differ in places from the printed source. Literal fidelity remains pending.

- Q1: Rechecked vertical lines against reconstructed SVG curve paths. Panels (i) and (iii) have repeated x-values across distinct heights. For (ii), the successive quadratic control x-coordinates increase, including the reflected control point. Panel (iv) rises along a nonvertical straight line. The Tamil caption for this preserved exercise SVG mentions Fig. 1.18, which is actually the worked-example figure reference. The exercise itself has four unnumbered panels. Caption repair remains pending.
- Q2–3: Recomputed all output pairs and checked the English and Tamil SVG graph points and both table rows. Existing arrow figures remain available.
- Q4–8: Independently checked equal-output equations, exact counterexamples, the range of the cube mapping and both onto affine assignments.
- Q9–10: Evaluated each input in its specified branch, including boundary values 2 and 6 in Q10. Verified the nonzero denominator and reduced fraction by exact cross multiplication.
- Q11: The proof uses nonnegative elapsed time and positive gravitational acceleration as a physical magnitude. The quadratic would not be injective if the input domain were all real times.
- Q12: Confirmed three direct conversions and both inverse/equal-reading calculations using tenths of a degree.
- ECHO verified the complete five-mark Q2 and Q10 matches. These scores are used without changing existing examination tags.

This brings the chapter overlay to 59 records, including 54 exercise routes and five examples.

## Exercise 1.5

All ten existing routes covered. Checked English printed pp. 31–32 / PDF pp. 37–38 and Tamil printed pp. 32–33 / PDF pp. 38–39. Verified all printed subparts and the order of the functions in every composition. The canonical prompts reorganize some printed punctuation and grouped parts. Literal fidelity remains pending.

- Q1: Compared each composition on allowed inputs and independently checked denominator restrictions in part (ii). The different domains alone distinguish the functions in that part.
- Q2–4: Checked both affine commutation values, the inverse-function cancellation and both solutions to the quadratic composition. The verified complete ECHO appearance supplies two marks for Q4.
- Q5: The reverse composition may have a domain smaller than B because the problem supplies no assumption that every square from B lies in A. The existing solution correctly uses inputs in B whose squares lie in A. The printed key's natural-number range is recovered when A, B and C are all the natural numbers. Checked both directions on explicit finite examples.
- Q6–7: Checked the repeated polynomial compositions, the strictly increasing fifth power and the counterexamples for the two even powers.
- Q8: Confirmed the three symbolic groupings lead to the same ordered chain. An ECHO five-mark question matches only textbook part (i). The grouped student route receives practice marks and retains the historical subpart tag.
- Q9–10: Confirmed each given integer pair, the constant slope, and expansion of the weighted input for the superposition identity.

This brings the chapter overlay to 69 records, including 64 exercise routes and five examples.

## Unit Exercise 1

All ten grouped Unit Exercise routes covered. Visually inspected English printed pp. 33–34 / PDF pp. 39–40 and Tamil printed pp. 34–35 / PDF pp. 40–41. The correct Tamil question pages are 40–41. The TRACE manifest lists 41–42, where p. 42 contains an ICT activity. Checked the complete ordered-pair data, all radical nesting, conditions and subpart order. The existing canonical formatting and combined subpart presentation differ from the printed source. Literal fidelity remains pending.

- Q1–2: Recomputed both independent factorizations, substituted every combination of the allowable coordinate values and compared the Cartesian square minus the two given pairs.
- Q3–5: Recomputed the piecewise evaluations at and away from the boundary, enumerated the highest prime divisor for each of 9–17 and checked the bounds on all three radicands. The domain includes both endpoints because all three roots stay real there.
- Q6–7: Checked the two equal compositions and the proper subset inclusion by Cartesian enumeration.
- Q8–10: Checked the two independent exclusions for the repeated fractional function, the composed fraction under both orders asked, and the four formula domains. In Q8, 0 becomes −1 after the first application. The second application is therefore undefined, as required.

The cumulative overlay covers 79 learning records. This includes all 74 existing Chapter 1 exercise routes and five of 24 worked examples. The chapter's remaining 19 records are worked examples. Mode, language, and figure regression for the expanded cohort remains pending.

## Remaining Chapter 1 worked examples

All 19 remaining worked examples are included. Matched paired 2025 source page images, including continuations. The source question identities, mathematical values, diagrams and original site wording are preserved. A visually compared prompt can still have literal wording differences.

| Examples | English PDF pages | Tamil PDF pages | Independent checks |
|---|---|---|---|
| 1.4–1.5 | 14–15 | 15–16 | Cartesian membership and rejected pairs, then all diagram arrow endpoints and the two coordinate projections |
| 1.6–1.9 | 18–19 | 19–20 | Domain, range and codomain by enumeration, correct arrows, unique images, and the shifted quadratic by an independent completed-square form |
| 1.12–1.15 | 26–27 | 27–28 | Horizontal intersections and monotonic direction of the plotted curves, distinct images and missing targets, full finite range and both affine inverse calculations |
| 1.16–1.18 | 28–30 | 29, 31 | Exact arithmetic in hundredths of a centimetre, required order of coordinates, and all piecewise intervals and endpoints |
| 1.19–1.24 | 32–34 | 34–35 | Recomputed both composition orders, domain restrictions for the radical, the affine commutation condition, repeated applications and the final matching-output equation |

Example 1.5's canonical prompt spells out the sets and arrows that the printed prompt leaves in the figure. The data matches Figure 1.10. Literal prompt fidelity for this example remains pending. The English Example 1.15 prompt repeats label (ii) for its third task. The Tamil prompt and English solution number it (iii), matching the canonical route. Example 1.18's printed solution includes an interval number line. The question supplies the complete piecewise definition, so the number line is instructional rather than required input.

The original arrow diagrams for Examples 1.5, 1.6, 1.8 and 1.13 and horizontal-test schematic for Example 1.12 are preserved. The deterministic check independently reads the arrows from the existing SVG and checks the count or monotonic direction of the relevant curve intersections. The 19-example review checked 144 localized KaTeX displays. Exact ECHO totals apply to Examples 1.15, 1.19, 1.21 and 1.22. The tag on Example 1.8 matches only the printed part (i). The full grouped route continues to use suggested marks.

Chapter 1 now has bilingual overlays for all 98 existing routes, covering 24 worked examples and 74 exercise routes. Those exercise routes cover the 122 printed Chapter 1 tasks. Full browser checks of the expanded cohort, pending literal prompt differences, and independent human Tamil editorial review remain open.
