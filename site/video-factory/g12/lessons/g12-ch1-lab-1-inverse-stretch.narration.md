# Can an inverse undo a stretch?

**Draft — awaiting narration and visual review. No recorded audio or finished video has been created.**

Canonical concept: `lab-1` · [Open the concept](https://samacheermaths.in/site/g12-preview/#lab-1)

English narration · Fola voice-quality benchmark · 295 spoken words · estimated scene plan 179 seconds, including a six-second practice pause.

New renders must be native **1080 × 1920 portrait at 24 fps**, with **no music**. Final timing follows the approved voice recording. Read only the spoken paragraphs below; beat headings and italic directions are not narration.

## Source basis

The definitions and theorems were checked against the actual paired 2025 English and Tamil textbook page images. Both files have printed page number = PDF page number − 8. The matrices, point demonstrations, wording and quick practice below are original explanations grounded in the existing application; they are not attributed to an official textbook question.

- [Class 12 Mathematics English Volume 1, 2025 revised edition](https://drive.google.com/file/d/1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm/view): printed 4 / PDF 12, printed 5 / PDF 13. Section 1.2.2, Definition 1.2 at printed 4/PDF 12: AB=BA=I defines the inverse of a square matrix. Theorem 1.2 at printed 4/PDF 12: an inverse, if it exists, is unique. Theorem 1.3 at printed 5/PDF 13: inverse exists exactly when the determinant is nonzero. Adjoint formula at printed 5/PDF 13: A inverse equals adj(A) divided by determinant, with determinant nonzero.
- [Class 12 Mathematics Tamil Volume 1, 2025 revised edition](https://drive.google.com/file/d/1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c/view): printed 4 / PDF 12, printed 5 / PDF 13. Paired Definition 1.2 and uniqueness theorem at printed 4/PDF 12. Paired Theorem 1.3 and inverse formula at printed 5/PDF 13. The h=0,1,2 stretch is an original app interpretation of the theorem, not an official textbook example.
- [Current app illustration, `runtime-lab-1`](https://github.com/vigneswaranmba20-afk/Triggle/blob/d1b0bbd138e1c04222fab5ad41d3ce74f178dd9a/development/g12/web/labs.js), preserved from revision `d1b0bbd138e1c04222fab5ad41d3ce74f178dd9a`.

## Recording script

### lab1-b01-stretch — One coordinate stays; one is scaled

Can a matrix stretch a picture and still let us recover the original? Use the square matrix with diagonal entries one and h, and zeros elsewhere. It keeps the horizontal coordinate x unchanged and multiplies the vertical coordinate y by h.

### lab1-b02-h-two — h = 2: stretch vertically

Set h to two. The point three, two moves to three, four. Every vertical distance doubles. Watch the unit square become a rectangle twice as tall. Its area changes from one square unit to two.

### lab1-b03-undo — The inverse halves the height

To undo this, keep x and halve y. That gives the inverse matrix: diagonal entries one and one half. Applying it to three, four recovers three, two. The exponent negative one means inverse matrix, not the reciprocal of every entry.

### lab1-b04-identity — Undoing in either order returns identity

A matrix and its inverse multiply to the identity in either order. Identity means do nothing: diagonal ones and zeros elsewhere. When h equals one, our original matrix is already the identity, and so is its inverse.

### lab1-b05-collapse — h = 0: different inputs, same output

Now set h to zero. The points three, two and three, negative one both land at three, zero. The whole square collapses onto a line. The output no longer tells us the original height. One answer cannot recover both inputs.

### lab1-b06-condition — Check the determinant before dividing

The determinant here is h. At zero, the matrix is singular and has no inverse. When the determinant is nonzero, divide the adjoint matrix by that determinant. For this diagonal matrix, that produces diagonal entries one and one over h.

### lab1-b07-practice — Your turn: stretch, then undo

Your turn. Keep h equal to two, but start at two, negative three. Where does the point go, and what does the inverse recover? Pause before the answer.

*Production direction, not spoken: hold silently for 6 seconds. Keep the answer hidden until the next beat.*

### lab1-b08-answer — Recover the original point

It goes to two, negative six. The inverse keeps two and halves negative six, returning negative three. Remember: a nonzero determinant allows a unique undo operation. A zero determinant means information has been lost.

## Mathematical and production review

12 exact arithmetic checks passed using independent rational arithmetic. Their inputs and outputs are stored in `g12-ch1-lab-1-inverse-stretch.json`; no application mathematics functions were used for those checks.

The paired source-page check and arithmetic checks do not certify a finished video. Whole-script editorial review, recorded pronunciation, timing, captions, portrait legibility and final publication review remain pending.

## Notation notes

- The superscript −1 means the inverse matrix, not reciprocal entries.
- The determinant is the scalar h; the adjoint and inverse are matrices.
- For this family the unsigned area scale is |h|. The displayed h=0,1,2 cases are nonnegative; no claim that a determinant is always a positive area is made.
- Never evaluate 1/h or the adjoint-division formula at h=0. Transition to the collision explanation instead.

## Scene instructions

Use `g12-ch1-lab-1-inverse-stretch.json` for the beat IDs, authored LaTeX, scene instructions, source references and exact-check ledger. Keep math on screen separate from the spoken script, and preserve the answer-reveal pause.
