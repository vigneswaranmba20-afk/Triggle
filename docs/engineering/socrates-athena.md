# ATHENA V1 — independent exact mathematical claims

ATHENA is an author-side checker for a deliberately bounded, univariate
rational polynomial subset. It does not trust the proposed answer: it
recomputes polynomial coefficients, derivatives, integrals, point values and
complete rational factorizations using Python Fraction arithmetic.

## Author workflow

    python development/g12/test_socrates_athena.py
    python development/g12/socrates_athena.py /tmp/claims.json

Supply a JSON array of independently transcribed claims with unique IDs.
Example from Chapter 9, Example 9.5:

    [
      {"id":"9.5-primitive","kind":"antiderivative",
       "integrand":"3*x**2-4*x+5","primitive":"x**3-2*x**2+5*x"},
      {"id":"9.5-integral","kind":"definite_integral",
       "integrand":"3*x**2-4*x+5","lower":"0","upper":"3","expected":"24"}
    ]

Supported claim kinds and fields (in addition to id and kind):
- identity: lhs, rhs (includes exact rational arithmetic)
- derivative: expression, expected
- antiderivative: integrand, primitive
- definite_integral: integrand, lower, upper, expected
- value: expression, at, expected
- roots: expression (polynomial equal to zero), roots (all rational roots,
  with multiplicities; proves complete factorization, not just substitution)

Expression strings use x, bounded integers, rational division by nonzero
constants, explicit multiplication, addition, subtraction, and nonnegative
integer powers with **. No eval, arbitrary functions or model calls. The
checker bounds AST size, coefficient sizes and polynomial degree. The output
distinguishes verified, failed and review_required; failures or unsupported
claims return nonzero. Do not interpret a verified claim as verification of
the whole question. Roots not representable as rational factors need a
separate method. The checker does not support general functions, radicals,
transcendentals, improper integrals, inequalities, matrices or proof prose.

## Integration and trust

The tool checks submitted structured claims only. It does not extract LaTeX
from LOGOS, bind claims to canonical route hashes or guarantee that every
displayed formula, natural-language instruction, assumption or answer is
represented. Independent source-to-claim mapping and complete coverage
review remain necessary. Future orchestration should require independently
authored claim manifests with exact source/overlay bindings and explicit
uncovered-case reports. Existing Chapter 9 source-bound SymPy checks, Tamil
editorial review, PROMETHEUS/preflight and all hosted HYPERDRIVE release gates
remain authoritative and unchanged. No automatic approval or production
change is introduced.

## Local evidence

Seven unit tests passed. Four independently computed claims from the
known Example 9.5 (primitive, upper endpoint, lower endpoint and definite
integral) passed; all four deliberately incorrect variants failed. CLI
exit codes were 0 for valid claims and 1 for a fixture containing an
incorrect answer and unsupported expression. A local loop of 1000 repeated
fixture claims took 0.086171 seconds, excluding authoring, mapping, browser
testing and release. This is not a whole-curriculum accuracy or speed
benchmark. All 2025 textbook variants and actual repository integration
remain unverified by ATHENA V1.
