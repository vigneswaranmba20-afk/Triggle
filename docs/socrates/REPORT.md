# MNEMOSYNE curriculum review for the 2025 editions

This change builds on [PR 668 at 2a269e44](https://github.com/vigneswaranmba20-afk/Triggle/blob/2a269e446b426d8afcc831bfa3b21988243e7c02/docs/socrates/REPORT.md). That report preserves the original implementation, test history, performance measurements and open questions. The figures below apply to the new revision catalogue. Deployment depends on the release workflows for the merged commit.

## Student content

| Grade | Chapters | Lesson routes | Existing IDs retained and reviewed | New entries | Total | Numbered statements | Derived applications within total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 12 | 12 | 63 | 201 | 106 | 307 | 180 | 29 |
| 10 | 8 | 97 | 125 | 26 | 151 | 15 | 21 |
| 9 | 9 | 58 | 109 | 36 | 145 | 15 | 6 |
| Total | 29 | 218 | 435 | 168 | 603 | 210 | 56 |

The 603 entries contain 336 formula records, 101 definitions, 91 rules, 72 theorem records and three tables. One record can explain several related equations or statements. Each new entry has an English and Tamil explanation in Concepts, a stable destination in Quick Revision and the same content behind the chapter's Memory Test reveal. The existing Explore panels and their controls, diagrams, applications and return paths remain in place. The additions share the relevant topic's experiment. They do not each introduce a separate simulation.

- Grade 12 adds matrix equivalence and rank tests, complex roots and modulus laws, polynomial and inverse-trigonometric restrictions, conic normals, vector products, calculus hypotheses, error and approximation bounds, integral reductions, differential equations, probability distributions and logical duality. Examples of boundary checks include a vertical normal, the zero derivative of a strictly increasing cube, a Taylor remainder that must tend to zero and convergence on each side of a singularity.
- Grade 10 adds function and sequence conditions, polynomial division, tangent counts, coordinate exceptions, sight lines, exposed solid surfaces and grouped variance. Reciprocal root sums require nonzero roots. Subtracting two quadratic graphs to obtain a line requires matching quadratic coefficients, and tangency can give just one intersection. A polynomial square can have a principal square root involving absolute value.
- Grade 9 adds three-set regions, recurring decimals, radicals, algebra, geometry, coordinates, trigonometry, measurement, statistics and experimental probability. For division by ux + v the remainder is p(−v/u) with u nonzero. Cross terms can vanish, including the cubic case a = −b. The rectangle corollary now shares the same-base parallelogram explanation.

There are 36 changed fingerprints among the retained IDs. A fingerprint includes shared topic context, so this does not imply 36 different errors. The changes introduce no official exercise transcriptions or changes to publication holds, marking or access policy.

## Source and validation evidence

The eight authorized PDFs matched the [2025 manifest](../reference-library/2025-user-textbook-manifest.json). The source check covers 205 section positions in each medium and 2,285 nonempty page references including reuse. The English and Tamil books have separate page lists. Grade 12 references identify the volume. PDF numbers are one-based and printed numbers use each chapter's opening-page offset. Extracted Tamil and mathematical typography can be lossy. Text searches and page-presence tests alone cannot determine equivalence.

- [Revision audit](revision-audit.json) gives the book hashes, sections and each entry's sourceReview with edition, PDF and printed locators, mathematical argument and numbered references. The 547 text-based records paraphrase textbook material. The other 56 use the cited material in original applications, special cases or consequences. Their exact wording or values need not occur on the printed page. Earlier comparison notes remain for provenance.
- [Statement review](statement-review.json) associates the argument, statement fingerprint and evidence fingerprint with each stable ID. The historical cohorts are 117 without a specific comparison, 163 supported by summaries and 155 partially compared. All three now have entry-specific evidence. [Summary support](summary-support.csv) preserves the earlier summary locators alongside the more precise references.
- [Numbered review](numbered-review.csv) reconciles all 209 distinct grade, chapter, type and number keys, including the 108 previously linked only to a topic. The book uses Definition 7.8 twice in Grade 12, for absolute extrema and concavity. Separate destinations account for 210 rows. The Grade 12 Theorem 5.1 reference concerns the intersection of a line and a circle.
- [Chapter summary](chapter-summary-review.csv) preserves baseline questions, original counts, additions and chapter test commands. [Coverage](coverage.json) maps the revision IDs to the student lesson routes and application sources. [Chapter sources](../../tools/socrates/chapters) contain the authored additions, arguments and source mappings.
- [Mathematical checks](../../tools/socrates/chapter_math.py) cover all 29 chapters with exact, symbolic, numerical and counterexample tests. The catalogue tests also check all 157 authored answer keys, all 603 statement and evidence fingerprints, 405 root cases, 729 vector triples and 4,096 set triples. The repository status snapshot was regenerated after the algebra source edits changed its input hashes.

The review is scoped to the registered items and the additions identified against these editions. The textbooks supply no independent count of all possible unnumbered microconcepts. This work does not certify every legacy exercise, provide human academic or translation sign-off, or measure student learning.

## Browser verification

Use the staged student release for route, keyboard, rendering, state, offline and viewport tests. The full sweep covers 320, 360, 375, 390, 412, 430, 768 and 1280 CSS pixels. The additions test compares both languages against the authored explanation and TeX in the Concepts panel, including switching to Explore and returning. The offline check warms the grade indexes and chapter sheets before disconnecting. Unvisited pages may still require a connection. Production verification must compare the served chapter payloads with the released files and check both languages on the live site.

## Student paths

For Tamil use `lang=ta` in the query before any hash.

| Grade | Index | Sample revision | Sample concept |
| --- | --- | --- | --- |
| 9 | `/site/revision/index.html?grade=9` | `/site/revision/index.html?grade=9&chapter=1#types` | `/site/?class=9&chapter=g9-ch1&section=concepts&concept=2` |
| 10 | `/site/revision/index.html?grade=10` | `/site/revision/index.html?grade=10&chapter=6#g10-ch6-trig-ratios` | `/site/?class=10&chapter=g10-ch6&section=concepts&concept=0` |
| 12 | `/site/g12-preview/revision/index.html?grade=12` | `/site/g12-preview/revision/index.html?grade=12&chapter=2#complex-lab-6` | `/site/g12-preview/#complex-lab-6` |

## Follow-up measurement

Time a student finding the singleton definition and the secant identity from the open revision sheet, with a five-second target for each. Ask them to distinguish where tangent and cotangent are undefined, use the appropriate identity in an unfamiliar problem without a hint, then repeat after a delay. Record navigation errors, time, language and explanation quality separately for Concepts and Revision.

## Reproduction

Install repository dependencies, Chromium, Python with SymPy, and Poppler for PDF checks. Serve a normal production-mode student build locally. Use the same build settings on the baseline and candidate for the benchmark.

```sh
node tools/socrates/catalogue.cjs --check
node tools/socrates/math.mjs
python3 tools/socrates/chapter_math.py
python3 tools/socrates/evidence.py
# With the eight locally authorized 2025 PDFs
python3 tools/socrates/source_pages.py "$TEXTBOOK_DIRECTORY"
export SITE=http://localhost:3219/site/
SWEEP=1 node tools/socrates/browser.cjs
node tools/socrates/navigation.cjs
node tools/socrates/records.cjs
node tools/socrates/additions.cjs
node tools/socrates/offline.cjs
node tools/socrates/state.cjs
node tools/socrates/return.cjs
node tools/socrates/zoom.cjs
BASE=http://localhost:3210/site/ node tools/socrates/benchmark.cjs
npm test
node site/tools/test_exact_textbook_fidelity.cjs
npm run test:browser
```
