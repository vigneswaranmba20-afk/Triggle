# Grade 12 Chapter 1 concept-video source audit

**Checked:** 12 December 2026, Asia/Kolkata (11 December 2026 UTC).

**Scope:** source preparation for the ten Chapter 1 concept routes without a video: `lab-0`–`lab-6`, `lab-8`, `lab-9`, and `determinant-area`. The existing `lab-7` Rank and Geometry video is not a new production item.

**Status:** actual English and Tamil 2025 Volume 1 PDFs retrieved, checksum matched, and the listed page images inspected. This is a source audit, not approval of future narration, audio, Tamil lesson prose, or publication.

The current `AGENTS.md`, `docs/TRIGGLE_MASTER_PROMPT.md`, reference-library source register, 2025 upload audit, SHA-256 manifest, and teaching handbook were consulted. This audit targets the maintained reader concepts in `development/g12/web/labs.js` and `development/g12/infinity/algebra.py`. Older workshop demonstrations use different illustrative matrices and must not be mistaken for these current lesson inputs.

## Actual source files opened

| Medium | File title and connected Drive reference | Downloaded file verification |
| --- | --- | --- |
| English | `Class_12_Mathematics_English_Volume_1_2025_Edition-www.tntextbooks.in.pdf`; Drive ID [`1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm`](https://drive.google.com/file/d/1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm/view) | 26,639,753 bytes; 304 PDF pages; SHA-256 `d930d0c7d4ca52ebdbceeeca3e2f11e372b0874024f69691b63a639d067feb3a` |
| Tamil | `Class_12_Mathematics_Tamil_Volume_1_2025_Edition-www.tntextbooks.in.pdf`; Drive ID [`1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c`](https://drive.google.com/file/d/1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c/view) | 28,427,958 bytes; 336 PDF pages; SHA-256 `2aed3006325727da9cb9be4eaadb76d89586b71677200652c8c95b4ad66845e8` |

Both hashes exactly match `docs/reference-library/2025-user-textbook-manifest.json`. The Tamil Drive filename omits the manifest filename's `(1)` suffix; the identical checksum establishes that it is the same file content.

Both rendered imprints at **PDF page 2** identify the Government of Tamil Nadu/SCERT source, first edition 2019, and a revised edition including **2025**. Both **PDF page 4** contents pages were inspected for Chapter 1 scope and printed starts. Dates from older page-production footers are not substituted for the edition imprint. Equivalence with a separate 2026–27 prescribed printing remains unverified.

No PDF, textbook page image, raw extracted textbook text, or answer-key scan is included in this repository. The temporary reference copies and renders used for this review were kept outside the checkout. The Drive IDs, checksums, and locators above allow a later reviewer to reopen the same source bytes.

## What was actually inspected

The files were fetched through the connected Drive app, downloaded in full, and checked with SHA-256 and PDF page counts. Text extraction was used to locate sections. The following rendered page images were then opened for visual inspection; a downloaded or merely rendered page is not counted as a visual check.

| Medium | Visually inspected PDF pages | Purpose |
| --- | --- | --- |
| English | 2, 4, 10, 11, 12, 13, 15, 20, 22, 23, 24, 25, 27, 29, 30, 46, 49, 50, 51, 291 | Edition/contents; minor, cofactor and adjoint; inverse definition/existence; inverse-order theorem; rotation diagram and signs; row-message cryptography; elementary operations and echelon definitions; rank definition and echelon-count theorems; consistency and parameter classification; Exercise 1.6 Q3 and its official answer; homogeneous-system conditions. |
| Tamil | 2, 4, 10, 11, 12, 13, 15, 20, 21, 22, 23, 24, 25, 26, 28, 29, 31, 49, 50, 53, 54, 55, 56, 319 | Paired edition/contents, mathematical definitions, notation, rotation signs, cryptography convention, row operations, rank/consistency conditions, Exercise 1.6 Q3 and answer, and selected Tamil terminology. |

This is targeted source verification, not an assertion that every Chapter 1 page, exercise, figure, answer, or complete Tamil lesson has been reviewed. PDF page numbers are one-based. In these full-volume PDFs, **PDF page = printed page + 8** for the cited chapter and answer pages. English and Tamil topic starts nevertheless diverge after the early sections; do not transfer an English topic's printed page directly to Tamil.

## Route-to-source map

| Route and current English title | English printed / PDF locator | Tamil printed / PDF locator | Source use and narration constraint |
| --- | --- | --- | --- |
| `lab-0` — Rows, columns and cofactors | Section 1.2.1, printed 2–3 / PDF 10–11. Definition 1.1 at printed 2; Theorem 1.1 at printed 3. The general `ad-bc` formula also appears in Example 1.2, printed 5 / PDF 13. | Section 1.2.1, printed 2–3 / PDF 10–11. Definition 1.1 and Theorem 1.1 at printed 3. The paired `ad-bc` formula is at printed 5 / PDF 13. | A minor is the determinant after removing row `i` and column `j`; a cofactor includes the factor `(-1)^(i+j)`; the adjoint is the transpose of the cofactor matrix. The source uses `A_ij` for the cofactor; the app uses `C_ij`. Declare the notation choice rather than treating them as different operations. |
| `lab-1` — Can an inverse undo a stretch? | Section 1.2.2, Definition 1.2 and Theorem 1.2: printed 4 / PDF 12. Theorem 1.3 and Example 1.2: printed 5 / PDF 13. | Same printed/PDF locators: 4–5 / 12–13. | Definition `AB = BA = I`, uniqueness, existence exactly when the determinant is nonzero, and the inverse formula are source-backed. The app's vertical-stretch demonstration is an original visual illustration. Never divide by zero when `h = 0`. |
| `lab-2` — Order of multiplication | Section 1.2.3 starts printed 6 / PDF 14; Theorem 1.7, reversal law for inverses, printed 7 / PDF 15. | Same section and theorem locators: printed 6–7 / PDF 14–15. | State the theorem for square invertible matrices of the same order. The product inverse reverses factor order. The app's pair of shears is an original illustration, not the textbook's worked example. |
| `lab-3` — Turn a point or its axes | Section 1.2.4, printed 12 / PDF 20; orthogonality discussion continues on printed 13 / PDF 21. The sign inconsistency was visually checked on printed 12. | Section 1.2.4, printed 12–13 / PDF 20–21. | Preserve the distinction between active point rotation and passive axes rotation. Both editions contain the inverse-expansion sign inconsistency documented below. |
| `lab-4` — Encode and recover two letters | Section 1.2.5, printed 14–15 / PDF 22–23. | Core explanation also printed 14–15 / PDF 22–23. Tamil Exercise 1.1 begins printed 16 / PDF 24. | Both sources use row messages and multiplication on the right. Keep `C = PK` and `CK^-1 = P`. The source illustrates three-letter blocks of WELCOME; the app's two-letter messages are original simplifications. |
| `lab-5` — Elementary row operations | Sections 1.3.1–1.3.2: core operation/echelon definitions, printed 16–17 / PDF 24–25. | Core definitions, printed 17–18 / PDF 25–26. | Swap rows, scale a row by a nonzero scalar, or add a multiple of another row. Equivalent matrices need not be equal. If a script displays an augmented system, every affected entry of the row, including its right-hand side, must change together. |
| `lab-6` — Count independent rows | Definition 1.6: printed 19 / PDF 27. Theorems 1.11 and 1.12: printed 21–22 / PDF 29–30. | Rank section begins printed 20 / PDF 28; Definition 1.6 at printed 21 / PDF 29; Theorems 1.11 and 1.12 at printed 23 / PDF 31. | The source first defines rank using nonzero minors, then establishes the echelon-row count. Count nonzero rows after reduction to echelon form, not in an arbitrary starting matrix. |
| `lab-8` — When a parameter changes the rank | Exercise 1.6 Q3: printed 42 / PDF 50. Answer: printed 283 / PDF 291. Classification rule: printed 41 / PDF 49. | Exercise 1.6 Q3: printed 47 / PDF 55. Answer: printed 311 / PDF 319. Classification rule: printed 45–46 / PDF 53–54. | The current route uses the Exercise 1.6 Q3 system, whose critical pair is `lambda = 5`, `mu = 9`. Do not borrow `lambda = 7` from the adjacent Example 1.34. Count the earlier two pivots before classifying the final row. |
| `lab-9` — Read matrix notation | Determinant, adjoint and inverse: printed 2–5 / PDF 10–13. Homogeneous systems, section 1.5.2: printed 43 / PDF 51. | Determinant, adjoint and inverse: printed 2–5 / PDF 10–13. Homogeneous systems, section 1.5.2: printed 48 / PDF 56. | This is an original synthesis of several sections. Distinguish scalar `det(A)` from matrix `adj(A)` and inverse `A^-1`. A homogeneous system always has the zero solution; the current nonsingular square example has only that solution. |
| `determinant-area` — A determinant measures signed area | Algebraic support: section 1.2.1, printed 2 / PDF 10, and section 1.2.2, printed 5 / PDF 13. | Same algebraic support: printed 2 / PDF 10 and printed 5 / PDF 13. | The pages support determinant notation, possible negative values, `ad-bc`, and invertibility. A direct signed-area lesson was not found in the opened Chapter 1 content. Attribute the orientation/parallelogram explanation to original Triggle teaching and review its mathematics independently. |

For the existing `lab-7` and the supporting rank argument in `lab-8`, Theorem 1.14 (Rouche–Capelli) is at **English printed 38 / PDF 46** and **Tamil printed 42 / PDF 50**. The Tamil section heading begins on the preceding printed 41 / PDF 49. The equality of coefficient and augmented ranks gives consistency; uniqueness additionally requires that common rank to equal the number of unknowns.

## Source discrepancy: active and passive rotation

Both English and Tamil **printed page 12 / PDF page 20** were visually checked. Each page establishes `old = W new` and correctly displays

\[
W = \begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix},
\qquad
W^{-1} = \begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}.
\]

