# GOLD 4–6 · independent reconciliation

Baseline 181ea48c. Owner release under EUREKA Gold II. All changes are independently authored. Rajeswaran’s subsequent teacher audit is pending for each entry. Historical certifications, student access, held tasks, choices and mark totals remain unchanged. The two textbook files are the 2025 Volume I sources in the edition register. Pages below are print numbers.

## Bilingual review and follow-up

| Routes | Earlier state and change | Independent check and later audit |
|---|---|---|
| 4.6 Q16,20 | Exam used A before defining it. Both languages introduce the principal arctangent. | For Q16 the restriction gives abs(2A) ≤ π/2. In Q20 cos A is positive. Check branch explanation against EN 168 and TA 185–186. |
| 5.6 Q4,22 | Undefined k. Name centres and absolute radius before substitution. Q22 restores printed English wording. | Centres lie on the vertical normals through x=1,3. Substitution gives k=5/3,−2 respectively. Check EN 215,217 and TA 235,237. |
| 5.6 Q5,13 | Normalization and horizontal semiaxis were implicit. Name b=3 and the role of h. | Equal quadratic coefficients, then division by three. For Q13 the rectangle corners give 9/h²+4/16=1. Review EN 215–216 and TA 235–236. |
| Example 6.24 and 6.10 Q11 | Map p,d to the answer symbols and define the three cyclic cross products. | Nonzero direction gives all three line forms. The determinant of the cofactor matrix is the determinant squared, so the new volume is 64. Check EN 245,277 and TA 267,304. |
| 6.9 Q1,3,4,6 and 6.10 Q1–25 | Reordered prompts and detached givens replaced by bilingual textbook order. Retain established vector typesetting. | Compare EN 276–278 and TA 303–306. Rechecked linked March 2023 Q2,6, March 2024 Q6,14, March 2025 Q14,19, March 2026 Q8 and supplementary 2024 Q9,18, 2025 Q8,9 and 2026 Q6. No new equivalence or scoring claims. Check printed ambiguities separately, especially 6.10 Q3,4,7. |
| Examples 6.6,6.37 | Removed embedded English in both views. D and F retain localized caption keys. | D bisects BC and F is the perpendicular foot. Check EN 227,254 and TA 247,278. |
| Examples 5.2,3,6,11,12 and 5.1 Q7,8 | Generic line description replaced by the construction relation in both language records. | Check common chord, diameter, normal and parallel tangents against the plotted centres and lines. |
| 4.5 Q5 and 5.6 Q6,15 | Deep figures lacked enlargement. Use existing accessible dialog. | Confirm focus return and existing holds. |
| 6.1 Q9,10, selectable 4.6,5.6,6.10 and linked paper tasks | Rebuild reset state. Restore eligible selections, hint states and angles. Offset β from its ray. | Check localization, angle readout and retries. A held destination cannot replay a choice. |
| 4.1 Q1(i) and worked examples named in reader.js reviewedBreaks, groupedSolution and shortRelations | Stranded operands and split tuples. Group at reviewed boundaries while preserving source annotations. | Compare equations and deliberate line breaks on phones. Recheck after notation edits. |

The former exact-textbook script was removed by 9959dbe4 with the retired curriculum. Use the active Class 12 exercise source checks, SOCRATES preflight, the production owner gate and the specific regression below. Run from the root against the production staging parent or a deployed HTTPS origin.

    node development/g12/gold/test_preserve_first.cjs STAGE_OR_HTTPS_ORIGIN
