# ORIGAMI V3 FAST TRACK validation

- Released baseline was confirmed in Smart CI run 47505846931 and Cloudflare mirror run 47508020386.
- The production-profile Grade 12 build succeeded. `questions.json` and `infinity-content.js` match the baseline byte for byte. Their SHA-256 digests are respectively `b2e5d11439890d8a1b3bcf3aa54425d4706802ed5f8b40ff5e477c2b79ab1677` and `6713c12cb9f5200c7751997f6a035b1e4a4445c73eeb74fe3e7f0e454bd81dd8`.
- Local model, spatial math and content validators passed. The repository site check, SpeedGuard, risk-policy self-test and browser-shard plan passed.
- The initial integrated Grade 12 Chromium release suite passed both languages, 53 concept routes, all 12 banks and 30 holds. The targeted Chromium journey verified bilingual Grade 9 and 10 chapter/index/lesson entry points, the cooling reference values, vector editing across expanded view, 320px matrix fallback, checked Learn feedback and partial submission.
- Exploratory browser and axe checks found two issues in the first candidate. The Grade 12 Finish button overflowed at 320px with 200% text, and visible Tamil-interface header labels did not match their accessible names. The fixes are included on the working branch. Final retest and release status are recorded in the checkpoint.
- Before/after Chromium captures and machine-readable route inventory are staged in the task’s evidence directory. The learner pilot and Android TalkBack remain pending.

## Candidate verification

- Compared chapter cards and concept destinations with the baseline for all 29 chapters in both languages. All 58 chapter/language comparisons preserved card counts, concept titles, teaching order and stable destinations.
- Retested the active practice toolbar at 320px with 200% text in both languages. Document width remained 320px. The scoped axe run reported no violations in the tested Grade 12 spatial, expanded, cooling, setup, active, finish and results states or the selected Grade 9 and 10 pages.
- The repository Grade 9 concept typography suite passed both languages at 320, 360, 393 and 430px. The paper/theme checks passed at 320, 390 and 430px. Grade 10 Relations passed its ten-lesson browser checks in both languages at 320, 390 and 412px.

## Release candidate follow-up

- The first CI attempt identified stale chapter navigation assertions and a required source-derived project status snapshot. The navigation checks now verify the ordered links and the separate Previous and Next controls. The snapshot was regenerated from the same curriculum inputs with the updated entry-point hash.
- Explicit presentation boundaries across the Grade 12 catalogue preserve 50 authored passages and 38 worked steps in each language. Source-parity checks confirmed exact content and intact mathematical delimiters at every mapped boundary.
- In a 390px Chromium lab sample with 4× CPU slowdown and 75 ms simulated latency, the initial candidate’s median setup LCP was 3.912 s versus 3.852 s on the baseline. Vector lesson LCP was 4.116 s versus 4.148 s, layout shift was 0.156 versus 0.231, and the slider redraw proxy was 77.7 ms versus 82.8 ms. These are three-run lab medians from the initial candidate. The spatial layout-shift proxy and the LCP proxy remain above the field reference targets.
