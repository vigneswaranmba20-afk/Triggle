# HYPERDRIVE V2.1 TURBO — Phase 1 benchmark candidate

Base: 5060538f98cbd7288dbbce76ef62933e3f991251. Successful pre-merge comparison runs: 48229216536 and 48265040778.

## Changes
- Preserve the complete risk-selected task inventory, exact candidate SHA, plan hash, and final fail-closed evidence gate.
- Allow up to six full browser lanes, chosen by the existing wall-time/runner-seconds tradeoff. Targeted strategies remain capped at two.
- Use measured per-command timing priors from two successful 98-task browser runs, including separate Chromium/WebKit variants, only when compatible trusted timing history is unavailable.
- Split the full Grade 12 integrity job into two independently staged runners: the original mathematics/exam/SOCRATES/Fusion/auth/INFINITY lane and the student-reader regression lane. All 107 previous Grade 12 tasks still occur exactly once in the validation plan. The secondary runner repeats only stage construction, whose success is separately required by the quality gate.
- No production behavior, curriculum, browser engine, mobile width, language, zoom, mathematical assertion, or security gate changes. Existing targeted strategy proof and publication rules remain intact.

## Measurements and acceptance
Latest successful PR: slowest browser job 1729 seconds; Grade 12 job 1427 seconds. Compare the new run using actual gate elapsed time, each runner setup/test duration, complete task coverage and runner-seconds. Do not call 12–15 minutes an achieved target until measured. Check both the Chapter 7 production publication and this candidate's final quality gate before merging this branch. If timings regress or runner cost is disproportionate, rebalance or revert the candidate, never remove required checks. Browser caching and intra-runner task concurrency are deferred until this isolated change is benchmarked.

## Baseline
`site/tools/ci/turbo-baseline.json` contains scheduling estimates only. Every test remains independently required; timings never substitute for pass evidence.
