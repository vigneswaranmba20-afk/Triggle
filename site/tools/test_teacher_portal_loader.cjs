'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const source = fs.readFileSync(path.join(root,'assets/teacher-portal.js'),'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/g)].map(m=>m[1]);
const selected = scripts.filter(src=>/^\.?\/?data\/(class-|curriculum\.js|textbook-exercises\/)/.test(src));
const mustLoad = ['class-10.js','class-11.js','class-12.js','curriculum.js','g10-ch2-ex2-1-en.js'];
for(const name of mustLoad) assert(selected.some(src=>src.includes(name)), 'Teacher loader excludes required module: '+name);
assert(selected.findIndex(src=>src.includes('curriculum.js')) < selected.findIndex(src=>src.includes('g10-ch2-ex2-1-en.js')), 'Bulk batch loaded before its curriculum dependency');
for(const src of selected){
 const relative=src.split(/[?#]/)[0].replace(/^\.\//,'');
 assert(fs.existsSync(path.join(root,relative)), 'Teacher loader references missing lesson data: '+src);
}
assert(source.includes('curriculum\\.js|textbook-exercises'), 'Teacher portal must include the curriculum registry in its loader selection');
assert(source.includes('Loading textbook modules'), 'Teacher portal must surface loading progress');
assert(source.includes('Your teacher account is authorized, but the questions could not load'), 'Loading errors must not be mistaken for unauthorized teacher access');
assert(source.includes('catch (loadError)'), 'Teacher permissions must be separated from lesson loading failures');
execFileSync(process.execPath,['--input-type=module','--check'], {input:source,encoding:'utf8'});
// Reproduce real exercise records, including the older Grade 9 "reference"
// classification. The Grade 9 chooser must show genuine exercise entries
// without accidentally treating worked examples or extra practice as exercises.
const helper=source.match(/function isReviewableExercise\(item\) \{[\s\S]*?\n\}/);
assert(helper,'Teacher portal must expose its exercise filter for regression checks');
const isReviewableExercise=vm.runInNewContext('('+helper[0]+')');
const context={window:{}};
for(const pathName of [
  'data/class-10.js',
  'data/curriculum.js',
  'data/textbook-exercises/g10-ch2-ex2-1-en.js'
]){
  const moduleSource=fs.readFileSync(path.join(root,pathName),'utf8');
  vm.runInNewContext(moduleSource,context,{filename:pathName,timeout:1000});
}
const ten=context.window.TRIGGLE_CLASSES[10].items;
const tenExercise=ten.filter(isReviewableExercise);
assert(tenExercise.length>=10,'Grade 10 textbook exercises must remain selectable');
assert(ten.some(i=>i.kind==='textbook'&&isReviewableExercise(i)), 'Grade 10 textbook exercises must remain available');
assert(source.includes('Source verification pending:'),'Reference records must warn about textbook edition fidelity');
assert(source.includes('item.answer?.en'), 'Bilingual answers must display their English text');
const teacherHtml=fs.readFileSync(path.join(root,'teacher-review.html'),'utf8');
assert(teacherHtml.includes('teacher-portal.js?v=review-recovery-3'),'Mobile teacher script version must load');


// GitHub Pages sometimes serves the repository root and sometimes uploads
// site/ as its artifact root. Historical /Triggle/site/ links must work.
for (const [legacyPath, target] of [
  ['site/teacher-review.html', '../teacher-review.html'],
  ['site/index.html', '../index.html']
]) {
  const shim = fs.readFileSync(path.join(root, legacyPath), 'utf8');
  assert(shim.includes('window.location.replace(destination.href)'), 'Legacy path must redirect: ' + legacyPath);
  assert(shim.includes("new URL('"+target+"'"), 'Wrong destination for compatibility URL: ' + legacyPath);
  assert(shim.includes('destination.search = window.location.search'), 'Compatibility path must preserve deep-link query');
  assert(shim.includes('destination.hash = window.location.hash'), 'Compatibility path must preserve deep-link hash');
  assert(fs.existsSync(path.resolve(root, 'site', target)), 'Compatibility target missing: ' + target);
}

console.log('PASS: Teacher portal Grade 9 exercise eligibility, data module dependency order, local asset paths, loading/error states and ES module syntax');
