# Mathematical validation

`node site/tools/test_nexus.cjs` checked conversion between coordinates and the equal-scale graph, integer snapping, boundary clamping, continuous-scene step quantization, rejection of invalid coordinates and eight construction targets. It also compared 6,561 vector pairs with exact component addition and subtraction. The input square covers all quadrants, axes, zero, coincidence, opposites, cancellation, collinearity and extreme sums. The original quarter-turn model recovers each input after an inverse turn. The slope model checks vertical and coincident inputs before drawing a fraction.

The flagship waits for (0, 2), then (−1, 2), then the learner’s predicted (−1, 4). The discovery uses the parallelogram and displays the two component sums. Explore draws both operands and the derived result. Separate existing textbook examples still show linked 90° rotations and their sums. The Chapter 2 browser regression verified both languages, free addition, linked presets, question and answer routes, KaTeX, offline reopening and the PRISM handoff.

| Activity | Construction result | Explore rule |
| --- | --- | --- |
| Class 9 midpoint | M = (0, 2) | Mean of coordinates, including half-units |
| Class 9 trisection | T = (−1, 0) | A plus one third of B minus A |
| Class 9 right triangle | C = (4, 0) | Horizontal and vertical legs, with a degenerate case message when either leg collapses |
| Class 10 enlargement | A′ = (−4, 2) | Multiply both signed coordinates by 2 |
| Class 10 slope | C = (2, −1) and m = 3/4 | Vertical change over horizontal change with zero-run guards |
| Class 12 addition | z₁ + z₂ = −1 + 4i | Exact component-wise sum |
| Class 12 conjugation | −2 − 3i | Same real coordinate, negated imaginary coordinate |
| Class 12 quarter-turn | −1 + 2i | (x, y) maps to (−y, x) |

`node development/g12/infinity/test_models.cjs` passed 1,178 supported model states across 36 scenes, 1,000 vector triples, 75 circle tangent cases, 77 cutoff cases and additional model invariants. The staged NEXUS browser suite independently drove four direct-control families. The remaining INFINITY handles share the adapter and their models have unit evidence, while their individual pointer paths remain pending.

[Machine-readable evidence](INTERACTION_COVERAGE.json)
