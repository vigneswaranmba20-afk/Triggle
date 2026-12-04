# Grade 12 public concept acceptance

**Published and verified on 4 December 2026** · The anonymous Grade 12 reader served revision `464e0db06240d923` on samacheermaths.in. Concepts appears before Exercises in every chapter. The former live reader, revision `7c992259abe6c4a8`, offered concept indexes for Chapters 1 and 2. Chapters 3–12 had no Concepts entry. The owner authorized publication with family review afterward. [Public Grade 12 reader](https://samacheermaths.in/site/g12-preview/)

## Implemented and verified

The Grade 12 browser and reader implementation is commit `e116b1a75c10642d774ca2f6e7e915b8b7e6fefd` on `codex/project-aegis-final`. The branch-only hosted regression was dispatched for that exact commit. Production publication runs only after the verified merge to main. [Candidate CI](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47373416262)

- The public build shows one Concepts entry before Exercises in each chapter. Chapters 1 and 2 use the same index pattern and link directly to the existing labs from the index. Existing lab deep links stay valid.
- The release acceptance test passed in Chromium and WebKit. It opened 12 chapter concept indexes and all 53 concept routes in each language at 390 × 844, moved the controls in all 18 visualizations, scored all 143 original MCQs in each language, and verified all 30 held textbook links. The independent checks evaluated 572 displayed original options and 162 visualization states.
- WebKit exposed horizontal overflow from long Tamil labels in the practice selectors. The corrected controls preserve their full native option text and fit the page. All 24 chapter practice views and their topic selections passed in WebKit at 320 px and 200% text.
- The maintained review browser suite also passed the seven viewport profiles, axe checks, keyboard controls and offline reload. A separate 200% text sweep checked Concepts placement and overflow across all 12 chapter hubs in both languages at 320 × 640, 390 × 844 and 844 × 390. These are automated browser results. Physical-device and screen-reader results are pending.
- The held production build matched the prior standard reader. A separate local fixture with the release setting enabled produced the reviewed INFINITY build byte for byte. Both modes preserved the canonical 1,096-record exercise payload. Authentication passed with INFINITY present in the staged Cloudflare fixture. The Cloudflare release browser suite also passed the 34 mobile journeys and 34 offline routes.
- The authorized web candidate sets `G12_INFINITY_RELEASE=RELEASED`. The established Cloudflare workflow compares all four INFINITY assets on both production hosts and runs the bilingual acceptance test on samacheermaths.in. The separate `G12_ACCESS_MODE` and its authorization checks still apply. [Production settings](../../development/g12/production.env) · [Cloudflare workflow](../../.github/workflows/cloudflare-direct.yml) · [Browser acceptance test](../../development/g12/infinity/test_release_browser.cjs)
- The released-mode staging run exposed a resize event before the reader finished loading. The equation scroll handler now queries the rendered document directly. The browser suite reproduces the early resize and passed the full bilingual inventory with the correction. [Release pull request](https://github.com/vigneswaranmba20-afk/Triggle/pull/569)
- A wider accessibility sweep found unintended vertical scrolling on tall fractions in two existing Complex Numbers lessons in both languages. The formulas now have enough vertical room. The browser regression checks this on the legacy chapter concepts. All 178 chapter, concept and practice route and language combinations passed axe WCAG checks after the correction.

## Production verification

- Main commit `a96aae45717ef9ef3a18860c5041339389b43f53` passed the major quality gate and published through Cloudflare. The follow-up corrected keyboard scrolling on a narrow Grade 10 Chapter 3 equation. The original and follow-up web releases skipped Android packaging. [Main quality](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47402577901) · [Cloudflare deployment](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47408589713) · [Keyboard correction](https://github.com/vigneswaranmba20-afk/Triggle/pull/570)
- Independent anonymous Chromium at 390 × 844 opened all 12 concept indexes and 53 concept routes in each language, exercised 18 scenes, scored 143 original MCQs in each language and checked all 30 unscored textbook links. Eight asset fingerprints matched on both production hosts, including the canonical 1,096-record question payload. An absent asset returned HTTP 404 on both.
- A Chromium profile carrying the previous production cache upgraded to the new revision. It opened a new Tamil Chapter 4 concept offline, preserved the selected language and retained an unrelated browser cache. All ten live examination downloads matched the verified Mathematics PDF digests, covering 122 pages.
- The production workflow independently passed the Grade 12 bilingual browser sweep, 34 mobile touch journeys and 34 offline exercise links on the deployed release. [Cloudflare verification](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47408589713)

## Direct chapter routes

Each link opens the public chapter concept index directly in the selected language.

| Chapter | English concepts | Tamil concepts |
| --- | --- | --- |
| 1 · Applications of Matrices and Determinants | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-1) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-1) |
| 2 · Complex Numbers | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-2) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-2) |
| 3 · Theory of Equations | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-3) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-3) |
| 4 · Inverse Trigonometric Functions | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-4) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-4) |
| 5 · Two Dimensional Analytical Geometry-II | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-5) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-5) |
| 6 · Applications of Vector Algebra | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-6) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-6) |
| 7 · Applications of Differential Calculus | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-7) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-7) |
| 8 · Differentials and Partial Derivatives | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-8) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-8) |
| 9 · Applications of Integration | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-9) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-9) |
| 10 · Ordinary Differential Equations | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-10) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-10) |
| 11 · Probability Distributions | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-11) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-11) |
| 12 · Discrete Mathematics | [English](https://samacheermaths.in/site/g12-preview/?lang=en#concepts-12) | [தமிழ்](https://samacheermaths.in/site/g12-preview/?lang=ta#concepts-12) |

The original concept links also work for [Chapter 1 matrix concepts](https://samacheermaths.in/site/g12-preview/#labs) and [Chapter 2 complex-number concepts](https://samacheermaths.in/site/g12-preview/#complex-labs).

## Acceptance and follow-up

1. The public release passed the pull request, main and live site acceptance checks. Keep the 30 Grade 12 source holds outside automatic scoring.
2. Record the post-release family review. Independent Tamil subject-editor review of the 34 new lessons and 143 original questions, along with physical mobile and TalkBack/VoiceOver results, remains pending.
3. The release is based on the verified revised 2025 Grade 12 Mathematics books. Equivalence to the prescribed 2026–27 printings in English and Tamil remains unverified. [Textbook publisher](https://textbookcorp.in/) · [Official examination schedule](https://dge.tn.gov.in/docs/hsesslc/2027/2026-27_public_exam_time_table.pdf)

[INFINITY handoff](../infinity/REVIEW_HANDOFF.md) · [AEGIS resume checkpoint](FINAL_RESUME_CHECKPOINT.md)
