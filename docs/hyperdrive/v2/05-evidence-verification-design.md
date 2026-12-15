# Deliverable 6 — Evidence Verification Design

HYPERDRIVE V2.0 implements two independent cryptographic evidence-verification protocols:
1. **Pre-Merge → Post-Merge Evidence Reuse Protocol** ([`site/tools/ci/evidence-reuse.cjs`](../../../site/tools/ci/evidence-reuse.cjs) + [`github-history.cjs`](../../../site/tools/ci/github-history.cjs))
2. **Immutable Grade 12 Shared Stage Artifact Protocol** ([`site/tools/ci/g12-stage-manifest.py`](../../../site/tools/ci/g12-stage-manifest.py))

Both protocols are **fail-closed**: any missing field, hash mismatch, trust violation, or expiration causes automatic fallback to full local execution without hiding errors.

---

## 1. Pre-Merge → Post-Merge Evidence Reuse Protocol

### 1.1 Why Tree-SHA Verification Works Across All Merge Strategies

In Git, a commit's `treeSha` (`git rev-parse <sha>^{tree}`) is a cryptographic hash of the **exact content, filenames, and modes of every tracked file in the entire repository**—including every source file, every test definition, `package.json`, `package-lock.json`, `.github/workflows/smart-ci.yml`, `development/g12/requirements.txt`, and `site/tools/ci/*`.

