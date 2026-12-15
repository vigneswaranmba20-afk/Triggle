'use strict';

// HYPERDRIVE V2.0 Balanced LPT Scheduler for Browser and Grade 12 Preview Lanes.
// Uses verified main-branch historical timings (with calibrated turbo-baseline.json
// fallback) to minimize critical-path wall clock while avoiding GitHub Actions
// 20-runner queue saturation and preserving full Chromium + WebKit diversity.

const {byId, digest, socratesShards} = require('./registry.cjs');
const calibrated = require('./turbo-baseline.json');

const runner = 'ubuntu-24.04';
// Full audits may use up to 10 browser runners; scoped audits adjust dynamically.
const maxLanes = 10;
const MAX_G12_STUDENT_LANES = 3;
const MAX_G12_SOCRATES_LANES = 4;
const defaultSetup = {
  chromium: calibrated.setupSeconds?.chromium || 72,
  webkit: calibrated.setupSeconds?.webkit || 127,
  'chromium-python': calibrated.setupSeconds?.['chromium-python'] || 78,
};

const studentCommands = require('./g12-inventory.cjs').student.map(command =>
  command.replaceAll('/tmp/samacheer-release', '"$G12_STAGE"').replaceAll('/tmp/g12-screenshots', '"$G12_SCREENSHOTS"'));
const studentIdSet = new Set(studentCommands);
const socratesShardSet = new Set(socratesShards);

function validDuration(ms, max = 3300000) {
  return Number.isFinite(ms) && ms >= 0 && ms <= max;
}

// A recent median limits the influence of a stalled runner. The bounded upper
// estimate keeps heavier tests apart without letting one sample dominate.
function estimate(samples, fallback) {
  if (!samples.length) return fallback;
  const ordered = samples.map(ms => ms / 1000).sort((a, b) => a - b);
  const median = (ordered[Math.floor((ordered.length - 1) / 2)] + ordered[Math.ceil((ordered.length - 1) / 2)]) / 2;
  const upper = ordered[Math.ceil((ordered.length - 1) * 0.8)];
  return Math.max(1, 0.75 * median + 0.25 * Math.min(upper, median * 2));
}

function browserSamples(history) {
  const runtime = new Map();
  const setup = {chromium: [], webkit: []};
  const expectedBrowserCount = [...byId.values()].filter(task => task.group === 'browser').length;
  for (const {metrics, sha, runId, attempt} of history.slice(0, 3)) {
    // V2 fix: real full runs have up to 34 lanes (core + security + g12 lanes + browser lanes);
    // V1's `maxLanes + 6` (16) silently discarded every 27-lane history record.
    if (!metrics || ![1, 2].includes(metrics.version) || metrics.digest !== digest ||
        metrics.sha !== sha || String(metrics.runId) !== String(runId) || metrics.attempt !== attempt ||
        !Array.isArray(metrics.lanes) || metrics.lanes.length > maxLanes + 24) continue;
    const seen = new Set();
    const browser = metrics.lanes.filter(lane => lane && typeof lane.id === 'string' && lane.id.startsWith('browser-'));
    if (!browser.length || browser.length > maxLanes ||
        new Set(browser.map(lane => lane.id)).size !== browser.length ||
        !Array.from({length: browser.length}, (_, i) => 'browser-' + i).every(id => browser.some(lane => lane.id === id))) continue;
    const valid = browser.every(lane => lane.runner === runner && validDuration(lane.setupMs, 1800000) &&
      ['chromium', 'webkit'].includes(lane.setupClass) && Array.isArray(lane.results) &&
      lane.results.length > 0 && lane.results.length <= byId.size &&
      lane.results.every(result => {
        if (!result || seen.has(result.id) || byId.get(result.id)?.group !== 'browser' ||
            result.outcome !== 'passed' || !validDuration(result.ms)) return false;
        if (byId.get(result.id).engines.includes('webkit') && lane.setupClass !== 'webkit') return false;
        seen.add(result.id);
        return true;
      }));
    if (!valid || seen.size !== expectedBrowserCount) continue;
    for (const lane of browser) {
      setup[lane.setupClass].push(lane.setupMs);
      for (const {id, ms} of lane.results) {
        if (!runtime.has(id)) runtime.set(id, []);
        runtime.get(id).push(ms);
      }
    }
  }
  return {runtime, setup};
}

