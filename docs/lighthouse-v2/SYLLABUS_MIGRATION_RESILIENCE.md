# Project Lighthouse V2.1 — Syllabus Migration Resilience Architecture (Mission 4)

## 1. Design Principle: Decouple Mathematical Solutions from Textbook Edition Numbering

Tamil Nadu State Board (Samacheer Kalvi) textbook revisions periodically renumber exercises, reorder chapters, split long exercises, retire outdated problems, or add new questions. Coupling URLs directly to duplicated solution files would cause maintenance drift, mathematical divergence, and broken SEO signals.

Lighthouse V2.1 enforces a **two-layer versioned architecture**:

1. **Immutable Canonical Solution Store (`site/data/*`, keyed by `item.id`):**
   - Every worked problem has one canonical record ID (e.g., `c10-1-1-1-q1`, `g9-ch5-ex5.2-q3`) with its verified English/Tamil prompts, structured KaTeX steps, diagrams, `dataTable`, MCQ choices, and final answers.
   - **Rule:** Mathematical solutions are **never duplicated** across syllabus editions.
2. **Versioned Syllabus Manifest (`docs/lighthouse-v2/staging/curriculum-manifest-tn2025-v1.json`):**
   - Binds a specific prescribed textbook edition (`syllabusVersion: "TN-2025-G9G10-v1"`) to ordered chapters, exercise numbers, public EN/TA routes, and ordered arrays of `solutionIds[]`.
   - Future editions (e.g., `TN-2027-G9G10-v2`) introduce a new manifest referencing the same `solutionIds[]` for unchanged problems and adding new `solutionIds` only for newly introduced problems.

---

## 2. Strict Educational-Equivalence Redirect Policy

**Mandatory Policy:** An old exercise URL MUST **NEVER** automatically `301` redirect to a new exercise URL merely because the textbook renumbered or reorganized an exercise.

The migration planner (`tools/lighthouse-v2/syllabus_migration.cjs`) enforces four deterministic outcomes for every legacy EN/TA URL:

| Migration Scenario | Automated Decision | HTTP Status | Target URL | Policy Rationale |
|---|---|---|---|---|
| Same URL & identical `solutionIds` | `UNCHANGED_CONTINUITY` | `200` | Self | Full SEO & bookmark continuity |
| Same URL, modified `solutionIds` | `IN_PLACE_SYLLABUS_UPDATE_REVIEW_REQUIRED` | `200` (flagged) | Self | Requires edition notice & teacher review rather than silent drift |
| Removed/renumbered URL **WITH** signed teacher equivalence (`status: "verified"`, `reviewedBy`, overlap >= 80% or pedagogical ticket) | `VERIFIED_EQUIVALENT_REDIRECT` | `301` | Approved equivalent URL (matching lang) | Educational equivalence established & audited |
| Removed/renumbered/split/retired URL **WITHOUT** verified equivalence | `NO_AUTO_REDIRECT_HOLD` | `410 Gone` / Archived edition notice (`noindex`) | `null` (blocked) | Prevents sending students or search engines to mismatched exercises |

---

## 3. Verified Automated Test Proof (`tools/lighthouse-v2/test_syllabus_migration.cjs`)

A full simulation migrating all **129 exercise sections / 258 URLs / 1,611 solutions** from `TN-2025-G9G10-v1` to a simulated `TN-2027-G9G10-v2-sim` edition executed and passed all assertions:

- **Case A (Verified Renumbering — G10 Ex 1.1 → Ex 1.2 with reviewer sign-off):** `2` verified `301` redirects (EN & TA), `0` duplicated solutions.
- **Case B (Unverified Renumbering — G10 Ex 1.2 → Ex 1.3 with `status: "pending"`):** `2` automatic redirects **BLOCKED** (`NO_AUTO_REDIRECT_HOLD`, HTTP `410`).
- **Case C (Split Exercise — G9 Ex 1.1 → Ex 1.1a + Ex 1.1b):** `0` duplicated solutions across split halves, `2` automatic redirects **BLOCKED**.
- **Case D (Retired Exercise — G9 Ex 9.3 removed):** `2` automatic redirects **BLOCKED** (`410` archive hold; never redirected to homepage).
- **Case E (In-Place Question Update — G10 Ex 8.1 swaps 2 questions):** `1,599` unchanged solutions reused without duplication, `2` newly added solutions, `2` URLs flagged `IN_PLACE_SYLLABUS_UPDATE_REVIEW_REQUIRED`.
- **Totals Verified:** `reusedSolutions: 1,599`, `duplicatedSolutions: 0`, `verifiedRedirects: 2`, `blockedAutoRedirects: 6`, `unverifiedAutoRedirects: 0`.
