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
