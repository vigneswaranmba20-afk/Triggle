# Project Socrates V1.0 Phase 01

Socrates replaces the lesson body on two existing Grade 12 routes. Each starts with a prediction, brings in notation when it solves a problem, and ends with original practice and a model answer. The prior public PRISM reader is the comparison baseline.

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

Use a dedicated output directory. The owner approved publication of the two Phase 01 lessons. The versioned `G12_SOCRATES_RELEASE=RELEASED` setting activates them in `--production` builds and requires the existing PRISM Fusion release. Use `--prism-fusion-review` in a separate directory to reproduce the prior lesson bodies. To roll back the public lessons, set `G12_SOCRATES_RELEASE=HOLD` and run the normal quality and deployment pipeline. The reader writes only a route-scoped session-storage key for practice and disclosures.

| Changed paths | Purpose |
| --- | --- |
| `development/g12/build.py` | Explicit review build, with protection against overwriting the review with a standard build or vice versa. |
| `development/g12/production.env` | Owner-approved production selection for the two lessons. |
| `development/g12/web/reader.js` | One optional hook in the established PRISM renderer. Existing enhancement and navigation run after the pilot just as they do for PRISM. |
| `development/g12/socrates/` | Two bilingual lessons, local graph and practice renderer, scoped CSS, focused browser evidence script. |
| `development/g12/test_browser.py`, `site/tools/ci/tasks.sh`, `development/g12/test_live_reader.mjs` | Grade 12 checks for the released Socrates lesson bodies and the prior Fusion build, plus live navigation and bilingual smoke tests. |
| `docs/curriculum/grade-12/socrates/` | Source and review evidence, screenshots and learner review sheets. |

### Integration history

Baseline `6d9434175e48538bf37bf9e4f21a009c0ac99d78` includes released PRISM Fusion #589 and Euclid Shield #588. The Socrates worktree is separate. EUREKA XII #590 and #591 currently add their own Grade 12 worked-example records and checks. NEXUS #582 and INFINITY #567 both touch the Grade 12 builder and reader. Open Gate #532 touches the reader. The only shared Socrates changes are the build flag and the optional render hook. Retain this isolated patch for later reconciliation if those draft branches land first. [Open Triggle pull requests](https://github.com/vigneswaranmba20-afk/Triggle/pulls)

## Learner validation

Each review sheet has two foundational questions, one visual reading, one misconception check and an independent transfer question with answers. An owner or teacher can record which step confuses learners, how they explain it and whether they can transfer it unaided. [Bilingual learner review sheets](LEARNER_REVIEW.md)

## Validation evidence

The browser comparison used baseline `6d9434175e48538bf37bf9e4f21a009c0ac99d78` and pilot implementation `61a0b449f9f2d9f315f8f7c5e21b6529aad24068`. Both route paths are recorded above. The final evidence commit contains documentation and screenshots. [Screenshot manifest](screenshots/manifest.json)

| Check | Actual result |
| --- | --- |
| `python3 development/g12/socrates/test_math.py` | Passed. Independent SymPy oracles for roots, signs, powers, remainder, both constant cases and the learner review. |
| `CHROMIUM_PATH=/usr/bin/chromium python3 development/g12/socrates/test_browser.py BEFORE_URL AFTER_URL SCREENSHOTS --live-media` | Passed in Chromium 156. Both languages at 320, 360 and 390 CSS px at default and 200% text size. Keyboard entry, radio choices that reflow, keyboard summaries, Unicode minus and Tamil digits, feedback and reset, language-state preservation, browser Back and Forward, graph bounds and coordinates, and KaTeX layout checks passed. There were no unexpected browser console or page errors. |
| Separate WebKit 26.5 pilot smoke | Passed both routes and languages at 320, 360 and 390 CSS px. Verified graph geometry, text and controls at default and 200% text, and practice responses. The live video checks above were run in Chromium. |
| Media in the same browser run | Both live R2 objects decoded frames and passed playback, pause, seek, fullscreen and close/focus restoration at 390 px. The deliberately aborted network request separately produced the existing localized error and learners could continue. No MP4 requests occurred before activation. |
| `python3 development/g12/build.py` with default, `--production` and `--socrates-review` outputs | Passed. Baseline, candidate production and pilot `questions.json` had identical SHA-256 `f2a6dcf393120531efa4c34efc04535c93cdc573a6b74c8e8bf7d76dfed7e577`. Candidate production excluded the pilot assets and precache entries. A separate Chromium run verified offline reopening and the two chart disclosures after the preview was cached. |
| Existing Chapter 2, Chapter 3 and Fusion math/source tests | Passed `development/g12/test_ch2_math.py`, all six `development/g12/test_ch3_ex*.py` scripts, `development/g12/prism_fusion/test_math.py` and `node site/tools/test_exact_textbook_fidelity.cjs`. |
| Existing Chapter 2, Chapter 3 and Fusion browser checks | Passed `development/g12/test_ch2_browser.py` on a standard build, `development/g12/test_ch3_browser.py` on the production-mode build and `development/g12/prism_fusion/test_browser.py` on the production-mode build. Fusion playback on these two routes is evidenced in the pilot run above. |
| Risk-based release checks | `node --test site/tools/ci/hyperdrive.test.cjs` passed 8/8 for the review candidate. Hosted checks validate the exact release candidate and appear on the pull request. |

[Chapter 2 openings, EN and TA](screenshots/complex-opening-comparison-320.png) · [Chapter 3 openings, EN and TA](screenshots/roots-opening-comparison-320.png)

[Argand points, TA](screenshots/after-complex-ta-390-argand.png) · [Powers explorer, EN](screenshots/after-complex-en-390-powers.png) · [Odd and even roots, EN](screenshots/after-roots-en-390-parity.png) · [Cubic, TA](screenshots/after-roots-ta-390-cubic.png) · [Cubic at 200% text, TA](screenshots/after-roots-ta-390-large-text.png) · [Practice choices and feedback, TA](screenshots/after-roots-ta-390-practice.png)

The clips were sampled for visual alignment. Full narration and captions were outside these playback checks. Learner observations, screen-reader testing and physical-device testing are still open.