The expanded inverse-product column and the following coordinate sentence then repeat the active-rotation signs instead of expanding the displayed inverse matrix. The error is present on the rendered source pages; it is not just a text-extraction artifact.

The current `lab-3` already separates the two actions. With counterclockwise angles, rotating the point uses `R(theta)`; rotating the axes while keeping the point fixed uses `R(-theta) = R(theta)^T`. The displayed inverse matrix gives passive coordinates

\[
X=x\cos\theta+y\sin\theta,
\qquad
Y=-x\sin\theta+y\cos\theta.
\]

For the app's point `(2, 0)` and a 90-degree counterclockwise turn, the point-rotation result is `(0, 2)`; rotating the axes with that point fixed gives coordinates `(0, -2)`. Future narration must retain this distinction and must not read the source's inconsistent expansion verbatim. The prior `docs/g12-ch1-concepts-source-audit.md` also records the English discrepancy; the present review directly reconfirms it in both actual 2025 full-volume PDFs.

## Exercise 1.6 Q3: preserve the correct parameter system

The current `lab-8` is tied to **Exercise 1.6 Q3**, not Example 1.34. The actual question and official answer entries were inspected in both media.

| Case | Exercise 1.6 Q3 answer verified in both sources |
| --- | --- |
| No solution | `lambda = 5` and `mu != 9` |
| Unique solution | `lambda != 5`; `mu` can be any real number |
| Infinitely many solutions | `lambda = 5` and `mu = 9` |

