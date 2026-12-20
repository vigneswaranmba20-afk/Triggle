# Chapter 2 Calm reference layout

Owner direction: 20 December 2026. Start with Chapter 2; use Calm as the
standard reference layout, keep exploration optional, and remove all generated
Chapter 2 videos from the student chapter. Chapters 3–6 are a later presentation
batch.

## Coverage and reading order

| Reference group | Pages | Presentation |
| --- | ---: | --- |
| Definitions | 10 | Existing meaning, precise definition, necessary symbols/conditions, and a small example |
| Formulas | 10 | Rule with its domain and exceptions, a small application, and optional further properties |
| Theorems/properties | 12 | Complete statement and qualifications, compact example, and optional proof |

All 32 entry routes have compact Previous/Next links above the title. These
follow the existing order within their category and retain the named bottom
links. The first and last entries have only the applicable neighbour. Indexes,
chapter links, language switching and browser history retain their existing
routes.

The Chapter 2 reference body uses a quiet, open layout with a consistent green
accent, readable type and native disclosures. Mathematical expressions retain
KaTeX, MathML and their authored TeX annotations. Reflow remains a presentation
operation; it does not change the equations or clip their overflow away.

Additional material starts closed. The theorem disclosure **Why it works**
offers **Short proof** and **Guided steps**, using the existing exam and detailed
proof arrays. Its open state and proof selection survive a language change.
This does not change exercise or worked-example modes.

## Content preservation

`library-ch2-data.js` is unchanged. Explicit presentation references in
`library-ch2.js` select whole bilingual blocks rather than inferring structure
from prose or translated headings. All 436 original top-level content blocks
are retained once. Existing nested explanations and diagrams are retained.

The conjugation formula page also reuses three existing definition blocks:
the conjugate definition, its coordinate explanation, and the real/imaginary
part explanation from the rectangular-form definition. These introduce the
symbols used by the visible recovery formulas without inventing new content.

The review specifically keeps these qualifications with their formulas:

- Nonzero divisors and inverse conditions.
- The square-root formula's non-real case, related sign choices, principal-root
  distinction, and separate real-axis cases.
- Undefined argument at zero, the principal interval, axis values and quadrant
  conditions.
- Integer whole-turn multiples in polar form.
- Positive integer root order, the separate zero case, and the condition on the
  zero sum of roots of unity.
- De Moivre's integer restrictions and its qualified rational-power statement.

The existing source references and pending teacher-review notices remain
visible. This arrangement reuses the authored source; it does not assert a new
PDF comparison, teacher approval or complete Tamil editorial certification.

## Optional Explore

The existing bilingual activities retain their original 15 placements:

| Activity ID | Activity | Route placements |
| --- | --- | ---: |
| 9 | Two square roots | 2 |
| 10 | Principal argument | 2 |
| 11 | Polar form and operations | 6 |
| 12 | De Moivre and powers | 2 |
| 13 | Roots of unity and general roots | 3 |

Each activity appears under a closed **Explore** disclosure and loads on demand.
The small `{id, routes}` registry in `discovery.py` is independent of media. Its
bindings were compared with the pinned original 09–13 manifest. The earlier
teacher-protected concept/lab routes are not reopened by this change.

## Video retirement

Both public and teacher release manifests explicitly disable the Chapter 2
video flags. The build no longer reads or extracts the 13 generated clips.
Cleanup removes the exact retired filenames from reused public and teacher
output directories. The renderer emits no video cards, players or video links.

Original media and upload archives remain in source for provenance; the public
reader contains none of them. Archived integrity validation remains available.
The existing product-wide visual lesson hold and teacher/access policies are
unchanged.

The Gold builder's existing generic player is preserved in its own source JS
and CSS helpers instead of being extracted from Chapter 2's renderer. Its
approved manifest remains empty, so current Chapters 3–6 emit no new media or
player assets. This removes the shared dependency without changing their
student pages.

## Verification record

Local verification covers the unchanged bilingual content/notation suite,
production partition, original-to-Calm DOM content parity, actual mobile
screenshots, navigation and disclosure interactions, lab arithmetic and
controls, responsive mathematical reflow, and video absence from both output
trees and former URLs. The Chapter 2 browser gate now enforces video absence
instead of playback while retaining the mathematical and interaction checks.

| Local check | Result |
| --- | --- |
| Clean production build | Passed, including the existing Gold and release gates |
| Authored content and numerical lab checks | Passed: 32 entries, 62 source-coverage rows, 3,380 numerical comparisons |
| Before/after DOM content comparison | Passed on all 64 route/language combinations; only the three explicit conjugation support blocks were added |
| Complete Chapter 2 browser suite | Passed: 752 layout states, both languages, 320/360/390/412/430/768/1280 px and 200% text |
| Navigation, proof and Explore controls | Passed, including keyboard operation, reduced motion and language switching |
| Diagram and notation checks | Passed, including label/stroke geometry and exact mathematical reflow |
| Video retirement | All 13 former files absent; staged public/teacher URLs return 404; zero video elements, links or media requests |
| Existing reader safeguards | Teacher/auth locks and Chapter 1 regression checks passed |

Reference-diagram audits open ordinary explanations while keeping Explore
closed. The separate activity tests open Explore and reveal its result. This
distinction preserves the prediction interaction and allows each visible
diagram state to be measured correctly; no SVG or mathematical assertion was
removed to accommodate the layout.

The repository's normal hosted quality and deployment gates remain required.
This record is implementation evidence, not a claim that a local build has
already reached the live site.
