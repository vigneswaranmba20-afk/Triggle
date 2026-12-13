# Signature V2.2 release record

- [x] Baseline main 087b586, PR 669, production 8918655c882bf06b. Cloudflare run 49074124460 succeeded. Home and both Chapter 2 references captured from samacheermaths.in. Local production build has the same revision.
- [x] Reader protection and matched roles
- [x] Emblem and control geometry
- [x] Bilingual pilots, teaching aids and rollout
- [ ] Full validation and release

The current catalogue has 218 lessons and 603 revision entries across 29 chapters. Preserve the data and release flags. Use docs/socrates/revision-audit.json for the 2025 section evidence, with original checks for additions. This is a presentation and teaching-aid change without any new textbook question. Direct Drive downloads closed during transfer. No fresh PDF or independent teacher review is claimed.

## Reproduction and review

[Coverage](SIGNATURE_COVERAGE.csv) records the lesson files, textbook hashes, source sections, revision IDs, lab, applicability and add-on decisions for both languages. Regenerate with node tools/signature/coverage.cjs. Use --check to verify the committed report. The records join [catalogue](../socrates/coverage.json), [chapter evidence](../socrates/revision-audit.json) and [statement review](../socrates/statement-review.json). See the [optical report](SYMBOLICA_OPTICAL_PRECISION.md) for slots, meaning and paint tests.

The original teaching examples are isolated in enrich in site/assets/socrates-study.js. The existing complex-plane rotation stays available alongside independent factors in site/revision/explore.mjs. Run node tools/signature/product.mjs, node tools/socrates/math.mjs and python3 tools/socrates/chapter_math.py. Variables range over all integers from −5 through 5 in the new experiment. The three-product identity and squared norms check complex multiplication independently. Existing primary records supply the mathematical context and local terminology. The examples are teaching aids, never new assessment items. The catalogue uses existing worked explanations and feedback for mistake checks. A decision against another card does not certify a missing derivation, symbol glossary or static example as present.

The inverse cotangent exercise exposed two nested auto-scroll boxes around each fraction. At 320px the four inner client heights were 43, 43, 43 and 47px against scroll heights of 45, 45, 45 and 49px. Ordinary options now size to the notation. Natural padding accommodates tall KaTeX struts. For long expressions only the visual layer wraps at mathematical boundaries. The original MathML and TeX remain accessible. The only local overflow fallback is for wide displays outside answer controls. A one CSS pixel rounding tolerance applies to measured dimensions.

Use a production build from site/tools/ci/tasks.sh g12-stage. Set SITE to the HTTP origin plus /site/ and EVIDENCE to a fresh directory. Run the scripts in tools/signature. For fit.cjs set OUT to a JSON path and run once for revision and again with LESSONS=1. Run tools/socrates/browser.cjs with SWEEP=1, plus state, additions, navigation, return, zoom and offline. The public worker must also cache the standalone copy of the shared lesson stylesheet. Keep before and after evidence separate. Run the repository test and deployment workflows independently.

## Owner study after release

Invite 18 consenting students, six per grade, across media, confidence levels and devices. Obtain appropriate guardian and school consent. Alternate which version appears first, using matched formula lookups, concept tasks and short comprehension questions. Count successes, record lookup time, and ask for voluntary preference and willingness to return. Report anonymized totals, percentages and uncertainty only. Directional targets are 14 of 18 preferring Signature, a typical lookup within 15 seconds, 17 of 18 completing tasks, no comprehension decline and 15 of 18 willing to return. These are hypotheses for a small study. No tracking or student recruitment is part of the release.
