'use strict';

// Additive evidence only: a literal source reference can retain a test, but the
// absence of a reference never proves that a runtime change is independent.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');

const sha256 = value => createHash('sha256').update(value).digest('hex');
const scriptPattern = /(?:^|[\s"'])((?:[\w.-]+\/)+[\w.-]+\.(?:cjs|mjs|py|sh))(?=$|[\s"'])/g;

function inspectTaskSources(tasks, root) {
  const packageScripts = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).scripts;
  const contents = new Map();
  const consumers = new Map();
  const taskFingerprints = new Map();
  const taskSources = new Map();
  const unavailable = [];

  function read(file) {
    if (!contents.has(file)) contents.set(file, fs.readFileSync(path.join(root, file), 'utf8'));
    return contents.get(file);
  }
  function existing(candidate) {
    const absolute = path.resolve(candidate);
    const relative = path.relative(root, absolute).split(path.sep).join('/');
    if (relative.startsWith('../') || path.isAbsolute(relative)) return null;
    try { return fs.statSync(absolute).isFile() ? relative : null; } catch { return null; }
  }
  function commandSources(command, parents = [], definitions = new Map()) {
    const result = new Set([...command.matchAll(scriptPattern)].map(match => match[1]));
    for (const match of command.matchAll(/\bnpm run ([\w:-]+)/g)) {
      const name = match[1];
      if (!parents.includes(name) && typeof packageScripts[name] === 'string') {
        definitions.set(name, packageScripts[name]);
        for (const file of commandSources(packageScripts[name], [...parents, name], definitions)) result.add(file);
      }
    }
    const discovery = /-m unittest discover -s ([\w/.-]+) -p ['"]?([\w.*-]+)['"]?(?:\s|$)/.exec(command);
    if (discovery) {
      const pattern = new RegExp('^' + discovery[2].replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
      for (const name of fs.readdirSync(path.join(root, discovery[1]))) {
        if (pattern.test(name)) result.add(discovery[1] + '/' + name);
      }
    }
    return result;
  }

  for (const task of tasks) {
    try {
      const definitions = new Map();
      const sources = commandSources(task.command, [], definitions);
      // Dynamic imports and shell entry points are part of the test version.
      if (sources.has('development/g12/test_auth_security.mjs')) {
        sources.add('development/g12/test_review.mjs');
        sources.add('development/g12/test_live_reader.mjs');
      }
      if (sources.has('development/g12/test_browser.py') || sources.has('development/g12/socrates_preflight.py')) {
        sources.add('development/g12/test_matrix_spacing.py');
      }
      if (task.id.endsWith(' fusion-chromium')) {
        for (const file of ['test_ch2_browser.py', 'prism_fusion/test_math.py', 'prism_fusion/test_browser.py',
          'socrates/test_math.py', 'socrates/test_browser.py']) sources.add('development/g12/' + file);
      }
      if (/ infinity-(chromium|webkit)$/.test(task.id)) sources.add('development/g12/infinity/test_release_browser.cjs');
      if (!sources.size) throw Error('No inspectable command source');
      // Bind imported test/tool helpers too, without binding application inputs:
      // editing a lesson must not invalidate an otherwise unchanged test audit.
      for (const file of sources) {
        const source = read(file);
        for (const match of source.matchAll(/require\(['"](\.[^'"]+)['"]\)/g)) {
          const base = path.resolve(root, path.dirname(file), match[1]);
          const helper = [base, base + '.cjs', base + '.js', base + '.json'].map(existing).find(Boolean);
          if (helper && /^(?:site\/tools\/|tools\/|docs\/.*\/tests\/)/.test(helper)) sources.add(helper);
        }
      }
      const ordered = [...sources].sort();
      taskSources.set(task.id, ordered);
      taskFingerprints.set(task.id, sha256(JSON.stringify({
        command: task.command, group: task.group, engines: task.engines,
        domains: task.domains, inputs: task.inputs,
        scriptDefinitions: [...definitions].sort(([a], [b]) => a.localeCompare(b)),
        sources: ordered.map(file => [file, sha256(read(file))]),
      })));
      for (const file of ordered) {
        const source = read(file);
        if (!consumers.has(file)) consumers.set(file, new Set());
        consumers.get(file).add(task.id);
        const literals = /['"`]([^'"`\n\r]*\.(?:js|cjs|mjs|css|json|md|txt|py|sh|html|svg))['"`]/g;
        for (const match of source.matchAll(literals)) {
          const value = match[1];
          if (!value || /[${}\s*?]/.test(value) || value.includes('://')) continue;
          const candidates = value.startsWith('.')
            ? [path.resolve(root, path.dirname(file), value)]
            : [path.join(root, value), path.join(root, 'site', value),
              path.join(root, path.dirname(file), value), path.join(root, path.dirname(file), '..', value)];
          for (const input of new Set(candidates.map(existing).filter(Boolean))) {
            if (!consumers.has(input)) consumers.set(input, new Set());
            consumers.get(input).add(task.id);
          }
        }
      }
    } catch (error) {
      unavailable.push({id: task.id, reason: error.message});
      taskFingerprints.set(task.id, null);
    }
  }

  return {
    taskFingerprints,
    unavailable,
    consumersFor: file => [...(consumers.get(file) || [])].sort(),
    documentConsumers(file) {
      const basename = path.basename(file);
      return [...taskSources].filter(([, files]) => files.some(sourceFile => {
        const source = contents.get(sourceFile);
        // A basename reference is conservative for path.join(..., basename).
        return source.includes(file) || source.includes(basename);
      })).map(([id]) => id).sort();
    },
    digest: sha256(JSON.stringify([...taskFingerprints].sort(([a], [b]) => a.localeCompare(b)))),
  };
}

module.exports = {inspectTaskSources};
