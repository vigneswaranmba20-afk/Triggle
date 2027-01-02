# GURU teaching standard and review register

## Permanent GOLD integration — 21 December 2026

Follow [PROJECT GOLD — Rajeswaran’s Mathematical Teaching Methodology](../gold/README.md) for future solution generation, review and validation. Academic contributor: **Rajeswaran**; source: **PROJECT GURU — Mathematics Teacher Review**. GOLD-01–GOLD-17 add to the original 45 GURU principles and six deeper patterns. Keep `rasipuram` reserved for Detailed Mode and place its final Answer immediately above “How it works”. Exam Mode continues under `223995`, with essential steps and evidence-backed official marking alignment; `637408` retains its EUREKA scope.

Record teacher-prescribed methods separately from independent mathematical safeguards, preserve valid teacher-selected alternatives under the same question, and inspect corresponding worked examples when an exercise method changes. The [Exercise 2.6–2.7 reference-case register](RAJESWARAN_CH2_EX2_6_2_7_REFERENCE_CASES.md) identifies the 19 cases from the owner-supplied batch and records their evidence qualifications. Keep the separate 19-example refinement batch distinct. This implementation strengthens the standards and workflow documentation; it does not automatically revise mathematics content, certify the source pages or deploy those corrections. Separately, the [Exercise 2.8 Detailed Mode review record](RAJESWARAN_CH2_EX2_8_DETAILED_REVIEW.md) documents the 2025 textbook verification, teacher-prescribed methods, independent safeguards, Q4/Q7 provenance, and Q10 source discrepancy for the owner-authorized Exercise 2.8 implementation.

The active scope is Grade 10 and Class 12 under `AGENTS.md`; the Grade 9 instructions and evidence retained below are historical and must not trigger Grade 9 development or testing. Existing source, bilingual, notation, assessment, review and release requirements remain in force. This addition does not change any recorded teacher approval.

Applies to published mathematics in Grades 9, 10 and 12 in both languages. Read the repository source policy and notation standard first. Compare the actual prompt, figures and answer with both prescribed editions before editing. Record the route ID, volume, PDF page, language and any edition conflict. Never infer a sign, key or missing premise from a proposed answer. Preserve assessment holds and keep source diagnostics visible.

## Exercise 2.6–2.7 implementation review

The [correction register](rajeswaran-ch2.json) links the 19 reference cases to 27 existing route IDs. The method requests come from Rajeswaran’s handoff. The example mappings, source reconciliation and mathematical checks are editorial. The 2025 Volume I page images establish the statements in both languages. The original 15 photographs remain unavailable. The owner confirmed teacher approval of the 19 implemented cases in QA version `54407e1e9318ac75` and authorized release. The 27 corresponding fingerprints in the Chapter 2 registry cover the reviewed bilingual records. Existing assessment holds remain in force. Official mark-scheme alignment remains unverified.

- In Exercise 2.6 Q3(iii) both textbooks print a plus sign inside the first modulus. The line is `x + y = 0`.
- Exercise 2.7 Q3(ii) retains the printed claim and its unscored status. Actual arguments add modulo a full turn. Inverse tangents of defined slopes give only a half-turn congruence in general.
- Both Q5 links in Exercise 2.7 lead to one derivation and two conclusions. The two Q4 methods use the same question ID and mark allocation.
- The [example source record](../../../site/data/textbook-fidelity/g12-ch2-rajeswaran-examples-2025.json) preserves the wording difference in Example 2.18. Both solutions and Figure 2.22 identify the vertices.

Run the following commands from the root with a local curriculum-check directory. The scoped audit updates only the language rows in the reference batch. The chapter audit checks all 148 records independently. Both are separate from the [teacher release gate](../../../development/g12/REVIEW_GATE.md).

```sh
python -m unittest discover -s development/g12 -p 'test_socrates_rajeswaran.py'
node site/tools/guru_audit.cjs "$BUILD" --rajeswaran
node site/tools/guru_audit.cjs "$BUILD" --g12-ch2
```

Serve the build on loopback for the mobile checks. Run `node development/g12/test_rajeswaran.cjs "$LOCAL_URL" "$EVIDENCE" chromium` and repeat with `webkit`. The results cover both languages and modes at 360 × 802, 390 × 844 and 412 × 915 CSS pixels. Keep the QA tree local.

## Authoring Detailed Mode

