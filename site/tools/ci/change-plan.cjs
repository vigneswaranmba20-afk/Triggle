'use strict';

const {execFileSync} = require('node:child_process');
const {root, tasks} = require('./registry.cjs');
const {dataPath} = require('./socrates-scope.cjs');
const {sourceChapter, validTextbookProof} = require('./textbook-scope.cjs');

const validSha = sha => typeof sha === 'string' && /^[a-f0-9]{40}$/.test(sha) && !/^0+$/.test(sha);
const utf8 = new TextDecoder('utf-8', {fatal: true});
const difficultyPath = 'development/g12/edition2025/difficulty.json';
const difficultyLevels = new Set(['easy', 'medium', 'hard']);
const questionId = /^g12-ch(?:[1-9]|1[0-2])-[a-z0-9.-]+$/;

function git(args) {
  return execFileSync('git', args, {cwd: root, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe']});
}

function resolveCommit(sha) {
  if (!validSha(sha) || git(['rev-parse', '--verify', sha + '^{commit}']).toString().trim() !== sha) {
    throw Error('Invalid or unavailable commit');
  }
  return sha;
}

function ancestor(base, candidate) {
  try {
    return validSha(base) && validSha(candidate) && git(['merge-base', base, candidate]).toString().trim() === base;
  } catch {
    return false;
  }
}

function parseDiff(raw, numstat) {
  const records = utf8.decode(raw).split('\0');
  const stats = utf8.decode(numstat).split('\0');
  if (records.pop() !== '' || stats.pop() !== '') throw Error('Invalid Git record terminator');
  const binary = new Set();
  const statPaths = new Set();
  for (let index = 0; index < stats.length;) {
    const record = /^(\d+|-)\t(\d+|-)\t([\s\S]*)$/.exec(stats[index++]);
    if (!record) throw Error('Invalid Git numstat record');
    const names = record[3] ? [record[3]] : [stats[index++], stats[index++]];
    if (names.some(name => !name)) throw Error('Invalid Git numstat path');
    for (const name of names) {
      statPaths.add(name);
      if (record[1] === '-' || record[2] === '-') binary.add(name);
    }
  }
  const changes = [];
  for (let index = 0; index < records.length;) {
    const header = /^:([0-7]{6}) ([0-7]{6}) [a-f0-9]+ [a-f0-9]+ ([ACDMRTUXB])(?:\d+)?$/.exec(records[index++]);
    if (!header) throw Error('Unsupported Git raw record');
    const names = [records[index++]];
    if (['R', 'C'].includes(header[3])) names.push(records[index++]);
    if (names.some(name => !name || !statPaths.has(name))) throw Error('Missing Git diff path');
    changes.push({
      status: header[3], paths: names, fromMode: header[1], toMode: header[2],
      binary: names.some(name => binary.has(name)),
    });
  }
  return changes;
}

function diff(base, candidate) {
  resolveCommit(base);
  resolveCommit(candidate);
  const args = ['--no-ext-diff', '--no-textconv', '--no-renames', '-M', '-C', '-z', base, candidate, '--'];
  return parseDiff(git(['diff', '--raw', ...args]), git(['diff', '--numstat', ...args]));
}

function isDifficultyEdit(changes) {
  if (changes.length !== 1) return false;
  const {status, paths, fromMode, toMode, binary} = changes[0];
  return status === 'M' && paths.length === 1 && paths[0] === difficultyPath &&
    fromMode === '100644' && toMode === '100644' && binary === false;
}

function difficultyDocument(text) {
  const data = JSON.parse(text);
  // Canonical encoding also rejects duplicate keys before JSON.parse can
  // collapse them into a single decision.
  if (JSON.stringify(data, null, 2) + '\n' !== text ||
      !data || Object.keys(data).sort().join(',') !== 'levels,review') {
    throw Error('Noncanonical difficulty document');
  }
  for (const values of [data.levels, data.review]) {
    if (!values || Object.getPrototypeOf(values) !== Object.prototype ||
        Object.keys(values).some(key => !questionId.test(key))) {
      throw Error('Invalid difficulty record IDs');
    }
  }
  if (Object.values(data.levels).some(value => !difficultyLevels.has(value)) ||
      Object.values(data.review).some(value => typeof value !== 'string' || !value.trim())) {
    throw Error('Invalid difficulty decisions');
  }
  return data;
}

function difficultyEdits(base, candidate, changes, blob = sha => utf8.decode(git(['show', sha + ':' + difficultyPath]))) {
  if (!validSha(base) || !validSha(candidate) || !isDifficultyEdit(changes)) return [];
  try {
    const before = difficultyDocument(blob(base));
    const after = difficultyDocument(blob(candidate));
    const ids = Object.keys(before.levels).sort();
    if (JSON.stringify(before.review) !== JSON.stringify(after.review) ||
        ids.length !== Object.keys(after.levels).length ||
        ids.some(id => !Object.hasOwn(after.levels, id))) return [];
    return ids.filter(id => before.levels[id] !== after.levels[id]);
  } catch {
    return [];
  }
}

function cacheRevisionOnly(file, base, candidate) {
  try {
    const replaceRevision = sha => utf8.decode(git(['show', sha + ':' + file]))
      .replace(/^(const CACHE\s*=\s*['"])[\w.-]+(['"]\s*;\s*)$/m, '$1<revision>$2');
    return replaceRevision(base) === replaceRevision(candidate);
  } catch {
    return false;
  }
}

function classify(changes, base, candidate, textbookProof = null) {
  const provenTextbook = validTextbookProof(textbookProof, changes);
  const domains = new Set(['smoke']);
  const reasons = new Set();
  const unresolved = new Set();
  let tier = 'Express';

  for (const change of changes) for (const file of change.paths) {
    if (!['A', 'M'].includes(change.status) || change.toMode !== '100644' ||
        (change.status === 'M' && change.fromMode !== change.toMode)) {
      unresolved.add('Divergent file identity or mode: ' + file);
    }

    if (file === difficultyPath && !change.binary) {
      reasons.add('Class 12 difficulty feeds the reader, exam filters and INFINITY. Keep all Class 12 domains.');
      domains.add('g12');
    } else if (file === dataPath && !change.binary) {
      reasons.add('Isolated SOCRATES data; targeted execution requires canonical data and verified baseline proof.');
      domains.add('g12-socrates');
    } else if (provenTextbook && sourceChapter(file)) {
      reasons.add('Static question-level formatting proof; preserve all Grade 12 and shared dependencies.');
      domains.add('g12');
      tier = 'Precision';
    } else if (file === 'development/g12/web/reader.css' && !change.binary) {
      reasons.add('Class 12 reader styles affect bilingual mobile reader, workshop, exam and INFINITY routes.');
      domains.add('g12');
      tier = 'Precision';
    } else if (/^(development\/g12\/|site\/exam-papers\/|docs\/exam-intelligence\/|site\/assets\/g12-)/.test(file)) {
      unresolved.add('Class 12 reader, edition/build, INFINITY or public exam integration: ' + file);
    } else if (/^(site\/videos\/|site\/assets\/video-posters\/|site\/data\/video-lessons\.json$|site\/video-factory\/)/.test(file)) {
      domains.add('media');
      unresolved.add('Lesson provenance, changed-record coverage and playback isolation require review: ' + file);
    } else if (/^site\/data\/(?:textbook-(?:exercises|examples)\/|real-numbers\/|class-[0-9]+\.js$)/.test(file)) {
      unresolved.add('Curriculum record and transitive route coverage are unproven: ' + file);
    } else if (file === 'site/service-worker.js' && !change.binary && cacheRevisionOnly(file, base, candidate)) {
      unresolved.add('Service-worker revision changed; verify offline cache lifecycle and staged builds.');
    } else if (/^(\.github\/|site\/tools\/|package(?:-lock)?\.json$|site\/service-worker\.js$|teacher-review\/|android\/|tools\/|capacitor\.config\.json$)/.test(file)) {
      unresolved.add('Shared CI, build, security, dependency, test harness or cache behavior: ' + file);
    } else {
      unresolved.add('No audited dependency mapping: ' + file);
    }
  }

  if (!changes.length) unresolved.add('No changed paths to classify');
  if (unresolved.size) tier = 'Fortress';
  for (const reason of unresolved) reasons.add(reason);
  const selection = tasks.filter(task => tier === 'Fortress' ||
    task.domains.includes('shared') || task.domains.some(domain => domains.has(domain)) ||
    (domains.has('g12') && task.domains.some(domain => domain.startsWith('g12-'))));
  return {tier, domains: [...domains], reasons: [...reasons], ids: selection.map(task => task.id)};
}

module.exports = {ancestor, classify, diff, difficultyEdits, git, isDifficultyEdit, parseDiff, questionId, resolveCommit, validSha};
