# SYMBOLICA optical precision

The canonical readers are Grade 12 Chapter 2 Exercise 2.1 Question 4 and Example 2.3. Only their existing emblem region may change. Preserve the header, brand art, mode selection, question, marks, difficulty, headings, steps, figures and navigation. Use the original card and touch geometry even when the new symbol has a larger silhouette.

## Artwork inventory

The mapping and single source for local paths is [ver-glyph.js](../../site/assets/ver-glyph.js). Directory, chapter heading and question renderers use the chapter key. There are 20 distinct chapter marks across 29 chapter routes. The determinant is a separate teaching aid.

| Grade | Chapter mapping in order |
| --- | --- |
| 9 | sets, numbers, algebra, geometry, coordinates, trigonometry, mensuration, statistics, probability |
| 10 | relations, numbers, algebra, geometry, coordinates, trigonometry, mensuration, statistics and probability |
| 12 | matrix, Argand plane, algebra, inverse function, conic, vectors, tangent, tangent, integration, differential field, statistics and probability, logic |

The old Grade 12 directory gave a 21px SVG a 40px tile, with further inset inside the artwork. Chapters 3–12 repeated the equation motif. The previous shared chapter-one drawing was rectangular. The new square artwork has four equal filled cells and two reflected brackets. The determinant in the first matrix lesson has the same cells and two vertical strokes. There was no separate determinant emblem to compare on that route. The original typeset determinant remains instructional mathematics.

The axes of the Argand mark meet at (7,17) and the projections meet at (18,6). The unit-circle radius has components 6 and 4.5 with length 7.5. At parameter one half the calculus curve meets the line at (12,16.55) with slope −1 in SVG coordinates. The integral mark fills the region above the horizontal axis. The shorter dimensions of graphs, relations, geometry and the set circles preserve their proportions.

| Surface | Renderer and slot | Treatment |
| --- | --- | --- |
| Directory | Grade 9/10 discover chapter and Grade 12 chapter hub, 40px | Shared, centered. Existing gold and charcoal |
| Chapter heading | Grades 9/10 40px, Grade 12 matrix 44 or 52px and complex 52px | Keep the chapter colour and outer frame |
| Question | g12-question-header, 1.65rem outer region | Maintain the existing 1.12rem inline layout box. Expand its paint around the centre to avoid shifting the line box |
| Determinant | .study-determinant, 32px | New gold symbol, visible bilingual label |
| Lesson | .study-tabs and .study-help, 18px | Retain book, compass, bulb and list. Add inspection eye. Icons yield to labels on narrow help rows |
| Other controls | Existing home, previous, next, figure, explanation, solution, check, paper, search and download | Preserve functions and slots. Revision uses a labelled Home link and text buttons for recall, reveal and reset. No extra symbols on modes, headings or answer states |

## Reproduce

Run from the repository root with SITE pointing to a production-stage /site/ directory, including its trailing slash, and EVIDENCE pointing to an output directory. Run node tools/signature/optics.cjs and node tools/signature/slots.cjs. Run with BEFORE=1 against the previous deployment for original slot captures. Use readers.cjs and compare.py for protected pixels and matched reader roles. controls.cjs exercises the real controls in multiple states.

The optical test rasterizes each SVG in Chromium on transparent canvas at DPR 1, 2 and 3 and at 480 physical pixels for subpixel measurement. It reads the outermost painted pixels with alpha above 5/255, including strokes. bounds.json records left, top, right and bottom clearances. The nominal 1.8 stroke extends from 2 to 22 on a grid of 24. The limiting dimension occupies 20/24 or 83.33%, with 8.33% clearance on each side. Low-resolution pixels round outwards, so test the continuous fit at high resolution and require a clear edge even at low resolution. Inline controls have their own slots. The separate slots.json verifies the actual CSS dimensions, centring and decorative semantics. Contact sheets and route screenshots belong with the run evidence. These are browser measurements, without physical phone or student testing.