Question locators are **EN printed 42 / PDF 50** and **TA printed 47 / PDF 55**. Official answer locators are **EN printed 283 / PDF 291** and **TA printed 311 / PDF 319**. These agree with the route's final-row condition `(lambda - 5)z = mu - 9`.

The nearby **Example 1.34** uses a different system and the critical coefficient value `lambda = 7`, with `mu = 9`. It occupies EN printed 41–42 / PDF 49–50 and TA printed 46–47 / PDF 54–55. Its presence on the same spread is not a reason to change the current Exercise 1.6 Q3 constants. This audit records the distinction for script fidelity; it does not introduce a new student-facing worked-example page.

## Original illustration and wording boundaries

- The `lab-0` matrix `[[2, 1], [3, 4]]` is the current Triggle illustration. Its minor/cofactor/adjoint operations are grounded in the cited definitions; this exact matrix is not claimed as a source question.
- The `lab-1` diagonal map `diag(1, h)` for `h = 0, 1, 2` is an original way to explain the inverse theorem. At `h = 0`, many input points share an output, and no inverse matrix exists. A geometric analogy does not replace the theorem's nonzero-determinant condition.
- The `lab-2` shears and the `lab-4` two-letter messages are original demonstrations. The textbook's row-message convention is preserved even though the app uses shorter blocks.
- The determinant-area scene extends the source's determinant/inverse algebra with an original signed-area explanation. Ordinary geometric area is nonnegative; the determinant's sign records orientation. Do not cite the chapter's inverse subsection as though it directly contains the complete area animation.
- The `lab-9` description's comparative phrase about the "most common exam error" is not evidenced by the inspected pages. Future narration can explain the notation confusion without claiming an unsupported frequency ranking.
- The glossary video synthesizes source concepts; it is not a separately numbered official textbook lesson. No official question, example, or exercise is silently reworded or renumbered by this audit.

## Tamil terminology and editorial limits

