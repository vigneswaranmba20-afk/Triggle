# Samacheer Maths Public Exam Experience V1.0

VER labs · Class 10 and Class 12 · English and Tamil

The candidate starts from `c83e79b06878809e1d55a83c7ef6c90ad26893eb`. The EUCLID production receipt was merged in #559. The quality, Pages and Cloudflare jobs completed successfully. The canonical production route is `/site/exam-papers/`. Its reader, catalogue HTML and both grade manifests matched the checkout byte for byte at the start of work. [Baseline pull request](https://github.com/vigneswaranmba20-afk/Triggle/pull/559) · [Baseline Cloudflare run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47118785385)

## Inventory

| Grade | Sessions | Printed numbers | Selectable entries | Labelled tasks | Statements EN / TA | Worked solutions EN / TA |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Class 10 | May 2022 and March 2023–2026 | 220 | 230 | 253 | 230 / 230 | 230 / 230 |
| Class 12 | May 2022 and March 2023–2026 | 235 | 270 | 284 | 0 / 0 | 270 / 270 |

The inventories count each A/B alternative separately and preserve labelled subparts under their parent entry. A bilingual question has one ID. Original VER labs practice is outside these totals. Class 10 has 90 five- or eight-mark entries. Class 12 has 70 five-mark alternatives and 34 existing conditional solutions. The Grade 12 conditional records remain excluded from automatic scoring. Five Grade 10 records have printed qualifications in the existing evidence ledger.

Difficulty is estimated from the concepts, interpretation and reasoning demanded by each item. Class 10 has 77 Easy, 125 Moderate and 28 Challenging entries. Class 12 has 84 Easy, 139 Moderate and 47 Challenging entries. All 500 IDs have a rationale and source reference. The estimates were made by Codex. [Class 10 difficulty](g10-practice/difficulty.json) · [Class 12 difficulty](v3/difficulty.json)

The Class 10 paper instructions require all 14 one-mark entries, ten each in Parts II and III including Q28 and Q42 respectively, and one alternative each for Q43 and Q44. Class 12 requires all 20 one-mark entries, seven each in Parts II and III including Q30 and Q40 respectively, and one alternative each for Q41–Q47. The source covers and section instructions confirm the paper codes and Class 12 series. [Class 10 evidence](g10-practice/exam-coverage.json) · [Class 12 source inventory](v3/EXAM_SOURCE_INVENTORY.json)

## Publication decision

The DGE copyright policy requires permission for partial or full reproduction. The question bank supplies the official documents. Its catalogue provides no reuse license for the papers. Section 52 of the Copyright Act includes provisions for examinations and instruction. The review found no documented application of those provisions authorizing republication of all these historical statements and figures in this open practice catalogue. The repository's earlier DGE request remains an unsent draft. The search of connected Drive titles found no grant. [DGE copyright policy](https://www.dge.tn.gov.in/privacy_policy.html) · [DGE question bank](https://apply1.tndge.org/dge-notification/questbank) · [Copyright Act, Section 52](https://ipindia.gov.in/acts/copyright-act-1957/section-52-2) · [Prior correspondence draft](v0-4/DGE_PERMISSION_REQUEST_DRAFT.md)

Class 10 already displayed the 230 statements on the baseline. Its existing text is preserved. The prior Class 10 report records the owner's request for excerpts and states that DGE permission was unestablished. The Class 12 ledger clears independent worked answers and original solution figures. Its redistribution basis is explicitly limited to those assets and official source locators. [Class 10 release history](v2/IMPLEMENTATION_REPORT.md) · [Class 12 solution clearance](v3-1/PUBLICATION_CLEARANCE_LEDGER.json)

Every Class 12 question statement is blocked. The affected stable IDs are Q01–Q40 and Q41(A/B)–Q47(A/B) under each of these prefixes:

- `tn-dge-g12-2022-may-maths-`
- `tn-dge-g12-2023-mar-maths-`
- `tn-dge-g12-2024-mar-maths-`
- `tn-dge-g12-2025-mar-maths-`
- `tn-dge-g12-2026-mar-maths-`

The remaining prerequisite for import is a documented publication basis covering the bilingual in-app statements and required figures for these five papers. V1.0 remains blocked until that basis is recorded and the complete statements pass source-page comparison and reader validation. The existing publisher links remain available. [Question publication record](v3/QUESTION_PUBLICATION.json)

## Candidate changes and review

- Both grades use the same question reader for a complete prompt, table, visible problem figure, options, hint, worked solution, answer and source disclosure. Grade 12 uses the existing official-source route where a statement is unavailable. The builder requires question-specific publication evidence, matching source identity, a content fingerprint and bilingual source comparison before projecting a Class 12 statement. An independent solution may remain available under its existing clearance.
- The paper catalogue lists compact session cards. Class 10 uses a small overview and fetches only the selected paper or chapter. Class 12 retains the existing on-demand packs. Grade-specific choices, stable routes, selected filters, navigation, language and answer state are retained. The student worker caches previously visited public exam packs and figure assets, including the Class 10 question body.
- The four targeted Class 12 answers were compared with the rendered source in both media. March 2026 Q41(A) shows the cofactor sign and verifies the system. Q42(B) shows the reflected substitution and checks the midpoint. Q47(B) derives the non-parametric form and checks both orthogonalities. March 2023 Q47(B) states explicitly that the away-from-centre segment is the conventional interpretation. It shows the area factor and gives the centre-side area too.
- Class 10 March 2024 Q23 and March 2026 Q25 explain where the printed square-root identity holds. March 2026 Q39 explains volume conservation and checks the computed inner diameter. The original prompts were compared with rendered bilingual pages. The remaining existing solutions retain their authored working.
- Deeper explanations link to the existing lessons on trigonometric proofs, conservation of volume and matrix cofactors where these topics are used.

## Reproduce the inventory and check the release condition

```sh
python3 docs/exam-intelligence/audit_public_exam_experience.py --output public-exam-inventory.json
python3 docs/exam-intelligence/audit_public_exam_experience.py --require-complete
```

The first command reports coverage by grade, paper, chapter, language and question ID. The second exits with a failure while the Class 12 statements are absent.
