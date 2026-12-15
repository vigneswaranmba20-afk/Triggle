# Deliverable 7 — Security and Threat-Model Review

## 1. Security Scope & Trust Boundaries

HYPERDRIVE V2.0 operates inside `vigneswaranmba20-afk/Triggle`'s release pipeline, which guards:
- **Public static student site** (`https://samacheermaths.in` via GitHub Pages + Cloudflare Pages)
- **Authenticated Class 12 (+2) reader** (`development/g12/production.env` + Cloudflare Worker)
- **Teacher review portal & Firestore rules** (`teacher-review/firestore.rules`, private teacher review records)
- **Global disabled video feature-flag** (`test_video_coming_soon.cjs`)
- **Android Play release security & Ed25519 curriculum sync** (`tools/test_launchpad_android.cjs`, zero committed keystores)
- **GitHub Actions secrets & deployment credentials** (Pages deployment token, Cloudflare deploy token)

**Trust boundaries:**
- **Untrusted:** Fork pull requests, attacker-controlled commit messages/PR titles/labels, tampered or cross-run artifacts, stale cached state, modified test definitions.
- **Trusted:** GitHub-authenticated `GITHUB_SHA` / `GITHUB_RUN_ID` / `GITHUB_RUN_ATTEMPT`, Git object hashes (`treeSha`, blob SHAs), `Triggle quality gate` required check enforced by Ruleset `27342603`, repository Actions variables controlled solely by repo owners (`HYPERDRIVE_V2_MODE`, `HYPERDRIVE_FORCE_FULL`).

---

## 2. Adversarial Threat Matrix & Mitigations