1. Introduce the formula or theorem and explain why it fits the question. Give symbols, indices, quantities and units their meaning in context.
2. Establish hypotheses before using them. Check nonzero divisors, domains, valid angles and branches, dimensions, existence, degeneracy, signs and boundary cases. Explain a failed condition and test proposed solutions in the original problem.
3. Substitute the actual operands. Show how intermediate expressions follow, simplify and interpret the result. Respect the author's school-level method and keep good explanations. Avoid circular arguments, including treating a sufficient target as a fact. Label backward discovery and prove it forwards.
4. For matrices, display both factors in order, expand the row by column products, then simplify. Work out the reverse order separately when required. Move original rows into corresponding columns for a transpose. For a cofactor derivation show the deletions, minor determinants and signs for every required entry. Assemble the cofactor matrix before transposing it. Require a square matrix with nonzero determinant before dividing by it. A verified identity product suffices for an inverse proof with square factors.
5. For geometry show theorem hypotheses and the relevant construction. Explain graph axes and scale. Track units and dimensions in applications. Check sample spaces and normalization in probability, domain and lost solutions in algebra and trigonometry, limiting assumptions, substitutions, bounds and constants in calculus, and orientation and zero vectors in vector work.
6. Compare English and Tamil givens, logic, signed quantities, formulas and conclusions side by side. Review terminology in context. Keep shared notation in the equation renderer. A missing translation remains open. Do not add boilerplate, unsupported examples or an unreviewed alternative method.
7. Leave Exam Mode, marking, hints, figures, routes, choice order, public exam links, media and progress intact. Log any independently established mathematical exception. Check both modes with enlarged text, touch and keyboard. Preserve matrix row counts. Allow equation-local scrolling only for a genuinely wide expression. Check labels, focus, spacing and scoring on MCQs.

## Storage and evidence

Grade 12 uses authored bilingual blocks in `development/g12/edition2025/guru.py`. The build attaches `walkthroughs` to an exact route or `derivations` to a one-based step. Exercise 1.1 questions 3, 8, 9 and 14 and Exercise 2.5 Q7 have two walkthroughs and an alternative plan. See the [Record 321 crosswalk](RECORD_321.md) for the Chapter 2 changes and retained alternatives. The Grade 9 and 10 overlays use `derivations` keyed by the zero-based original step index. A derivation has a nonempty list of structured equations and either paired prose or just the shared math. Keep the Grade 9 generator synchronized.

Run from the checkout root with a new output directory outside the checkout.

```sh
python development/g12/build.py --production /tmp/guru-reader
node site/tools/guru_audit.cjs /tmp/guru-reader
python -m unittest discover -s development/g12 -p 'test_socrates_*.py'
python development/g12/audit_sources.py
python site/tools/verify_curriculum_sympy.py
python site/tools/test_guru_derivations.py
python development/g12/socrates_preflight.py --exercise 1.1 --exercise 1.3 --exercise 1.8 --exercise examples-1 --build /tmp/guru-reader
python development/g12/test_matrix_spacing.py /tmp/guru-reader
```

Run `development/g12/test_guru_browser.py` with the staged site URL ending in `/site` and a screenshot directory. Use the established repository release workflow and full required checks before publishing.

- [routes.csv](routes.csv) records each ID and language, projected review focus, baseline step count, method count, page evidence, decision and screening signals. [chapters.csv](chapters.csv) groups those rows by grade, chapter and language. An overlay count excludes the separate Grade 12 vector pilot. A missing overlay does not by itself mean the student cannot see any working.
- [reviews.json](reviews.json) binds reviewed decisions to SHA-256 of the runtime question and overlay pair serialized by JSON.stringify. Review the affected content again when the hash changes. The audit rejects stale entries and newly added derivations without decisions. A repaired entry records a targeted change. A compliant entry records an existing explanation checked against the contract. Neither confers external teacher approval. The 66 IDs in [excluded.json](excluded.json) are excluded in both languages. Pending individual reviews remain blocked. Use not applicable only when the route has no in-scope work.
- Page references use the Grade 9 and 10 Socrates inventories and Grade 12 printed pages plus the edition offset. Source tasks use the AEGIS ledger. The book register is [the 2025 manifest](../../reference-library/2025-user-textbook-manifest.json). A page in range establishes a locator only. Record additional unresolved mappings separately. Keep PDFs outside version control.
- The screen checks for unmatched routes, missing overlays, empty work, paired fields, numeric and inline formula differences, Latin-only strings, placeholders and source holds. A signal may reflect legitimate word order, an untranslated name, a number written in words, or display math stored separately. The topic suggestion only directs attention. No heuristic establishes correctness or semantic parity. Read the full bilingual solution and verify the mathematics before recording a decision.

## Current source and decision evidence

[Chapter 3 reciprocal equations, sign diagrams and transfer audit](CH3_RECIPROCAL_SIGNS.md)

