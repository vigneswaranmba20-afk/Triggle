# SOCRATES Batch 12 — Chapter 9 exercise release checkpoint

Status: **validation only; not release approval**. Exercise 9.1 pilot (three routes) is implemented on this branch, not published. The full Chapter 9 batch is not implemented here.

## Verified inventory

Pinned source baseline: main `b93100962375efeb32fcddc7707f9339b18124f4`.
Counts are the number of keys in each 2025 bilingual canonical fidelity manifest `site/data/textbook-fidelity/g12-ch9-ex9-N-2025.json`.

| Exercise | Routes | Pilot coverage |
| --- | ---: | ---: |
| 9.1 | 3 | 3 |
| 9.2 | 2 | 0 |
| 9.3 | 17 | 0 |
| 9.4 | 4 | 0 |
| 9.5 | 2 | 0 |
| 9.6 | 8 | 0 |
| 9.7 | 3 | 0 |
| 9.8 | 10 | 0 |
| 9.9 | 6 | 0 |
| 9.10 | 20 MCQs | 0 |
| Total | 75 | 3 |

The remaining authoring scope is 72 routes (52 non-MCQ, 20 MCQ); a complete batch would add 75 records to the 539-record baseline, giving 614, subject to canonical registry reconciliation. No claims about completion or correctness are inferred from inventory alone.

## Release sequence

1. CONVERGENCE #640 has passed hosted quality run [48554428355](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/48554428355), including all 34 SOCRATES unit tests in Grade 12 math job 149180235951, and Cloudflare acceptance run 48554428366. Real full-checkout pilot schema execution remains outstanding.
2. This pilot #641 is temporarily targeted to main as a **draft for validation only**, because smart-ci triggers only on PRs targeting main. It includes CONVERGENCE as an ancestor. This checkpoint commit triggers the normal synchronize event; do not merge #641 before #640 or treat draft validation as release approval.
3. Require actual full-checkout pilot unittest, complete mandatory HYPERDRIVE gate, bilingual mathematical/editorial review, existing mobile widths and formula rendering. The pilot source page omission of initial endpoint 1 must remain explicitly explained. If checks fail, stop and repair; do not weaken any test.
4. Once CONVERGENCE is accepted, reconcile main, including concurrent Chapter 9 typography/scrollbar work (#642). Validate the exact pilot candidate and deploy only after all release criteria are met.
5. Expand Exercises 9.2–9.10 using real canonical source packets, HYDRA assignments, shared bilingual LOGOS math, source-bound ATHENA exact evidence or explicit review where unsupported, and approved diagrams as required. Preserve all prior 539 records exactly, including Chapter 9 examples, source IDs, choices, historical tags and progress keys. Preserve the Chapter 9-only integration display fix.
6. Require exact route coverage, bilingual parity, independent math checks, source-backed diagram review, production reader preflight, ECHO regression, full applicable hosted gate, and verified main production SHA. Record preparation, authoring, review, assembly, preflight, hosted CI and deployment timings separately. No overall speedup is claimed.

This is documentation and a CI trigger only. No student-facing data or gate is modified by this checkpoint.
