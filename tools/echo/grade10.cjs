// Use the same data scripts and preparation step as the maintained reader.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const site = path.resolve(__dirname, '../../site');
const html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
const window = {};
const context = vm.createContext({ window, console });
context.globalThis = window;
for (const match of html.matchAll(/<script(?: defer)? src="\.\/(data\/[^"?]+)(?:\?[^"]*)?"><\/script>/g)) {
  vm.runInContext(fs.readFileSync(path.join(site, match[1]), 'utf8'), context, { filename: match[1] });
}
const grade = require('../../site/assets/student-records.js')(window)[10];
process.stdout.write(JSON.stringify(grade.items.filter(q => ['textbook', 'textbook-example'].includes(q.kind))
  .map(({ id, chapter, exercise, label, kind, q, questionMath, options, diagram }) =>
    ({ id, chapter: Number(chapter), exercise, label, kind, q, questionMath, options, diagram: diagram || false }))));
