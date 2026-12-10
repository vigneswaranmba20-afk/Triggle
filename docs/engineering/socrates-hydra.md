# HYDRA V1 — balanced SOCRATES authoring assignments

HYDRA plans independent question workloads and assembles reviewed fragments.
It does not launch AI agents, solve questions, approve solutions, merge branches,
or deploy. Use an existing supported parallel-agent environment to execute the
assignments; no new paid services are required by this tool.

## Author workflow

From a stable repository checkout, with the existing Grade 12 dependencies:

```sh
python development/g12/test_socrates_hydra.py
python development/g12/socrates_hydra.py plan --chapter 9 --kind exercises --workers 4 > /tmp/hydra-plan.json
```

Use --exercise 9.1 to target one exercise, or --kind examples for worked
examples. The planner selects only unprocessed canonical routes, excludes the
dedicated pilot, groups recognized numeric-question subparts together, and
allocates the highest estimated workload groups first to the least-loaded lane.
Weights are heuristic ordinal units based on question type, figure requirements,
historical marks evidence and prompt length, not measured execution times.
Workers may be configured from 1 to 8. Begin with four and benchmark.

Give each agent its own lane IDs, textbook source packet (MNEMOSYNE when
available), shared mathematical and bilingual authoring rules, and a distinct
output filename such as /tmp/hydra-fragments/lane-01.json. Each file must
contain a JSON object mapping exactly its assigned canonical IDs to complete
SOCRATES overlay records. Agents must not edit the shared overlay, renderer,
or one another's fragments. Figure creation and review remain separate,
coordinated work; the planner does not generate or validate SVG assets.

After every assigned lane returns its independently reviewed fragment:

```sh
python development/g12/socrates_hydra.py assemble --plan /tmp/hydra-plan.json --fragments /tmp/hydra-fragments --output /tmp/hydra-candidate.js
```

Assembly recomputes the plan from the current canonical rows and overlay,
rejects stale plans, missing or extra lane files, duplicate JSON keys, missing
or unexpected routes, empty records and overwrite attempts. It uses the
existing Node SOCRATES schema/serializer to validate the combined candidate.
The output is a new file outside the checkout, never the live data file.
Review the candidate before deliberately incorporating it into an authoring
branch. Keep the checkout stable; source assets outside the indexed canonical
rows are not fingerprinted by the plan.

Use PROMETHEUS (once available) or the existing scoped preflight and retain
all mandatory hosted HYPERDRIVE checks. A successful assembly is not evidence
of mathematical correctness, translation quality or permission to publish.
Express eligibility, including its existing maximum change count and complete
exercise-group requirements, remains unchanged.

## Evidence and rollout

Five synthetic unit tests passed. A twelve-route fixture with four lanes
produced 48 serial workload units and a peak of 14 lane units (3.429 idealized
ratio), with every route assigned exactly once. The Node subprocess smoke test
verified serialization and rejection with a minimal fixture schema, not the
real repository schema. Run real checkout scheduling, schema validation,
a controlled parallel authoring experiment and full hosted validation before
accepting any speed claim. Measure agent startup, context and tool usage,
authoring and review time, retries, token consumption, and resulting quality.
No live content, CI rules, existing author workflow or deployment changes.
