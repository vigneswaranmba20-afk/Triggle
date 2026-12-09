'use strict';

// Static, bounded proof over two immutable Git blobs. Candidate Python is never
// imported or evaluated by this detector. Unsupported changes fail closed.
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {root} = require('./registry.cjs');
const {dataPath, validKeys, socratesEdits, MAX_CHANGED} = require('./socrates-scope.cjs');
const sourcePattern = /^development\/g12\/edition2025\/ch([5-9]|1[0-2])_examples\.py$/;
const sourceChapter = file => Number(sourcePattern.exec(file)?.[1] || 0);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ordinary = c => c.status === 'M' && c.paths.length === 1 &&
  c.fromMode === '100644' && c.toMode === '100644' && c.binary === false;

function textbookPaths(changes) {
  if (!Array.isArray(changes) || changes.length < 1 || changes.length > 2 ||
      !changes.every(ordinary)) return null;
  const sources = changes.filter(c => sourceChapter(c.paths[0]));
  const overlays = changes.filter(c => c.paths[0] === dataPath);
  if (sources.length !== 1 || overlays.length > 1 || sources.length + overlays.length !== changes.length) return null;
  return {file: sources[0].paths[0], overlay: overlays[0] || null};
}

function validTextbookProof(proof, changes) {
  const scope = textbookPaths(changes);
  if (!scope || !proof || Object.keys(proof).sort().join(',') !== 'dataIds,sourceIds') return false;
  const {sourceIds, dataIds} = proof;
  if (!Array.isArray(sourceIds) || !Array.isArray(dataIds) || !sourceIds.length ||
      Boolean(dataIds.length) !== Boolean(scope.overlay)) return false;
  const chapter = sourceChapter(scope.file);
  return sourceIds.every(id => typeof id === 'string' && validKeys.has(id) &&
      id.startsWith('g12-ch'+chapter+'-example-'+chapter+'.')) &&
    dataIds.every(id => typeof id === 'string' && validKeys.has(id)) &&
    same(sourceIds, [...new Set(sourceIds)].sort()) &&
    same(dataIds, [...new Set(dataIds)].sort()) &&
    new Set([...sourceIds, ...dataIds]).size <= MAX_CHANGED;
}

function textbookEdits(base, candidate, changes, readSource, readSocrates) {
  const scope = textbookPaths(changes);
  if (!scope || !/^[a-f0-9]{40}$/.test(base) || !/^[a-f0-9]{40}$/.test(candidate)) return null;
  try {
    const before = readSource(base, scope.file), after = readSource(candidate, scope.file);
    if (typeof before !== 'string' || typeof after !== 'string' ||
        Buffer.byteLength(before) > 2*1024*1024 || Buffer.byteLength(after) > 2*1024*1024) return null;
    const sourceIds = JSON.parse(execFileSync('python3',
      [path.join(root, 'site/tools/ci/textbook-scope.py')], {
        input: JSON.stringify({chapter: sourceChapter(scope.file), before, after}),
        cwd: root, encoding: 'utf8', timeout: 15000, maxBuffer: 1024*1024,
        stdio: ['pipe','pipe','pipe'],
      }));
    const dataIds = scope.overlay ? socratesEdits(base, candidate, [scope.overlay], readSocrates) : [];
    const proof = {sourceIds, dataIds};
    return validTextbookProof(proof, changes) ? proof : null;
  } catch {
    return null;
  }
}

module.exports = {sourceChapter, textbookPaths, validTextbookProof, textbookEdits};
