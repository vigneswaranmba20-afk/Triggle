# Revision notebook

Base 441c26a84baae78c9de9cbc0408eeb42029aaf77 (#672). Plan: compare published packs and stage production, pilot Complex Numbers, test younger grades, sweep bilingual routes, then require risk-selected CI and a verified FRESH release before rollout. The shared reader owns presentation only. Canonical IDs, statement provenance and English/Tamil lesson routes remain in docs/signature/SIGNATURE_COVERAGE.csv and docs/socrates/revision-audit.json.

## Scope and evidence

The live Grade 9/10 worker identified release `499d0b8164ac0f2c`. The Grade 12 document identified `06bc5eb9ec0f2c7e`. Both match a clean local build of #672 with production.env and the Cloudflare adapter. Main quality run 49098375200 and mirror run 49100230944 passed. The Actions artifact download returned HTTP 403 at blob storage, so the baseline used a local rebuild and individual live comparisons.

All 32 published directory and chapter JSON responses matched the checkout byte for byte. See coverage.json for individual hashes, topics, rule IDs and nested targets. There are 29 chapters, 218 cards, 349 display rules, nine text-only entries and 245 ideas. The 157 existing application stems, worked answers and feedback are unscored recall material. The remaining 61 cues refer to an existing rule or explanation. No curriculum records, verified lesson routes, access modes or assessment flags were changed. Grade 12 cues live only in the Grade 12 source tree. English and Tamil prompts are available. Independent editorial sign-off remains pending. Drive returned the 2025 Grade 9 pair, Grade 10 Tamil and both Grade 12 Tamil volumes as extracted text. No fresh page-image certification or verification of Grade 10/12 English is claimed.

## Local data

The version 2 namespace uses chapter and topic IDs, irrespective of language. Bookmarks, ratings and the latest session are separate. Last write wins per field, including the chapter's active session. Each tab retains its working deck until it leaves. A chapter reset invalidates prior assessments and sessions by generation, including stale open tabs. Retired IDs remain stored and are excluded from restored decks. Changing an item's rules, explanation, conditions, ideas or application makes it due without deleting its prior rating. Legacy recall and again map to remembered and forgotten with unknown review date, zero streak and immediate eligibility. Open is a disclosure only, restored hidden. The original sessionStorage record remains intact. Missing storage or quota failure leaves a page-local notebook and displays a warning.

Forgot is due after ten minutes, Unsure after one day. Consecutive Got it ratings advance through 3, 7, 14 and 30 days. The streak advances once per local review date, using elapsed UTC time for due dates. A negative clock jump makes a future rating immediately eligible. This is a scheduling heuristic, not a measure of learning.

## Reproduction

Stage with the production flags and commands in .github/workflows/cloudflare-direct.yml. Set SITE to the staged URL ending in /site/. Run node tools/socrates/notebook.cjs, node tools/socrates/atelier.cjs, node tools/socrates/records.cjs, ONLY_REVISION=1 node tools/socrates/browser.cjs and node tools/socrates/offline.cjs. Provide OUT for tools/signature/fit.cjs and EVIDENCE for tools/signature/optics.cjs. The latter uses actual revision control SVGs and the original chapter and determinant paths at three pixel densities.

Rollout is gated on verified PROJECT FRESH, mandatory checks and a fresh comparison to latest main. No active FRESH implementation was found in main, branch listings or hosted PRs at baseline. No activation policy changes are part of this branch.

## Bench checks

The first staged reader passed 116 chapter, language and type-size combinations at 320px (100% and 125%) with 2,364 measured math nodes. A separate enlarged-text test found the inverse and elementary row operations could scroll at 200%. The follow-up keeps negated equals signs together, permits a line break before a condition, and restores 44px bookmark targets. The browser journey now guards these cases. Home and both lesson readers use the unchanged production SVG source.

[Contact sheet](contact-1.png) and [paint data](bounds.json) cover 774 measurements including 24, 32, 48, 64 and production slots at 1×, 2× and 3×. The 20 chapter motifs and determinant measured 82.5–83.75% coverage, with minimum clearance 39/480 (8.125%). The new control paths live in site/revision/revision.js. Bookmark, brain, chevron, eye-off, reset, close and uncertainty icons complement the shared book, search, eye, hint, arrows and check. The original 40px directory tile and 44/52px chapter tiles are used. The compact functional controls use separate inline spacing.
