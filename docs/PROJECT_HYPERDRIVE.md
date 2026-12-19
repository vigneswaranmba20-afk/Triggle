# Hyperdrive CI rollout

> Historical rollout notes: the V2.0 architecture below predates HYPERDRIVE LEAN, introduced by [PR #704](https://github.com/vigneswaranmba20-afk/Triggle/pull/704).

> **HYPERDRIVE V2.0 (Intelligent Dependency-Aware CI/CD Optimisation):** See [`docs/hyperdrive/v2/README.md`](./hyperdrive/v2/README.md) for the V2.0 architecture audit, 420-task test inventory, dependency coverage matrix, cryptographic evidence-reuse design, 20-scenario failure-injection ledger, before/after benchmarks, and shadow-mode rollout instructions (`HYPERDRIVE_V2_MODE` defaults to `shadow`).

The **Triggle quality gate** remains the required GitHub Actions check. It verifies the candidate revision, an immutable plan, every expected job conclusion, and test-by-test evidence for the current run attempt. A missing plan, unexpected skip or failed check blocks publishing. The Android build is explicitly inapplicable to ordinary web runs. Android release audits invoke the existing Android workflow and preserve signing, package inspection and artifact checksums.

## Targeted execution

The workflow records an Express, Precision, Fortress or Release projection. The first targeted scope is a pull request or main push whose only change since a trusted published base is to existing Grade 12 difficulty labels in `development/g12/edition2025/difficulty.json`. The file must use its existing two-space JSON format and keep its question IDs and review entries. Labels must be `easy`, `medium` or `hard`. The quality gate independently recomputes the Git diff and checks the changed label IDs before accepting targeted evidence.

The targeted plan keeps every Grade 12 preview check, including the whole-bank source and cross-bank difficulty audit in the INFINITY content test. It also runs shared, site-wide smoke and Firestore checks, the staged Pages browser test, and Grade 12 INFINITY in WebKit. The assignment's remaining projections, including Grade 12 reader styles, continue to run the full applicable inventory. Media, shared dependencies and unproven scopes use Fortress. The TRACE video factory demo runs for factory changes and manual or unknown diffs. There is no result reuse across revisions or run attempts.

Set the repository Actions variable `HYPERDRIVE_FORCE_FULL` to `true` to restore full execution for new runs. Manual audits always run the full applicable inventory.

The PR plan checks GitHub's actual candidate merge and resolves its merge base. The base must have a verified main publication for a narrowed projection. A push compares against a successful, applicable main revision with verified Pages and Cloudflare publication. A force push, unavailable history or unsupported diff falls back to the full inventory. Change entries include both sides of renames and the file modes. Unknown paths and mode changes receive full coverage.

The registry derives the complete Chromium, WebKit and unit commands from `package.json`. It also inventories staged browser/offline checks, Firestore, and the Grade 12 math, exam, build, authentication, reader, offline and INFINITY domains. WebKit command variants have distinct IDs. The browser matrix uses bounded longest-processing-time scheduling with up to four runners and at most two WebKit lanes. Only performance data from successful main publication runs is eligible as history. Missing or invalid timing data uses the checked-in timings from published main run 47590511273 and conservative defaults for new tests.

## Manual audit and reproduction

Dispatch **Triggle risk-based quality** from Actions with **web** for a complete web audit, or **android** for the same web audit plus the existing Android build and WebView package acceptance. Both audits use the chosen ref and neither publishes to Pages or Cloudflare. Download the Android inspection and checksum artifacts and confirm the signing status before using the release AAB. Physical-device and Play Console release sign-off follow the existing Android release process.

```bash
gh workflow run smart-ci.yml --ref main -f audit=web
gh workflow run smart-ci.yml --ref main -f audit=android
node --test site/tools/ci/hyperdrive.test.cjs
node site/tools/ci/hyperdrive.cjs plan /tmp/hyperdrive-plan.json web
node site/tools/ci/hyperdrive.cjs run /tmp/hyperdrive-plan.json browser-0 /tmp/browser-0.json
```

The plan lists each lane's setup class. Install the same engines and pinned tool versions shown in `smart-ci.yml`. Each parallel local lane needs its own output directory and sufficient browser resources. Use **Re-run all jobs** for a hosted retry so the plan, evidence and release artifact share the new attempt. The existing browser shard command also remains available for manual reproduction.

## Publication and rollback

A successful push gate can publish the exact tested Pages tree. The release workflow verifies its target, revision and file hashes and checks the current main ref immediately before publishing within the serialized Pages workflow. The static Pages artifact contains only the Class 12 redirect and cleanup worker for the reader. Cloudflare consumes that same validated artifact, builds its distinct authenticated target with the versioned Grade 12 access policy and worker, and runs its existing live checks. PR artifacts cannot initiate production publication.

If the new workflow must be reverted, revert the Hyperdrive change as a unit through a PR so the Pages producer, verifier and Cloudflare consumer change together. Keep the existing required check in the ruleset. Require full validation of the revert and confirm both production workflows against its source SHA. There is no scheduled audit. If the repository approves the cost of recurring audits, use a scheduled full web plan with the same required jobs and keep publication restricted to a successful main push.
