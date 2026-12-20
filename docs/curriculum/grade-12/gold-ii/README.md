# EUREKA Gold II · Grade 12 · VER labs

## Permanent GOLD methodology

Read [PROJECT GOLD — Rajeswaran’s Mathematical Teaching Methodology](../../gold/README.md) before generating, reviewing or validating mathematical solution work. Its 17 standards supplement the existing GOLD requirements with attributed teacher methods, corresponding worked-example checks and separately recorded independent safeguards. Preserve the `637408` EUREKA standards and the scope of each learning surface. `rasipuram` remains the Detailed Mode framework; do not impose its full solution structure on every definition, visual concept or video. The source ledger, existing validation and release decisions below remain in force, and this addition confers no new teacher certification.

## Source ledger

[sources.csv](sources.csv) lists every bilingual route with its textbook label where applicable, printed pages, one-based PDF pages, diagram key and related textbook example and exercise set. A blank label identifies an unnumbered entry. The newly written applications and proof expansions draw on the stated topics. The explanation of existence in 3.1 explicitly uses an extension beyond the prescribed proof work. Chapter 4 uses the ten Roman-numbered properties. No additional numbered corollary was identified. A common statement, diagram or application may serve several sections. Only theorem routes expose the two proof modes.

Both prescribed Mathematics Volume I books carry the 2025 reprint. File identities agree with the [2025 textbook manifest](../../../reference-library/2025-user-textbook-manifest.json). Front matter adds eight PDF pages in each language. The sources stay in the owner's library.

| Language | Drive file | Pages | SHA-256 |
|---|---|---:|---|
| English | [Class 12 Mathematics English Volume 1 2025 Edition](https://drive.google.com/file/d/1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm/view) | 304 | `d930d0c7d4ca52ebdbceeeca3e2f11e372b0874024f69691b63a639d067feb3a` |
| Tamil | [Class 12 Mathematics Tamil Volume 1 2025 Edition](https://drive.google.com/file/d/1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c/view) | 336 | `2aed3006325727da9cb9be4eaadb76d89586b71677200652c8c95b4ad66845e8` |

| Chapter | EN print / summary | TA print / summary | Definitions | Formulas | Proofs | Figures | Held MCQs | Active MCQs |
|---|---|---|---:|---:|---:|---:|---:|---:|
| 3 | 97–128 / 128 | 103–141 / 140–141 | 6 | 15 | 7 numbered + 3 | 2 | 7 | 3 |
| 4 | 129–171 / 169–171 | 142–188 / 186–188 | 9 | 17 | 10 properties | 6 | 1 | 19 |
| 5 | 172–220 / 218–220 | 189–240 / 237–240 | 8 | 19 | 6 numbered + 12 | 4 | 3 | 22 |
| 6 | 221–281 / 279–281 | 241–309 / 306–309 | 11 | 35 | 23 numbered + 8 | 5 | 3 | 22 |

## Summary crosswalk

Keys refer to the last part of the route in the ledger. Page totals count entries per language. One formula page can cover several numbered summary results.

* **3** · Root relations use `vieta` and `transform`. Existence and counting use `complete` and `multiplicity`. Pairing uses `conjugate`, `surd` and `radicals`. Rational candidates use `rational`. Solution strategies use `structure`, `geometry`, `progressions`, `reciprocal` and `constraints`. Sign tests use `signs`.
* **4** · Six inverse entries give the table of domains, ranges and behaviour. Properties I–X map in order to `recover-angle`, `recover-input`, `reciprocals`, `reflection`, `complements`, `sums`, `twice-tangent`, `twice-sine`, `conversions`, `triples`.
* **5** · Circle and locus results use `circle`, `pencil`, `diameter`, `position`, `outside`, `conic`. Standard equations, parameters and focal data use `parabola`, `ellipse`, `hyperbola`, `focal-equation` and `parameters`. Tangent and normal tables use `tangents`, `normals`, `central`, `slope`, `perpendicular`, `contact-count`. The general quadratic cases use `classify`. Optical properties use `reflection`.
* **6** · 1–2 determinant and cyclic order, 3 flat, 4 dependent, 5 scale, 6 nested, 7 expansion, 8–10 line, 11–12 two-points, 13 line-angle, 14 coplanar, 15–17 skew, 18 coplanar, 19 parallel, 20 coplanar, 21–23 normal, 24–26 cartesian, 27–28 three, 29 contained, 30–32 coplanar, 33 planes and coefficients, 34 inclination, 35–37 point-plane, 38 separation, 39–40 family, 41 meeting, 42 mirror.

## Evaluation and checks

| 637408 framework | Evidence |
|---|---|
| Ruthless Critic | [Correction register](corrections.md) tests claims against counterexamples and boundary cases. |
| Expert Simulator | Exam arguments and longer derivations explain why restrictions are needed. |
| Decision Architect | Six hub destinations preserve the independent practice route. Proof choice is local to each theorem. |
| Opportunity Hunter | [Video priorities](videos.md) pair a discovery with a visual experiment. |
| Learning Accelerator | Applications link directly to existing worked examples. Keyboard users can reach wide math. |
| Systems Builder | Shared TeX, paired text, chapter bounds and the [release policy](../../../../development/g12/REVIEW_GATE.md) gate the build. |
| Knowledge Extractor | Bilingual page citations and the summary crosswalk trace the material to Volume I. |

From the repository root, run `python3 development/g12/gold/test_math.py` to exercise independent numerical cases. The production build compiles the paired sources, validates the numbering, checks links and renders every formula through the bundled KaTeX. Use `node development/g12/gold/test_browser.cjs "$G12_STAGE"` against the full staging root for both languages, six destinations, protected chapters, holds and layouts at 360, 390, 412, 430, 1280 and 360 at 150% root font size. The live version accepts the production origin and checks student navigation with fresh sessions. The existing authentication suite separately exercises service worker migration, logout, the sealed teacher reader and access controls. These checks do not certify teaching quality or constitute teacher approval.

## 637408 · Interface for new chapters

Follow the [inline number control standard](../../../engineering/zen-micro-v2.md#637408--inline-number-controls) for interactive parameters. The reference activity is Chapter 2 → Definitions → Roots of unity → Explore. Register each new activity for the bilingual mobile audit before release. This interface guidance leaves the source ledger and release decisions unchanged.
