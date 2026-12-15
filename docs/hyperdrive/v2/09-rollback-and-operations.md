# Deliverable 11 — Rollback, Shadow-Soak & Operations Instructions

## 1. Safe Staged Rollout Protocol (Default: `shadow`)

HYPERDRIVE V2.0 is deliberately engineered so merging this PR **does not immediately bypass any existing mandatory test**.

### Phase A — Shadow Mode (Default Immediately After Approved Merge)

- In `.github/workflows/smart-ci.yml`, `HYPERDRIVE_V2_MODE` defaults to `${{ vars.HYPERDRIVE_V2_MODE || 'shadow' }}`.
- Every PR and `main` push runs the **complete authoritative 418-task inventory** (benefiting immediately from the fixed 27-lane scheduler, balanced 3-student / 4-SOCRATES G12 lanes, single verified `g12-stage` producer, 19-job peak concurrency, and keyed Playwright/pip caching).
- Simultaneously, `plan` computes the V2 dependency selection and post-merge reuse eligibility and records `shadowComparison` in `plan.json` and the job step summary.
- At `Triggle quality gate`, `hyperdrive.cjs verify` cross-checks every failed task in the authoritative run against the V2 shadow selection and emits **`shadowMissedFailures`** (any failure in a task V2 *would* have excluded).

### Phase B — Shadow-Soak Exit Criteria (Before Enabling `enforce`)

Do **not** enable `HYPERDRIVE_V2_MODE=enforce` until all of the following are confirmed:
1. Independent ChatGPT review has approved this PR and its live FORTRESS CI run.
2. Shadow mode has observed representative PRs across documentation, Grade 9/10 chapter updates, Grade 12 updates, shared CSS/JS edits, and clean merges to `main`.
3. **`shadowMissedFailures` count is strictly `0`** across every soaked run (zero false negatives).
4. `g12-stage` artifact verification and keyed Playwright/pip caches show stable, green runs with zero artifact-integrity or launch-probe regressions.

The quality job now retains `hyperdrive-shadow-<run-id>-<attempt>` before the
strict gate, including on failed or incomplete attempts. Inspect its `status`,
`complete`, `evidenceErrors`, `missingTasks` and `shadowMissedFailures` together.
A zero miss count in an incomplete run is not a clean comparison. Successful
`history.json` files alone cannot establish that previous failures were captured.

The planner also uploads `hyperdrive-validation-<run-id>-<attempt>`, containing
explicitly labelled synthetic/replayed scenarios and concrete required-test
assertions. These do not claim changed-content execution times or production
publication. See [the independent audit](./11-independent-validation.md).

### Phase C — Explicit Activation of `enforce` Mode (Owner Action Only)

Only after Phase B is formally signed off:

```bash
# Enable V2 dependency-aware execution and cryptographic post-merge reuse
gh variable set HYPERDRIVE_V2_MODE --body "enforce" --repo vigneswaranmba20-afk/Triggle
```

To confirm the active repository variables at any time:

```bash
gh variable list --repo vigneswaranmba20-afk/Triggle
```

---

## 2. Instant Runtime Kill-Switches (Zero Code Change Required)

Two independent repository Actions variables immediately restore full execution for all subsequent runs within seconds:

### Option 1 — Return to Shadow Mode (Keep Balanced Lanes + Shared `g12-stage`, Run Full 418-Task Inventory)

```bash
gh variable set HYPERDRIVE_V2_MODE --body "shadow" --repo vigneswaranmba20-afk/Triggle
# Or delete the variable (defaults back to 'shadow'):
gh variable delete HYPERDRIVE_V2_MODE --repo vigneswaranmba20-afk/Triggle
```

### Option 2 — Instant Force-Full Override (Bypass All Narrowing & Reuse Unconditionally)

```bash
gh variable set HYPERDRIVE_FORCE_FULL --body "true" --repo vigneswaranmba20-afk/Triggle
```

Effect of `HYPERDRIVE_FORCE_FULL=true`:
- Forces the full authoritative inventory (`strategy: 'shadow'`) on every PR and `main` push; a projected tier may still describe the diff, but it cannot narrow execution.
- Disables both V2 dependency narrowing and pre-merge → post-merge evidence reuse.
- Preserves `Triggle quality gate`, Pages manifest verification, and Cloudflare live verification.

### Option 3 — Manual Full Web or Android Audit (Any Branch or Ref, Never Publishes)

```bash
gh workflow run smart-ci.yml --ref main -f audit=web
gh workflow run smart-ci.yml --ref main -f audit=android
```

Manual `workflow_dispatch` audits **always** execute the complete applicable inventory regardless of `HYPERDRIVE_V2_MODE`.

---

## 3. Complete Atomic Code Rollback (Reverting HYPERDRIVE V2.0 to V1)

If HYPERDRIVE V2.0 must be completely reverted to the pre-V2 baseline (`10070e7ec1ed5e1bb649167b7fc7f75054ec1bbc`):

1. **First engage safety override:**
   ```bash
   gh variable set HYPERDRIVE_FORCE_FULL --body "true" --repo vigneswaranmba20-afk/Triggle
   ```
2. **Revert the HYPERDRIVE V2.0 merge commit as a single atomic unit via a Pull Request** (never revert partial files, so `.github/workflows/smart-ci.yml`, `site/tools/ci/hyperdrive.cjs`, `schedule.cjs`, `g12-stage-manifest.py`, and `tasks.sh` revert together):
   ```bash
   git fetch origin main
   git checkout -b rollback/revert-hyperdrive-v2 origin/main
   git revert -m 1 <HYPERDRIVE_V2_MERGE_COMMIT_SHA>
   node --test site/tools/ci/hyperdrive.test.cjs site/tools/ci/turbo-technology.test.cjs
   git push -u origin rollback/revert-hyperdrive-v2
   gh pr create --base main --head rollback/revert-hyperdrive-v2 \
     --title "Revert PROJECT HYPERDRIVE V2.0 to verified V1 baseline" \
     --body "Atomic rollback of HYPERDRIVE V2.0; preserves Ruleset 27342603 required check 'Triggle quality gate', Pages deployment, and Cloudflare live verification."
   ```
3. **Verify before merging the revert PR:**
   - Do **not** modify or weaken Ruleset `27342603` (`Triggle quality gate` remains required throughout).
   - Wait for `Triggle quality gate` to pass on the revert PR.
   - After merge to `main`, confirm both `deploy.yml` (GitHub Pages) and `cloudflare-direct.yml` (Cloudflare Pages + live verification) succeed against the revert commit SHA.
   - Optionally clear `HYPERDRIVE_FORCE_FULL` and `HYPERDRIVE_V2_MODE` variables once V1 stability is confirmed.
