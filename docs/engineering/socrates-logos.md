# LOGOS V1 — one mathematical foundation, two languages

LOGOS is an author-side compiler, not an automated theorem prover, solver or
translation service. Authors supply one derivation and two localized prose
templates; the compiler places the same shared formula strings and mark-bearing
stages into the existing SOCRATES overlay format. No reader changes are needed.

## Workflow

From repository root:

    python development/g12/test_socrates_logos.py
    python development/g12/socrates_logos.py fingerprints --chapter 9 > /tmp/logos-sources.json

The fingerprint command hashes each exact canonical question-bank row, including
the existing answer and provenance fields. It is not a mathematical proof.
Use the current fingerprint for each route in the skeleton file.

Example skeletons.json (illustrative route; replace SOURCE_HASH using the actual
fingerprints command and write the real independently reviewed derivation):

    {
      "g12-ch9-example-9.5": {
        "source_sha256": "SOURCE_HASH",
        "formulas": {
          "primitive": "x^3-2x^2+5x",
          "evaluation": "\\left[x^3-2x^2+5x\\right]_0^3=24",
          "final": "24"
        },
        "plan_refs": ["primitive"],
        "check_refs": ["final"],
        "steps": [
          {"id":"integrate","m":2,"math":["primitive"]},
          {"id":"evaluate","m":1,"math":["evaluation"]}
        ],
        "metadata": {"diagram":null}
      }
    }

Example translations.json:

    {
      "g12-ch9-example-9.5": {
        "en": {
          "plan":"Find the antiderivative {{math:primitive}}.",
          "check":"The evaluated result is {{math:final}}.",
          "titles":{"integrate":"Integrate each term","evaluate":"Apply the limits"}
        },
        "ta": {
          "plan":"எதிர்வகைக்கெழு {{math:primitive}} காண்க.",
          "check":"மதிப்பு {{math:final}}.",
          "titles":{"integrate":"ஒவ்வொரு உறுப்பையும் தொகையிடுக","evaluate":"எல்லைகளைப் பிரதியிடுக"}
        }
      }
    }

Compile to a new output file outside the repository:

    python development/g12/socrates_logos.py compile --skeletons /tmp/skeletons.json --translations /tmp/translations.json --output /tmp/lane-01.json

Both languages must reference the exact same multiset of shared formulas
within each plan/check field, but may place them in a natural language-specific
order. The compiler preserves shared stage order and marks, rejects raw inline
delimiters in localization prose, malformed tokens, stale source fingerprints,
missing or extra route coverage, duplicate keys and unsupported stage or metadata
fields. Stage titles are plain text because the current reader renders them as
such. All displayed stage formulas come from one dictionary. Use the existing
canonical mark/figure/schema checks for authoritative metadata validation.

## Integration and limitations

The output is a route-to-overlay-record JSON fragment suitable for HYDRA's
existing assembly interface once both tools are accepted. Do not overwrite
previously published overlays. The compiler does not call any model, evaluate
mathematical equivalence, verify the natural-language prose, or independently
solve the problem. A mistranslated sentence or wrong shared formula may still
pass structural checks. Independent mathematical and Tamil editorial review,
existing preflight, canonical schema and mandatory HYPERDRIVE gates remain
necessary. No automatic agent integration, renderer, content or CI-policy
changes are included.

Six synthetic unit tests and one CLI fixture smoke test passed locally. The
CLI used a stub canonical bank with an illustrative integration problem, not
the actual full repository. Run real-bank schema checks and a comparable
bilingual authoring benchmark before claiming time savings. This phase is
opt-in, and no production performance improvement is claimed.