The baseline is `a7ad7db4806e119b8335fdb05324f4913d07e369`. All 3,744 routes remain present in each medium. Of these, 249 received targeted changes and 47 unchanged explanations were checked. Another 3,381 await review and 67 are excluded. All 1,782 Grade 9 and 10 ledger tasks resolve to a card. Nine Grade 9 and twenty Grade 10 routes have no locator in the Socrates register. Eleven Grade 9 and ten Grade 10 routes carry source diagnostics. Grade 12 has 23 routes with holds affecting 38 individual language records. These sets are enumerated by signal in the ledger.

The Grade 12 volume 1 comparison used PDF pages 23–24 and 24–25 for Exercise 1.1, 35 and 37 for Exercise 1.2, 41 and 44 for Exercise 1.3, 43–44 and 47 for Exercise 1.4, 45 and 49 for Exercise 1.5, 50 and 55 for Exercise 1.6, 55 and 61 for Exercise 1.7, and 56–58 and 61–64 for Exercise 1.8, in English and Tamil respectively. Question 2(ii) is the determinant 112 case. Exercise 1.8 question 2 contains the symbolic transpose of B. The screenshot alone does not identify a unique route. The example IDs and additional transpose repairs are listed in the review register. Both editions leave the determinant sign open in Exercise 1.1 questions 8 and 9. Both signs were already present in Exam Mode. No mark or answer change was needed. Grade 10 uses PDF 150 and 153 for Exercise 3.17, and 159–160 and 163 for Exercise 3.19. Grade 9 Exercise 2.2 uses PDF 57 and 61.

An explicit unresolved conflict occurs in `g12-ch2-ex2.9-q3`. The English volume 1 page 101 includes z, iz and z + iz. Tamil page 107 omits z. Both prompts and the Tamil assessment hold are preserved. The two editions need an authoritative reconciliation before certifying parity. Additional flagged records require individual evaluation even if this conflict is resolved.

Grade 12 Chapter 2 exercises were compared at English/Tamil PDF pages 62/68, 66/72, 68/74, 73/79, 80/86, 83/89, 91/97, 100/106 and 101–103/107–109. Exercise 2.9 question 8 retains the existing language-specific scoring. The English prompt asks for the minimum (1), the Tamil prompt for the maximum (3). The Tamil printed key lists option 1. Substitution verifies both endpoints. Question 23 uses the chapter convention of positive imaginary part for the nonreal cube root. The conjugate root changes the sign of k. The six restored Chapter 2 routes have bilingual conditional working inside the existing expanded solution. The five proof questions retain assessment holds in both languages. Question 3 retains its Tamil hold only.

The 36 Chapter 2 examples use the individual English and Tamil page references in routes.csv. Examples 2.7–2.36 now have problem-specific plans and checks in the existing Detailed Mode overlay at `development/g12/web/socrates-ch6-data.js`. The exam records are unchanged. The first pass changed 62 records and left 80 unchanged. A second review starting from a26015ae expanded all 142 in-scope records, including the 80 that had been classified as compliant. The current pass adds the remaining six records in `complex_conditions.py`. These are editorial decisions pending owner review.

### Chapter 2 reasoning review

Exercise 2.9 question 10 exposed a missing transition between rectangular form and the coefficient equation. Show the substitution, distribute the minus sign, separate the real part and the coefficient of i, then equate corresponding components. Keep the sign restriction before squaring and substitute the candidate into the original equation. The same standard applies to sign changes in conjugate products, denominator restrictions, the signs of both square roots, argument quadrants, attainable bounds and determinant row operations.

The Detailed Mode blocks in `development/g12/edition2025/complex_reasoning.py` use the one-based original step number. Within it, `at` counts the original equations preceding the explanation and `replaceCount` is the number of compact equations expanded in that position. Both default to zero. Never skip an equation without covering its mathematics. Keep offsets ordered and non-overlapping. Exam Mode always uses the original equations. Check every affected record and both languages on revisions. The per-record review reason quotes the new instruction so the change can be located in the reader.

Run the Chapter 2 preflight with `--exercise 2.1` through `--exercise 2.9` and `--exercise examples-2`. The new regression tests cover the 142 overlays and six conditional disclosures, step placement, sign comparison, root branches, conjugate products, extrema and the determinant reductions. The tests support content review and do not certify teacher approval.


### Chapter 2 editorial renewal · 25 December 2026

The 12 older GURU fingerprints matched the 17 December reference (`6c9e7506`). The renewed fingerprints match the curriculum build at `6f34790d`. The Exam Mode revision (`15e7400d`) added steps to Exercise 2.1 Q3, 2.2 Q1(i–vi), 2.3 Q3, 2.4 Q5(i–ii) and 2.9 Q8, plus exam references for 2.1 Q3. Exercise 2.7 Q2(i) changed the layout of the polar product (`df1155f5`). The questions, final answers and step marks stayed the same. The renewal affects the editorial register only.