function g12Samples(history) {
  const runtime = new Map();
  const setup = [];
  const expectedG12Count = [...byId.values()].filter(task => task.group === 'g12-preview' && task.id !== 'socrates-preflight').length;
  for (const {metrics, sha, runId, attempt} of history.slice(0, 3)) {
    if (!metrics || ![1, 2].includes(metrics.version) || metrics.digest !== digest ||
        metrics.sha !== sha || String(metrics.runId) !== String(runId) || metrics.attempt !== attempt ||
        !Array.isArray(metrics.lanes) || metrics.lanes.length > maxLanes + 24) continue;
    const g12Lanes = metrics.lanes.filter(lane => lane && typeof lane.id === 'string' &&
      (lane.id === 'g12-stage' || lane.id.startsWith('g12-preview')));
    if (!g12Lanes.length) continue;
    const seen = new Set();
    const valid = g12Lanes.every(lane => lane.runner === runner && validDuration(lane.setupMs, 1800000) &&
      Array.isArray(lane.results) && lane.results.length > 0 && lane.results.length <= byId.size &&
      lane.results.every(result => {
        if (!result || seen.has(result.id) || byId.get(result.id)?.group !== 'g12-preview' ||
            result.outcome !== 'passed' || !validDuration(result.ms)) return false;
        seen.add(result.id);
        return true;
      }));
    if (!valid || seen.size < expectedG12Count - 1) continue;
    for (const lane of g12Lanes) {
      if (lane.setupClass === 'chromium-python') setup.push(lane.setupMs);
      for (const {id, ms} of lane.results) {
        if (!runtime.has(id)) runtime.set(id, []);
        runtime.get(id).push(ms);
      }
    }
  }
  return {runtime, setup};
}

function taskSeconds(task, runtime, calibratedMap) {
  const fallback = calibrated.runner === runner && validDuration(calibratedMap?.[task.id], 3300) && calibratedMap[task.id] > 0
    ? calibratedMap[task.id]
    : task.seconds;
  return estimate(runtime.get(task.id) || [], fallback);
}

