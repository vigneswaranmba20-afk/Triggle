# CONVERGENCE — SOCRATES V2.0 unified authoring workflow

All six components are consolidated on one candidate based on the main
revision containing the Chapter 9 EUCLID typography fix. This is an
author-side workflow; it does not publish or automatically launch agents.

## 1. Prepare a batch

From a clean, stable repository checkout, use a new private workspace:

    python development/g12/socrates_convergence.py prepare --chapter 9 --kind exercises --workers 4 --workspace /tmp/socrates-batch12

Optional: add --exercise 9.1 for a smaller pilot, or --pdf-dir and
--cache-dir together to materialize verified private textbook page images.
The plan contains HYDRA's non-overlapping assignments, MNEMOSYNE source
locators and LOGOS source fingerprints. Page locators refer to question
starts only; inspect continuations and figures separately. Do not commit
private PDFs, page images or authoring workspaces.

An exact-source fixture may record a verified scoring ambiguity with
`sourceDiscrepancy` and `assessmentHold` for the affected language or
languages. The plan fingerprints those questions and lists them in
`assessmentHolds`. An overlay supplies both languages, so authoring skips
the entire held route. The schema still requires every eligible route in an
exercise and rejects scored overlays on held routes. The reader shows the
canonical solution and disables answer scoring in the affected language.

## 2. Author independent lanes

Use the existing supported agent environment to execute the lane assignments.
Each lane writes exactly one lane-NN.json in the workspace, with four keys:

- skeletons: route-to-LOGOS mathematical skeleton, using its exact source
  fingerprint from plan.json.
- translations: route-to-LOGOS English and Tamil localization templates.
- claims: route-to-formula-ID mapping. Each formula entry contains
  formula_sha256 (LOGOS fingerprint of the exact formula string) and claims
  (a list of independently transcribed ATHENA claim objects). For unsupported
  formulas use an empty list; never invent a simpler substitute.
- diagrams: route-to-DAEDALUS draft specification, or an empty object.

See the six component guides for their input schemas. Agents must not edit
the shared overlay or another lane's files. Claim fingerprints bind the
transcribed check to a formula string, not its mathematical interpretation;
an independent reviewer must verify the mapping and completeness. English
and Tamil editorial review and source fidelity remain mandatory.

## 3. Assemble

    python development/g12/socrates_convergence.py assemble --workspace /tmp/socrates-batch12 --output /tmp/socrates-candidate12

The command recomputes the plan and source metadata, compiles both languages,
checks each declared formula's claims, generates optional SVG drafts, and
validates the combined overlay with the existing canonical Node schema.
Failed claims block assembly. Missing/unsupported claim coverage also blocks
by default; --allow-review-required permits a draft explicitly reporting
those limitations. It never grants release permission. Existing records are
preserved. Output consists of candidate.js, review.json and optional draft
SVGs. Draft diagrams are not automatically attached to reader routes.

## 4. Review and preflight

Independently review every source mapping, derivation, language, historical
mark, and draft figure. On a dedicated authoring branch, deliberately apply
the exact reviewed candidate.js to the existing overlay, and integrate only
reviewed figures through the established figure workflow. Then:

    python development/g12/socrates_convergence.py preflight --candidate /tmp/socrates-candidate12 --base origin/main --report /tmp/socrates-batch12-preflight.json

The wrapper checks that the applied overlay matches the candidate and
forwards the route IDs to PROMETHEUS. A local pass is not permission to
release. All existing required hosted HYPERDRIVE checks and exact-commit
publication rules remain unchanged. The Grade 12 math inventory adds the
combined component/integration unit suite; no existing command is removed.

## 5. Acceptance and benchmark

The 31 existing component tests and three combined interface tests passed
together locally (34 total). The integration fixtures use synthetic canonical
rows, a fixture serializer, exact claims and generated figure drafts. They
do not establish actual textbook coverage, production browser behavior or
hosted gate success. Run the actual repository planning and schema checks,
review and author a real Chapter 9 exercise pilot, run mandatory hosted
validation and benchmark the full path before wider adoption.

Record preparation, cache hits, agent authoring, review, assembly,
preflight, hosted CI attempts and production verification separately. Compare
like-for-like question complexity and number of agents with the previous
SOCRATES process; keep all human-review and quality constraints constant.
The initial benchmark is evidence gathering, not a promised speedup.