* Exercise 2.4 Q5(i) proves the criterion for a real number in both directions. For Q5(ii), add the conjugate to obtain twice the real part and subtract it to obtain $2i$ times the imaginary part.
* Exercise 2.9 Q8 (Volume I, English PDF 101 and Tamil PDF 107) asks for the **least** value in English and the **greatest** value in Tamil. With $r=|z|>0$, the reverse triangle inequality gives $|r-3/r|\le 2$, hence $1\le r\le 3$. Substituting $z=1$ and $z=3$ into the original equation verifies both endpoints. Keep option 1 in English and option 3 in Tamil, even though both printed keys give option 1. Check all four buttons in each language.

### Chapter 2 source crosswalk

[Chapter 2 coverage](chapter2-coverage.csv) maps each exercise part or worked example to both Volume I PDF pages and the corresponding pages in the 142-record GURU and 148-record NEON handoffs. A blank GURU page means that the earlier document omitted the question. These are PDF indices, including front matter. The register preserves record-level source locations and assessment decisions. It does not certify every sentence of the translation. The reader groups shared stems with individual parts and typesets the operands in KaTeX.

* Exercise 2.7 Q3(ii) needs the quadrant correction on each factor and the product. The displayed difference is an even multiple of π only if the correction difference is even.
* Exercise 2.8 Q4(i–iv) leaves both reciprocal pairs unordered. Check the four sign combinations independently. The powered forms use integer exponents. The chosen positive angles give a sufficient additional hypothesis.
* For Exercise 2.9 Q3 preserve the missing vertex in Tamil as a source issue. For Q23 see Example 2.32, PDF pages 97 and 103, for the choice of ω.
* The solution to Exercise 2.6 Q2 completes the square explicitly. Example 2.10(i) checks the quotient by multiplying −i by the original denominator.

Use `python development/g12/test_neon_browser.py /tmp/guru-reader /tmp/guru-phones` after building. It visits the 148 routes at 360, 390 and 412 CSS pixels in each language, checks formula annotations, images and overflow, and exercises every choice, including disabled Tamil Q3. The scoped Socrates preflight covers the 142 overlays in both modes.

### Chapter 1 reconciliation

The [Chapter 1 QA report](CH1_QA_REPORT.md) and [method and medium ledger](CH1_RECONCILIATION_LEDGER.csv) use the release 675 solutions as the starting point. The ungraded first question in Exercise 1.8 now has a full explanation. Its assessment hold remains in place. The review exclusion list and the assessment hold list serve separate purposes.

### 17 December 2026 corrections

Checked the two 2025 Volume I files against the SHA-256 values in the textbook manifest. The source pages below use the English and Tamil PDF indices respectively. Printed page numbers are eight lower.

| Material | PDF pages | Editorial decision in both languages |
|---|---|---|
| 1.8 Q22 | 58 / 64 | Reuse the existing exercise and its two valid answers in practice. The printed key gives 4. Option 2 also zeroes the determinant. Keep the teacher practice holds on Q1 and Q19. |
| 2.1 Q3–4 | 62 / 68 | Keep the correct three-cycle solution and connect the reciprocal explicitly. |
| 2.2 Q1 and Q3 | 66 / 72 | Group the six parts and show numbered equations, elimination and substitution. |
| 2.3 Q2(i) | 68 / 74 | Evaluate LHS and RHS independently. |
| 2.4 Q5–7(i) and Example 2.8(i) | 73 / 79 and 72 / 78 | Group both parts of Q5, check all six powers in Q6 and conjugate the difference in Q7(i). |
| 2.5 Q7 and Q10, Example 2.17 | 80 / 86 | Compare factorisation with the squared modulus in Detailed Mode. Use component equations and correlated signs for each square root. |
| 2.6 Q4 and Q5(i), Examples 2.19–20 | 83 / 89 and 82 / 88 | Recognise the circle directly, including the boundary of the open disk in 2.20. Example 2.19 already does this. Keep both sides through the Cartesian conversion in Q5(i). |
| 2.7 Q1(iv) and Q2(i) | 91 / 97 | Apply polar division and multiplication, respecting the numerator quadrant. |

The 148 Chapter 2 source routes remain addressable. The two grouped prompts share navigation positions while preserving their child IDs. No original handwritten solutions or more precise instruction for 2.1 Q3 were recovered. These editorial checks do not change the teacher review registry or public access.

See the [28 December Exercise 3.1 register](EXERCISE_3_1.md) for the paired source pages, reviewed methods and supplemental problems.

See the [31 December Chapter 3 register](CH3_20261231.md) for Exercises 3.1–3.4, the 2025 Example 3.24 reconciliation and transfer cases.
