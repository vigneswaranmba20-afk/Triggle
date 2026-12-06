# Project Euclid Shield V1.0

## Release verdict

**Draft candidate. Production release held.** All 321 worked examples are present and their bilingual source pages reconcile. The candidate repairs broken and missing figures, KaTeX rendering failures, and mathematical errors. The complete source-wording, subpart, solution and Tamil editorial review required for release remains open. [Draft pull request #588](https://github.com/vigneswaranmba20-afk/Triggle/pull/588)

## Textbook inventory

The English and Tamil 2025 revised Grade 10 books opened from the project’s Drive collection match the SHA-256 hashes in the repository source manifest. The English PDF has 352 pages and the Tamil PDF has 368. The heading extraction found 321 English headings and 318 Tamil headings. Visual inspection of Tamil PDF page 121 confirmed the three outlined headings for Examples 3.33, 3.34 and 3.35. The inventory records both PDF pages for every example. [Machine-readable inventory](curriculum/grade-10/euclid-shield-v1-inventory.json)

| Chapter | Expected | Previously present | Candidate | Worked examples with candidate figures |
| --- | ---: | ---: | ---: | ---: |
| 1 · Relations and Functions | 24 | 24 | 24 | 7 |
| 2 · Numbers and Sequences | 58 | 58 | 58 | 2 |
| 3 · Algebra | 73 | 73 | 73 | 10 |
| 4 · Geometry | 34 | 34 | 34 | 33 |
| 5 · Coordinate Geometry | 37 | 37 | 37 | 13 |
| 6 · Trigonometry | 33 | 33 | 33 | 16 |
| 7 · Mensuration | 31 | 31 | 31 | 13 |
| 8 · Statistics and Probability | 31 | 31 | 31 | 2 |
| **Total** | **321** | **321** | **321** | **96** |

The heading and page reconciliation found zero missing or duplicate items. No worked-example IDs were added or removed. The candidate restores the image-checked prompt wording in both languages for Examples 1.10, 1.12 and 2.7. The visuals carry the accessible descriptions. Existing exercises, concepts and practice remain available through their original routes. [Image-checked prompts](../site/data/textbook-fidelity/g10-worked-example-prompts.json)

## Corrections and root causes

| Examples | Correction |
| --- | --- |
| 1.20 | Give the real domain of the square-root composition, including both endpoints. |
| 2.10, 2.12 | Include positive-integer solutions with a base of 1 and prove completeness for the remaining bases. State all positive divisors for the congruence and preserve the book’s narrower Euclidean-remainder case. |
| 2.30, 2.45, 2.53 | Replace currency glyphs that triggered strict KaTeX fallback in four authored expressions. Keep the rupee symbol in accessible plain text. |
| 3.5, 3.13, 3.15–3.19, 3.35, 3.42, 3.44 | Give the full family of simultaneous-equation solutions. Retain the original denominator exclusions after simplifying quotients and radicals. Carry the absolute value and zero-coefficient cases through the parameterised equations. Account for both root label assignments. |
| 5.3, 5.16 | Take the absolute area and give both possible coordinates. Handle vertical sides in the midpoint proof before dividing by an x-coordinate difference. |
| 6.5 | Show the absolute value from the principal square root and state the textbook’s acute-angle case. |
| 7.22, 7.27, 8.7 | Retain intermediate precision and round the final result. Explain how the printed values arise. |
| 8.2 | Exclude the class with zero observations according to the source note and distinguish the grouped estimate from the exact range. |

Fifty records contained legacy figure types with no mathematical coordinates. Forty-nine have source-derived visual replacements. Example 4.8 has no figure in either textbook and its placeholder was removed. Another 47 examples gained figures, including discrete function plots, quadratic intersections, coordinate geometry, solid figures, the dice tree and the spinner. These 96 examples keep the existing inline and fullscreen Figure controls.

The packaged web build loads chapters separately. Tests on packaged routes exposed that dependency, so the plot registrations now share the same chapter bundles as the coordinate renderer. The three figure assets are included in the offline path and the existing build fingerprints the affected bundles.

## Validation evidence

| Check | Result |
| --- | --- |
| Bilingual headings and source pages | 321 unique IDs, 642 source page entries, and bilingual question, explanation and answer fields. |
| Notation | 1,652 authored expressions passed the production strict KaTeX configuration. |
| Matched browser comparison | At 320, 360, 390, 412 and 768 px, 321 examples in English and Tamil gave 3,210 observations per revision. The baseline produced 70 fallback elements and 10 invalid SVG observations. The first geometry and trigonometry repair batch produced zero of either and rendered 490 figure observations across its 49 repaired examples. Both had zero document-level horizontal overflow and zero browser exceptions in the sweep. |
| Expanded candidate | A second sweep of 3,210 observations again found zero formula fallbacks, invalid SVG coordinates, document-level overflow and browser exceptions. The sweep recorded 924 rendered SVG observations and sampled 36 managed graphs before their draw completed. A targeted recheck waited for those five graphs to draw and passed all 50 combinations of graph, width and language. |
| Formula wrapping at 320 px | A paired run on the same pages with and without the wrapping rule reduced scrollable formula blocks from 2,013 to 814 across 642 language and example pairs. In English the count went from 1,003 to 403, and in Tamil from 1,010 to 411. The number of observations containing a scrollable formula fell from 618 to 439. No observation gained a scrollable block. |
| Enlarged text | At 320 px and 200% text size, the original Tamil heading forced 92 px of horizontal page overflow in the sampled reader. The scoped heading repair brought it to zero in all 16 rechecks covering one example per chapter in English and Tamil. |
| Fullscreen figure audit | Tested 96 candidate figure-bearing examples in English at 320 px and Tamil at 412 px, for 192 sessions and 232 SVG panels. The audit identified measure and label collisions, which were repaired and sent through targeted rechecks. |
| Browser regression fixes | Exercise 3.13 Q5 accepts Tab and arrow-key scrolling on a wide worked formula while keeping the current question open. The suite covered all 23 questions at 320 and 393 px and sampled three other mobile widths. The Grade 9 typography check for fitting formulas in Exercise 6.1 Q1 passed in both languages at four mobile widths. Example 3.49 reserves more room for the y-axis labels. At 320 px, those labels remained inside the diagram across 18 combinations of language, font and text size up to 200%. |
| Local repository checks | `npm test`, `npm run status:check`, the Grade 10 worked-example browser suite, SpeedGuard, the existing textbook fidelity gate, all eight Hyperdrive tests, and the staged curriculum manifest verification passed. |
| Shared-component regression | DiagramGuard passed Chromium at nine portrait, landscape and desktop viewport sizes in English and Tamil at 100% and 200% text. Grade 9 and Grade 10 coordinate-figure checks passed 1,044 and 828 bilingual renderings respectively in Chromium. |
| Packaged Cloudflare release | The local deployment workflow built and adapted the student files using production tooling. Chromium passed 34 bilingual mobile navigation routes, 37 offline question routes, stale-worker migration, installed-app offline restart, and bilingual worked-example figures. A separate packaged smoke test passed one figure per chapter in both languages, for 16 routes. |
| Hosted validation | The existing GitHub checks started from the draft PR. Production publishing and post-deployment smoke testing were held. |

### Release size comparison

Independent gzip level 9 measurements of the locally staged bundles, in bytes. These measure transfer size under the stated compression settings.

| Bundle | Baseline | Candidate | Added bytes |
| --- | ---: | ---: | ---: |
| Shared JavaScript | 87,606 | 87,679 | 73 |
| Grade 10 shared JavaScript | 47,900 | 67,880 | 19,980 |
| Grade 10 Chapter 1 | 81,465 | 94,136 | 12,671 |
| Grade 10 Chapter 3 | 262,489 | 267,754 | 5,265 |
| Grade 10 Chapter 5 | 160,055 | 165,168 | 5,113 |

### Screenshots

| Case | Before | After |
| --- | --- | --- |
| Example 4.1 · Geometry · English · 320 px | [Blank geometry in fullscreen](curriculum/grade-10/euclid-shield-evidence/4-1-en-320-before.png) | [Both triangles and side measurements](curriculum/grade-10/euclid-shield-evidence/4-1-en-320-after.png) |
| Example 3.52 · Quadratic graph · English · 320 px | Figure absent | [Equation-derived curve and intersections](curriculum/grade-10/euclid-shield-evidence/3-52-en-320-after.png) |
| Example 5.29 · Coordinate geometry · Tamil · 412 px | Figure absent | [Garden, tangent and labelled intersections](curriculum/grade-10/euclid-shield-evidence/5-29-ta-412-after.png) |

## Release safeguards and remaining validation

The existing CI entry points now enforce committed source-page coverage, strict KaTeX rendering, duplicate ID detection, migration away from placeholder figures, finite SVG coordinates and offline asset registration. The browser checks exercise bilingual navigation, fullscreen figure controls, visible mathematics and focus restoration. Deterministic calculations check specific repaired solutions against independent values.

The PDFs are available for both languages. The remaining source work is to compare every prompt, subpart, value and figure to the page images. The baseline includes paraphrases and explanatory expansions, so the page-linked inventory cannot certify exact transcription. For release, each solution also needs a complete independent derivation and intermediate-step review, and the full Tamil wording, figure labelling and small-screen formula readability need sign-off. The candidate retains the repository’s existing `pending` Tamil editorial metadata.

Baseline `9f9cace56f6df9d89fd64c5ac36f4d120106bc87`. Initial implementation `bf8edc0201476ea69b24c7ce348e9708b9188f04`. The candidate has no production deployment. The latest successful Cloudflare production workflow is for the baseline revision. [Production run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47614865088) · [Draft checks](https://github.com/vigneswaranmba20-afk/Triggle/pull/588/checks)
