# HYPERDRIVE independent validation — 15 December 2026

## Scope and decision boundary

The owner requested completion of HYPERDRIVE validation. This audit starts from
`57056d370fa3f28698d5dec01a6dea6476f042d3` (AURORA COMPACT, PR #685), preserves the
student application and tests, and fixes reproduced defects before considering
selective execution. The rollout variable remains externally controlled and its
default stays `shadow`. No required status, branch rule or deployment control is
removed by this change.

The original owner brief permits synthetic or replayed diffs, failure injection,
and a complete hosted validation of a CI-infrastructure candidate. Policy replays,
actual hosted task evidence and measured timing must be reported separately.
This source report records audit findings and reproduction commands; the current
PR and its exact-commit Actions results determine the candidate's release status.

## Hosted evidence independently checked before this patch

| Evidence | Run | Verified result |
| --- | --- | --- |
| AURORA Folio PR #684 | [49476619408](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49476619408) | Shadow; 21 lanes, 418 passing tasks; Fortress proposed all 418 |
| AURORA COMPACT first PR #685 revision | [49490249852](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49490249852) | `test_set_language_journey.cjs` failed; V2 included it; quality gate failed and publication was skipped |
| Corrected PR #685 revision | [49494024817](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49494024817) | New commit, attempt 1; 21 lanes and 418 passing tasks |
| Merged production candidate | [49496717383](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49496717383) | Shadow; all 418 tasks reran and passed |
| Cloudflare publication | [49499650720](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49499650720) | Same main commit; successful publication and live checks |

Eight downloaded ZIP artifacts were matched to GitHub's SHA-256 digests. The
three successful histories were checked independently against their plans for
run/attempt/commit/tree identity, plan hashes, exact lane/task assignments,
successful outcomes, Grade 12 producer/consumer fingerprints, and hosted job
conclusions. The failed core artifact retained its actual failure.

The tested PR merge tree and final main tree are identical:
`d84516bd701c729135aa960671793a4f457f2471`. Main proposed reusing 413 PR results
while executing five mandatory checks fresh, but in Shadow Mode it independently
reran all 418. All 413 proposed reusable task results agreed. This is real reuse
comparison evidence, not permission to reuse old results after changing CI code.

Both AURORA PRs were Fortress changes with no proposed exclusions. They do not
by themselves prove chapter-specific or shared-CSS selection. The representative
validation script and failure-injection tests therefore remain necessary.

## Reproduced defects and fixes

### 1. Documentation can be executable test input

The previous Markdown rule selected Express without proving independence. Four
child-process corruption probes kept the checkout unchanged, verified the original
test passed, then changed only the document bytes seen by the test and observed an
assertion failure. The old selection omitted each consumer:

| Changed input | Necessary consumer |
| --- | --- |
| `docs/G9_CH1_2025_SOURCE_GAP_REGISTER.md` | `test_g9_textbook_activities.cjs` |
| `AGENTS.md` | `test_chatgpt_math_g10.cjs` |
| Grade 9 Exercise 2.1 source-audit Markdown | `ex2-1-source-audit-math.cjs` |
| `docs/audit/WEEKEND_AF09_FIX_LOG.md` | `test_af09_ch6_fixes.cjs` |

Operational, curricular and unknown documents now use Fortress. Only a short,
explicitly reviewed list of engineering prose can use Express, with a further
registered-source consumer check.

### 2. Cross-chapter consumers and shared rendering

The compact Grade 9 test reads both Sets and Real Numbers; its original ownership
omitted it from Real Numbers edits. Additional edges involve shared renderer/CSS,
Android startup, teacher-loader inputs, and Grade 10 GP media metadata.

An independent literal-reference sweep found 909 input/consumer edges across 382
files: 78 were omitted by the original graph, and zero by the corrected graph.
The new source-consumer layer only **adds** tests. Absence of a literal reference
never grants permission to exclude a test or classify an unknown path as safe.
Manually reviewed domains remain authoritative for dynamic and transitive use.
Shared rendering, shell and stylesheet changes retain all affected chapters.

### 3. A familiar test filename is not an audit

Broad naming rules previously marked a newly registered `test_g9_*` command as
audited without reviewing it. The reviewed task ledger now binds each exact
command, group, engines, registry ownership/inputs, expanded npm definitions, and
the SHA-256 of test bodies and local test helpers. New or changed definitions
require a fresh dependency review; otherwise classification falls back to the
full inventory and evidence reuse is prohibited. Lesson-input edits do not
invalidate unchanged test-body audits. CI never automatically regenerates the
reviewed ledger.

### 4. Passing aggregate status cannot replace execution evidence

The former reuse verifier accepted fixtures containing only successful planner
and quality jobs. It also accepted missing/failed Grade 12 preparation metadata.
Reuse now requires a successful named Actions job for every planned lane, bound
to the same run, current attempt and PR head. The PR head and tested merge SHA
are deliberately distinguished.

The Grade 12 producer must have valid manifest/source fingerprints and file count;
every shared-stage consumer must prove successful preparation against that same
producer. Missing, skipped, stale, duplicate or inconsistent evidence rejects
reuse. A local-build fallback cannot masquerade as consumption of the shared
artifact. Actual complete PR #685 evidence still passes the stricter verifier
when evaluated with its recorded matching policy fingerprint.

### 5. Failures cannot disappear behind older green runs

Reuse discovery selects the newest relevant same-head execution and requires
its current attempt to be complete and successful. It cannot search past a newer
failed, cancelled or unfinished execution to download older green evidence.
Negative tests cover identity errors and attempts as well as job conclusions.

### 6. Shadow evidence survives failures

Successful history files previously contained only successful runs. The quality
job now writes and uploads a separate diagnostic shadow record **before** strict
verification, including failed and incomplete attempts. It records actual failed
tasks, would-be omitted failures, missing results, invalid evidence and required
job outcomes. Incomplete or untrusted evidence cannot become a clean comparison.
The report itself never authorizes release or reuse.

### 7. Superseded Grade 12 jobs must release their runners

During PR #686 validation, the superseded run
[49530091647](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49530091647)
kept eight Grade 12 jobs running after concurrency cancellation while the newer
run [49530596549](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49530596549)
was queued. The Grade 12 job used `always()` with successful planning/staging
guards, so its condition remained true after cancellation. GitHub documents this
behavior in its [workflow cancellation reference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-cancellation).

The job now uses `!cancelled()` and keeps every existing planning, selection and
shared-stage prerequisite. A truth-table test evaluates the actual workflow
condition: canceled runs stop, optional skipped staging remains valid, and failed
planning or required staging still prevents execution. The quality job retains
its `always()` diagnostic behavior. This changes future runs; already-running
jobs retain their original workflow definition. The reviewed task ledger is
unchanged, while the changed workflow intentionally receives a new toolchain
fingerprint and fresh hosted validation.

### 8. A timed-out dependency installer must stop before retry

In run [49531798489](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49531798489),
WebKit job [152499872370](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/49531798489/job/152499872370)
failed during setup, before its lane tests. The first dependency installation
reached its 240-second limit; the retry found the previous elevated `apt-get`
process still holding the package-manager lock. The forced global Ubuntu mirror
also took about 81 seconds to download a single 23.4 MB package.

The dependency phase now runs inside a privileged, bounded process group, with
a supervisor that remains alive through termination until descendant cleanup is
complete. Browser archives and launch probes still run as the normal runner user.
The shared 480-second setup budget, pinned CLIs, dependency lists, required engines
and launch assertions remain intact. A real process-tree regression checks that a
termination-resistant descendant cannot survive into the next attempt. No lock
file is deleted and no unrelated process is killed.

The unconditional Ubuntu mirror rewrite is removed. The runner's maintained
[cloud mirror and fallback ordering](https://github.com/actions/runner-images/blob/main/images/ubuntu/scripts/build/configure-apt-sources.sh)
is retained. The privilege split follows the pinned
[Playwright dependency installer](https://github.com/microsoft/playwright/blob/v1.56.1/packages/playwright-core/src/server/registry/dependencies.ts).
This setup failure is retained as failed evidence and requires a new complete
hosted candidate validation; it is not converted into a passing result.

## Reproduction and required candidate checks

```bash
node --test site/tools/ci/hyperdrive.test.cjs \
  site/tools/ci/hyperdrive-v2.test.cjs \
  site/tools/ci/turbo-technology.test.cjs \
  site/tools/ci/*-safety.test.cjs \
  site/tools/ci/shadow-audit.test.cjs

node site/tools/ci/validation-scenarios.cjs \
  --output /tmp/hyperdrive-validation-scenarios.json
```

The hosted plan job executes the focused safety checks and representative
scenarios. The infrastructure change still receives the complete applicable
hosted suite under Shadow Mode, followed by the unchanged required quality gate.
The repository has 420 registered tasks; ordinary web runs execute 418 because
TRACE rendering is inapplicable without factory inputs and the standalone
SOCRATES alias is covered by the complete preflight shards. Planner/gate safety
tests run separately before these lanes.

CI-engine and primary-workflow changes additionally execute TRACE rendering, so
this infrastructure candidate runs 419 tasks: every registered execution except
the superseded standalone SOCRATES alias. On a complete Shadow Mode run, the
quality job strictly corroborates all 102 representative selections against that
exact candidate's full passing history and saves a separate coverage artifact.
This proves task-set coverage on the candidate; it does not claim the hypothetical
scenario edits themselves were applied or executed.

After the exact candidate passes, inspect the full evidence and scenario report
before signing off activation. Source/registry fingerprints intentionally prevent
old-policy evidence from validating this new policy. Production publication must
still be verified separately for GitHub Pages and Cloudflare.

## Performance and rollback

Previous warm-cache and selective timing tables are projections, not measured
results for this corrected graph. The new conservative dependencies may select
more tests than those tables. Use the current report's task counts and actual
hosted job/setup/queue timings; do not promise a fixed deployment duration.

`HYPERDRIVE_V2_MODE=shadow` (or removing it) restores the default rollout mode.
`HYPERDRIVE_FORCE_FULL=true` overrides selection and reuse. A manual web/Android
audit remains full. Required status names, branch protection, serialized
production deployment, main-head rechecks, and fresh release/security checks
remain intact. No recurring job, paid service, or student-content change is added.
