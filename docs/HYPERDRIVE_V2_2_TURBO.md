# HYPERDRIVE V2.2 TURBO — isolated benchmark candidate

## Scope
- Full browser capacity increases from six to ten. Existing targeted caps (two browser lanes, and one Pages-only SOCRATES lane) remain unchanged.
- Compare longest-first and constrained-WebKit-first assignments, including up to three real WebKit lanes in full audits. Extra capacity requires at least 45 seconds estimated wall-time savings and no more than 25% incremental estimated browser runner-seconds relative to the economical <=6-lane plan. Compatible complete timing histories use a bounded median/upper estimate.
- Full Grade 12 audits use four independently staged lanes: mathematics/exam/auth/Fusion/INFINITY including the canonical stage task, two student regression partitions, and SOCRATES preflight. The student partitions use pinned measured task durations from successful production run 48456497353 (383.9 and 380.6 estimated test seconds, excluding setup). Every added Grade 12 lane must provide valid independent stage preparation evidence. The selected task registry, exact-once assignment, plan hash, candidate SHA, mandatory job results, and publication gates remain authoritative.
- Maximum normal parallel lane count is 16 (10 browser, 4 Grade 12, core and security). Android validation, when applicable, remains separately required. No paid infrastructure or curriculum changes.

## Evidence and benchmark conditions
- Pre-merge run 48448483518: 21m43s planner-to-gate log interval; slowest browser lane 20m57s, student lane 19m38s.
- Successful production run 48456497353: browser lane 0 about 14m07s, Grade 12 student lane about 13m41s, primary Grade 12 lane about 12m30s. SOCRATES preflight alone 388s. Runner variability limits the conclusions of a single run.
- Connector-side simulation using the pinned V2.1 browser timing table predicted 989 seconds (six lanes) versus 626 seconds (ten lanes), 36.7% lower estimated browser wall time; predicted browser runner-seconds 5494 versus 5939 (+8.1%). This is a simulated schedule, not hosted execution or proof of an end-to-end speedup.
- Connector-side JavaScript syntax and partition checks passed; actual repository planner test suite, full regression and hosted benchmark are pending. Do not merge solely on estimates. Compare successful hosted wall time, task inventory and runner-seconds against the historical runs before accepting. Preserve all mathematical, browser, security and production assertions. Caching and in-runner concurrency remain separate future experiments.