function schedule(browser, history = [], limit = maxLanes) {
  if (limit < 1 || limit > maxLanes || !Number.isInteger(limit) || !browser.length) throw Error('Invalid browser capacity');
  const {runtime, setup} = browserSamples(history);
  const setupEstimate = Object.fromEntries(['chromium', 'webkit'].map(engine =>
    [engine, estimate(setup[engine], defaultSetup[engine])]));
  const weighted = browser.map(task => ({
    task, seconds: taskSeconds(task, runtime, calibrated.seconds),
  })).sort((a, b) => b.seconds - a.seconds || (a.task.id < b.task.id ? -1 : 1));
  const webkitTasks = weighted.filter(({task}) => task.engines.includes('webkit')).length;
  const candidates = [];
  const requiresWebKit = item => item.task.engines.includes('webkit');
  for (let count = 1; count <= Math.min(limit, browser.length); count++) {
    for (let webkit = webkitTasks ? 1 : 0; webkit <= Math.min(limit > 6 ? 3 : 2, webkitTasks, count); webkit++) {
      // Compare longest-first and constrained-engine-first placement.
      for (const constrainedFirst of [false, true]) {
        const lanes = Array.from({length: count}, (_, index) => {
          const engine = index < webkit ? 'webkit' : 'chromium';
          return {id: 'browser-' + index, setupClass: engine, seconds: setupEstimate[engine], tests: []};
        });
        const reserved = weighted.filter(requiresWebKit).slice(0, webkit);
        for (const [index, item] of reserved.entries()) {
          lanes[index].tests.push(item.task.id);
          lanes[index].seconds += item.seconds;
        }
        const remaining = weighted.filter(entry => !reserved.includes(entry));
        const ordered = constrainedFirst ? [...remaining.filter(requiresWebKit), ...remaining.filter(item => !requiresWebKit(item))] : remaining;
        for (const item of ordered) {
          const eligible = requiresWebKit(item) ? lanes.slice(0, webkit) : lanes;
          const lane = eligible.reduce((a, b) => b.seconds < a.seconds ? b : a);
          lane.tests.push(item.task.id);
          lane.seconds += item.seconds;
        }
        if (lanes.some(lane => !lane.tests.length)) continue;
        const wall = Math.max(...lanes.map(lane => lane.seconds));
        const total = lanes.reduce((sum, lane) => sum + lane.seconds, 0);
        candidates.push({lanes, wall, total});
      }
    }
  }
  if (!candidates.length) throw Error('Browser suite cannot fit runner capacity');
  // Retain the conservative decision rule for the <=6-lane reference.
  // Larger full plans must save at least 45s under a 25% runner-seconds budget.
  let best;
  for (const candidate of candidates.filter(c => c.lanes.length <= Math.min(6, limit))) {
    if (!best || (best.wall - candidate.wall >= 45 && candidate.total - best.total <= (best.wall - candidate.wall) * 1.5)) best = candidate;
  }
  if (limit <= 6) return best;
  const faster = candidates.filter(c => c.lanes.length > 6 && c.wall <= best.wall - 45 && c.total <= best.total * 1.25);
  if (!faster.length) return best;
  faster.sort((a, b) => a.wall - b.wall || a.total - b.total || a.lanes.length - b.lanes.length);
  const floor = faster[0].wall;
  return faster.filter(c => c.wall <= floor + 30)
    .sort((a, b) => a.lanes.length - b.lanes.length || a.total - b.total || a.wall - b.wall)[0];
}

function lptPartition(items, laneCount, idFor, setupSec) {
  const lanes = Array.from({length: laneCount}, (_, i) => ({
    id: idFor(i),
    setupClass: 'chromium-python',
    seconds: setupSec,
    tests: [],
  }));
  const sorted = [...items].sort((a, b) => b.seconds - a.seconds || (a.task.id < b.task.id ? -1 : 1));
  for (const item of sorted) {
    const target = lanes.reduce((a, b) => b.seconds < a.seconds ? b : a);
    target.tests.push(item.task.id);
    target.seconds += item.seconds;
  }
  return lanes.filter(l => l.tests.length > 0);
}

/**
 * Dynamically partitions Grade 12 preview tasks across balanced lanes using
 * verified historical durations (and calibrated turbo-baseline.json).
 * - Eliminates the V1 20m44s student-2 bottleneck via 3 balanced student lanes.
 * - Consolidates 12 tiny socrates lanes into 4 balanced lanes (3 shards each),
 *   cutting 8 runners and eliminating GitHub Actions 20-runner queue stalls.
 * - When >= 2 preview lanes exist, separates g12-staged into a dedicated
 *   single-build `g12-stage` producer lane so downstream lanes unpack a
 *   manifest-verified candidate artifact instead of rebuilding 8-14 times.
 */
