# SOCRATES V2 pilot — Grade 12 Exercise 9.1

Status: authoring candidate, NOT release approval. Stacked on CONVERGENCE PR #640; hold until its required checks, integration acceptance and subsequent pilot checks pass.

## Source and scope

Three canonical questions in Exercise 9.1, both media. Canonical source JSON blob a43719c3195eadb97b59aeb749d196e6d4432abf; canonical module 959c47f47869411f1b3d47f0072321d76ed3ad84; shared constructor 1a051c3e5af7bb7fe754231f6543207387f6efcd. Local copies matched all three exact Git blob SHAs. Source manifest records Volume II 2025, English printed p.96 / PDF p.100, Tamil printed p.100 / PDF p.104. The existing source transcription notes that the printed partition omits its lower endpoint 1; the draft preserves the question and explains the inclusion of 1. The original PDFs were subsequently recovered from the user's private Library. Both file-byte SHA-256 hashes match the 2025 manifest exactly. The rendered English PDF page 100 and Tamil PDF page 104 were visually inspected: all three integrands, bounds, partition values, and prescribed left/right/midpoint methods agree with the canonical questions. Both printings omit the initial partition point 1. No copyrighted source images or PDFs are included in the repository.

ECHO byItem has no historical matches for these three routes. Each draft has three suggested practice marks, not official exam marks. No source figure is requested in these rows; no diagram generation was needed.

## Actual local partial-pipeline evidence

All seven unified component code blobs matched PR #640. All 34 existing component/integration unit tests passed again. The actual canonical three-row module was loaded, and the unified prepare/compile_candidate interfaces executed with a three-row registry and subset overlay/schema, not the complete checkout. HYDRA assigned three lanes (one question each); MNEMOSYNE grouped six page references into two source pages. LOGOS compiled nine stages and twelve distinct formula fields. ATHENA accepted seventeen exact structured claims; an altered Q2 claim was rejected. Independently calculated rectangle sums using rational arithmetic gave 3/5, 171/200 and 3/8. SymPy verified exact integrals 5/8, 19/24 and 3/8. No claims flagged unsupported in this subset; independent formula-to-claim mapping and language review remain required.

Measured in a single local process: preparation 0.000589 s, compilation/assembly 0.001817 s, entire test script after imports 0.057439 s (includes arithmetic cross-check, negative test and temporary output; excludes interactive authoring, imports, full repository schema, browser runs, source PDF retrieval and deployment). No parallel agent execution was timed. These measurements are not a comparable end-to-end batch speed benchmark.

GitHub-side canonical overlay round-trip and preservation verified all 539 previous records unchanged; three records appended to this isolated branch, total 542. Student-facing main is unchanged by this pilot.

## Outstanding

Full repository checkout and Node canonical schema execution, independent bilingual/editorial review, actual mobile browser validation including Chapter 9 typography, PROMETHEUS end-to-end, hosted HYPERDRIVE quality gate, merge and exact production verification. Do not merge this pilot or the individual component PRs ahead of CONVERGENCE. Benchmark real elapsed time separately at each stage.

## Original-textbook cache benchmark and full-checkout regression

Using the exact MNEMOSYNE component from the candidate, actual private PDF files (about 47.6 MB combined), and Poppler at 150 DPI, a fresh cache rendered the two unique source pages in 0.893696 s (0 hits, 2 misses). Three warm retrievals took 0.057257, 0.060384 and 0.056418 s (2 hits, 0 misses on each). Median warm retrieval 0.057257 s, 15.61x faster than this single cold run. Both book files were hashed and staged on each invocation. This measures only page materialization, not full authoring or deployment. The six bilingual question-page references resolve to two page renders. Source identity and question-page visual checks are complete for this pilot, but independent human Tamil editorial review is still required.

Added `development/g12/test_socrates_pilot_ex9_1.py` for the existing unittest-discovery quality inventory. It reconstructs the pilot via the real canonical bank, real registry, actual Node schema, shared bilingual compiler, and 17 source-derived exact claims, checks preservation and rejects a deliberately incorrect claim. The exact committed test blob passed Python syntax compilation locally; the complete repository execution is pending hosted validation, not claimed as passed.
