'use strict';

// Diagnostic evidence only. This report never grants publication or evidence
// reuse: the independent, fail-closed quality gate remains authoritative.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {context, verifyPlan, verifyEvidence, expectedJobs} = require('./hyperdrive.cjs');

const checksum = raw => createHash('sha256').update(raw).digest('hex');
const safeMessage = error => String(error?.message || error).split('\n', 1)[0].slice(0, 500);

function assessShadow(plan, planHash, evidence, jobResults, inputErrors = []) {
  const errors = [...inputErrors];
  const comparison = plan.shadowComparison || {};
  const expectedIds = plan.lanes.flatMap(lane => lane.tests);
  const expectedSet = new Set(expectedIds);
  const excluded = new Set(comparison.wouldExcludeIds || []);
  const extra = new Set(comparison.wouldIncludeExtraIds || []);
  if (expectedSet.size !== expectedIds.length) errors.push('Duplicate authoritative task assignments');
  if ([...excluded].some(id => !expectedSet.has(id)) ||
      excluded.size !== (comparison.wouldExcludeIds || []).length ||
      extra.size !== (comparison.wouldIncludeExtraIds || []).length ||
      [...extra].some(id => expectedSet.has(id) || excluded.has(id)) ||
      comparison.wouldExcludeCount !== excluded.size ||
      comparison.authoritativeCount !== expectedIds.length ||
      comparison.proposedCount !== expectedIds.length - excluded.size + extra.size ||
      typeof comparison.proposedStrategy !== 'string' || !comparison.proposedStrategy) {
    errors.push('Invalid shadow comparison task ledger');
  }
  const lanes = new Map(plan.lanes.map(lane => [lane.id, lane]));
  const seenLanes = new Set();
  const observed = new Map();
  for (const record of evidence) {
    const lane = lanes.get(record?.id);
    if (!lane || seenLanes.has(record.id)) {
      errors.push('Unknown or duplicate evidence lane: ' + String(record?.id));
      continue;
    }
    seenLanes.add(record.id);
    const identityMatches = record.version === 2 && record.planHash === planHash &&
      ['sha', 'treeSha', 'toolchainFingerprint', 'digest', 'runId', 'attempt'].every(key => record[key] === plan[key]);
    if (!identityMatches) {
      errors.push('Untrusted or stale lane identity: ' + lane.id);
      continue;
    }
    // A failed runner stops at its first failed task. Preserve that valid prefix
    // without calling the missing remainder passed or a complete comparison.
    if (!Array.isArray(record.results) || record.results.length > lane.tests.length ||
        record.results.some((result, index) => result?.id !== lane.tests[index] ||
          !['passed', 'failed', 'timed-out'].includes(result.outcome) ||
          !Number.isFinite(result.ms) || result.ms < 0)) {
      errors.push('Malformed or out-of-order results: ' + lane.id);
      continue;
    }
    for (const result of record.results) {
      if (observed.has(result.id)) errors.push('Duplicate result: ' + result.id);
      else observed.set(result.id, result.outcome);
    }
  }
  const missingTasks = expectedIds.filter(id => !observed.has(id));
  const failedTasks = [...observed].filter(([, outcome]) => outcome !== 'passed').map(([id]) => id).sort();
  const missedFailures = failedTasks.filter(id => excluded.has(id));
  let gateEvidencePassed = false;
  let gateEvidenceError = null;
  try {
    verifyEvidence(plan, planHash, evidence, jobResults);
    gateEvidencePassed = true;
  } catch (error) {
    gateEvidenceError = safeMessage(error);
  }
  const complete = errors.length === 0 && missingTasks.length === 0 &&
    seenLanes.size === lanes.size;
  // A zero-miss claim only becomes clean when every required result and job is
  // corroborated. An incomplete or failed full run is never soak approval.
  const status = missedFailures.length ? 'missed-failure' :
    !complete || errors.length ? 'incomplete' :
      gateEvidencePassed ? 'clean' : 'failed';
  return {
    version: 1,
    purpose: 'diagnostic-shadow-comparison-not-release-approval',
    sha: plan.sha, treeSha: plan.treeSha, runId: plan.runId, attempt: plan.attempt,
    planHash, digest: plan.digest, graphDigest: plan.graphDigest,
    v2Mode: plan.v2Mode, strategy: plan.strategy,
    proposedStrategy: comparison.proposedStrategy,
    authoritativeCount: expectedIds.length,
    proposedCount: comparison.proposedCount,
    excludedCount: excluded.size,
    observedCount: observed.size,
    complete, status, gateEvidencePassed, gateEvidenceError,
    failedTasks, shadowMissedFailures: missedFailures,
    missingTasks, evidenceErrors: errors,
    requiredJobs: expectedJobs(plan), actualJobs: jobResults,
  };
}

function readEvidence(directory, attempt) {
  const evidence = [];
  const errors = [];
  try {
    for (const entry of fs.readdirSync(directory).sort()) {
      try {
        const dir = path.join(directory, entry);
        assert.deepEqual(fs.readdirSync(dir), ['evidence.json'], 'Unexpected evidence files');
        const record = JSON.parse(fs.readFileSync(path.join(dir, 'evidence.json'), 'utf8'));
        assert.equal(entry, 'hyperdrive-evidence-' + attempt + '-' + record.id, 'Artifact lane mismatch');
        evidence.push(record);
      } catch (error) {
        errors.push(entry + ': ' + safeMessage(error));
      }
    }
  } catch (error) {
    errors.push('Evidence directory unavailable: ' + safeMessage(error));
  }
  return {evidence, errors};
}

function main([planFile, evidenceDir, output]) {
  assert(output, 'Usage: shadow-audit.cjs plan.json evidence-directory shadow-audit.json');
  let report;
  try {
    const raw = fs.readFileSync(planFile);
    const planHash = checksum(raw);
    assert.equal(planHash, process.env.EXPECTED_PLAN_HASH, 'Plan artifact integrity failure');
    const ctx = context();
    const plan = verifyPlan(JSON.parse(raw), ctx, {
      forceFull: process.env.HYPERDRIVE_FORCE_FULL === 'true',
      v2Mode: process.env.HYPERDRIVE_V2_MODE || 'shadow',
    });
    const {evidence, errors} = readEvidence(evidenceDir, plan.attempt);
    report = assessShadow(plan, planHash, evidence, JSON.parse(process.env.CI_RESULTS), errors);
  } catch (error) {
    report = {version: 1, purpose: 'diagnostic-shadow-comparison-not-release-approval',
      status: 'invalid', complete: false, gateEvidencePassed: false,
      evidenceErrors: [safeMessage(error)]};
  }
  fs.mkdirSync(path.dirname(path.resolve(output)), {recursive: true});
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, [
      '### HYPERDRIVE shadow validation record', '',
      '- Comparison status: `' + report.status + '`; complete: `' + report.complete + '`.',
      '- Observed tasks: `' + (report.observedCount ?? 0) + '/' + (report.authoritativeCount ?? 'unknown') + '`.',
      '- Recorded failures omitted by proposed selection: `' + (report.shadowMissedFailures?.length ?? 'unknown') + '`.',
      '- This diagnostic report is retained for failed and incomplete runs. It cannot authorize publication.',
      '',
    ].join('\n'));
  }
  console.log('Shadow evidence record: ' + report.status + ' (complete=' + report.complete + ')');
}

if (require.main === module) main(process.argv.slice(2));
module.exports = {assessShadow, readEvidence};