function scheduleG12Lanes(selectedG12, strategy, history = []) {
  if (!selectedG12.length) return {sharedStage: false, lanes: []};
  const {runtime, setup} = g12Samples(history);
  const setupSec = estimate(setup, defaultSetup['chromium-python']);
  const weighted = selectedG12.map(task => ({
    task, seconds: taskSeconds(task, runtime, calibrated.g12Seconds),
  }));

  // Single-lane fast path for isolated SOCRATES data-only strategy or small G12 subsets (< 350s total without shards)
  const socratesItems = weighted.filter(({task}) => socratesShardSet.has(task.id));
  const studentItems = weighted.filter(({task}) => studentIdSet.has(task.id));
  const stageItem = weighted.find(({task}) => task.id === 'g12-staged');
  const primaryItems = weighted.filter(({task}) =>
    task.id !== 'g12-staged' && !socratesShardSet.has(task.id) && !studentIdSet.has(task.id));

  const totalWorkSec = weighted.reduce((sum, item) => sum + item.seconds, 0);
  if (strategy === 'grade-12-socrates' || (!socratesItems.length && totalWorkSec <= 360)) {
    // Keep g12-staged first in a single g12-preview lane to avoid extra job overhead.
    const ordered = [
      ...(stageItem ? [stageItem] : []),
      ...primaryItems,
      ...studentItems,
      ...socratesItems,
    ];
    return {
      sharedStage: false,
      lanes: [{
        id: 'g12-preview',
        setupClass: 'chromium-python',
        seconds: Number((setupSec + ordered.reduce((s, x) => s + x.seconds, 0)).toFixed(1)),
        tests: ordered.map(x => x.task.id),
      }],
    };
  }

  const lanes = [];
  // Primary lane: math, exam, fusion, auth, infinity
  if (primaryItems.length) {
    lanes.push({
      id: 'g12-preview',
      setupClass: 'chromium-python',
      seconds: Number((setupSec + primaryItems.reduce((s, x) => s + x.seconds, 0)).toFixed(1)),
      tests: primaryItems.map(x => x.task.id),
    });
  }

  // Student browser lanes: 1 to 3 balanced lanes based on total work (~550-650s target per lane)
  if (studentItems.length) {
    const studentTotal = studentItems.reduce((s, x) => s + x.seconds, 0);
    const desiredStudentLanes = Math.min(
      MAX_G12_STUDENT_LANES,
      studentItems.length,
      Math.max(1, Math.ceil(studentTotal / 650)),
    );
    const studentLanes = lptPartition(
      studentItems,
      desiredStudentLanes,
      index => index === 0 ? 'g12-preview-student' : 'g12-preview-student-' + (index + 1),
      setupSec,
    );
    for (const lane of studentLanes) {
      lane.seconds = Number(lane.seconds.toFixed(1));
      lanes.push(lane);
    }
  }

  // SOCRATES preflight lanes: pack 12 shards into 4 balanced lanes (3 shards each, ~430-460s/lane)
  if (socratesItems.length) {
    const desiredSocratesLanes = Math.min(
      MAX_G12_SOCRATES_LANES,
      socratesItems.length,
      Math.max(1, Math.ceil(socratesItems.length / 3)),
    );
    const socratesLanes = lptPartition(
      socratesItems,
      desiredSocratesLanes,
      index => 'g12-preview-socrates-' + (index + 1),
      setupSec,
    );
    for (const lane of socratesLanes) {
      lane.seconds = Number(lane.seconds.toFixed(1));
      lanes.push(lane);
    }
  }

  const sharedStage = Boolean(stageItem) && lanes.length >= 2;
  if (stageItem) {
    if (sharedStage) {
      // Dedicated single-build producer lane (no browser/Python install needed; runs in ~35s).
      lanes.unshift({
        id: 'g12-stage',
        setupClass: 'tooling',
        seconds: Number((30 + stageItem.seconds).toFixed(1)),
        tests: [stageItem.task.id],
      });
    } else if (lanes.length) {
      lanes[0].tests.unshift(stageItem.task.id);
      lanes[0].seconds = Number((lanes[0].seconds + stageItem.seconds).toFixed(1));
    } else {
      lanes.push({
        id: 'g12-preview',
        setupClass: 'chromium-python',
        seconds: Number((setupSec + stageItem.seconds).toFixed(1)),
        tests: [stageItem.task.id],
      });
    }
  }

  return {sharedStage, lanes};
}

module.exports = {
  runner,
  maxLanes,
  MAX_G12_STUDENT_LANES,
  MAX_G12_SOCRATES_LANES,
  schedule,
  scheduleG12Lanes,
  validDuration,
};
