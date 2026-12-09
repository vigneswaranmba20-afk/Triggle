# HYPERDRIVE V2.0 — Textbook Intelligence

## First audited scope: worked examples (Grade 12, Chapters 5–12)

The previous data-only Express strategy and existing Grade 12 difficulty
strategy are unchanged. V2 adds a separate **Precision** execution strategy for
a regular modification to one literal worked-example module, optionally combined
with the existing independently validated SOCRATES data asset.

The candidate must be compared to a verified publication ancestor. A static
Python AST proof reads the two immutable Git blobs without importing the edited
module. It holds the original question, bilingual prose and inline math,
record IDs/order, textbook page inventory, figures, metadata, helper functions,
and solution block structure fixed. Only literal display math may change, and
then only when a deliberately limited token proof succeeds:

- whitespace and the approved display-fraction/spacing variants;
- equivalent explicit or single-token arguments for approved math commands;
- splitting at explicit top-level comma-plus-quad separators between equations,
  with unchanged ordered math tokens and balanced, unambiguous delimiters.

This is NOT a general symbolic algebra equivalence checker. Unrecognized
commands/environments, algebraic rewrites, inline formula changes, changed
numbers/signs/prose, new questions, figures, code, renamed paths, mode changes,
or additional files must use Fortress. Unsupported source schemas also fail
closed. The existing SOCRATES canonical schema and 80-route limit apply to
hybrid edits; the union of source and overlay IDs is bounded at 80.

## Required execution and release evidence

Precision retains all Grade 12 math, exam, reader, mobile, language, offline,
INFINITY, authentication, shared and smoke tasks, Firestore security, and
the complete Pages staging and publication checks. Only independently mapped
unrelated tasks may be omitted. The final quality gate independently recomputes
the exact Git diff, verifies ancestry and repeats the static proof. Missing or
changed proof, stale/missing test results, or failures block release.

The existing SHA-bound Pages and Cloudflare publication and live-domain
verification remain in force. No workflow permissions, release flags, or
production secrets change. Manual audit, unsupported events, an unavailable
verified baseline, and HYPERDRIVE_FORCE_FULL=true retain full validation.

## Rollout and benchmark

This infrastructure PR itself must run Fortress and pass all required checks.
Planner tests include positive formula-format and equation-split fixtures,
semantic/structural mutations, hybrid overlay proof, forged/stale proof, missing
mandatory evidence, and forced-full fallback. After production deployment of
the infrastructure, use a genuine isolated textbook formatting correction to
measure the actual Precision run against the comparable Fortress baseline;
record queue/setup/test/publication separately.

Do not call this faster source path Express or claim a time target until its
dependency coverage and production benchmark are independently verified.
Further expansion (other source shapes, grades, inline notation and semantic
rewrites) requires a separate audit. Prioritize correctness over acceleration.

```sh
node --test site/tools/ci/hyperdrive.test.cjs
python3 development/g12/socrates_preflight.py --syntax-only
```
