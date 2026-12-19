# HYPERDRIVE Precision V3

The production decision is made by `hyperdrive.cjs` and `dependency-graph.cjs` in
`site/tools/ci`. The old `change-plan.cjs` tier API is not the active planner.
LEAN still owns the three risk levels. TURBO still schedules the selected IDs,
including verified stage preparation, Chromium and WebKit. No workflow,
permission, branch rule, production access flag, curriculum or release step changes.

## Audit and scope

[The original planner log](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/50499253395/job/155818707021)
showed two unmapped paths and a blanket review-test rule. The old test lookup
also missed indirect scripts. Full itself omitted both libraries' content and
browser checks. The new registry runs those four existing suites, using the
split public tree for library tests. The teacher tree and QA reader alone
cannot exercise the student hub. Browser tests serve the staged release root
on loopback so absolute review redirects work. Chrome starts H.264 playback
on the actual English cards. Its version enters the toolchain fingerprint
and is checked on the executing lane. Layout tests use pinned Chromium.
[Chromium 141](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/50501460688/job/155826055678)
and [hosted Chrome](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/50502212004/job/155828471321)
reported a zero-height KaTeX span at the center of Detailed Mode. The test
checks seven points in 4px increments, requires at least five clear points
including both sides, and clicks nearest the center. Only zero-height KaTeX
spans can be skipped. Actual obstructions fail. Each click must select the intended
mode and reveal its panel. The browser suite checks hashes,
on-demand controls, Tamil isolation, mobile layouts and diagram geometry.

| Proven input | Required consumers in addition to smoke |
| --- | --- |
| Library hub label pair or allowlisted glyph | Public library content and browser, staged build, auth, home, offline and local Cloudflare |
| Chapter 2 tile destination, practice count plumbing or guarded test expectation | Above plus Firestore, both INFINITY engines, models, bank, reader and Fusion |
| Addition of a registered EUREKA package or additive approved asset binding | Stage allowlist and SHA-256, hold guard, corresponding library page, mobile and playback |
| Library reference literals (637408) | Chapter math, source audit, bilingual KaTeX and diagrams, related example batch, chapter SOCRATES and public library |
| Exam Mode step labels, working or marks (223995) | Chapter proofs, marking assertions, exam evidence, review gate and auth, reader, practice and scoped preflight |
| Shared engine, unproved test edit, approval ledger, release policy, workflow, unknown file or missing proof | Full |

`precision.cjs` follows feature edges to domains and named tasks, then the
existing graph unions the result with literal consumers. The review harness
loads both the live reader and review tests. Their versions, shell-launched
tests and imported matrix checks enter source fingerprints. Chapter-specific
modules are bounded by chapter, exercise and extension. Python syntax is
compared without executing either revision. A scoped Python edit must preserve
the surrounding tree, except for the existing independently verified textbook
formatting path. Chapters 1–12 retain the owning proofs, matching example
batch, reader, audit, stage, auth and preflight. Unrecognised executable edits
under reader or practice folders no longer inherit a directory exemption.

The reviewed multi-statement Python navigation test expansion is pinned at
both ends. The review selector proof preserves the chapter entry and final
practice readiness check byte for byte. Any additional cookie, assertion,
login, timeout, database or harness edit forces Full. New video filenames,
changes to release extraction or hashes, and structural book or exam changes
also need Full. A proposed scope cannot approve a new route, video or lesson.
The release gate and tests must still accept it.

## Shadow evidence and activation

[Shadow implementation](https://github.com/vigneswaranmba20-afk/Triggle/commit/147f6b3f42001552ba04a36fd214bf8fe1930734)
ran locally before activation. All 79 tests and 94 scenario/event checks
passed. The replay uses actual Git revisions and a simulated eligible
publication baseline. The original PR head and squash commit have identical
trees. The independent checklist in `precision-safety.test.cjs` names
mandatory IDs without deriving expectations from the graph. It also injects
missing consumers, hidden code, weakened assertions, invalid modes, missing
proofs and tampered scopes. The original registered tasks were independently
checked against the 301 passing task lines in [run 50499253395](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/50499253395).
All 18 retained original tasks passed there. The two added Chapter 2 tests
passed separately on the local replay. The new route assertion also failed
against the pre-correction stage as expected. There were zero missing mandatory
consumers in the audited cases. This is selection evidence only. Neither the
replay nor local results authorize reuse or publication.

| PR diff, no timing history | Shadow Full tasks / lanes | Proposed tasks / lanes | Decision |
| --- | ---: | ---: | --- |
| [719](https://github.com/vigneswaranmba20-afk/Triggle/pull/719) navigation | 305 / 21 | 20 / 6 | Targeted, 20 of 20 mandatory |
| [714 spacing commit](https://github.com/vigneswaranmba20-afk/Triggle/commit/3a5162ea184eac0a62b1fa18cb6fef01f67987da) | 305 / 21 | 38 / 7 | Reader and library rendering |
| [716](https://github.com/vigneswaranmba20-afk/Triggle/pull/716) video package plus review gate | 305 / 21 | 305 / 21 | Full |
| [718](https://github.com/vigneswaranmba20-afk/Triggle/pull/718) exam overlay plus build and approvals | 305 / 21 | 305 / 21 | Full |

Full uses twelve shards instead of the single scoped preflight, hence 305
of 306 registered tasks. Lane counts can change with accepted timing history.
The new CI implementation itself requires Full. The #719 push projection
without reusable evidence adds Pages for 21 tasks in seven lanes.

| #719 | Tasks | Lanes | Runner minutes | Wall time |
| --- | ---: | ---: | ---: | ---: |
| Hosted original, measured | 301 / 302 | 20 | 143.22 | 14m33s |
| V3 replay, measured selection and projected time | 20 / 306 | 6 | 18.55 | 9m56s |

The original spans 22 successful job logs, including planner and gate.
Summed first-to-last log timestamps measure runner activity, excluding
unlogged setup and billing rounding. Wall time spans planner through gate.
For the projection, 18 retained task durations sum to 435.6 seconds. New
content and browser allowances are 1 and 270 seconds. Subtracting task
times from the corresponding original jobs gives overheads in seconds of
26.0 planner, 13.8 gate, 39.7 core, 43.2 security, 44.5 stage, 92.3 WebKit,
56.5 primary and 90.6 student. Projected critical path is planner, stage
(3.5 seconds plus overhead), student (270 + 93.9 + 2.8 + 31.7 + 18.9
seconds plus overhead) and gate. This assumes available runners, no queue,
and comparable setup. No hosted V3 navigation speedup has been measured.

## Reproduction and rollback

Run from a full Git checkout with Node and Python 3.

```sh
node --test site/tools/ci/*.test.cjs
node site/tools/ci/validation-scenarios.cjs --output ../precision-report.json
python3 development/g12/socrates_preflight.py --syntax-only
```

The historical rows record Full and proposed counts for both events.
The test suite explicitly runs both modes. To observe the proposal with
Full authoritative, export `HYPERDRIVE_PRECISION_MODE=shadow` to all planner
and verifier processes. Only `enforce` enables reduced Precision execution.
For immediate hosted rollback set the existing repository variable
`HYPERDRIVE_FORCE_FULL=true`. This also disables reuse.

Main can reuse a successful PR only for the same Git tree, graph, registry,
test and toolchain versions, trusted run and attempt, passing lane evidence
and matching verification inputs, including difficulty IDs and SOCRATES
scope. Pages and mandatory release checks stay fresh. A missing trusted
baseline prevents scoped planning. The existing Triggle gate, Pages source
verification, Cloudflare acceptance and live verification remain authoritative.
