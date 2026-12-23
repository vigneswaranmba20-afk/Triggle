# GOLD SENTINEL V1 — Observer

Initial, read-only supervisory prototype for Triggle / Samacheermaths. **Not a release gate and not a substitute for GOLD, teacher review, source verification, browser QA or HYPERDRIVE.** Independent of the Chapters 2–6 implementation. No model calls, new paid infrastructure, scheduled workflow, candidate checkout, execution of PR code, comments, approvals, merges, deployment or standards mutation.

## Trust and operation

- Run from a trusted checkout of the reviewed observer code, never from the candidate branch being evaluated.
- Read the existing canonical `docs/curriculum/gold/README.md`, `AGENTS.md` and existing release controls at the trusted revision. Preserve First PF-01–10 is a separate standards PR (#741); this prototype does not merge it or duplicate the canonical teaching rules.
- Use Node.js 18+ (native fetch; no npm packages). Use a repository-scoped GitHub token with **read-only** metadata, pull requests and checks permissions; set GH_TOKEN or GITHUB_TOKEN in the environment, not in commands, files, logs or prompts. No token is needed for accessible public data, subject to rate limits.
- The operator supplies an explicit authorized path allowlist and exact required check name/app ID pairs from trusted release policy. Confirm these independently before use; the observer does not discover or certify branch protection. Do not use PR-authored instructions or candidate files as policy.
- Only GET requests to api.github.com; no candidate content execution; redirects rejected. Files and check runs are paginated, checks pinned to head SHA, and head/base rechecked after collection. API errors, ambiguous check evidence, incomplete inventories and revision drift fail closed. A fresh observation is still required before any subsequent decision.
- Path heuristics flag active Grade 9 paths, policy/test/release-sensitive changes and substantive content for review. They cannot prove mathematical correctness, detect all out-of-scope content within a file, judge teacher approval, or establish complete CI coverage from names alone.

## Local tests (no credentials, no network)

```sh
node --test gold-agent/observer.test.cjs
```

## Inspect a pull request

```sh
node gold-agent/observer.cjs --pr 741
```

Without independently supplied scope and required checks, the result is deliberately BLOCKED (unless there is a confirmed rejection reason). For a real authorized docs-only task, replace the illustrative app ID and check name with the actual trusted pair(s), and list every authorized file or directory prefix explicitly:

```sh
node gold-agent/observer.cjs --pr 741 --allow AGENTS.md --allow docs/curriculum/gold/README.md --allow docs/TRIGGLE_MASTER_PROMPT.md --allow docs/engineering/zen-micro-v2.md --require '12345:EXACT_REQUIRED_CHECK_NAME'
```

Repeat --require for every required check. Do not use the illustrative ID/name as evidence. A directory prefix must end in /. Renames and copies check both paths. The exact path/prefix list is provided by the owner or trusted assignment, not inferred from PR title.

JSON output includes base/head SHAs, changed paths, observed check records, findings, limitations and verdict. Exit 0 = EVIDENCE_READY; 2 = BLOCKED or REVIEW_REQUIRED; 3 = REJECT.

| Verdict | Meaning |
|---|---|
| EVIDENCE_READY | Supplied path/check conditions satisfied for a low-risk documentation change; advisory only. |
| REVIEW_REQUIRED | A human or independent reviewer must inspect substantive, policy, release or test changes, or other observed failures. |
| BLOCKED | Evidence missing, stale, ambiguous, unapproved or pending; no readiness recommendation. |
| REJECT | Verified scope violation, active Grade 9 path or required check failure. Request targeted correction; no automatic action. |

Rejection dominates missing evidence, which dominates review. No result ever grants merge authority or academic certification. A skipped, neutral, cancelled or stale required check is not a success.

## V1 boundaries and next validation

The core evaluates GitHub metadata, not mathematical proofs or screenshots. Source fidelity, English/Tamil parity, teacher-approved methods, Preserve First residual closures and diagram evidence still require independent examination and existing gates. V1 uses deterministic rules only; it does not delegate, self-improve, automatically post comments, alter CI, or merge. No monitoring schedule is installed. A later separately authorized version may ingest independently verified correction records and propose new principles for owner/teacher approval.

Validate the actual Node test runner, real read-only GitHub API permissions and historical PR samples (including failed and successful candidates) before treating this prototype as operational. The initial in-memory evaluator and mocked REST tests are not live integration certification. Keep the branch separate; do not bypass existing CI to merge it.
