# ZENITH V1.1 focused assessment

Phase A starts from clean `main` at `758f25e4b07887c540605b602f26a8ff059732ab`. The preceding web release passed the search landmark correction and published Grade 12 reader revision `79dea909563507d3`. The open INFINITY and exam-library draft PRs cover separate work. [ZENITH V1.0 evidence](../ZENITH_V1_0_TEST_REPORT.md) · [Baseline quality run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47488455464) · [Baseline Cloudflare release](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47492363792)

## Changes

- One active question per screen. Previous, Next and a keyboard-operable number dialog keep the same document and save the current question, answers and review flags. Learn keeps explicit checking and preserves checked feedback. Exam reveals answers after submission.
- Ending from any question opens a confirmation with the total, answered, unanswered and review counts. Continuing or dismissing returns to the session. An empty session requires a distinct action.
- Results show score over total, attempted accuracy over attempted questions, and separate semantic counts. Topic analysis is collapsed. Answer review is on the same route with filters and lazy explanations. Retry starts from missed questions and preserves the most recent previous result for the same practice route.
- The Grade 9 and 10 quick checks are lesson feedback, with no matching end-of-session results dashboard. Their existing flows and the bilingual directory search landmark were checked in the adapted site.

## Validation

| Check | Evidence |
| --- | --- |
| Canonical data | Baseline, candidate and production-shaped reader have identical `questions.json`. Baseline and candidate have identical `infinity-content.js` and `infinity-models.js`. The 1,096 exercises, 250 textbook MCQ records, 143 original MCQs, answer keys and 30 source holds retain their content. |
| Mathematical validators | `test_content.py` checked 572 independently evaluated displayed choices and all 53 concept checks. `test_models.cjs` checked 162 supported states across 18 scenes. The source models and question data are identical across the two builds. |
| Bilingual route checks | `test_release_browser.cjs` traverses all 12 full chapter banks and 53 concept practice routes in each language, checks question and option order, exercises all 143 original correct choices per language, and checks consolidated results and held links. |
| Focused browser checks | `test_browser.py` covers cancellation, default focus, one-question navigation, review flags, scoring states, accuracy denominators, filters, retry and history, migration and offline behavior. It checks the assessment and mathematical layout at 320, 360, 390, 412, 430, 768 and 1280 px, landscape and 200% text, with axe WCAG checks on representative states. |
| Grade 9 and 10 | Adapted Cloudflare regression passed 34 bilingual touch paths, search landmark and searchbox, and 34 offline exercise links. |
| Production-shaped build | PUBLIC/RELEASED reader built with the existing pipeline. Its cache identifier is `6165e4e5f461a69c`. The existing browser authorization suite passed with the production access setting. |
| Cache upgrade | A real checked Tamil answer from the baseline survived the candidate worker installation and an offline reload. The stale reader cache was removed. |
| Site and performance checks | Static site validation and the SpeedGuard build budgets passed. |
| Required release checks | Smart CI major-risk checks and Cloudflare preflight apply. The combined checkpoint records the exact source revision, release job and live evidence when available. |

Chromium mobile coverage uses browser emulation. Local WebKit could not start because the cloud computer lacks a required WOFF2 library. The repository runs its WebKit browser shard in GitHub Actions.

## Bilingual mobile captures

| State | English | Tamil |
| --- | --- | --- |
| Active question | [Before](screenshots/before-active-en-390.png) · [After](screenshots/after-active-en-390.png) | [Before](screenshots/before-active-ta-390.png) · [After](screenshots/after-active-ta-390.png) |
| Navigator | [Before](screenshots/before-navigator-en-390.png) · [After](screenshots/after-navigator-en-390.png) | [Before](screenshots/before-navigator-ta-390.png) · [After](screenshots/after-navigator-ta-390.png) |
| Submission confirmation | [After](screenshots/after-confirmation-en-390.png) | [After](screenshots/after-confirmation-ta-390.png) |
| Results | [Before](screenshots/before-results-en-390.png) · [After](screenshots/after-results-en-390.png) | [Before](screenshots/before-results-ta-390.png) · [After](screenshots/after-results-ta-390.png) |

The baseline ended the session immediately. The prior result with topic scores documents the outcome of that action. [Live Chapter 1 practice route](https://samacheermaths.in/site/g12-preview/#practice/1) · [Combined checkpoint](../combined-v1-1-infinity-v1-3/RESUME.md)
