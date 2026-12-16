# Grade 9 Chapter 1 — UI-007 presentation review

## Owner direction — 16 December 2026

The owner explicitly authorized completing the bilingual wording and mathematical
review using the assistant's own judgement. Mathematics teachers will review the
content later. Teacher review remains pending and is not a prerequisite for this
presentation implementation. This supersedes the earlier editorial deferral for
this pilot; it does not certify a new textbook PDF inspection or teacher approval.

Scope: Grade 9 Chapter 1 only, English and Tamil, existing palette. The current
pull request remains a review pilot; broader chapter rollout is not included.

## Completed presentation

- All 155 existing exercise/example records: 35 worked examples and 120 exercises
  (30, 34, 7, 5, 11, 13 and 20 records in Exercises 1.1 through 1.7 respectively).
- Paired simplified question presentations, retaining already concise wording
  where appropriate; the same prompt appears in Exam and Detailed modes.
- 428 paired concise Exam Mode explanations, keyed to existing source steps.
  Mathematical working, language-specific equations, answers, stage allocation,
  substantial-working marks, and complete Detailed Mode remain unchanged.
- Exact preserved source wording remains accessible through “View original
  question”, with its mathematical notation rendered. MCQ stems are included;
  choices, order and assessment behaviour are unchanged.
- A separate presentation registry stores the wording and a SHA-256 of each
  canonical record. Source changes require a new presentation review.
- Original practice records/routes retain their canonical presentation and
  functionality; the student-facing similar-question launch remains hidden in
  the pilot.

All question/step wording was read in both languages against the preserved
canonical records. A separate review checked the exercise fragments for semantic
and mathematical equivalence. The worked examples received a separate parent
review. Automated checks cover record coverage, source immutability, subpart
order, valid source-step mapping and strict rendering of 834 mathematical segments.
These checks support, rather than replace, the wording review.

## Deliberately preserved source conditions

- Exercise 1.6 Q8 retains its inconsistent 500/400/200/50 survey and the diagnostic
  that inclusion–exclusion gives 550, exceeding the survey total.
- Exercise 1.7 Q12 retains the missing at-least-one condition. With 50 boys,
  35 playing cricket and 20 hockey, the possible overlap remains 5 through 20;
  the presentation does not invent a premise or force a unique answer.
- Exercise 1.3 Q6 retains English X/Y versus Tamil A/B diagram labels.
- Exercise 1.5 Q3 retains each language's different distributive identity and
  its corresponding mathematical working.
- Examples 1.30–1.35 preserve at-least-one conditions, inclusive pair overlaps,
  exactly-two versus at-least-two, complements, and all requested subparts.
- Exercise 1.1 Q5(i) retains the source-medium wording difference concerning
  “One Day International” versus the Tamil one-day-match description.

## Later teacher review

Teacher status is **pending**, with no public “Teacher Reviewed” claim. The
language-specific source differences above remain visible for that review.
Example 1.31 also has a pre-existing Detailed Mode check describing the sum of
flavour-membership counts as “ice creams eaten”; the new Exam Mode wording refers
to people and flavours. The original Detailed Mode source is preserved in this
presentation-only pilot.

The existing Chromium/WebKit suite includes the new presentation contract and
canonical-practice assertions. No required task, quality threshold, source hold,
security gate or Hyperdrive selection policy was removed or weakened.

## Zen engine v1.0

The shared browser module lives in `site/assets/zen-presentation.js`. The only
student adapter is the Grade 9 Chapter 1 reader in `site/assets/app.js`.
Practice and reference routes remain outside the pilot. The reader hides the
similar-question entry while preserving saved progress and existing practice URLs.

- Call `TriggleZen.resolve(registry, grade, item, lang)` on each language or item
  change. The registry scope must match `g{grade}-ch{chapter}`. Index entries by
  canonical ID. Use the existing registry as the schema example. Each localized
  prompt or explanation is a sequence of strings and authored LaTeX segments
  with plain fallbacks. Keep the source hash and review status with the data.
- Render `view?.question` when present. Otherwise keep the reader's source
  rendering. Attach tables, figures and interactive choices once. Pass the exact
  localized source and its notation to `originalQuestion` with the reader's safe
  renderer. The disclosure accepts notation only when its fallback matches.
- In Exam Mode call `view.examWorking(index, working)` with the original step
  index. Only localized reason fields change. Missing copy returns the source
  working. Detailed Mode uses the complete GURU record directly. The solution
  reader owns stages, marks, derivations, assessment holds and answers.
- For future Grades 9, 10 or 12 adapters, explicitly select the chapter and load
  the module and reviewed registry in that reader's offline package. Map its
  identifiers, language and step indices at the boundary. No registry discovery
  or runtime paraphrasing occurs. The separate Grade 12 reader is unchanged.

Run `node site/tools/g9_ch1_zen_checks.cjs` for hashes, numeric givens, subpart
order, bilingual notation, fallback and scope checks. The browser helper
`checkBrowser(page, base, {all:true, width})` exercises every pilot route in both
languages and modes. Compare source and rendered disclosure text, table cells,
equations, final answers and overflow at 320, 390 and 412 CSS pixels. Numeric
checks complement the exercise-specific tests and cannot certify semantic
equivalence of prose. Independent teacher review remains pending.
