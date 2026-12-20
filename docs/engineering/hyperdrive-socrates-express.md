# HYPERDRIVE — SOCRATES Express release integration

## Scope and trust

This is a restricted extension of the existing mandatory Triggle quality gate, not a replacement for it. It permits targeted execution only when the exact diff from a trusted, successfully published main revision consists of a regular-file modification to `development/g12/web/socrates-ch6-data.js`. That file is a canonical JSON object in a fixed JavaScript assignment; executable additions, invalid schema, unknown IDs, deletions, incomplete new exercises, unexpected diagrams, and unsupported marking provenance do not qualify.

Exercises 6.1–6.3 have 33 data-driven entries (the original Q9 pilot remains separate). The approved scope supports complete additions for Exercises 6.4 and 6.5, bringing the data-driven maximum to 51 entries plus the pilot. Historical mark totals for the known exam matches are locked by the scope rules. Any additional historical key, new diagram type, renderer change, source-bank edit, shared CSS, build/CI/dependency change, ambiguous baseline, mode change, or manual audit requires the full pipeline. New scope must be audited before it can be accelerated.

## Required evidence

- Planner: existing and new fail-closed tests, early Python/JavaScript syntax check, verified publication baseline, canonical data proof, recomputed candidate diff and changed IDs.
- Core: curriculum and site checks.
- Security: unchanged Firestore rules tests.
- Grade 12: actual staged release, independent exercise mathematics, both languages at 360 × 802, 390 × 844 and 412 × 915 in parallel, exact question and stage rendering, mark provenance/totals, KaTeX and overflow checks, offline reload, and Grade 12 auth regression.
- Pages: same staged artifact build and SHA-bound manifest, plus static checks that the unchanged redirect cannot leak Grade 12 data. The full Pages browser suite is retained for all other strategies.
- Final gate: no missing, stale, skipped or unsuccessful required evidence; checks the actual candidate diff again.
- Publication: existing SHA-checked Pages and Cloudflare workflows, plus exact live verification of the new SOCRATES data and renderer assets on both Cloudflare hosts.

Content authors must still independently review every new derivation and translation against the textbook; symbolic tests verify the canonical answer bank, not every possible natural-language explanation. The targeted browser checks verify the authored steps are actually rendered correctly.

## Timing and rollout

The standalone predecessor validated Exercises 6.1–6.3 in 26.94 seconds of execution and approximately 87 seconds including setup (run 48002751851). The mandatory Express path includes additional artifact, authentication, core and security checks, so the 120-second end-to-end validation target remains unverified. Runner queueing and publication are separate.

This infrastructure change itself is Fortress. After full validation and successful publication, benchmark a real content-only follow-up before relying on Express timings. Keep `HYPERDRIVE_FORCE_FULL=true` available as the immediate fail-closed rollback. Do not bypass the mandatory gate, alter production secrets, or reuse evidence across revisions. For scope outside 6.1–6.5, extend and fully audit the eligibility rules first.

## Local reproduction

```sh
node --test site/tools/ci/hyperdrive.test.cjs
python development/g12/socrates_preflight.py --syntax-only
python development/g12/socrates_preflight.py --exercise 6.1 --exercise 6.2 --exercise 6.3
```

The last command requires the same pinned SymPy and Playwright dependencies as CI. Standalone success is not permission to publish.
