'use strict';
/* Release-gate assertions for the shared Grade 9–12 math-first reader.
   Textbook source fidelity is covered independently by existing exact-text tests. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync('site/'+p,'utf8');
const app=read('assets/app.js'),hub=read('assets/chapter-hub.js');
const activities=read('assets/textbook-activities.js'),html=read('index.html');
const css=read('assets/math-first.css'),sw=read('service-worker.js');
for(const [path,body] of [['app.js',app],['chapter-hub.js',hub],['textbook-activities.js',activities]]){
 new vm.Script(body,{filename:path});
}
// Release gate: chapter cards NEVER bypass section choices, and sections NEVER
// bypass the complete worked-example/exercise list.
assert(app.includes('function selectChapter(chapter)'), 'Explicit chapter-menu route missing');
assert(app.includes('homeView=false;classIndex=false;chapterOverview=chapter;chapterSection=null;conceptIndex=null;'), 'Chapter card must open its hub');
assert(hub.includes("if(section==='exercises')"), 'Exercises card must open the numbered exercise index');
assert(!app.includes('current=exercises[0]'), 'Exercises section must not bypass the exercise index');
assert(app.includes('exercises.filter(item=>item.exercise===current.exercise)'), 'Textbook Previous/Next must be exercise-scoped');
assert(app.includes('function openChapterSection(section,chapter=chapterOverview,concept=null)'), 'Section navigation missing');
assert(app.includes("b.onclick=()=>openPath(c.type,b)"), 'Chapter chevron must invoke chapter picker');
assert(app.includes("for(const c of chapterList())"), 'Chapter picker must list active-class chapters');
assert(app.includes("choose:()=>selectChapter(c)"), 'Chapter selection must open the selected chapter menu');
assert(app.includes("openChapterSection(section,chapter);"), 'Exercise section navigation must remain available');
assert(app.includes('if(chapterOverview)questionOrigin={grade,chapterId:chapterOverview.id,section:chapterSection}'), 'Return-to-list destination must be tracked');
assert(!html.includes('id="chapterMenuBtn"'), 'Remove redundant question-page Chapter sections button');
assert(!app.includes('openChapterMenu('), 'Chapter breadcrumbs must not secretly open section menus');
assert(hub.includes("section==='activities'||section==='quizzes'"),'No duplicate Thinking Corner/quiz landing titles');
assert(!activities.includes("const h=document.createElement('h3')"),'Do not repeat Thinking Corner heading');
assert(activities.includes('card.open=index===0'),'First activity must open');
assert(activities.includes("const raw=pick(item.answer,lang)"),'Original explanation text remains source of truth');
assert(activities.includes('cardinalityTable(raw,body,lang)'),'Cardinality activity must use a real table');
assert(activities.includes('document.createElement(\'table\')'),'No fake paragraph-table');
assert(html.includes('id="diagramCompareAnswer"'),'Glass viewer must contain compared answer');
assert(app.includes("$('diagramCompareAnswer').innerHTML=$('answerText').innerHTML"),'Figure must display same final answer without modifying mathematics');
assert(css.includes('body.textbook-reader .lesson-card>#answerBox{order:4}'),'Legacy answer reference stays in reading order');
assert(app.includes("appendFinalStep(rows);\n  $('stepsList').replaceChildren(rows);"),'All steps end with the styled answer before insertion');
assert(css.includes('body.textbook-reader .lesson-card>#stepsRegion{order:7}'),'Reasoning follows answer on mobile');
assert(css.includes('backdrop-filter:blur(14px)'),'Glass figure panel missing');
assert(css.includes('@media(prefers-reduced-transparency:reduce)'),'Opaque fallback missing');
assert(css.includes('grid-template-areas:"chapters chapters" "previous next"'),'Reader navigation must reserve two compact rows');
assert(css.includes('body.textbook-reader .page-controls{'),'Shared reader navigation missing');
assert(html.includes('math-first.css?v=standard-20261111'),'Updated chapter-navigation CSS must load');
const glass=/\.figure-dialog\{[\s\S]*?background:rgba\(239,232,250,\.68\)!important/.test(css);
assert(glass,'Venn dialog must be visibly translucent, not nearly opaque');
assert(html.includes('textbook-activities.js?v=math-first-1'),'New activities renderer not versioned');
assert(html.includes('chapter-hub.js?v=g10-ch2-top-next-20261116-1'),'Updated chapter hub must load without regressing matrix Concepts');
assert(html.includes('g10-ch2-gp-sum.js?v=gp-discovery-20261116-1'),'GP discovery lab stays available');
assert(html.includes('app.js?v=exercise-index-all-grades-20261115-1'),'Current single-solution reader and fixed Chapter 2 navigation must load');
assert(sw.includes("'./assets/math-first.css'"),'Offline shell must include new CSS');
assert.match(sw,/^const CACHE=['\"]triggle-[a-z0-9-]*[0-9][a-z0-9-]*['\"];?/m,'Offline cache must use a versioned Triggle namespace');
assert(css.includes('body.textbook-reader .question-return button{'),'Single quiet return control must be styled');
assert(!css.includes('body.textbook-reader #chapterMenuBtn{'),'No leftover chapter-section visual clutter');
assert(html.includes('id="pathHint"'),'Chapter dialog should identify the active class');
assert(app.includes("hint.textContent=ui('class')+' '+grade"),'Chapter picker must communicate the active class in both languages');
assert(read('assets/ver-glyph.css').includes('.ver-glyph .path-options {'),'All selection dialogs must use the shared scrollable list');
assert(!html.includes('id="diagramCaption"'),'Remove visually cluttering metadata caption from modal');
assert(!app.includes("$('diagramCaption').textContent"),'Removed figure caption must not cause a null dereference');
assert(!html.includes('id="chapterMenuBtn"'),'Do not reintroduce old reader clutter');
assert(html.includes('assets/app.css?v=exercise-index-20261115-1'),'Updated app CSS must be loaded');
const home=read('assets/discovery.js');
new vm.Script(home,{filename:'discovery.js'});
assert(html.includes('assets/discovery.js?v=g12-concepts-1'),'Load current minimal home renderer with matrix concept coverage');
assert(html.includes('assets/discovery.css?v=minimal-home-1'),'Load minimal home styling');
assert(home.includes('discover-home-minimal'),'Keep the compact student home');
assert(!home.includes('const heroSvg='),'Remove obsolete promotional hero SVG');
assert(!home.includes('discover-method-grid'),'No extra home marketing section');
assert(!home.includes('discover-feature'),'No featured promo on home');
assert(!/discover-home-recent|discover-resume-card|discover-no-recent/.test(home),'Keep learning history out of the home UI');
console.log('PASS: chapter → section → list → question navigation, truthful fallbacks, quiz/activity first content, accessible figure comparison, mobile layout and offline cache');
