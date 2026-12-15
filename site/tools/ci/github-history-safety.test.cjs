'use strict';

const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createRequire} = require('node:module');
const {selectLatestPrRun} = require('./github-history.cjs');

const repository = 'vigneswaranmba20-afk/Triggle';
const headSha = 'a'.repeat(40);
const mergedSha = 'b'.repeat(40);
const run = (overrides = {}) => ({
  id: 100, run_attempt: 1, event: 'pull_request', head_sha: headSha,
  path: '.github/workflows/smart-ci.yml', repository: {full_name: repository},
  head_repository: {full_name: repository}, created_at: '2026-12-15T08:00:00Z',
  updated_at: '2026-12-15T08:02:00Z',
  status: 'completed', conclusion: 'success', ...overrides,
});
const newest = overrides => run({id: 101, created_at: '2026-12-15T08:05:00Z', updated_at: '2026-12-15T08:07:00Z', ...overrides});

test('Discovery chooses the newest relevant run deterministically, independently of API array order', () => {
  const first = run();
  const last = newest();
  assert.equal(selectLatestPrRun([first, last], headSha, repository), last);
  assert.equal(selectLatestPrRun([last, first], headSha, repository), last);
  const tied = run({id: 102, created_at: last.created_at, updated_at: last.updated_at});
  assert.equal(selectLatestPrRun([tied, last], headSha, repository), tied);
  const resolved = run({conclusion: 'failure'});
  assert.equal(selectLatestPrRun([resolved, last], headSha, repository), last);
});

test('A newer unsuccessful or incomplete run cannot be hidden by older green evidence', () => {
  for (const conclusion of ['failure', 'cancelled', 'timed_out', 'action_required', 'neutral', 'skipped', null]) {
    assert.equal(selectLatestPrRun([run(), newest({conclusion})], headSha, repository), null, String(conclusion));
  }
  for (const status of ['queued', 'in_progress', 'waiting', 'requested', 'pending', undefined]) {
    assert.equal(selectLatestPrRun([run(), newest({status})], headSha, repository), null, String(status));
  }
});

test('A failed current attempt cannot reuse the previous attempt or an older successful run', () => {
  const retried = newest({run_attempt: 2, conclusion: 'failure'});
  assert.equal(selectLatestPrRun([run(), retried], headSha, repository), null);
  assert.equal(selectLatestPrRun([newest(), retried], headSha, repository), null, 'Conflicting attempts for the same run');
  const passedRetry = newest({run_attempt: 2});
  assert.equal(selectLatestPrRun([run(), passedRetry], headSha, repository), passedRetry);
});

test('Recent retries of older-created runs take precedence over earlier successes on newer-created runs', () => {
  const laterCreatedSuccess = newest();
  for (const overrides of [
    {conclusion: 'failure'}, {conclusion: 'cancelled'}, {status: 'in_progress', conclusion: null},
  ]) {
    const recentRetry = run({run_attempt: 2, updated_at: '2026-12-15T09:00:00Z', ...overrides});
    assert.equal(selectLatestPrRun([recentRetry, laterCreatedSuccess], headSha, repository), null);
    assert.equal(selectLatestPrRun([laterCreatedSuccess, recentRetry], headSha, repository), null);
  }
  const passedRetry = run({run_attempt: 2, updated_at: '2026-12-15T09:00:00Z'});
  assert.equal(selectLatestPrRun([laterCreatedSuccess, passedRetry], headSha, repository), passedRetry);
  const tiedFailure = run({run_attempt: 2, updated_at: laterCreatedSuccess.updated_at, conclusion: 'failure'});
  assert.equal(selectLatestPrRun([tiedFailure, laterCreatedSuccess], headSha, repository), null);
  tiedFailure.updated_at = '2026-12-15T08:07:00.000Z';
  assert.equal(selectLatestPrRun([tiedFailure, laterCreatedSuccess], headSha, repository), null);
});

test('Incomplete or mismatched workflow identity fails closed before considering old successes', () => {
  for (const mutation of [
    value => {delete value.id;},
    value => {value.id = 0;},
    value => {delete value.run_attempt;},
    value => {value.run_attempt = 0;},
    value => {delete value.created_at;},
    value => {value.created_at = 'invalid';},
    value => {delete value.updated_at;},
    value => {value.updated_at = 'invalid';},
    value => {value.updated_at = '2026-12-15T07:00:00Z';},
    value => {value.head_sha = mergedSha;},
    value => {value.path = '.github/workflows/untrusted.yml';},
    value => {value.event = 'workflow_dispatch';},
    value => {delete value.repository;},
    value => {value.head_repository.full_name = 'untrusted/fork';},
  ]) {
    const invalid = newest();
    mutation(invalid);
    assert.equal(selectLatestPrRun([run(), invalid], headSha, repository), null);
  }
  for (const invalid of [null, [], {}, [null]]) assert.equal(selectLatestPrRun(invalid, headSha, repository), null);
});

test('Merged-PR discovery rejects newer failures and incomplete history before downloading old artifacts', () => {
  const filename = path.join(__dirname, 'github-history.cjs');
  const actualRequire = createRequire(filename);
  for (const response of [
    {total_count: 2, workflow_runs: [run(), newest({conclusion: 'cancelled'})]},
    {total_count: 2, workflow_runs: [run({run_attempt: 2, updated_at: '2026-12-15T09:00:00Z', conclusion: 'failure'}), newest()]},
    {total_count: 101, workflow_runs: [run(), newest()]},
    {workflow_runs: [run(), newest()]},
  ]) {
    const calls = [];
    const fakeChildProcess = {
      execFileSync(command, args) {
        assert.equal(command, 'gh');
        const route = args[1];
        calls.push(route);
        if (route.includes('/pulls?')) return Buffer.from(JSON.stringify([{
          merged_at: '2026-12-15T08:10:00Z', merge_commit_sha: mergedSha,
          base: {ref: 'main'}, head: {sha: headSha, repo: {full_name: repository}},
        }]));
        if (route.includes('/runs?')) return Buffer.from(JSON.stringify(response));
        throw Error('Unexpected attempt to read old jobs or artifacts: ' + route);
      },
    };
    const sandbox = {module: {exports: {}}, process: {env: {GITHUB_REPOSITORY: repository, GH_TOKEN: 'test-placeholder'}},
      require: name => name === 'node:child_process' ? fakeChildProcess : actualRequire(name)};
    vm.runInNewContext(fs.readFileSync(filename, 'utf8'), sandbox, {filename});
    assert.equal(sandbox.module.exports.discoverMergedPrRun(mergedSha), null);
    assert.equal(calls.length, 2);
    assert(!calls.some(route => route.includes('/jobs') || route.includes('/artifacts')));
  }
});
