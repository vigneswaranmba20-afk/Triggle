'use strict';

const {execFileSync} = require('node:child_process');
const {mkdtempSync, rmSync, writeFileSync} = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {validSha} = require('./change-plan.cjs');

const repository = process.env.GITHUB_REPOSITORY;
const queueJob = 'Select required test tier';
const gateJob = 'Triggle quality gate';
const pagesJob = 'Publish only after successful quality gate / publish';
const cloudflareJob = 'Mirror validated main release';
const main = 'main';

function api(route) {
  const output = execFileSync('gh', ['api', 'repos/' + repository + '/' + route], {
    timeout: 12000, maxBuffer: 4 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
  });
  return JSON.parse(output);
}

function trustedRun(run, event) {
  return run && Number.isSafeInteger(run.id) && Number.isSafeInteger(run.run_attempt) &&
    validSha(run.head_sha) && run.event === event && run.head_branch === main &&
    run.repository?.full_name === repository && run.head_repository?.full_name === repository &&
    run.status === 'completed' && run.conclusion === 'success';
}

function successfulJob(jobs, name, step) {
  const matching = jobs.filter(job => job.name === name);
  return matching.length === 1 && matching[0].conclusion === 'success' &&
    (!step || matching[0].steps?.some(item => item.name === step && item.conclusion === 'success'));
}

function readArtifactEntry(runId, artifactName, entryName, maxBytes = 1024 * 1024) {
  const {artifacts} = api('actions/runs/' + runId + '/artifacts?per_page=100');
  const match = artifacts.filter(artifact => artifact.name === artifactName && !artifact.expired &&
    Number.isSafeInteger(artifact.id) && artifact.size_in_bytes > 0 && artifact.size_in_bytes < maxBytes);
  if (match.length !== 1) return null;
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'hyperdrive-artifact-'));
  try {
    const zip = path.join(tmp, 'artifact.zip');
    writeFileSync(zip, execFileSync('gh', ['api', 'repos/' + repository + '/actions/artifacts/' + match[0].id + '/zip'], {
      timeout: 12000, maxBuffer: maxBytes, stdio: ['ignore', 'pipe', 'pipe'],
    }));
    return execFileSync('unzip', ['-p', zip, entryName], {
      timeout: 5000, maxBuffer: maxBytes, stdio: ['ignore', 'pipe', 'pipe'],
    }).toString('utf8');
  } finally {
    rmSync(tmp, {recursive: true, force: true});
  }
}

function readHistory(run) {
  const name = 'hyperdrive-history-' + run.run_id + '-' + run.run_attempt;
  const raw = readArtifactEntry(run.id, name, 'history.json', 512 * 1024);
  return raw ? JSON.parse(raw) : null;
}

function selectLatestPrRun(runs, headSha, repo = repository) {
  if (!Array.isArray(runs) || !runs.length || !validSha(headSha) ||
      !/^[\w.-]+\/[\w.-]+$/.test(repo || '')) return null;
  const seen = new Set();
  for (const run of runs) {
    // This response is already scoped by workflow, event and head SHA. An
    // incomplete or inconsistent item is not permission to search past it for
    // an older green result.
    if (!run || !Number.isSafeInteger(run.id) || run.id <= 0 ||
        !Number.isSafeInteger(run.run_attempt) || run.run_attempt < 1 ||
        run.event !== 'pull_request' || run.head_sha !== headSha ||
        run.path !== '.github/workflows/smart-ci.yml' ||
        run.repository?.full_name !== repo || run.head_repository?.full_name !== repo ||
        typeof run.created_at !== 'string' || typeof run.updated_at !== 'string' ||
        !Number.isFinite(Date.parse(run.created_at)) || !Number.isFinite(Date.parse(run.updated_at)) ||
        Date.parse(run.updated_at) < Date.parse(run.created_at) || seen.has(run.id)) return null;
    seen.add(run.id);
  }
  // A rerun retains its original created_at and id, but its updated_at advances.
  // Rank execution activity first so a recent failed retry of an older run
  // cannot hide behind a newer-created run's earlier green result.
  const ordered = [...runs].sort((left, right) =>
    Date.parse(right.updated_at) - Date.parse(left.updated_at) ||
    Date.parse(right.created_at) - Date.parse(left.created_at) || right.id - left.id);
  const latest = ordered[0];
  // API timestamps have finite resolution. If latest activities tie, any
  // unsuccessful/incomplete member makes their ordering ambiguous: fail closed.
  if (ordered.some(run => Date.parse(run.updated_at) === Date.parse(latest.updated_at) &&
      (run.status !== 'completed' || run.conclusion !== 'success'))) return null;
  // run_attempt is the current attempt returned by the run API. Only its job
  // endpoint will be read below; a failed/cancelled/running retry must not fall
  // back to an earlier attempt or another older successful run.
  return latest.status === 'completed' && latest.conclusion === 'success' ? latest : null;
}

