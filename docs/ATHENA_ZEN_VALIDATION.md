# V1 validation

Baseline 3c516c0. Six pairs of 390 px Chromium captures show the initial viewport. Browser sweeps use the staged build. Append lang=ta for Tamil.

| Chapter and concept key | Baseline | Updated | Editorial estimate | Independent check |
|---|---|---|---|---|
| g9-ch2 · 0 | [Before](athena/before-9-2.png) | [After](athena/after-9-2.png) | 85 → 95 | midpoint 1/2 |
| g9-ch3 · 5 | [Before](athena/before-9-3.png) | [After](athena/after-9-3.png) | 86 → 95 | two strips 28 |
| g9-ch5 · 0 | [Before](athena/before-9-5.png) | [After](athena/after-9-5.png) | 89 → 95 | distance 10 |
| g10-ch2 · 8 | [Before](athena/before-10-2.png) | [After](athena/after-10-2.png) | 71 → 95 | fifth term 5 |
| g10-ch4 · 0 | [Before](athena/before-10-4.png) | [After](athena/after-10-4.png) | 73 → 95 | QR = 7 |
| g10-ch8 · 4 | [Before](athena/before-10-8.png) | [After](athena/after-10-8.png) | 85 → 95 | population SD 3 |

The dispersion activity uses 9,10,11 versus 6,10,14 at the default setting. Both means are 10. Population variances are 2/3 and 32/3. The transfer case has mean 5 and four squared deviations of 9.

The inventory and bounded-model guard passed. The staged browser sweep opened 155 menu entries in each language at 320 px and checked the first entry of every chapter and all six prototypes at 360, 390, 412, 768 and 1280 px too. No document or panel overflow remained after the Tamil wrap repair. Six independent bookmark opens, language changes, forward/back navigation and return to selection passed. Native distance player configuration and source were checked without streaming the full video. See the PR and post-merge runs for independent CI and release evidence. These checks do not establish screen reader usability or teacher approval.

## Regression follow-up

The first PR run exposed undersized controls, a lab tint override, a second range input conflicting with the original real-number line, and a distance-plot label inheriting body typography. Preserve the existing Grade 9 laboratory tint and diagram-specific typography. Use a discrete selector for the six midpoint levels and 48 px controls. The browser guard now checks control dimensions and both selector endpoints.

Local npm test passed with full Git history. A Tamil WebKit smoke run rendered all six new activities at 320 px with KaTeX. The distance-only browser regression passed 36 bilingual renderings including text enlargement. All twelve approved media endpoints returned HTTP 200 and video/mp4 to HEAD requests. No video bytes or textbook pages are committed here.

The palette regression requires the original warm study canvas outside the reader, open index rows and dark forest footer. After scoping the reader overrides, test_paper_indigo_theme_browser.cjs passed at 320, 390 and 430 px. The existing CHROMA scanner found no palette, contrast or text role violations across all 310 concept views at 390 px after CSS transitions settled. The NEON run passed all 144 checks, and Grade 10 Chapter 2 passed its four widths and offline reload check.
