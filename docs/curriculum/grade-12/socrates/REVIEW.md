# Project Socrates V1.0 Phase 01

The review build replaces the lesson body on two existing Grade 12 routes. Each starts with a prediction, brings in notation when it solves a problem, and ends with original practice and a model answer. The existing public PRISM reader remains the baseline.

| Chapter and route | What the learner does |
| --- | --- |
| 2 · `/site/g12-preview/#complex-lab-0` | Tests three real squares, explains why neither sign can produce a negative real square, checks both imaginary solutions and connects rectangular form to an equal-scale Argand plane. The original powers-of-(i) explorer is available for extension after the core path. |
| 3 · `/site/g12-preview/#concept/g12-ch3-polynomial-roots` | Tests inputs, finds an intercept, expands a product and works both ways between roots and factors. Compares sign behavior, then reasons from the factors and the local signs of a cubic. |

## Source mapping

Both Grade 12 Mathematics Volume I Government of Tamil Nadu PDFs were opened from the owner's connected Drive. The imprints on PDF page 2 show first edition 2019 and include revision 2025. The downloaded SHA-256 hashes matched Triggle's 2025 textbook register. The printed ranges below came from the inspected pages. These are review references for original teaching, practice and diagrams. [English Volume I](https://drive.google.com/file/d/1_auJ33Wb1pI2_DxahdqJ1poiRUh6hqvm/view) · [Tamil Volume I](https://drive.google.com/file/d/1fzvsKbCtL8QoqXO7bO-VzcPEez5L4Q2c/view) · [Edition register](../../../reference-library/2025-user-textbook-manifest.json)

| Textbook section and outcome | English printed / PDF | Tamil printed / PDF | Pilot treatment |
| --- | --- | --- | --- |
| §2.1 and §2.1.1 · lack of a real square root of −1, imaginary unit and powers | 52–54 / 60–62 | 58–60 / 66–68 | Begins with real-number sign cases, verifies both solutions to the equation and keeps the positive and negative integer power cycle plus the four-term sum. The lesson uses the defining square, avoiding a principal-square-root convention in the introductory path. |
| §2.2–§2.2.2 · rectangular form, parts, real special case, Argand coordinates | 54–56 / 62–64 | 60–62 / 68–70 | Uses (a+bi) and ((a,b)) for the same convention as the books' (x+iy). The coordinate bridge prepares learners for the separate PRISM lesson on coordinates and vector addition. |
| §3.1 and §3.2.1 · polynomial as a rule and a root as an input with output zero | 97–99 / 105–107 | 103–106 / 111–114 | Uses inputs 2, 3 and 4 to derive the first line graph. Real intercepts represent real roots. Non-real roots can exist outside the domain of the real graph. |
| §3.3.2(a) · linear factors, multiplicity and root count | 102 / 110 | 109–110 / 117–118 | Adds a worked zero-product explanation and an optional remainder proof for the converse. Uses original real graphs to explain sign changes. Retains the degree count with multiplicity and states the assumptions and constant exceptions separately. |
| §3.2.2 · quadratic discriminant | 100 / 108 | 107 / 115 | The pilot ends with multiplicity and local signs. Discriminant practice is still available in existing Exercise 3.2, for example `g12-ch3-ex3.2-q1`, and the released PRISM lesson text is retained. |

Tamil terminology was compared with the book, including **கற்பனை அலகு**, **மெய்ப்பகுதி**, **கற்பனைப் பகுதி**, **ஆர்கண்ட் தளம்**, **மூலம்**, **காரணி**, and **மடங்கெண்**. Qualified Tamil editorial review, independent teacher review, and comparison with any separate 2026–27 printing remain pending.

## PRISM mapping

Both optional videos use the unchanged, SHA-pinned native PRISM player. The lesson text covers the essential mathematics and can be read independently. Screens from the actual objects were inspected for content, and both objects returned HTTP 206 for bytes 0–1023 with `video/mp4`. Full-file SHA-256 values matched the existing keys. [Existing media ledger](../prism-fusion/media.json)

| Route | Existing clip | Content evidence |
| --- | --- | --- |
| `complex-lab-0` | 001 · Why do complex numbers exist? · 1:43 | Sampled frames show (x^2=-1), the positive, negative and zero square cases, the definition of (i) and the components of a complex number. The independent pilot exercise uses (x^2=-16), distinct from the video example. |
| `concept/g12-ch3-polynomial-roots` | 014 · The hidden geometry of equations · 0:58 | Sampled frames show the two intercepts of (x^2-5x+6), the real graph of (x^2+1) and the non-real roots plotted as (i) and (-i) in the Argand plane. The lesson provides the separate multiplicity and local-sign treatment. |

## Visualization review

The design chose one coordinate model for Chapter 2 and three guided static views for Chapter 3. Learners can make predictions and open the corresponding figures. A new dragger or free-form polynomial editor would add controls without helping answer the particular prediction. The established powers-of-(i) explorer already links the exponent, algebra and plotted position, so it was kept as optional depth. The rubric scores below are author judgments and do not measure learning.

| Item | Math /2.5 | Understanding /2 | Interaction /1.5 | Mobile /1.5 | Exam /1 | Accessibility and bilingual /1 | Performance /0.5 | Total /10 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Argand points, guided static | 2.5 | 1.75 | 0.75 | 1.5 | 1 | 1 | 0.5 | 9.0 |
| Line through the three outputs, guided static | 2.5 | 1.75 | 0.75 | 1.5 | 0.75 | 1 | 0.5 | 8.75 |
| Odd/even comparison, guided static | 2.5 | 1.75 | 0.75 | 1.5 | 1 | 1 | 0.5 | 9.0 |
| Cubic at the two real roots, guided static | 2.5 | 1.75 | 0.75 | 1.5 | 1 | 1 | 0.5 | 9.0 |
| Existing powers explorer, retained | 2.5 | 1.75 | 1.5 | 1.25 | 1 | 0.75 | 0.5 | 9.25 |

- **Argand points.** Equal unit lengths are verified from plotted coordinates. The caption gives the full movement from the origin for each point, including the real number on the axis. A keyboard-operable disclosure reveals the full plot in one step.
- **Line through the outputs.** The three labeled points in the caption and the axis scales show how substitution creates a real intercept. The chart follows a single step that transfers to factorized polynomials.
- **Odd/even comparison.** The same axes show (y=x) and (y=x^2). Solid and dashed lines also distinguish the curves without color. The text compares exact outputs at −1, 0 and 1.
- **Cubic.** Axis intervals, both intercepts and the curve samples were checked against the expanded polynomial. The caption and exact arithmetic explain why touching can happen below the axis and why the crossing direction varies.
- **Powers explorer.** All 21 integer states, the point for each remainder, the equation output, keyboard changes, a preset and reset were checked. At narrow widths with 200% root text size, some inherited long expressions use focusable horizontal scrolling. The pilot itself supplies the direct algebraic explanation above the explorer. Screen-reader and physical-device review remain open.
- **New free-form plotting or coefficient controls.** Excluded before implementation. The relevant tasks need fixed axis scales, exact examples and a prediction, and the guided figures test those directly.

## Build and rollback

```sh
python3 development/g12/build.py --socrates-review /tmp/socrates/site/g12-preview
python3 -m http.server 3000 --directory /tmp/socrates
```

Use a dedicated output directory. Normal builds exclude the pilot scripts, styles and service-worker entries. Save the released comparison using `--production` in a different directory. To stop previewing, serve the released build instead. If this branch ever needs to be reverted after a future approved integration, revert the Socrates implementation and evidence commits together and rebuild. The pilot writes only a route-scoped session-storage key for practice and disclosures.

| Changed paths | Purpose |
| --- | --- |
| `development/g12/build.py` | Explicit review build, with protection against overwriting the review with a standard build or vice versa. |
| `development/g12/web/reader.js` | One optional hook in the established PRISM renderer. Existing enhancement and navigation run after the pilot just as they do for PRISM. |
| `development/g12/socrates/` | Two bilingual lessons, local graph and practice renderer, scoped CSS, focused browser evidence script. |
| `docs/curriculum/grade-12/socrates/` | Source and review evidence, screenshots and learner review sheets. |

### Integration history

Baseline `6d9434175e48538bf37bf9e4f21a009c0ac99d78` includes released PRISM Fusion #589 and Euclid Shield #588. The Socrates worktree is separate. EUREKA XII #590 and #591 currently add their own Grade 12 worked-example records and checks. NEXUS #582 and INFINITY #567 both touch the Grade 12 builder and reader. Open Gate #532 touches the reader. The only shared Socrates changes are the build flag and the optional render hook. Retain this isolated patch for later reconciliation if those draft branches land first. [Open Triggle pull requests](https://github.com/vigneswaranmba20-afk/Triggle/pulls)

## Learner validation

Each review sheet has two foundational questions, one visual reading, one misconception check and an independent transfer question with answers. An owner or teacher can record which step confuses learners, how they explain it and whether they can transfer it unaided. [Bilingual learner review sheets](LEARNER_REVIEW.md)
