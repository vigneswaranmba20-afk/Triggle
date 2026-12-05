'use strict';

const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const languages = ['en', 'ta'];

function exerciseInventory(rows, routeFor) {
  const exercises = {};
  const ids = new Set();
  for (const row of rows) {
    assert(row.id && row.exercise && !ids.has(row.id), `Missing or repeated exercise identity: ${row.id}`);
    ids.add(row.id);
    (exercises[row.exercise] ??= []).push({id: row.id, route: routeFor(row)});
  }
  return exercises;
}

function readInventory(root) {
  const app = path.join(root, 'site');
  const read = name => fs.readFileSync(path.join(app, name), 'utf8');
  const json = name => JSON.parse(read(name));
  const html = read('index.html');
  const manifest = JSON.parse(html.match(/^  const index=(.+);$/m)[1]);
  const release = html.match(/data-student-release="([^"]+)"/)[1];
  assert.equal(manifest.grade12Mode, 'PUBLIC');
  assert.equal(manifest.grade12Preview, true);
  const content = {window: {}};
  vm.runInNewContext(read('g12-preview/infinity-content.js'), content, {timeout: 1000});
  const infinity = content.window.InfinityContent;
  const concepts = [...infinity.legacyConcepts, ...infinity.lessons];
  const g12Questions = json('g12-preview/questions.json');
  const chapters = [];
  const assets = new Set([...Object.values(manifest.packs), ...Object.values(manifest.search)].flat());
  for (const asset of assets) {
    assert(asset.startsWith('./assets/') && !asset.includes('..') && read(asset).length > 0, asset);
  }
  for (const grade of [9, 10]) {
    const search = json(manifest.search[grade]);
    for (const chapter of manifest.chapters.filter(id => id.startsWith(`g${grade}-`))) {
      assert(manifest.packs[chapter], `Missing chapter pack: ${chapter}`);
      const prefix = `/site/?class=${grade}&chapter=${chapter}`;
      const keys = Object.keys(manifest.ids[grade]).filter(id => manifest.ids[grade][id] === chapter);
      const pack = read(manifest.packs[chapter]).match(/^window\.TriggleChapterPayload=JSON\.parse\((.+)\);$/m);
      assert(pack, `Missing chapter payload: ${chapter}`);
      const rows = JSON.parse(JSON.parse(pack[1])).items;
      const routeFor = ({id}) => `${prefix}&question=${encodeURIComponent(id)}`;
      for (const row of rows) {
        assert.equal(manifest.ids[grade][row.id], chapter, row.id);
      }
      assert.equal(new Set(keys).size, rows.length, chapter);
      chapters.push({
        grade, chapter, languages, route: prefix, renderer: 'chapter hub',
        conceptIndex: `${prefix}&section=concepts`,
        conceptCount: manifest.conceptCounts[chapter],
        conceptRoutes: Array.from({length: manifest.conceptCounts[chapter]}, (_, index) =>
          `${prefix}&section=concepts&concept=${index}`),
        exercises: exerciseInventory(rows, routeFor),
        searchEntries: keys.filter(id => Object.hasOwn(search, id)).length,
      });
    }
  }
  const g12Ids = new Set();
  const conceptRoutes = new Set();
  for (let chapter = 1; chapter <= manifest.grade12ChapterCount; chapter++) {
    const prefix = '/site/g12-preview/#';
    const entries = concepts.filter(entry => entry.chapter === chapter).map(entry => {
      const route = prefix + (entry.route || 'concept/' + entry.id);
      assert(!conceptRoutes.has(route), `Repeated Grade 12 concept route: ${route}`);
      conceptRoutes.add(route);
      return {id: entry.id, route, scene: entry.scene ?? null};
    });
    const rows = g12Questions.filter(row => row.chapter === chapter);
    for (const row of rows) {
      assert(!g12Ids.has(row.id), `Repeated Grade 12 ID: ${row.id}`);
      g12Ids.add(row.id);
    }
    assert(entries.length && rows.length, `Empty Grade 12 chapter: ${chapter}`);
    chapters.push({grade:12, chapter, languages, route: `${prefix}chapter-${chapter}`, renderer:'Grade 12 reader',
      conceptIndex: `${prefix}concepts-${chapter}`, concepts:entries,
      exercises: exerciseInventory(rows, row => prefix + row.id),
      assessment: `${prefix}practice/${chapter}`});
  }
  assert.equal(g12Ids.size, g12Questions.length);
  assert.equal(conceptRoutes.size, concepts.length);
  const library = {window: {}};
  vm.runInNewContext(read('data/video-showcase-catalog.js'), library, {timeout: 1000});
  const videos = library.window.TRIGGLE_VIDEO_CATALOG.videos.map(video => {
    const chapter = chapters.find(row => row.chapter === video.chapterId);
    assert(chapter && video.conceptIndex >= 0 && video.conceptIndex < chapter.conceptCount, video.id);
    assert.deepEqual(Object.keys(video.streams), ['en'], video.id);
    return {id:video.id, route:`${chapter.conceptIndex}&concept=${video.conceptIndex}`, stream:video.streams.en.src};
  });
  assert.equal(new Set(videos.map(video => video.id)).size, videos.length);
  const exams = [10, 12].map(grade => {
    const catalogue = json(grade === 12 ? 'exam-papers/g12/manifest.json' : 'exam-papers/manifest.json');
    const papers = catalogue.papers.map(({id, year, marks, pageRange, mathsOnlyPdf:pdf}) => {
      assert.equal(pageRange.end - pageRange.start + 1, pdf.pageCount, id);
      assert(pdf.path.startsWith('./pdfs/') && !pdf.path.includes('..'), id);
      assert(pageRange.start > 0 && pageRange.end <= pageRange.officialTotalPages, id);
      const route = '/site/exam-papers/' + pdf.path.slice(2);
      const bytes = fs.readFileSync(path.join(app, route.slice('/site/'.length)));
      assert.equal(bytes.length, pdf.fileSizeBytes, id);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), pdf.sha256, id);
      return {id, year, marks, pageRange, route, sha256:pdf.sha256};
    });
    assert.equal(new Set(papers.map(row => row.id)).size, papers.length);
    return {grade, papers};
  });
  return {release, chapters, exams, videos, assetCount:assets.size};
}

if (require.main === module) console.log(JSON.stringify(readInventory(process.argv[2]), null, 2));
module.exports = {readInventory};
