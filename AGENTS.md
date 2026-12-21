# AI coding-agent guidance for Triggle

## Active grade policy — 16 December 2026 (PROJECT STREAMLINE V3.0)

**Grade 9 is permanently retired.** Samacheermaths supports **only Grade 10 Mathematics and Class 12 (+2) Mathematics** (English and Tamil). The public website offers Grade 10 in the main application and Class 12 (+2) through the maintained student reader at `/site/g12-preview/`. Production uses the versioned access mode in `development/g12/production.env`. Preserve private-mode authentication for intentionally locked deployments, Grade 11 restrictions, and the existing native Android grade allowlist (`[10]`). Keep legacy Grade 12 pilots and raw files out of the student release.

Future AI agents must **not**:
- Generate Grade 9 content.
- Audit Grade 9 mathematics.
- Translate Grade 9 questions.
- Generate Grade 9 solutions.
- Run Grade 9 curriculum tests.
- Reintroduce Grade 9 navigation.
- Include Grade 9 in development estimates or coverage targets.
- Restore Grade 9 without explicit owner authorisation.

Historical Grade 9 references may remain in archival records (`docs/` and Git history) where appropriate, but must not trigger active development or testing.

Public access to the existing reader does not certify curriculum completeness. Preserve individual availability and editorial notes. New higher-grade curriculum or video publication requires separate owner direction and prescribed-syllabus verification.

For Detailed Mode and mathematics UI changes, follow the [GURU teaching standard and review register](docs/curriculum/guru/README.md). Keep its per-language decisions and route evidence current.

## Permanent PROJECT GOLD methodology — owner directive, 21 December 2026

**Before generating, reviewing or validating a mathematics solution, follow [PROJECT GOLD — Rajeswaran’s Mathematical Teaching Methodology](docs/curriculum/gold/README.md).** Its GOLD-01–GOLD-17 standards are permanent additions to the existing requirements. Academic contributor: **Rajeswaran**; source: **PROJECT GURU — Mathematics Teacher Review**. Preserve the original 45 GURU principles, six deeper patterns and existing GOLD standards.

For the maintained Class 12 reader, this owner directive supersedes the older no-Exam/Detailed-mode and no-Worked-Examples clauses below and in the master prompt. Preserve Exam Mode, Detailed Mode and the corresponding worked examples under their existing routes and release rules. `rasipuram` remains reserved for Detailed Mode, with the final Answer immediately above “How it works”. `223995` governs concise Exam Mode working and evidence-backed marking alignment; `637408` retains its EUREKA scope. Use the canonical GOLD scope rules when applying the new methodology across them.

Keep teacher-prescribed methods and independently added mathematical safeguards separately attributed in the correction evidence. Inspect corresponding worked examples when an exercise method improves. The [Exercise 2.6–2.7 reference-case register](docs/curriculum/guru/RAJESWARAN_CH2_EX2_6_2_7_REFERENCE_CASES.md) links the 19 cases identified in the owner-supplied batch; keep it distinct from the earlier 19-example refinement batch. The owner clarified that this implementation strengthens GOLD documentation and reusable workflows only; it does not direct new mathematics content revisions or deployment of that correction batch. These instructions grant no new teacher certification or access change. Existing source, bilingual, notation, testing and release gates remain mandatory.

### GOLD — Preserve First (owner directive, 21 December 2026)

