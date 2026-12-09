'use strict';

const {byId, digest} = require('./registry.cjs');
const calibrated = require('./turbo-baseline.json');

const runner = 'ubuntu-24.04';
// Full audits may use six runners, but scoped audits retain the two-lane cap.
// The existing elapsed-time/runner-seconds tradeoff must still justify each lane.
const maxLanes = 6;
const defaultSetup = {chromium: 65, webkit: 250};

function validDuration(ms, max = 3300000) {
  return Number.isFinite(ms) && ms >= 0 && ms <= max;
}

// A recent median limits the influence of a stalled runner. The bounded upper
// estimate keeps heavier tests apart without letting one sample dominate.
function estimate(samples, fallback) {
  if (!samples.length) return fallback;
  const ordered = samples.map(ms => ms / 1000).sort((a, b) => a - b);
  const lower = ordered[Math.floor((ordered.length - 1) / 2)];
  const upper = ordered[Math.ceil((ordered.length - 1) * 0.8)];
  return Math.max(1, 0.8 * lower + 0.2 * Math.min(upper, lower * 2));
}

function browserSamples(history) {
  const runtime = new Map();
  const setup = {chromium: [], webkit: []};
  for (const {metrics, sha, runId, attempt} of history.slice(0, 3)) {
    if (!metrics || metrics.version !== 1 || metrics.digest !== digest ||
        metrics.sha !== sha || metrics.runId !== runId || metrics.attempt !== attempt ||
        !Array.isArray(metrics.lanes) || metrics.lanes.length > maxLanes + 4) continue;
    const seen = new Set();
    const browser = metrics.lanes.filter(lane => lane && /^browser-[0-5]$/.test(lane.id));
    if (!browser.length || new Set(browser.map(lane => lane.id)).size !== browser.length) continue;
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
    if (!valid || seen.size !== [...byId.values()].filter(task => task.group === 'browser').length) continue;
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

function schedule(browser, history = [], limit = maxLanes) {
  if (limit < 1 || limit > maxLanes || !Number.isInteger(limit) || !browser.length) throw Error('Invalid browser capacity');
  const {runtime, setup} = browserSamples(history);
  const setupEstimate = Object.fromEntries(Object.entries(defaultSetup).map(([engine, fallback]) =>
    [engine, estimate(setup[engine], fallback)]));
  const weighted = browser.map(task => ({
    task, seconds: estimate(runtime.get(task.id) || [],
      calibrated.runner === runner && validDuration(calibrated.seconds[task.id], 3300) && calibrated.seconds[task.id] > 0
        ? calibrated.seconds[task.id] : task.seconds),
  })).sort((a, b) => b.seconds - a.seconds || (a.task.id < b.task.id ? -1 : 1));
  const webkitTasks = weighted.filter(({task}) => task.engines.includes('webkit')).length;
  let best;
  for (let count = 1; count <= Math.min(limit, browser.length); count++) {
    for (let webkit = webkitTasks ? 1 : 0; webkit <= Math.min(2, webkitTasks, count); webkit++) {
      const lanes = Array.from({length: count}, (_, index) => {
        const engine = index < webkit ? 'webkit' : 'chromium';
        return {id: 'browser-' + index, setupClass: engine, seconds: setupEstimate[engine], tests: []};
      });
      // Reserve a WebKit task on every lane we pay to provision for WebKit.
      const reserved = weighted.filter(({task}) => task.engines.includes('webkit')).slice(0, webkit);
      for (const [index, item] of reserved.entries()) {
        lanes[index].tests.push(item.task.id);
        lanes[index].seconds += item.seconds;
      }
      for (const item of weighted.filter(entry => !reserved.includes(entry))) {
        const needsWebKit = item.task.engines.includes('webkit');
        const eligible = needsWebKit ? lanes.slice(0, webkit) : lanes;
        const lane = eligible.reduce((a, b) => b.seconds < a.seconds ? b : a);
        lane.tests.push(item.task.id);
        lane.seconds += item.seconds;
      }
      if (lanes.some(lane => !lane.tests.length)) continue;
      const wall = Math.max(...lanes.map(lane => lane.seconds));
      const total = lanes.reduce((sum, lane) => sum + lane.seconds, 0);
      if (!best || (best.wall - wall >= 45 && total - best.total <= (best.wall - wall) * 1.5)) {
        best = {lanes, wall, total};
      }
    }
  }
  if (!best) throw Error('Browser suite cannot fit runner capacity');
  return best;
}

module.exports = {runner, maxLanes, schedule, validDuration};