function discover(candidate, eligibleBase, requireCloudflare) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository || '') || !process.env.GH_TOKEN) {
    return {baseline: null, history: [], reason: 'Authenticated Actions history unavailable'};
  }

  const history = [];
  let baseline = null;
  let mirrorRuns = [];
  try {
    const {workflow_runs: runs} = api('actions/workflows/smart-ci.yml/runs?branch=main&event=push&per_page=16');
    if (requireCloudflare) {
      mirrorRuns = api('actions/workflows/cloudflare-direct.yml/runs?branch=main&event=workflow_run&per_page=16').workflow_runs;
    }
    // Bound API traffic and give priority to the newest eligible publications.
    for (const run of runs.filter(item => trustedRun(item, 'push') && item.head_sha !== candidate).slice(0, 6)) {
      const {jobs} = api('actions/runs/' + run.id + '/jobs?per_page=100');
      if (!successfulJob(jobs, gateJob) || !successfulJob(jobs, pagesJob, 'Verify freshly deployed Pages source')) continue;
      if (!baseline && eligibleBase(run.head_sha)) {
        const mirror = !requireCloudflare || mirrorRuns.some(item => trustedRun(item, 'workflow_run') &&
          item.head_sha === run.head_sha && successfulJob(
            api('actions/runs/' + item.id + '/jobs?per_page=100').jobs,
            cloudflareJob, 'Verify live Cloudflare mobile, bilingual and offline behavior'));
        if (mirror) baseline = {sha: run.head_sha, runId: String(run.id), attempt: run.run_attempt};
      }
      if (history.length < 3) {
        try {
          const metrics = readHistory({...run, run_id: run.id});
          if (metrics) history.push({metrics, sha: run.head_sha, runId: String(run.id), attempt: run.run_attempt});
        } catch {
          // A missing, expired or unreadable metrics artifact affects scheduling only.
        }
      }
      if (baseline && history.length === 3) break;
    }
  } catch {
    return {baseline: null, history, reason: 'Actions publication history could not be verified'};
  }
  return {baseline, history, reason: baseline ? null : 'No applicable revision with verified publication'};
}

/**
 * Looks up a merged same-repository pull request for a main-branch commit and
 * retrieves its newest smart-ci.yml pull_request run only when its current
 * attempt completed successfully, along
 * with its jobs, plan.json, and history.json artifacts for cryptographic reuse verification.
 * Returns null on any missing/unavailable/untrusted response (fail closed).
 */
function discoverMergedPrRun(candidateSha) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository || '') || !process.env.GH_TOKEN || !validSha(candidateSha)) {
    return null;
  }
  try {
    const pulls = api('commits/' + candidateSha + '/pulls?per_page=5');
    if (!Array.isArray(pulls)) return null;
    const pr = pulls.find(item =>
      item && item.merged_at && item.merge_commit_sha === candidateSha &&
      item.base?.ref === main && item.head?.repo?.full_name === repository && validSha(item.head?.sha));
    if (!pr) return null;

    const {workflow_runs: runs, total_count: runCount} = api(
      'actions/workflows/smart-ci.yml/runs?event=pull_request&head_sha=' + pr.head.sha + '&per_page=100');
    // An older-created run with recent activity may sit outside the first page.
    // Never certify the newest activity from a partial response.
    if (!Number.isSafeInteger(runCount) || !Array.isArray(runs) || runCount !== runs.length) return null;
    const matchingRun = selectLatestPrRun(runs, pr.head.sha);
    if (!matchingRun) return null;

    const {jobs} = api('actions/runs/' + matchingRun.id + '/attempts/' + matchingRun.run_attempt + '/jobs?per_page=100');
    const prPlanRaw = readArtifactEntry(matchingRun.id, 'hyperdrive-plan-' + matchingRun.run_attempt, 'plan.json', 1024 * 1024);
    const prHistoryRaw = readArtifactEntry(matchingRun.id, 'hyperdrive-history-' + matchingRun.id + '-' + matchingRun.run_attempt, 'history.json', 1024 * 1024);
    if (!prPlanRaw || !prHistoryRaw) return null;

    return {
      pr,
      run: matchingRun,
      jobs,
      prPlanRaw,
      prPlan: JSON.parse(prPlanRaw),
      prHistory: JSON.parse(prHistoryRaw),
    };
  } catch {
    return null;
  }
}

function jobTimes(runId, attempt) {
  const {jobs} = api('actions/runs/' + runId + '/attempts/' + attempt + '/jobs?per_page=100');
  const plan = jobs.find(job => job.name === queueJob);
  if (plan?.conclusion !== 'success') throw Error('Missing planner job timestamps');
  return {
    readyAt: Date.parse(plan.completed_at),
    started: Object.fromEntries(jobs.map(job => [job.name, Date.parse(job.started_at)])),
    finished: Object.fromEntries(jobs.map(job => [job.name, Date.parse(job.completed_at)])),
  };
}

module.exports = {discover, discoverMergedPrRun, jobTimes, selectLatestPrRun, successfulJob, trustedRun};