For every authorized GOLD audit, correction or refinement, follow [PF-01–PF-10 — Preserve First](docs/curriculum/gold/README.md#gold--preserve-first-protocol-owner-directive-21-december-2026). Reproduce findings, repair the smallest safe shared cause first, re-audit the affected inventory and correct only residual verified defects. Preserve correct and teacher-approved work, original questions, scope, language/mode parity and existing access rules. Record every finding's disposition and actual evidence; protect other consumers of shared components with regression tests. Run scoped checks then mandatory integrated gates; never merge with unresolved critical failures or missing mandatory evidence. This is additive and does not authorize new content or deployment.

### GOLD — Execution First / Separate Teacher Audit (standing owner directive, 21 December 2026)

For GOLD reconciliation and audit-and-fix tasks, follow [EF-01–EF-05](docs/curriculum/gold/README.md#gold--execution-first--separate-teacher-audit-owner-directive-21-december-2026). **Never ask for or wait for teacher approval during GOLD execution.** Independently verify and correct demonstrated in-scope defects, re-audit, run mandatory gates, merge and deploy passing authorized changes without routine confirmation. Rajeswaran's subsequent teacher audit is a separate process; record pending human review and preserve attribution and historical certifications. Do not fake teacher approval, alter access/assessment/media holds, skip tests or release unverified critical defects. Existing owner-released GOLD content follows its established owner-release path with the standing authorization for verified scoped changes. Report genuine source or technical blockers and continue eligible work. An expressly audit-only task remains audit-only.

## Temporary visual lesson hold — 15 December 2026

Keep `window.TriggleFeatureFlags.learnThroughVisuals` disabled in `site/assets/media-language-policy.js` until the owner explicitly approves reactivation following his father's review. This is a single product-wide presentation flag, not a media publication or deletion decision. Preserve all video assets, manifests, playback logic, video completion storage, mathematical diagrams, interactive labs and existing grade restrictions. Never bypass this hold with a query parameter, language switch or scheduled release.

## Standing mathematics-notation requirement (user directive, 2026-11-13)

**ALWAYS use ChatGPT-style mathematical typesetting in every student-facing solution (Grades 10 and 12, English and Tamil).** Never publish new equations as long plain strings containing `2000/9`, `√351/8`, visually detached exponents, or slash fractions. Use the offline KaTeX renderer in `site/assets/math-notation.js` with **authored structured LaTeX** (`steps[].math`, `answerMath`, and `questionMath` when needed) for true stacked fractions (`\\dfrac`), radicals (`\\sqrt{...}`), powers and indices, aligned multi-line derivations (`aligned`), and readable mobile layouts. Preserve `eq`, `answer`, original source question wording and IDs as the accessible plain-text fallback. Never infer LaTeX from prose, change maths to improve appearance, or shorten working. Long derivations should break into legible aligned lines rather than requiring horizontal page scrolling. On phones, test real rendered KaTeX glyphs, clipping, focusable formula scrolling, and answer readability at 360/390/412px; test both language interfaces, offline assets, and source/answer parity. Follow `docs/CHATGPT_STYLE_MATH_NOTATION_STANDARD.md`; failures block release. Carry this forward to every future maths batch, not only the screenshots.

## Mobile viewport testing policy — owner directive, 20 December 2026

**360 × 802 CSS pixels is the minimum standard portrait viewport for active Samacheermaths mobile testing and new validation plans, including GitHub Actions, Playwright (Chromium/WebKit), local browser QA and release gates.** Primary device profile: 360 × 802; secondary profiles: 390 × 844 and 412 × 915. Do not schedule or introduce portrait device profiles below this minimum, including 360 × 640 and 320 × 568. Retain other qualifying profiles where useful and existing desktop/landscape, bilingual, zoom, accessibility, offline and mathematics assertions. Reconcile legacy portrait matrices in a separately scoped test-maintenance change without weakening distinct scenarios or skipping required checks; until implemented, existing mandatory gates still apply. This supersedes older viewport requirements. Historical evidence may retain the original widths; do not rewrite historical results, change CSS breakpoints, or modify mathematical constants, illustration sizes or media dimensions merely to comply. ZEN MICRO interactive workspaces must keep essential controls, visualization, relevant formula, live result and essential instructions together in one viewport at normal text size without page scrolling during interaction; preserve natural scrolling for enlarged text and accessibility without sacrificing readability or touch access.

For new chapters and changes to Explore activities, follow [637408 inline number controls](docs/engineering/zen-micro-v2.md#637408--inline-number-controls). Keep short integer choices, diagrams and live results together on mobile. Register new activities for the bilingual ZEN MICRO audit.

## Mandatory execution workflow for every Triggle content or UI task

**Read and follow [the reusable Triggle master development prompt](docs/TRIGGLE_MASTER_PROMPT.md) before editing, testing, or deploying.** Its Google Drive 2025 textbook-first verification, single standard solution with independent difficulty metadata, useful question-specific figure icons, batch testing, and live deployment gates are mandatory. A repository clone does not contain the user's PDFs: use the connected Drive app to open them, and report an access blocker instead of pretending to have read them.

**Current product direction (2026-11-11):** one canonical exam solution per question; no Exam/Detailed/Fun selector or optional Detailed dialog. **No student-facing Worked Examples sections or example questions in any active grade (10 and 12).** Preserve the authored example records in source archives for provenance, but do not expose them through chapter menus, search, navigation or new content batches. Only Exercises and Unit Exercises should open textbook questions with full standard step-by-step working. Preserve all required working. See [the implementation audit](docs/STANDARD_SOLUTIONS_2026-11-11.md) and [difficulty metadata](site/data/problem-difficulty.js).

This file tells coding agents (including Codex) where to find **maintained educational reference notes** before adding or revising mathematics content.

## Phase 2 education-first implementation

Read [the Phase 2 learning lab research and quality gates](docs/phase2-learning-lab-strategy.md) before adding new libraries, hosted AI, animations or curricular modules.

- Keep Triggle's existing design and the legacy question IDs. The first interactive pilot lives in `site/assets/phase2-lab.js` and is intentionally **not** full chapter completion.
- Default to original, self-hosted, offline-capable, mobile-accessible code; do not expose hosted AI keys in public GitHub Pages. Free and accessible means no mandatory subscriptions, videos or account creation.
- For medium/hard mathematics, use authored reasoning, graphical/abstract connections, a checked worked solution, a verification step and an off-screen transfer problem.
- Distinguish textbook-evidenced terminology from professionally reviewed whole-lesson bilingual content. No premature `published` or `verified` flags.
- For superscripts, fractions and bracket grouping test `site/assets/math-notation.js`, including powers that must sit outside and above the **closing** square bracket.

## Before editing Grades 10 and 12 mathematics content

1. Read `docs/reference-library/README.md` (source register, verified links, limitations, permissions).
2. Read `docs/reference-library/2025-upload-audit.md` and `docs/reference-library/2025-user-textbook-manifest.json` for verified **2025 revisions** in the user's twelve uploaded books, covering every one of the 41 English/Tamil chapter pairs. The PDFs themselves are not committed to GitHub; do not pretend a repository clone can read them.
3. Read `docs/reference-library/edition-and-tamil-audit-2026-11-06.md` for verified historic Grade 12 Tamil source volumes, printed-page locators and unresolved 2026–27 prescribed-edition comparison.
4. Read `docs/reference-library/teaching-handbook.md` (original examples, bilingual glossary candidates, misconception/visual-learning patterns).
5. Read `docs/reference-library/chapter-crosswalk.md` and `docs/phase-0-audit.md` (all 41 authoritative current IDs, chapter status and unresolved TN textbook evidence).
6. Read `site/data/curriculum.js`, schema and relevant `site/data/class-*.js` before altering the app.
7. Treat the **user's prescribed Tamil Nadu State Board textbook edition** as the final authority for scope/exercise numbering; NCERT and other references are supplementary, not an alternative syllabus.
8. Never claim the stored reference *links* mean those PDFs were downloaded or reviewed. For unavailable source material, mark exercise/page/medium verification pending.
9. Write original explanatory text, original examples and original diagrams; do not ingest or republish copyrighted pages/exercises/answer keys from third-party texts.
10. Keep Tamil translations `pending` until reviewed against prescribed Tamil medium books. Keep the preserved legacy questions and progress/storage keys untouched.
11. Run `npm test` and `npm run test:browser` and review English/Tamil UI before requesting a merge or publication. Do not mark chapters complete just because the chapter name appears in the register.

## Deployment and file hygiene

- The maintained site source is `site/`; the historical ZIP files are not working source.
- The repository root `index.html` is a redirect for deployments that serve the repo root; do not restore an obsolete app there.
- Educational documents live in `docs/`. Do not attach copyrighted PDFs unless redistribution rights are clear.
- New public content requires precise source provenance, accessible visual fallback, mathematical checks, and Tamil review.

The handbook is a *living internal working book*, not certification that Grade 9–12 lessons are complete.

**All 2025 textbooks are now represented by direct user-uploaded edition-imprint and contents evidence.** Older Grade 12 Tamil archives remain supplementary historical provenance. Never mark any `terminology.ta` as `verified` or claim 2026–27 edition parity without comparing the prescribed textbook and reviewing complete lesson wording. Two-language source links alone are not full translation review.

**2025 upload update (2026-11-06):** The complete 12-book 2025 PDF audit supersedes older "only ZIP accessible" and "two Tamil books missing" statements. The 2025 revision is confirmed from imprints, but equivalence to 2026–27 prescribed printings and full bilingual lesson accuracy are **not** certified. Avoid changing sourceRefs to an older-edition PDF while claiming the destination is a 2025 file.

## ZEN MICRO V2.0 · Interactive mathematics

Apply [ZEN MICRO V2.0](docs/engineering/zen-micro-v2.md) to every new or changed Grade 10 or Grade 12 interactive workspace. At normal type size a student must be able to change the inputs repeatedly while seeing the graph and live result together. **360 × 802 is a release gate.** Register the component, run the staged bilingual Chromium and WebKit checks at all three approved portrait profiles (360 × 802, 390 × 844, 412 × 915), subject to existing mandatory gates until any legacy matrix is reconciled and retain the geometry and action evidence before integration. Keep all existing release gates.