| Concept | Term observed on the rendered Tamil pages | Anchor |
| --- | --- | --- |
| Minor | சிற்றணிக்கோவை | Printed 2 / PDF 10 |
| Cofactor | இணைக்காரணி | Printed 2 / PDF 10 |
| Adjoint | சேர்ப்பு அணி | Printed 2–3 / PDF 10–11 |
| Inverse matrix | நேர்மாறு அணி | Printed 4–5 / PDF 12–13 |
| Rank | தரம் / அணித்தரம் | Printed 20–23 / PDF 28–31 |
| Row-echelon form | நிரை-ஏறுபடி வடிவம் | Printed 18 / PDF 26 |
| Cryptography | சங்கேத மொழியியல் | Printed 14 / PDF 22 |
| Trivial solution | வெளிப்படைத் தீர்வு | Printed 48 / PDF 56 |

Tamil PDF text extraction contains doubled letters, damaged ligatures, replacement characters, and spacing errors even where the rendered page is readable. Do not use the raw extracted text as a narration or caption script. The term observations above do not certify complete Tamil lesson wording or pronunciation; full Tamil editorial review remains pending for any new translated narration.

## Access and review status

- **Access:** no blocker remains for the two actual Chapter 1 source PDFs. English filename search did not initially return the book, but direct metadata lookup and authenticated fetch of the already recorded Drive ID succeeded.
- **Source identity:** both raw files match the exact 2025 manifest hashes and printed imprint evidence.
- **Targeted concepts:** the listed anchors were checked in both languages, with the signed-area enrichment and rotation inconsistency explicitly distinguished.
- **Scripts:** the first two actual drafts have the scoped review recorded below. Other scripts still require independent mathematical/source-framing review of their actual files. Source access alone does not mark a script approved.
- **Audio and visuals:** no voice, generated speech, timing, captions, finished frames, or complete rendered video is approved by this source check.
- **Student release:** this document does not change student content, runtime publication flags, video placement, or website deployment state. No copyrighted source scans or files belong in the commit.

## First two draft scripts: independent mathematics and source-framing review

**Review date:** 12 December 2026, Asia/Kolkata. **Result:** no unresolved mathematical or source-framing finding for the exact draft bytes below. This does not approve recorded voice, final timing, captions, the renderer, finished video, or publication.

Paths are relative to `site/video-factory/g12/lessons/`.

| Reviewed file | SHA-256 at review |
| --- | --- |
| `g12-ch1-lab-0-cofactors.json` | `a80e36509ff9861702beed11953de9f900063ac480337f9c9a8f291db81a3bb7` |
| `g12-ch1-lab-0-cofactors.narration.md` | `0ec0accd59eae884773b7992467cfd943f0e80b41ff151363c460ceb8030ddf0` |
| `g12-ch1-lab-1-inverse-stretch.json` | `1467ce03019dd9fb54ec98861a46111421d279ef3d6d65ac0968056a8c000cec` |
| `g12-ch1-lab-1-inverse-stretch.narration.md` | `a4f107e078c6f6f06c8ed368e67e87781db1b39719d8164e06b856c27a895353` |

The reviewer read the JSON beats, mathematical displays, scene directions, practice answers, source records, and matching narration. A separate SymPy calculation, without calling the application math functions or the author's checking code, confirmed:

- For `lab-0`, the minor matrix, signed cofactor matrix, transposed adjoint, determinant 5, both products `A adj(A)` and `adj(A) A`, and the placement of `C21 = -1` in adjoint position `(1,2)`.
- For `lab-1`, the symbolic determinant and adjoint of `diag(1,h)`, inverse `diag(1,1/h)` under `h != 0`, both inverse product orders, the canonical point maps at `h = 0,1,2`, transformed-square areas by the shoelace formula, the two-input collision and nonzero kernel vector at `h = 0`, and both directions of the original negative-coordinate practice.
- The current `labs.js` SHA-256 matches both scripts' recorded source-code fingerprint. Every beat's spoken paragraph occurs unchanged in its corresponding narration document.

The author resolved three precision comments before the final check: the lab-0 recap now includes taking the remaining determinant after deleting the row and column; the cofactor beat says a position sign is applied; and both language source records include printed 5 / PDF 13 for the `ad-bc` formula. The final drafts retain the explicit original-illustration statement, textbook/app cofactor-notation distinction, scalar/matrix distinction, two-sided inverse identity, and zero-determinant branch.

The reviewed lab-0 draft contains 327 spoken words; lab-1 contains 295. Both preserve a six-second practice pause and explicitly record that audio and final video have not been created. These counts and planned pauses describe the scripts, not the duration or quality of a finished recording.

Source-basis punctuation was polished after the mathematical review. The final Markdown hashes above were refreshed after confirming that every spoken beat remains unchanged; the reviewed JSON hashes are unchanged.
