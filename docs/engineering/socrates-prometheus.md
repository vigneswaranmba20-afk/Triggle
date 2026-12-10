# PROMETHEUS V1 — SOCRATES authoring preflight

## Motivation

SOCRATES Batch 11 lost a hosted validation cycle because a source-geometry
regression was reached late in a student lane. The geometry assertion itself
ran in 0.8s; the first quality run's planner-to-gate log interval was about
13m30s. See [failed run](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/48526679382)
and [batch evidence](../curriculum/grade-12/socrates/CH9_EXAMPLES_BATCH_11.md).

## Author workflow

From the repository root, with the existing pinned Grade 12 dependencies and
Playwright browser installed:

```sh
python development/g12/test_socrates_prometheus.py
python development/g12/socrates_prometheus.py --base origin/main --exercise examples-9 --report /tmp/prometheus-ch9.json
```

Use a verified production revision instead of origin/main if they differ.
For a future complete exercise group pass its canonical group name, e.g.
`--exercise 9.1`; use repeated flags for several groups. For individual
routes, use repeated `--id` flags. Omit both for all available SOCRATES
records. The underlying preflight validates IDs and group membership.
`--plan-only` prints advisory changed-path labels without executing any
checks. Choose a new report path for each attempt.

PROMETHEUS is an **author-side** entry point to use before submitting a PR.
It builds the production reader once in a temporary directory, executes the
existing full EUCLID source/geometry regression immediately, then runs the
existing SOCRATES preflight (including its independent mathematics and
parallel bilingual mobile checks) against that same reader. A failed
subprocess stops the sequence and is recorded in the JSON report. All
dependency labels are advisory; they never skip a check. Reports record the
comparison base, HEAD, dirty status, changed paths, stage durations and exit
codes. A changed snapshot invalidates success; edits to the contents of an
already-dirty path may not be detected, so do not edit the checkout during
execution.

## Release contract

No changes to HYPERDRIVE, mandatory hosted checks, protected branch rules,
Express eligibility, publication, content, or renderer. A PROMETHEUS pass
is not evidence authorizing release: hosted gates must still validate the
exact candidate SHA. Failed source/geometry tests must be investigated;
do not weaken assertions to obtain a pass. Local timing excludes hosted
queueing, CI and deployment. No automatic rerun or repair is attempted.

## Acceptance and benchmark

Unit tests cover ordering, shared build reuse, scoped arguments, advisory
labels, early termination and failure telemetry. Benchmark the actual
command against a clean comparable SOCRATES batch and intentionally broken
geometry on an isolated checkout. Compare authoring plus local validation
plus hosted attempts plus production verification wall time. Do not count
a failed-cycle saving unless a representative comparison demonstrates it.
Record successful and failed attempts separately. No speedup is claimed
until measured on repository content.