| Merge Strategy on `main` | Candidate `treeSha` vs PR Head/Merge `treeSha` | V2 Reuse Behaviour |
| --- | --- | --- |
| **Squash merge** (no concurrent `main` commits) | **Identical** (proven empirically on PR #682 → `10070e7`: both `836eedbc021491d60d8f26e907c56bbd3245d2b4`) | Eligible if all 10 conditions below pass |
| **Merge commit** (clean fast-forward/merge matching GitHub's PR synthetic merge ref) | **Identical** (`plan.candidateTreeSha === candidateTreeSha`) | Eligible if all 10 conditions below pass |
| **Rebase & merge** (no concurrent `main` commits) | **Identical** | Eligible if all 10 conditions below pass |
| **Concurrent `main` commit landed after PR CI** | **Different** (`treeSha` mismatch) | **Rejected immediately** — full post-merge execution |
| **Squash merge with conflict resolution or manual edit** | **Different** (`treeSha` mismatch) | **Rejected immediately** — full post-merge execution |
| **Direct push / force push to `main`** (no merged PR) | No verified merged PR provenance | **Rejected immediately** — full post-merge execution |

### 1.2 The Ten Mandatory Verification Conditions (`evaluateReuseCandidate`)

Before `push` to `main` may reuse *any* pre-merge test result, **all 10 checks** must pass:

1. **Event & Policy Gate:** Trigger must be `push` on `main`, `forceFull` must be `false`, and `mode` must be `enforce` (in `shadow` mode, reuse is computed for audit logging only—never bypassed).
2. **Valid Candidate Tree SHA:** `resolveTreeSha(candidateSha)` returns a valid 40-hex Git tree SHA.
3. **Same-Repository Non-Fork Provenance:** Authenticated GitHub API lookup (`discoverMergedPrRun`) proves the PR belongs to `vigneswaranmba20-afk/Triggle`, `headRepo === baseRepo`, `fork === false`, and `merge_commit_sha === candidateSha`. Fork PRs are unconditionally rejected.
4. **Trusted Workflow & Conclusion:** The PR run must be from `.github/workflows/smart-ci.yml`, event `pull_request`, status `completed`, conclusion `success`, and belong to the same repository.
5. **Freshness Bound (`MAX_REUSE_AGE_MS`):** PR run completion must be ≤ **24 hours** old (`86,400,000 ms`) and not future-dated.
6. **Exact Git Tree Match:** `prPlan.candidateTreeSha === candidateTreeSha` (proves 100% byte-for-byte identity of source code, tests, CI scripts, lockfiles, and workflow definitions).
7. **Exact Toolchain Fingerprint Match (`computeToolchainFingerprint`):** SHA-256 over `PINNED_TOOLCHAIN` (`ubuntu-24.04`, Node 22, Python 3.12, Java 21, `sympy==1.14.0`, `playwright==1.56.0`), `package-lock.json`, `.github/workflows/smart-ci.yml`, `site/tools/ci/registry.cjs`, `site/tools/ci/inventory.cjs`, and `site/tools/ci/dependency-graph.cjs` must match identically between the PR plan and the `main` push.
8. **No Transitive Reuse Chains:** `prPlan.strategy` must NOT itself be `verified-reuse` (prevents multi-hop evidence chaining).
9. **Complete Passing Evidence:** Every task required for the `main` push that is not in `ALWAYS_FRESH_ON_MAIN` must be present in the PR run's downloaded `history.json` with `outcome === 'passed'`, matching `prPlan.sha`, `prPlan.runId`, `prPlan.attempt`, and `prPlan.planHash`. Any missing, skipped, failed, cancelled, or duplicate-mismatch result fails closed.
10. **Mandatory Fresh Release & Security Gates (`ALWAYS_FRESH_ON_MAIN`):** Even on a 100% verified reuse hit, `main` **ALWAYS executes fresh**:
    - `pages-staged` (builds fresh GitHub Pages release tree, verifies all 17 G9/G10 chapters EN/TA, SW, G12 isolation, signs `pages-manifest.json`, and uploads `pages-release` artifact for `deploy.yml` and `cloudflare-direct.yml`)
    - `npm run test:security` (fresh Firestore security rules emulator suite)
    - `node site/tools/validate_curriculum.cjs`
    - `node site/tools/check_site.cjs`
    - `node site/tools/test_project_status.cjs`

### 1.3 Quality Gate Re-Verification (`verifyEvidence`)

At `Triggle quality gate`, `hyperdrive.cjs verify` independently confirms:
- All fresh lanes ran for the current `GITHUB_SHA`, `GITHUB_RUN_ID`, `GITHUB_RUN_ATTEMPT`, and `planHash` with exit code 0 and `passed` outcome for every scheduled task.
- All reused task IDs match the `verifiedReuse` ledger bound to `planHash`, have `reuseEligible === true` in `inventory.cjs`, and none of `ALWAYS_FRESH_ON_MAIN` was ever satisfied via reuse.

---

## 2. Immutable Grade 12 Shared Stage Artifact Protocol (`g12-stage-manifest.py`)

### 2.1 Producer Workflow (`g12-stage` job)

1. Runs `stage_g12()` (`development/g12/build.py` + copying runtime `site/` files, pruning non-runtime `site/tools/` and `site/video-factory/`).
2. Computes `source_fingerprint(repo_root, sha)`: a deterministic SHA-256 over `git ls-tree -r <sha>` across `SOURCE_PATHS` (`site`, `development/g12`, `index.html`, `robots.txt`, `teacher-review.html`, `dashboard/index.html`).
3. Walks `$G12_STAGE` deterministically, enforcing:
   - **Zero symlinks** (`entry.is_symlink()` rejected)
   - **Zero hidden/dot files** (`.git`, `.env`, etc. rejected; prevents accidental VCS or env leakage)
   - **Zero forbidden secret/keystore filenames** (`*.keystore`, `*.jks`, `*.p12`, `*.pem`, `*.key`, `.env*`, `g12-secrets*`, `firebase-adminsdk*`)
   - **Zero embedded secrets** (`BEGIN PRIVATE KEY`, `BEGIN RSA PRIVATE KEY`, `CLOUDFLARE_API_TOKEN=`, `G12_SESSION_SECRET=`, `G12_ACCESS_CODE=`, `ANDROID_KEYSTORE_BASE64`, `"private_key_id"`)
   - **Zero private teacher-data leakage** (scans `site/g12-preview/`, `site/data/`, and `_worker.js` for `teacherReviewEvents`, `reviewerUid`, `teacherAccess`)
   - **Zero legacy raw Grade 12 leakage** (`site/data/class-12.js` explicitly forbidden) and all 10 `REQUIRED_STAGE_FILES` verified present
4. Computes SHA-256 of every file (1,326 runtime files in verified local test), writes `g12-stage-manifest.json` binding `{version, target, sha, runId, attempt, planHash, sourceFingerprint, fileCount, files}`, computes `manifestSha256`, and packs `g12-stage.tar.gz` (42.10 MB, 3.54 s pack time).
5. Uploads `g12-stage-artifact-${{ github.run_id }}-${{ github.run_attempt }}` scoped to the current workflow run only (`retention-days: 1`).

### 2.2 Consumer Verification (`g12-preview*` lanes)

Each consuming Grade 12 lane downloads `g12-stage-artifact` and calls `g12-stage-manifest.py unpack`:
1. Verifies `manifest.version === 1`, `manifest.target === 'g12-stage'`, `manifest.sha === GITHUB_SHA`, `manifest.runId === GITHUB_RUN_ID`, `manifest.attempt === GITHUB_RUN_ATTEMPT`, `manifest.planHash === plan.planHash`, and `manifest.sourceFingerprint === source_fingerprint(repo_root, GITHUB_SHA)`.
2. Inspects every tar member **before extraction** (blocks symlinks, hardlinks, device nodes, absolute paths, `..` traversal, duplicate entries, oversized files `> 50 MB`, and undeclared files) and extracts with Python 3.12 `filter="data"` into an empty lane-local `$G12_STAGE` directory (preserving per-lane filesystem/HTTP-server isolation).
3. Calls `verify_stage()` to rebuild the manifest from the extracted files and assert byte-for-byte equality (`actual == expected`), verifying every extracted file's SHA-256 and ensuring zero extra or missing files exist.
4. Records `{id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', manifestSha256, sourceFingerprint, ms}` in the lane's evidence JSON, which `Triggle quality gate` cross-checks across all consuming G12 lanes against the `g12-stage` producer's `stageArtifact`.
5. If a local developer runs a single G12 lane without the artifact, `hyperdrive.cjs` cleanly falls back to local `stage_g12()` build (`mode: 'local-build'`).

## Independent review hardening — 2026-12-15

- The workflow environment, not a plan artifact, determines shadow/enforce policy.
- The final gate re-derives the candidate tree and toolchain fingerprint. Every scoped strategy must independently establish the same authenticated published baseline and exact Git diff.
- On a reuse candidate, the final gate independently downloads the trusted PR artifacts again, recomputes the complete required coverage and compares both the reuse ledger and fresh task assignment. Failure to establish provenance or an exact match blocks publication.
- Evidence binds the exact main-push event, non-fork same-repository PR base/head, workflow path, completion before merge, graph digest, raw/parsed plan identity, run/attempt, tree, toolchain fingerprint and per-lane task order. Legacy targeted runs with route-specific parameters are not interchangeable with full generic evidence.
- Rollout remains shadow by default; benchmark projections are not independent acceptance evidence. Revalidate actual runtime/toolchain stability and the selected scope in shadow mode before explicit enforce activation.
