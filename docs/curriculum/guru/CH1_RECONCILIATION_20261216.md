# Chapter 1 bilingual review and release record

The comparison base is fd66dc7a569f5a094d0fb2e2a8cbaedc821cbbaa. The 2025 English and Tamil Volume I books are the source for the question text, page references and printed order. The candidate retains all 91 exercise IDs and 40 example IDs. The GURU evidence covers technical changes to 80 records against the release. The owner reports teacher approval of the other 13 items as a group. The register does not uniquely map the two new instructions to two C numbers. No individual approvals have been inferred. The owner subsequently confirmed the teacher completed review and approved the final bilingual changes, and explicitly authorized production deployment.

## Release review

The approved content commit is `06a4690ab4c543338c6a1c168db550dc43965fc2`. Review materials included the English and Tamil follow-up PDFs and the separate Example 1.23 and Exercise 1.2 Q3 PDF. The approval was conveyed by the owner in the project conversation. A fresh curriculum build matched the reviewed question data, solution overlay and reader assets. The release registry records the 80 changed Chapter 1 versions. The remaining 51 versions, all permissions and all other chapters are unchanged.

## Follow-up to dde3da49

- Exercise 1.1 Q5 shows the given matrix and its transpose directly in each proof. The subsequent arithmetic, inverse, verification and alternative reasoning are unchanged.
- Exercise 1.7 Q2 keeps the determinant solution in Method 1. In Method 2, check the row interchange, elimination, final pivot λ − 8, both ranks and the nonzero witness at eight. Both part links open the same working.
- Exercise 1.7 Q1(i) and (ii), Examples 1.38 and 1.40 and Exercise 1.8 Q22 separate the rank argument from the determinant or minor argument. Q1(i) retains its reference reduction in the data. The reader no longer appends that reduction to the minor proof.
- Example 1.39 and Exercise 1.7 Q3 explicitly compare rank three with four unknowns. Their existing atom balances and smallest integer solutions remain in place.
- Examples 1.35–1.37 already had echelon solutions. Their authored records are unchanged. Operations sit beside their resulting matrices when space permits.

Ten bilingual records changed since dde3da49. All 131 Chapter 1 IDs, question texts, Exam Mode steps, answer keys and difficulty values remain unchanged. The technical checks do not update the production review registry.

## What to inspect in Detailed Mode

| Register | Review focus |
| --- | --- |
| C01–C04 and C11 | Exercise 1.6 Q2 and Q3, Example 1.34 and Exercise 1.7 Q2 each share the common work once. Follow the old part links and compare the highlighted case. Exam Mode retains each part and its marks. |
| C05 | Example 1.3 shows the checkerboard of signed minors, evaluated cofactors and transpose. Check the same sequence in the other order-three inverses. |
| C06, C08 and C14 | Examples 1.40 and 1.38 show the determinant after factoring. Check the nonzero hypotheses and both roots. Example 1.25 and the Cramer determinants use signed minor terms directly. |
| C07 | Example 1.39 and Exercise 1.7 Q3 use positive indexed integers. Each retains its printed product order and atom totals. |
| C09 and C10 | Examples 1.37 and 1.35 finish with the full-rank homogeneous argument and the zero solution. |
| C12 | Check one green answer after the working and before the explanation and verification in both languages. Include the ungraded disclosure and both tabs where available. |
| C13 | Example 1.26 gives the signed ratios, substitution at 70 metres and the six-run result under the model assumptions. The named team follows the correction brief. |
| C15 | Compare Example 1.24 with the supplied page 32 photo and Exercise 1.3 Q2. Check both factor orders, outside scalars and matrix-by-vector arithmetic. |

## Earlier requirements

The previous echelon, atom-balance, substitution and quadratic work remains where applicable. Exercise 1.2 Q2(i) follows D03 F001 in CH1_SUPPLEMENT_20261214.md. In Exercise 1.6 Q1(i) the reduction yields 3y = 3 and the solution (1, 1, 1). Example 1.34 uses y − 6z = −2. Example 1.10 uses 18 + 2x. The Tamil wording for Exercise 1.7 Q2(i) needs the distinction between the always-available zero solution and its uniqueness.

Check the inverse formulas and both proofs on Exercise 1.1 Q3, Q5, Q8, Q9 and Q14. Exercise 1.1 Q1(iii) retains the scalar adjoint identity. Exercise 1.8 Q8 specifically uses entry notation. Exercise 1.8 Q1 remains ungraded. Example 1.33 retains the approved working.

The earlier handwritten alternate reduction for Exercise 1.6 Q2 (P03) was unavailable. No substitute was attributed to the teacher. The exact earlier directions for Examples 1.8 and 1.12 (P21 and P22) remain unknown. The two original Example 1.3 screenshots, scalar-adjoint image and previous ZIP were unavailable for exact matching. Use the written criteria for technical review and keep these source gaps open.

Follow development/g12/REVIEW_GATE.md before release. Do not publish the curriculum-check directory.
