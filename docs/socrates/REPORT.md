# SOCRATES V5.1 and MNEMOSYNE

## Release decision

**Draft, release held.** [PR 668](https://github.com/vigneswaranmba20-afk/Triggle/pull/668) implements the candidate on top of `61ad1ba6`. Its implementation commit is [7bad0045](https://github.com/vigneswaranmba20-afk/Triggle/commit/7bad0045cedc00ff097e05b84fd620762d2df955). Earlier CI runs identified regressions. See the [current checks](https://github.com/vigneswaranmba20-afk/Triggle/pull/668/checks) for the latest commit. The full local repository browser gate was still running at this snapshot. Item-level reconciliation with both prescribed editions is incomplete. No merge, Cloudflare production deployment, live revision URL or live commit validation is claimed. The existing Grade 12 release settings and content holds remain in place.

## Engineering coverage

| Grade | Chapter revision routes tested / expected | Numbered sections mapped | Existing lesson routes integrated | New numerical applications | Linked or retained applications | Revision records |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | 9 / 9 | 58 | 58 | 50 | 8 | 109 |
| 10 | 8 / 8 | 56 | 97 | 97 | 0 | 125 |
| 12 | 12 / 12 | 91 | 63 | 10 | 53 | 201 |
| Total | 29 / 29 | 205 | 218 | 157 | 61 | 435 |

All three grade indexes passed English and Tamil navigation checks. All 218 inventoried routes have the shared learning architecture. Zero inventoried routes remain outside it. All 218 still carry a review flag for educational completeness. The number of missing microconcepts is undetermined.

- [Lesson inventory](coverage.json) records stable routes, source modules, English and Tamil titles, existing teaching and check signals, applications, revision IDs and review status. Existing renderer fields are evidence of availability. A missing field does not prove a lesson lacks that material.
- [Chapter audit](revision-audit.json) links the 2025 source hashes and opening pages to individual section candidates and chapter-specific uncertainties. There are 192 section numbers with native tags and 13 with supplemental cross-references. Ten of the latter are introductions. Matrix sections 1.3, 1.4 and 1.5 are linked to row operations, solution methods and consistency. Check the actual content before treating these mappings as complete.
- The stored classification gives 311 formula records, 40 theorem records, 47 definition records, 34 rules and 3 tables. An aligned expression may contain several equations. **Zero records in any category carry full bilingual source and mathematical sign-off.** The 435 records passed the registry link checks. Spot checks and bounded mathematical tests cover a subset of statements.
- Runtime packs are emitted from the existing lesson sources plus original qualifications and summaries in [tools/socrates](../../tools/socrates). Revision and the lesson extension share these packs. The legacy renderers still own their original explanations and diagrams. No new official exercise transcriptions were introduced.

## What changed

Concepts is the default. Explore opens the active topic with a return control. The reader reuses 196 existing interactive lesson views in a focused panel. It lazy-loads 22 custom topic views for set membership and distinct counts, complex arithmetic, powers, conjugates, roots, loci, rotations and polynomial graphs. These share a small number of models. The 196 views do not represent 196 newly authored simulations. A number of legacy views still initialize with their host lessons and are visible there too.

Students can try 157 new short numerical checks with a conceptual hint, a second clue and a solution. Each has a distinct wrong-answer mapping and bilingual explanation. A separate zero answer for the repeated-digit task distinguishes an empty set from a present digit. The existing repeated-letter check explains both distractors. Other wrong values use a clue. Grade 12 reuses 53 existing multiple-choice items with their option feedback and Grade 9 retains eight existing transfer paths. Existing knowledge checks remain in place. The new numerical checks also serve as applications. A separate second unfamiliar question for every microconcept has not been established.

Quick Revision opens to readable content with a topic selector and concept links. Memory Test hides the body, permits reveal and self-rating and keeps session state by chapter. Reset clears the chapter. Full student outcomes remain unmeasured.

## Evidence

- The eight applicable English and Tamil Drive PDFs matched the SHA-256 records in the [2025 manifest](../reference-library/2025-user-textbook-manifest.json). Checked imprints, chapter starts and selected source pages. Source text extraction has Tamil glyph and mathematical layout limitations. PDF images were inspected selectively. The audit lists remaining checks by chapter. Source access and chapter mapping alone cannot verify all definitions, theorem hypotheses and examples.
- Corrected the implicit Euler relation, its nonzero derivative condition, the constant and excluded factors in separation of variables, and the origin-centred circle tangent distance. Independent tests covered 157 answer keys, 405 complex-root cases, 4,096 set triples, 729 vector triples and the two standard-angle tables. See [math.mjs](../../tools/socrates/math.mjs) for exact bounds. Some answers use a direct expected value. These checks do not constitute a proof of every identity in the books.
- The repository unit suite passed. Exact fidelity passed for 30 bilingual Grade 9 Exercise 1.1 subparts. ATHENA checked 155 routes and 12 video records. Infinity checked 34 bilingual lessons, 19 legacy routes, 146 original MCQs and 584 options, 53 concept checks and 250 textbook metadata records. Its 84 recorded holds remain.
- Chromium passed 250 route cases covering lessons, chapters and indexes. The sweep exercised both languages at 320, 360, 375, 390, 412, 430, 768 and 1280 CSS pixels on lessons and chapter sheets. It checked page width, rendered mathematics, keyboard tab operation, application feedback and Memory Test. The last four supplementary records affected three Grade 12 chapters. All 19 affected route cases passed a repeat sweep.
- The navigation test passed 64 English and Tamil paths through chapter and grade entries and three cached offline chapter reloads, one per grade. The state test passed 63 graph states, empty and singleton state separation, answer retention, direct links and a simulated failure to import the new lab. Browser Back and Forward were exercised on three pilot lessons. The local production-mode Cloudflare check passed 34 mobile paths, cache migration, 37 offline question links and app relaunch before the final four Grade 12 entries. Production remains untested for this change.
- Engineering inspection included English and Tamil screenshots from all grades. No formal assistive-technology audit, educational expert sign-off or student study was performed. Remaining work includes full mathematical and Tamil review, checking prerequisite and counterexample coverage, diagram bounds and labels across every native state, complete lazy loading where appropriate and release regression gates. No score is awarded against the 9.8 target.

## Performance comparison

Five alternating cold Chromium contexts per build at 390 pixels, localhost, service workers blocked. The comparison was between a staged build of the production branch and the first candidate. Other regression tests were active. Times are median navigation load events. They exclude subsequent asynchronous completion. Body sizes are browser-reported encoded bytes, including chapter resources.

| Lesson | Baseline bytes | Candidate bytes | First run ms | Lighter-load repeat ms | Repeat JS heap estimate in MB |
| --- | --- | --- | --- | --- | --- |
| Grade 9 set types | 4,888,363 | 4,925,865 | 358 → 356 | 198 → 260 | 19.3 → 20.5 |
| Grade 10 ratios | 3,927,458 | 3,968,444 | 251 → 342 | 210 → 234 | 15.2 → 18.2 |
| Grade 12 polar form | 8,929,699 | 8,961,161 | 439 → 417 | 297 → 330 | 24.5 → 26.0 |

The new Explore module was absent before tab selection. Script-tag response bytes on the two younger-grade samples were unchanged at 56,343. The Grade 12 script subtotal rose from 5,134,923 to 5,147,095. The browser attributes some bundled requests to other initiators. Observed load time differences vary in sign and size between runs. The additional chapter fetch, DOM work and larger payload merit monitoring on a low-cost phone. This is a local estimate, with no live field timing or responsiveness certification.

## Regression repairs after the first CI run

The first [quality run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49051438779) and [Grade 10 Chapter 2 run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49051438782) found failures. The release was held. The [Cloudflare job](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49051438742) on the pull request was a preflight only.

- The homepage exceeded its gzip CSS limit by 163 bytes. Moving the new lesson rules to the reader bundle brought the initial retest to 89,498 bytes against 90,000. SpeedGuard passed that retest.
- Moving the grade index link after the chapter list restored keyboard order. The chapter link immediately after Concepts is a separate document link, distinct from the existing section-switch buttons. The directory navigation retest passed at 320, 390 and 1280 pixels.
- Repeated summaries pushed Special Series and Statistics controls too far down. Special Series already leads with its rule, and Statistics now keeps its summary beside the result.
- A retained lesson hidden behind an exercise could consume browser Back. The study handler now checks the lesson is displayed. The new targeted regression covers exercise-to-lesson returns in both languages.
- The standalone Infinity review uses a different topic sequence. Revision now follows the Fusion reader and stays out of the standalone build. The two builds produced identical question payloads.
- Larger text exposed inline-math, Tamil wrapping and spatial input issues. The 390-pixel matrix test was reproduced locally and the targeted layout retest passed. The extended 320-pixel check at 200% text passed all 63 Grade 12 lessons in both languages. The three pilot topics and their chapter and directory routes passed a repeat sweep after these repairs.

## Second regression pass

The [second quality run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49052470647) on `62e461d1` found four more browser regressions. Its Grade 10 Chapter 2 and Cloudflare preflight workflows passed. These changes need confirmation on the new head.

- Grade 9 Probability retains its whole experiment when switching tabs. The first representation stays next to its prompt on narrow screens. The polynomial pilot received a similar layout repair and its separate regression test passed.
- Grade 10 Relations had two status regions in one panel. The transfer check now announces changes via an atomic polite live region while keeping the original status region unique.
- The three application hints no longer collide with the lesson’s own expandable proof. Each has a distinct button with keyboard operation, expanded state and a reference to the controlled text. The new sweep tests all three controls.
- The original contrast scan passed the ratio checks but found text outside the approved palette. Lesson colors now use the approved primary and green inks.
- The mathematical review added qualifications on common factors, nonzero divisors, quadratic roots, direct and inverse variation, angle bisectors and the two-point line equation. The regenerated packs passed the catalogue and mathematical checks.
- The 58-scenario curriculum UI suite passed locally. A later 250-case sweep and a separate focused run each hit a 6.5-second timeout under concurrent test load. The affected lessons were Grade 10 probability addition and Grade 9 probability introduction. A state check using a newer selector against the older build also timed out. The updated build passed the state check, including 63 graph states. The all-route repeat was still in progress at the time of this commit.

## Source and test follow-up

The audit now contains 205 matched section heading locations in each language. The offline [page check](../../tools/socrates/source_pages.py) read eight PDFs, verified their SHA-256 hashes and found all 410 numbered section headings on the recorded PDF pages. A section pointer identifies where to inspect the relevant material. The lesson-to-section links remain candidates. In Grade 12 the geometry and encoding labs now point to §1.2, which contains both applications on PDF pages 20 and 22 in both languages of Volume 1.

I compared the 22 statements below with page images in both languages and recorded the mathematical reasoning and printed and PDF pages on each entry in [revision-audit.json](revision-audit.json). These checks cover the individual statement. They do not certify entire lessons, original application prompts or the complete syllabus.

| Grade | Directly compared statements | Areas |
| --- | ---: | --- |
| 9 | 10 | Empty, singleton and finite sets, inclusion, disjoint sets, symmetric difference, associative laws and differences |
| 10 | 6 | Side ratios, complementary angles, all 30 standard-angle cells and trigonometric identities |
| 12 | 6 | Polar form, principal interval, powers, root index range and roots of unity |

The comparisons cover 9 definitions, 10 formulas, one rule, one theorem and one table. At that point 372 entries lacked item-specific evidence. See the later theorem checks below. Some statements were already present elsewhere in a chapter. Six more revision entries now give the proper subset example, disjoint sets, symmetric difference, associativity, De Morgan’s laws for differences and roots of unity. The strict subset sign follows the book. Negative signed zero on the imaginary axis input now yields the same principal argument π for a negative real number as positive zero does. Root indices outside the positive integers are rejected. The numerical suite also tested 89 acute angles and the spacing of the first 36 sets of roots of unity.

The separate Grade 9 Probability and Grade 10 Relations tests passed. Dots in 17 lesson IDs exposed a CSS selector error in the new keyboard test. The corrected exact ID match also checks uniqueness. All 73 cases in the seven affected chapters and all eight Grade 9 Set Language cases passed the repeat tests. The local Grade 10 independent practice suite reported different scroll accessibility attributes for a Tamil prompt on direct and in-app navigation. The test was retained for a repeat run.

## Third regression pass

The [third CI run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49054059241) reported a conflicting directory link color and a polynomial layout that exceeded the short viewport. The directory now uses the same approved ink as the reader. Adjusting the formula margins and chip padding kept the last power badge within the first 521.3 pixels of a 320 × 568 local viewport after fonts and the study controls loaded. This retains 44-pixel choices.

The independent practice failure reproduced twice in local Chromium. The full lesson had 335 pixels available for a Tamil coordinate expression, versus 344 in practice. The original keyboard scrolling logic correctly found overflow in only one view. The practice prompt now uses the lesson width and insets. Both layouts measured 335 pixels with the same accessible scrolling attributes. Full regression results are tracked separately.

Added 115 targeted wrong responses for a total of 157. Numerical checks require a distinct finite wrong value and both languages for its feedback. Browser checks now enter each targeted value followed by the correct answer, inspect the localized response and exercise the three help controls. These explanations target likely reasoning. They cannot infer a student's actual reasoning from a number.

## Numbered theorem and definition review

The [numbered review list](numbered-review.csv) locates 209 distinct grade, chapter, category and number combinations from the eight 2025 editions. 101 labels point to 87 distinct candidate records. The other 108 have topic links only. A label can occur in a proof, a converse or more than one definition. Grade 12 Definition 7.8 occurs with two meanings on English Volume 2 PDF pages 38 and 44 and Tamil pages 39 and 45. Use both the page and the context. An item without a number does not appear in this list. The counts cannot establish how many additional records are needed.

Added 11 theorem entries. Grade 9 now separates five results about parallelograms. Grade 10 adds subtraction in the Euclidean algorithm, unique factorization and two congruence results. Grade 12 distinguishes uniqueness of a two-sided identity from uniqueness of an inverse. The proof of Theorem 12.2 regroups a product. The revision statement makes associativity explicit and the numerical suite includes a nonassociative counterexample.

Direct English and Tamil page comparisons first covered statements within 48 records, including those 11 additions. The other 15 new comparisons cover chord bisection, cyclic quadrilaterals, six geometry theorems, parallel and skew distances, plane reflection, Rolle’s theorem, the mean value theorem, associativity and two-sided identities and inverses. The audit specifies where only one direction or one part of a combined record was checked.

| Grade | Records with a compared statement | Records without an item comparison |
| --- | ---: | ---: |
| 9 | 25 | 73 |
| 10 | 24 | 90 |
| 12 | 76 | 117 |

A further 77 comparisons brought the subtotal to 125 records before the chapter-summary pass, including examples from every chapter. These cover statements within 81 formula, 25 theorem, 10 definition, 2 table and 7 rule records. At that point 280 records lacked item-specific comparisons. All remain held for complete syllabus reconciliation and bilingual review. The mathematical test suite now includes 4,950 subtraction pairs, 36,300 congruence tuples and 144 parallelogram cases.

The [statement review](statement-review.json) identifies all 435 records by stable ID and a SHA-256 digest. For the 155 entries with source comparisons, see the reasoning under `comparison` in [the audit](revision-audit.json). For the other 280, the review contains a calculation, derivation, example or qualification. These are engineering notes on individual claims. They do not establish full worked-example correctness or pedagogical and Tamil review. The math test detects changes to the bilingual title, introduction, conditions, statement and translated expressions. Recheck the affected record against the matching edition and mathematical argument before updating a digest.

A second mathematical pass found that the Grade 10 triangle construction explanation generalized the 40° illustration to every angle. The revised English and Tamil lesson distinguishes major arcs, semicircles and minor arcs, with endpoints excluded. The interactive diagram varies the angle from 40° to 120°. The regression covers the vertex angle and both bisector angles at 1,547 combinations of angle and vertex position. The Grade 9 example now uses distinct numeric elements for equivalent sets. Grade 12 clarifies the gamma recurrence, interval ordering and the unique output of a binary operation.

The [run on a6274de8](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49057554307) had a browser-8 runner fail while installing Ubuntu font packages, before browser tests. The local unit suite, 250-route sweep, navigation, state, enlarged text, return paths and staged Cloudflare browser tests passed on that revision. The next push requires its own CI results.

The [run on c917b2ea](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49058971665) exposed an ambiguous range input in DiagramGuard. The angle is now a labelled menu of 17 values with localized arc names. The original range input still moves the vertex. The existing DiagramGuard test is unchanged. The unit suite also caught a stale curriculum hash. Regenerating the project snapshot changed only the geometry lesson hash, source commit and timestamp.

The earlier candidate at 8c600105 passed a fresh 250-case local route sweep, navigation, history, text enlargement, staged Cloudflare browser checks and the independent practice test on both Chromium and WebKit. Its local performance samples added 46,261, 47,855 and 37,371 encoded bytes in grade order. Check the current head and CI separately before release.

## Chapter-summary pass

All 29 chapter summaries were inspected in both editions. The [chapter review](chapter-summary-review.csv) lists starting pages and the next reconciliation question for each chapter. These are questions to check, and some topics already have partial coverage.

| Grade | Records | Individual statement comparisons | Additional summary support | Neither |
| --- | --- | --- | --- | --- |
| 9 | 109 | 36 | 33 | 40 |
| 10 | 125 | 35 | 57 | 33 |
| 12 | 201 | 84 | 73 | 44 |
| Total | 435 | 155 | 163 | 117 |

The revision reader gained 30 entries after inspection. Grade 9 covers grouped estimates, class intervals, triangle areas and six circle results. Grade 10 gained the sum of odd numbers, matrix types and operations, prism and shell measures, population spread for consecutive natural numbers starting at one, and certain and impossible events. Grade 12 gained a Boolean matrix definition, a chapter-specific modulus convention, truth-column classifications and logic laws. These additions have direct references to the two printed summaries. The 155 individual comparisons cover statements within 89 formula, 32 theorem, 17 definition, 15 rule and 2 table records. Combined cards can have other claims requiring further checks.

[Summary support](summary-support.csv) identifies 163 additional records. Some pages state the same expression. Others only describe the underlying method or a special case. These are separate from the direct comparisons. The 117 records with neither kind of reference can be located by excluding the entries with a comparison and the IDs in the summary file. Every record still needs a final release decision. Outstanding examples include the full inverse-trigonometry property list, plane pencils and mixed-power integration reductions.

Mathematical regressions now include grouped-data interpolation, 100 odd sums and population deviations, 4,970 inscribed angles and all eight assignments to three truth values. The [record test](../../tools/socrates/records.cjs) checks stable IDs, topic association, selector availability, accessible maths overflow and keyboard recall at the end of every sheet in both languages. The local unit and Cloudflare browser suites passed on a20344e6 before the 30 entries. Use the checks on the latest PR commit for the current release assessment.

## Final layout correction

On c52ce1d1 the record test passed for all 435 IDs in both languages. The [offline check](../../tools/socrates/offline.cjs) opened all three indexes and all 29 sheets once in English on a local staged build, cut browser network access, reopened every route, switched to Tamil and tested reveal and reset. All 64 route and language combinations passed. All 218 lesson link destinations matched the inventory in both languages. The test compares destinations without visiting each lesson offline. It does not demonstrate an unvisited chapter can be opened offline.

The [Grade 10 Chapter 2 job](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49060709700) caught the new odd-number explanation pushing the first interactive control too far down. Moving the explanation after the native experiment keeps its definition and controls together. In local 320 × 704 Chromium tests after fonts loaded, the first control ended at 615.8 CSS pixels in English and 699.1 in Tamil. Both measurements meet the existing limit of 704. Explore and return preserved the explanation in both languages. The original test is unchanged.

## Candidate paths

These are paths on the locally staged candidate. They are not verified live links. For Tamil use `lang=ta` in the query before any hash.

| Grade | Index | Sample revision | Sample concept |
| --- | --- | --- | --- |
| 9 | `/site/revision/index.html?grade=9` | `/site/revision/index.html?grade=9&chapter=1#types` | `/site/?class=9&chapter=g9-ch1&section=concepts&concept=2` |
| 10 | `/site/revision/index.html?grade=10` | `/site/revision/index.html?grade=10&chapter=6#g10-ch6-trig-ratios` | `/site/?class=10&chapter=g10-ch6&section=concepts&concept=0` |
| 12 | `/site/g12-preview/revision/index.html?grade=12` | `/site/g12-preview/revision/index.html?grade=12&chapter=2#complex-lab-6` | `/site/g12-preview/#complex-lab-6` |

## Follow-up measurement

Time a student finding the singleton definition and the secant identity from the open revision sheet, with a five-second target for each. Ask them to distinguish where tangent and cotangent are undefined, use the appropriate identity in an unfamiliar problem without a hint, then repeat after a delay. Record navigation errors, time, language and explanation quality separately for Concepts and Revision.

## Reproduction

Run with repository dependencies and Chromium installed. Serve a normal production-mode student build locally. Use the same build settings on the baseline and candidate for the benchmark.

```sh
node tools/socrates/catalogue.cjs --check
node tools/socrates/math.mjs
# With the eight locally authorized 2025 PDFs
python3 tools/socrates/source_pages.py "$TEXTBOOK_DIRECTORY"
export SITE=http://localhost:3219/site/
SWEEP=1 node tools/socrates/browser.cjs
node tools/socrates/navigation.cjs
node tools/socrates/records.cjs
SITE=http://localhost:3211/site/ node tools/socrates/offline.cjs
node tools/socrates/state.cjs
node tools/socrates/return.cjs
node tools/socrates/zoom.cjs
BASE=http://localhost:3210/site/ node tools/socrates/benchmark.cjs
npm test
node site/tools/test_exact_textbook_fidelity.cjs
npm run test:browser
```