| # | Threat / Attack Vector | Potential Impact | V2.0 Control & Implementation | Verified By |
| ---: | --- | --- | --- | --- |
| T1 | **Malicious Fork PR Spoofing Pre-Merge Evidence** | Attacker runs a doctored workflow in a fork to produce passing `history.json`, attempting to trigger `verified-reuse` after merge | `evidence-reuse.cjs` (`evaluateReuseCandidate`) and `github-history.cjs` (`discoverMergedPrRun`) require `headRepo === baseRepo`, `fork === false`, `workflowPath === '.github/workflows/smart-ci.yml'`, `event === 'pull_request'`, and exact `merge_commit_sha === candidateSha`. Fork PRs are unconditionally rejected. | `FI-16` (`hyperdrive-v2.test.cjs`) |
| T2 | **Tampering with `g12-stage` Shared Artifact (Supply-Chain Injection)** | Modified HTML/JS/auth script injected into tar archive or manifest between `g12-stage` producer and consuming G12 lanes | `g12-stage-manifest.py` binds `{sha, runId, attempt, planHash, sourceFingerprint}` + `manifestSha256` + SHA-256 of every file; rejects symlinks/hardlinks/path traversal/extra files; `Triggle quality gate` cross-verifies every consuming lane's `manifestSha256` & `sourceFingerprint` against `g12-stage`. | `FI-12`, `hyperdrive.test.cjs` test 37 |
| T3 | **Secret or Private Teacher-Data Leakage into `g12-stage` Artifact** | Accidental inclusion of private keys, deployment tokens, keystores, or Firestore teacher review records inside a downloadable CI artifact | `g12-stage-manifest.py` (`scan_for_secrets`) rejects forbidden filenames (`*.keystore`, `*.jks`, `*.p12`, `*.pem`, `*.key`, `.env*`, `g12-secrets*`, `firebase-adminsdk*`), scans every packed file for `BEGIN PRIVATE KEY`, `BEGIN RSA PRIVATE KEY`, `CLOUDFLARE_API_TOKEN=`, `G12_SESSION_SECRET=`, `G12_ACCESS_CODE=`, `ANDROID_KEYSTORE_BASE64`, `"private_key_id"`, rejects raw `site/data/class-12.js`, and scans `site/g12-preview/`, `site/data/`, `_worker.js` for `teacherReviewEvents`, `reviewerUid`, `teacherAccess`. Non-runtime `site/tools` and `site/video-factory` are pruned before packing. | `FI-10`, end-to-end real pack test |
| T4 | **Squash-Merge / Concurrent Main Commit Drift** | PR passed on base `A`, another commit `B` lands on `main`, squash merge produces tree `A+B` never tested together | `evaluateReuseCandidate` checks exact 40-hex Git `treeSha` of candidate commit vs `prPlan.candidateTreeSha`. Any single-byte difference anywhere in the repo rejects reuse and runs fresh tests. | `FI-17`, `FI-18` |
| T5 | **Stale or Replayed Historical Evidence** | Replaying an old passing PR run (>24 h) or evidence from a different `runId`/`attempt`/`planHash` | `MAX_REUSE_AGE_MS = 24h`, strict `sha`/`runId`/`attempt`/`planHash` binding in every lane evidence file, and prohibition on transitive reuse (`prPlan.strategy !== 'verified-reuse'`). | `FI-13`, `FI-15`, `FI-16` |
| T6 | **Bypassing `plan` Narrowing via Diff Tampering** | Forged `plan.json` claims docs-only `Express` tier while candidate commit actually modifies security rules or JS | `Triggle quality gate` independently re-reads the actual Git diff (`verifyTargetedDiff`) and re-runs `classifyV2`; any mismatch in tier, domains, or required task IDs fails the gate. | Test 24 (`hyperdrive-v2.test.cjs`) |
| T7 | **Silent Regression in Security Rules, Auth, or Teacher Isolation** | Narrowed PR skips Firestore security rules or Grade 12 auth security checks | `security` (`npm run test:security`) is in **every** tier (even `Express` docs-only) AND in `ALWAYS_FRESH_ON_MAIN`. Any edit to `teacher-review/**`, `test_auth_security.mjs`, `teacher-portal*`, or `production.env` escalates to **`Fortress`**. Whenever any G12 domain is active, `g12-auth` is unconditionally added. | `FI-10`, `dependency-graph.cjs` |
| T8 | **Reactivating Disabled Video Lessons** | Edit to `visual-lessons.js`, `video-lessons.json`, or `site/index.html` silently exposes disabled video UI | `node site/tools/test_video_coming_soon.cjs` is in `smoke` (runs on **every** PR across all tiers). Any edit to `site/video-lessons/**`, `site/data/video-lessons.json`, or `site/assets/visual-lessons.js` activates `media` / `Fortress`. | `inventory.cjs`, `dependency-graph.cjs` |
| T9 | **Disguised Service-Worker or HTML Logic Injection** | Attacker embeds JS/fetch logic inside a PR claiming to be a routine `site/service-worker.js` cache bump or `site/index.html` `?v=` bust | `serviceWorkerCacheRevisionOnly` normalizes **only** `const CACHE = '...';` and rejects any other diff byte. `indexCacheQueryOnly` normalizes **only** `?query` on local `./...` `<script>`/`<link>` tags. Failure escalates to `Fortress`. | `FI-07`, `hyperdrive.test.cjs` test 28 |
| T10 | **Poisoned Playwright / pip Cache (`actions/cache@v4`)** | Stale or corrupted browser binary in `~/.cache/ms-playwright` silently skips browser launch checks or causes false passes | Cache keys are strictly bound to `${{ runner.os }}` + `ubuntu2404` + pinned tool versions (`sympy1.14.0-pw1.56.0` / `package-lock.json` hash) + engine class. `turbo-provision.sh` still executes after restore, verifies native dependencies, runs `check-playwright.cjs`, and probes actual Chromium/WebKit launch before any test runs. | `.github/workflows/smart-ci.yml` |
| T11 | **Missing / Unaudited Newly Added Test** | Future contributor adds a new test to `package.json` without updating `inventory.cjs`, risking silent omission | `inventory.cjs` assigns any unmapped task `domains: ['shared-all']`, `securityRelevant: true`, `mathRelevant: true`, `audited: false`—forcing retention on every non-docs PR and triggering failure in `hyperdrive-v2.test.cjs` Test 1 (`420/420 audited`). | `hyperdrive-v2.test.cjs` Test 1, `FI-11` |
| T12 | **Branch Protection / Release Bypass** | Narrowed CI skips `pages-staged`, uploads unverified Pages artifact, or bypasses `Triggle quality gate` | `Triggle quality gate` job name is unchanged (matches Ruleset `27342603`). `publish` runs only on `push` to `main` after `quality` succeeds. `pages-staged` is `reuseEligible: false` and in `ALWAYS_FRESH_ON_MAIN`. `cloudflare-direct.yml` and `deploy.yml` remain completely unmodified. | `.github/workflows/smart-ci.yml`, `FI-18` |

---

## 3. Permissions & Least-Privilege Verification

- `.github/workflows/smart-ci.yml` preserves minimal `GITHUB_TOKEN` scopes (`contents: read` globally; `actions: read` + `pull-requests: read` on `plan` for history/merged-PR provenance verification; `actions: read` on `quality`; `pages: write` / `id-token: write` restricted strictly to `publish` on `main` push).
- Zero new secrets, zero third-party network endpoints, zero external API keys, and zero `continue-on-error: true` directives were introduced.
- `g12-stage-artifact` has `retention-days: 1` (plan/evidence retain 14 days for auditability, matching V1), and PR artifacts can never initiate GitHub Pages or Cloudflare production deployments.
