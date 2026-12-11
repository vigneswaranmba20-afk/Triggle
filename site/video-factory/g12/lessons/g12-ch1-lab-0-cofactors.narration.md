# Rows, columns and cofactors

**Draft — awaiting narration and visual review. No recorded audio or finished video has been created.**

Canonical concept: `lab-0` · [Open the concept](https://samacheermaths.in/site/g12-preview/#lab-0)

English narration · Fola voice-quality benchmark · 327 spoken words · estimated scene plan 186 seconds, including a six-second practice pause.

New renders must be native **1080 × 1920 portrait at 24 fps**, with **no music**. Final timing follows the approved voice recording. Read only the spoken paragraphs below; beat headings and italic directions are not narration.

## Source basis

The definitions and theorems were checked against the actual paired 2025 English and Tamil textbook page images. Both files have printed page number = PDF page number − 8. The matrices, point demonstrations, wording and quick practice below are original explanations grounded in the existing application; they are not attributed to an official textbook question.

- [Class 12 Mathematics English Volume 1, 2025 revised edition](https://drive.google.com/file/d/1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm/view): printed 2 / PDF 10, printed 3 / PDF 11, printed 5 / PDF 13. Section 1.2.1: a_ij identifies row i and column j; M_ij is the determinant after deleting that row and column. Definition 1.1 at printed 2/PDF 10: adjoint is the transpose of the cofactor matrix. Theorem 1.1 at printed 3/PDF 11: A adj(A) = adj(A) A = |A| I. |A| means determinant of A, not modulus; the determinant is a scalar that can be negative. Printed 5/PDF 13, Example 1.2: the general two-by-two determinant ad−bc is used in the inverse formula; this script uses only the formula, not the official example as a student question.
- [Class 12 Mathematics Tamil Volume 1, 2025 revised edition](https://drive.google.com/file/d/1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c/view): printed 2 / PDF 10, printed 3 / PDF 11, printed 5 / PDF 13. Section 1.2.1 at printed 2/PDF 10: minor and signed cofactor definitions. Definition 1.1 and Theorem 1.1 at printed 3/PDF 11: transpose of cofactor matrix and both adjoint products. Observed terms: சிற்றணிக்கோவை, இணைக்காரணி, சேர்ப்பு அணி. Printed 5/PDF 13, paired Example 1.2: the two-by-two determinant ad−bc appears in the inverse formula.
- [Current app illustration, `runtime-lab-0`](https://github.com/vigneswaranmba20-afk/Triggle/blob/d1b0bbd138e1c04222fab5ad41d3ce74f178dd9a/development/g12/web/labs.js), preserved from revision `d1b0bbd138e1c04222fab5ad41d3ce74f178dd9a`.

## Recording script

### lab0-b01-address — Find the entry: row first, column second

A matrix is a rectangular arrangement of numbers. Rows run across; columns run down. Our square matrix has first row two, one, and second row three, four. The entry a one two is one: first row, second column.

### lab0-b02-minor — Delete the row and column

To find its minor, remove that entire row and column. Only three remains. For a one-by-one matrix, the determinant is its single entry, so minor M one two equals three. Notice: the minor is a number, not the deleted entry.

### lab0-b03-sign — Cofactor = position sign × minor

A cofactor applies a position sign. Start with plus at the top left, then alternate like a checkerboard. Our position has a minus, so C one two equals negative three. Here C means cofactor; the textbook writes A with subscripts.

### lab0-b04-cofactor-matrix — Keep each cofactor in its position

Repeat for all four positions. The cofactor matrix is four, negative three; negative one, two. Each number belongs in the position of the entry whose row and column we removed.

### lab0-b05-transpose — Transpose to make the adjoint

The adjoint is the transpose of this cofactor matrix. Transpose means swap rows with columns. The diagonal entries stay fixed; the two off-diagonal entries exchange places. Our adjoint is four, negative one; negative three, two.

### lab0-b06-determinant — The determinant is one number

Check it. For a two-by-two matrix, the determinant is top-left times bottom-right minus top-right times bottom-left. Here, eight minus three equals five. Determinant means one number; these bars do not mean absolute value.

### lab0-b07-verify — Verify the adjoint

Multiplying our matrix by its adjoint gives five times the identity matrix. The identity has diagonal ones and zeros elsewhere. Reversing the multiplication order gives the same result.

### lab0-b08-practice — Your turn: find C₂₁, then place it

Your turn. In our original matrix, find C two one. Where will that number appear in the adjoint? Pause here and work it out.

*Production direction, not spoken: hold silently for 6 seconds. Keep the answer hidden until the next beat.*

### lab0-b09-practice-answer — Answer: −1 moves to row 1, column 2

Removing row two and column one leaves one. The checkerboard sign is minus, so C two one is negative one. Transposing places it in row one, column two of the adjoint.

### lab0-b10-recap — Minor → cofactor → adjoint

Remember the order: delete the row and column and take the remaining determinant to get the minor, apply the sign for the cofactor, then transpose for the adjoint.

## Mathematical and production review

8 exact arithmetic checks passed using independent rational arithmetic. Their inputs and outputs are stored in `g12-ch1-lab-0-cofactors.json`; no application mathematics functions were used for those checks.

The paired source-page check and arithmetic checks do not certify a finished video. Whole-script editorial review, recorded pronunciation, timing, captions, portrait legibility and final publication review remain pending.

## Notation notes

- The app uses C_ij for a cofactor; the prescribed textbook uses A_ij. The narration explicitly identifies this notation choice.
- The two-by-two determinant is a scalar; the adjoint and identity are matrices.
- The minus signs are positional cofactor signs. A negative original entry would still require its own signed arithmetic.

## Scene instructions

Use `g12-ch1-lab-0-cofactors.json` for the beat IDs, authored LaTeX, scene instructions, source references and exact-check ledger. Keep math on screen separate from the spoken script, and preserve the answer-reveal pause.
