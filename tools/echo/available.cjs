// Check candidate answer routes with the same availability rules as the Grade 10 reader.
const fs = require('node:fs');
const path = require('node:path');
const {hasWorked} = require('../../site/exam-papers/practice-availability.js');
const papers = path.resolve(__dirname,'../../site/exam-papers/papers');
const ids = [];
for (const file of fs.readdirSync(papers).filter(name => name.endsWith('.json'))) {
  const {index,prompts} = JSON.parse(fs.readFileSync(path.join(papers,file)));
  for (const q of index.questions) {
    if (hasWorked(q,prompts[q.id],index.solutions[q.id])) ids.push(q.id);
  }
}
process.stdout.write(JSON.stringify(ids));
