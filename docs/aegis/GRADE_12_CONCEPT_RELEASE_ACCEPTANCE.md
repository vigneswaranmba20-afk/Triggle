# Grade 12 public concept acceptance

**Status on 4 December 2026** · INFINITY is on hold. The public reader still offers the original concept indexes for Chapters 1 and 2. Anonymous Chromium opened all twelve chapter hubs in English and Tamil on samacheermaths.in. Chapters 3–12 offered Exercises and had no Concepts entry. None of the twenty-four chapter views loaded the INFINITY catalogue. The observed Grade 12 reader release stamp was `7c992259abe6c4a8`. [Live Grade 12 reader](https://samacheermaths.in/site/g12-preview/)

## Implemented and verified

The Grade 12 release implementation is commit `e116b1a75c10642d774ca2f6e7e915b8b7e6fefd` on `codex/project-aegis-final`. The current branch-only hosted regression was dispatched for that exact commit. It does not publish from this branch. [Candidate CI](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47373416262)

- The review build shows one Concepts entry before Exercises in each chapter. Chapters 1 and 2 use the same index pattern and link directly to the existing labs from the index. Existing lab deep links stay valid.
- The release acceptance test passed in Chromium and WebKit. It opened 12 chapter concept indexes and all 53 concept routes in each language at 390 × 844, moved the controls in all 18 visualizations, scored all 143 original MCQs in each language, and verified all 30 held textbook links. The independent checks evaluated 572 displayed original options and 162 visualization states.
- WebKit exposed horizontal overflow from long Tamil labels in the practice selectors. The corrected controls preserve their full native option text and fit the page. All 24 chapter practice views and their topic selections passed in WebKit at 320 px and 200% text.
- The maintained review browser suite also passed the seven viewport profiles, axe checks, keyboard controls and offline reload. A separate 200% text sweep checked Concepts placement and overflow across all 12 chapter hubs in both languages at 320 × 640, 390 × 844 and 844 × 390. These are automated browser results. Physical-device and screen-reader results are pending.
- The held production build matched the prior standard reader. A separate local fixture with the release setting enabled produced the reviewed INFINITY build byte for byte. Both modes preserved the canonical 1,096-record exercise payload. Authentication passed with INFINITY present in the staged Cloudflare fixture. The Cloudflare release browser suite also passed the 34 mobile journeys and 34 offline routes.
- The Cloudflare mirror now builds the mode in `development/g12/production.env`. The versioned setting remains `G12_INFINITY_RELEASE=HOLD`. Once an authorized release sets `RELEASED`, the established workflow compares all four INFINITY assets on both production hosts and runs the bilingual acceptance test on samacheermaths.in if Grade 12 public access is enabled. The separate `G12_ACCESS_MODE` and its authorization checks still apply. [Production settings](../../development/g12/production.env) · [Cloudflare workflow](../../.github/workflows/cloudflare-direct.yml) · [Browser acceptance test](../../development/g12/infinity/test_release_browser.cjs)

## Direct chapter routes

The chapter hubs below work on the public site today. Each concept index route works on the authenticated review build. On the public host, the same concept index routes become available only after the released bundle is deployed and the live acceptance test passes.

| Chapter | Existing live chapter hub | Concept index fragment |
| --- | --- | --- |
| 1 · Applications of Matrices and Determinants | [Chapter 1](https://samacheermaths.in/site/g12-preview/#chapter-1) | `#concepts-1` |
| 2 · Complex Numbers | [Chapter 2](https://samacheermaths.in/site/g12-preview/#chapter-2) | `#concepts-2` |
| 3 · Theory of Equations | [Chapter 3](https://samacheermaths.in/site/g12-preview/#chapter-3) | `#concepts-3` |
| 4 · Inverse Trigonometric Functions | [Chapter 4](https://samacheermaths.in/site/g12-preview/#chapter-4) | `#concepts-4` |
| 5 · Two Dimensional Analytical Geometry-II | [Chapter 5](https://samacheermaths.in/site/g12-preview/#chapter-5) | `#concepts-5` |
| 6 · Applications of Vector Algebra | [Chapter 6](https://samacheermaths.in/site/g12-preview/#chapter-6) | `#concepts-6` |
| 7 · Applications of Differential Calculus | [Chapter 7](https://samacheermaths.in/site/g12-preview/#chapter-7) | `#concepts-7` |
| 8 · Differentials and Partial Derivatives | [Chapter 8](https://samacheermaths.in/site/g12-preview/#chapter-8) | `#concepts-8` |
| 9 · Applications of Integration | [Chapter 9](https://samacheermaths.in/site/g12-preview/#chapter-9) | `#concepts-9` |
| 10 · Ordinary Differential Equations | [Chapter 10](https://samacheermaths.in/site/g12-preview/#chapter-10) | `#concepts-10` |
| 11 · Probability Distributions | [Chapter 11](https://samacheermaths.in/site/g12-preview/#chapter-11) | `#concepts-11` |
| 12 · Discrete Mathematics | [Chapter 12](https://samacheermaths.in/site/g12-preview/#chapter-12) | `#concepts-12` |

The two existing concept indexes on production are [Chapter 1 matrix concepts](https://samacheermaths.in/site/g12-preview/#labs) and [Chapter 2 complex-number concepts](https://samacheermaths.in/site/g12-preview/#complex-labs).

## Open release decisions

1. Record the Tamil subject-editor review of the 34 lessons and 143 original questions.
2. Record the physical mobile and TalkBack/VoiceOver smoke tests required by the INFINITY handoff.
3. Verify the prescribed 2026–27 Grade 12 Mathematics editions in English and Tamil, both volumes. The owner-supplied revised 2025 books were verified. The publisher notices describe textbook distribution, and the DGE schedule confirms Class 12 examination dates. The prescribed Grade 12 Mathematics imprints and content require separate evidence. [Textbook publisher](https://textbookcorp.in/) · [Official examination schedule](https://dge.tn.gov.in/docs/hsesslc/2027/2026-27_public_exam_time_table.pdf)
4. The release request directs publication once the applicable gates are satisfied. Keep the 30 Grade 12 source holds outside automatic scoring. The full AEGIS branch also touches paths that trigger Android packaging on a main-targeted pull request. A web release must preserve the Android packaging scope.

Public delivery remains open until the intended Cloudflare artifact is live and the release acceptance test passes against the custom domain. [INFINITY handoff](../infinity/REVIEW_HANDOFF.md) · [AEGIS resume checkpoint](FINAL_RESUME_CHECKPOINT.md)
