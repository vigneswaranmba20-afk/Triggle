'use strict';

// Assemble the public student entry point in a staged copy. Authoring scripts
// remain the inputs to the curriculum, teacher portal, and fidelity tools.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const os = require('node:os');
const {execFileSync} = require('node:child_process');
const prepareRecords = require('../assets/student-records.js');
const {buildCurriculumSync} = require('./build_curriculum_sync.cjs');
const {section: grade12SearchSection, writeGrade12SearchPages} = require('./grade12_search_pages.cjs');
const source = path.resolve(__dirname, '..');
const mathFile = 'data/g9-clear-math.js';
const appFile = 'assets/app.js';
const pwaFile = 'assets/triggle-pwa.js';
const syncFile = 'assets/curriculum-sync.js';
const androidBridgeFile = 'assets/android-bridge.js';
const workerFile = path.join(__dirname, 'student_service_worker.js');
const publicUrl = 'https://samacheermaths.in/site/';
const mirrorMeta = '<meta name="robots" content="noindex,follow" data-github-pages-mirror>';
const lessonScripts = new Set([
  'diagrams.js', 'probability-spinner.js', 'real-number-line.js', 'concept-figures.js',
  'katex.min.js', 'flow.js', 'math-notation.js', 'phase2-lab.js', 'textbook-activities.js',
  'living-concepts.js', 'set-venn-figures.js', 'diagramguard.js',
  'worked-example-display.js', 'quiet-reader.js', 'visual-lessons.js',
  'frontier-figure-tamil.js', 'frontier-exercise-hints.js', 'textbook-tamil-formula-labels.js',
]);
const classicTag = /<script(?: defer)? src="\.\/([^"?]+)(?:\?[^"<>]*)?"><\/script>/g;
const cssTag = /<link rel="stylesheet" href="\.\/assets\/([^"/?]+)(?:\?[^"<>]*)?">/g;
const grades = [9, 10];
const catalogFields = ['id', 'classNum', 'chapter', 'exercise', 'kind', 'duplicateOf', 'label'];
const json = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const read = file => fs.readFileSync(path.join(source, file), 'utf8');
const digest = input => crypto.createHash('sha256').update(input).digest('hex').slice(0, 16);

function sourceData(files, js) {
  const window = {};
  const context = vm.createContext({window, console});
  const changes = new Map();
  for (const file of files.filter(file => file.startsWith('data/'))) {
    const prior = JSON.stringify(window.TRIGGLE_CLASSES);
    const globals = new Map(Object.entries(window));
    new vm.Script(js.get(file), {filename:file}).runInContext(context, {timeout:5000});
    changes.set(file, {
      writesRecords: prior !== JSON.stringify(window.TRIGGLE_CLASSES),
      exports: Object.keys(window).filter(key => !['TRIGGLE_CLASSES', 'TRIGGLE_CURRICULUM'].includes(key) && globals.get(key) !== window[key]),
    });
  }
  // Match the source app's student-facing data, including its Tamil overlays.
  const classes = prepareRecords(window);
  const curriculum = window.TRIGGLE_CURRICULUM;
  assert(curriculum?.grades, 'Missing source curriculum');
  return {classes, curriculum, changes, window};
}

function lessonScopes(classes, curriculum) {
  const ids = {};
  const first = {};
  const chapterKeys = [];
  const lessons = new Map();
  for (const grade of grades) {
    const chapters = curriculum.grades.find(row => row.grade === grade).chapters;
    ids[grade] = {};
    first[grade] = classes[grade].items[0]?.id;
    for (const chapter of chapters) {
      chapterKeys.push(chapter.id);
      lessons.set(chapter.id, []);
    }
    for (const item of classes[grade].items) {
      const chapter = chapters.find(row => row.legacyQuestionIds.includes(item.id)) ||
        chapters.find(row => String(row.number) === String(item.chapter));
      assert(chapter, 'Missing chapter for ' + item.id);
      ids[grade][item.id] = chapter.id;
      lessons.get(chapter.id).push(item);
    }
  }
  return {ids, first, chapterKeys, lessons};
}

const grade9Topics = {
  algebra:3, geometry:4, coordinates:5, trigonometry:6, mensuration:7, statistics:8, probability:9,
};
const grade10Topics = {
  relations:1, numbers:2, algebra:3, geometry:4, coordinate:5, trig:6, mensuration:7, statistics:8,
};

function supportScope(file) {
  const name = path.basename(file);
  if (file === 'assets/g10-socrates.js') return 'lesson';
  if (/^assets\/g10-socrates-(?:visuals|figure-models)\.js$/.test(file)) return 'g10';
  const socratesChapter = /^data\/textbook-exercises\/g(9|10)-socrates-ch([1-9])\.js$/.exec(file);
  if (socratesChapter) return 'g'+socratesChapter[1]+'-ch'+socratesChapter[2];
  if (/^class-(?:9|10)\.js$/.test(name)) return 'g'+name.match(/\d+/)[0];
  if (lessonScripts.has(name)) return 'lesson';
  // These viewers capture their chapter's data as the script initializes.
  if (file.startsWith('assets/')) {
    if (/^g10-worked-example-(?:figures|visuals)\.js$/.test(name)) return 'g10';
    if (name==='g9-test.js' || /^g9-worked-example-figures\.js$/.test(name)) return 'g9';
    if (/^real-numbers-(?:journey|foundations)\.js$/.test(name)) return 'g9-ch2';
    if (name === 'set-language-journey.js') return 'g9-ch1';
    if (!/^g(?:9|10)-(?:ch\d|algebra|geometry|mensuration|statistics|probability)/.test(name) &&
        !/^why-step-g(?:9|10)\.js$/.test(name)) return 'common';
  }
  if (file.includes('/real-numbers/')) return 'g9-ch2';
  if (name === 'set-language-path.js') return 'g9-ch1';
  if (/^class-10-(?:ex1|chapter-1)/.test(name)) return 'g10-ch1';
  if (name.includes('g10-ch2-ch8-')) return 'g10';
  const chapter = name.match(/(?:^|-)g(9|10)-ch([1-9])(?:-|\.)/);
  if (chapter) return 'g'+chapter[1]+'-ch'+chapter[2];
  const explanation = name.match(/^why-step-g(9|10)-ex([1-9])/);
  if (explanation) return 'g'+explanation[1]+'-ch'+explanation[2];
  const grade9 = name.match(/^g9-([a-z]+)-/);
  const grade10 = name.match(/^g10-(?:frontier-)?([a-z]+)-/);
  if (grade9 && grade9Topics[grade9[1]]) return 'g9-ch'+grade9Topics[grade9[1]];
  if (grade10 && grade10Topics[grade10[1]]) return 'g10-ch'+grade10Topics[grade10[1]];
  const grade = name.match(/(?:^|-)g(9|10|12)(?:-|\.)/);
  return grade ? 'g'+grade[1] : 'common';
}

function counts(scope) {
  const stages = {
    'g9-ch1':scope.TRIGGLE_SET_PATH?.stages, 'g9-ch2':scope.TRIGGLE_REAL_PATH?.stages,
    'g9-ch3':scope.TRIGGLE_ALGEBRA_PATH?.stages, 'g9-ch4':scope.TRIGGLE_GEOMETRY_LESSONS,
    'g9-ch5':[...(scope.TRIGGLE_COORDINATE_LESSONS||[]),...(scope.TRIGGLE_G9_CH5_PATH?.stages||[])],
    'g9-ch6':scope.TRIGGLE_TRIGONOMETRY_LESSONS, 'g9-ch7':scope.TRIGGLE_MENSURATION_PATH?.stages,
    'g9-ch8':scope.TRIGGLE_STATISTICS_LESSONS, 'g9-ch9':scope.TRIGGLE_PROB_PATH?.stages,
    'g10-ch1':scope.TRIGGLE_RELATIONS_LESSONS,
  };
  for (let n=2; n<=8; n++) stages['g10-ch'+n]=scope['TRIGGLE_G10_CH'+n+'_PATH']?.stages;
  return Object.fromEntries(Object.entries(stages).map(([key,list])=>[key,list?.length||0]));
}

function grade9Math(code) {
  const shape = /\bconst records=(\[[\s\S]*?\]);\r?\nconst texts=(\{[\s\S]*?\});\r?\nconst diagramLabels=/;
  const data = code.match(shape);
  assert(data, 'Grade 9 math source format changed');
  return {
    records: JSON.parse(data[1]),
    script: code.replace(shape, () => 'const records=window.TriggleChapterPayload.math;\nconst texts=JSON.parse('+json(JSON.stringify(JSON.parse(data[2])))+');\nconst diagramLabels='),
  };
}

function bootSource(index) {
  return `(()=>{
  const index=${json(index)};
  const androidRelease=window.SamacheerAndroidRelease;
  const params=new URLSearchParams(location.search);
  const grade=params.get('class')==='10'?10:9;
  const has=(g,id)=>Object.prototype.hasOwnProperty.call(index.ids[g]||{},id);
  const chapter=(g,id)=>has(g,id)?index.ids[g][id]:null;
  function initialChapter(){
    if(params.has('class')&&!['9','10'].includes(params.get('class')))return null;
    const question=params.get('question');
    const chosen=params.get('chapter');
    if(!params.has('question')&&chosen&&index.chapters.includes(chosen)&&chosen.startsWith('g'+grade+'-'))return chosen;
    if(!params.has('question')&&!params.has('chapter'))return null;
    let last;
    try{last=JSON.parse(localStorage.getItem('triggle.lastByGrade.v119'))?.[grade];}catch{}
    return chapter(grade,question)||chapter(grade,last)||chapter(grade,index.first[grade]);
  }
  const current=initialChapter();
  const keys=current?['common','lesson','g'+grade,current]:['common','directory'];
  const home=!params.has('class')&&!params.has('chapter')&&!params.has('question');
  const inputs=keys.map(key=>index.packs[key]);
  if(current)inputs.push(index.readerStyle);
  const searched=new Set();
  const pending=new Map();
  const offlineAssets=new Set();
  const savedAssets=new Set();
  let savedChapter=false;
  let offlineTimer;
  function showUnavailable(){
    document.body.classList.remove('ver-starting','ver-static-home','home-active','discovery-active');
    document.querySelector('.app-shell').hidden=true;
    document.querySelector('.app-shell').style.display='none';
    const fallback=document.querySelector('#triggleUnavailable');
    fallback.hidden=false;
    fallback.querySelector('div[lang="'+document.documentElement.lang+'"] h1').focus();
  }
  function saveOffline(){
    const worker=navigator.serviceWorker?.controller;
    if(!worker||!navigator.onLine||document.body.classList.contains('ver-starting'))return;
    const resources=[...new Set([...offlineAssets,...performance.getEntriesByType('resource').map(entry=>entry.name)])]
      .filter(address=>!savedAssets.has(address));
    if(savedChapter&&!resources.length)return;
    const channel=new MessageChannel();
    const timeout=setTimeout(()=>channel.port1.close(),20000);
    channel.port1.onmessage=event=>{
      clearTimeout(timeout);
      channel.port1.close();
      if(event.data?.saved){
        savedChapter=true;
        for(const address of resources)savedAssets.add(address);
        document.documentElement.dataset.offlineReady='true';
      }
    };
    worker.postMessage({
      type:'triggle-save-offline',version:document.documentElement.dataset.studentRelease,
      chapter:current,resources
    },[channel.port2]);
  }
  for(const href of navigator.onLine&&!home?inputs:[]){
    const preload=document.createElement('link');
    preload.rel='preload';preload.as=href===index.readerStyle?'style':'script';preload.href=href;document.head.append(preload);
  }
  // Fetch the selected lesson alongside its scripts. Never delay the native
  // chapter or request a pack for the directory, a question or an exercise.
  const studyPack=current&&params.get('chapter')===current&&!params.has('question')&&
    params.get('section')==='concepts'&&params.has('concept')&&typeof fetch==='function'
    ?fetch('./revision/'+current+'.json').then(r=>r.ok?r.json():null).catch(()=>null):null;
  window.TriggleStudentRelease={
    studyPack,
    chapter:current,
    saveOffline,
    rememberOfflineAssets(files){
      for(const file of files)if(file)offlineAssets.add(new URL(file,location.href).href);
      clearTimeout(offlineTimer);
      offlineTimer=setTimeout(saveOffline,500);
    },
    home,
    grade12Preview:!!index.grade12Preview,
    grade12Mode:index.grade12Mode||'LOCKED',
    grade12ChapterCount:index.grade12ChapterCount,
    grade12Search:!!index.grade12Search,
    conceptCounts:index.conceptCounts,
    searchReady:g=>searched.has(g),
    loadSearch(g,items){
      if(!pending.has(g))pending.set(g,fetch(index.search[g]).then(response=>{
        if(!response.ok)throw Error('Search index '+response.status);
        return response.json();
      }).then(records=>{
        for(const item of items){
          const rec=records[item.id];if(!rec)continue;
          if(!Object.prototype.hasOwnProperty.call(item,'q'))item.q=rec.q??rec;
          if(!Object.prototype.hasOwnProperty.call(item,'title')&&rec.title)item.title=rec.title;
          if(!Object.prototype.hasOwnProperty.call(item,'topic')&&rec.topic)item.topic=rec.topic;
        }
        searched.add(g);
      }).finally(()=>pending.delete(g)));
      return pending.get(g);
    },
    open(g,route){
      if(androidRelease&&(!androidRelease.allowsGrade(g)||
        (route.chapter&&!androidRelease.chapterId(route.chapter,g))||
        (route.question&&!androidRelease.questionId(route.question,g))))return false;
      const target=route.chapter||chapter(g,route.question);
      if(!target||target===current)return false;
      const next=new URL(location.href);
      for(const key of ['class','chapter','question','browse','section','concept','practiceFrom'])next.searchParams.delete(key);
      next.searchParams.set('class',g);
      for(const [key,value] of Object.entries(route))if(value!=null)next.searchParams.set(key,value);
      location.assign(next.href);
      return true;
    },
    start(){
      const read=src=>new Promise((resolve,reject)=>{
        const css=src===index.readerStyle;
        const script=document.createElement(css?'link':'script');
        if(css){script.rel='stylesheet';script.href=src;}else script.src=src;
        if(home)script.fetchPriority='low';
        script.onload=resolve;script.onerror=reject;document.head.append(script);
      });
      const available=async()=>{
        if(navigator.onLine||!window.caches||window.Capacitor?.isNativePlatform?.()||document.documentElement.dataset.androidBundled==='1')return true;
        const name='triggle-lightspeed-'+document.documentElement.dataset.studentRelease;
        if(!(await caches.has(name)))return false;
        const cache=await caches.open(name);
        return (await Promise.all(inputs.map(input=>cache.match(input)))).every(Boolean);
      };
      available().then(ok=>ok?Promise.all(inputs.map(read)):Promise.reject()).then(async()=>{
        if(window.SamacheerSync&&typeof window.SamacheerSync.hydrateChapter==='function'){
          await window.SamacheerSync.hydrateChapter(current);
        }
        const scripts=Object.assign({},...keys.map(key=>window.TriggleStudentInputs[key]));
        for(const script of Object.values(scripts))script.call(window);
        delete window.TriggleStudentInputs;
        delete window.TriggleChapterPayload;
        document.body.classList.remove('ver-static-home');
        window.dispatchEvent(new Event('triggle:ready'));
      }).catch(error=>{
        if(error && navigator.onLine)console.error('Triggle startup',error);
        showUnavailable();
      });
    }
  };
})();`;
}

const escape = value => String(value).replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);
function staticHome(html,curriculum,discovery,glyph,homeOptions,grade12Search) {
  const window = {TRIGGLE_CURRICULUM: curriculum};
  vm.runInNewContext(glyph, {window, document:{querySelectorAll:()=>[]}});
  vm.runInNewContext(discovery, {window});
  const templates = ['en','ta'].map(lang=>{
    const root = {querySelector:()=>null,querySelectorAll:()=>[]};
    window.TriggleDiscovery.mount(root,{mode:'home',lang,curriculum,...homeOptions});
    const content = root.innerHTML.replace('class="discover-home-minimal"','class="discover-home-minimal" data-static-home');
    return '<template id="startup-'+lang+'">'+content+'</template>';
  }).join('');
  const chapters = curriculum.grades.map(row=>'<h2>Grade '+row.grade+' · '+row.grade+' ஆம் வகுப்பு</h2><ul>'+
    row.chapters.map(chapter=>'<li><a href="./index.html?class='+row.grade+'&amp;chapter='+chapter.id+'">'+
      escape(chapter.title.en)+'</a> · <a lang="ta" href="./index.html?class='+row.grade+'&amp;chapter='+chapter.id+'&amp;lang=ta">'+
      escape(chapter.title.ta)+'</a></li>').join('')+'</ul>').join('');
  const publicGrade12 = homeOptions.grade12Preview && homeOptions.grade12Mode === 'PUBLIC';
  const gradesEn = publicGrade12 ? '9, 10 and 12' : '9 &amp; 10';
  const gradesTa = publicGrade12 ? '9, 10 மற்றும் 12' : '9 மற்றும் 10';
  const grade12Link = grade12Search ? `<p><a href="./${grade12SearchSection}/">Class 12 Mathematics chapters <span lang="ta">· 12 ஆம் வகுப்புக் கணித அத்தியாயங்கள்</span></a></p>` : '';
  return html.replace('tabindex="-1" hidden></main>','tabindex="-1" hidden></main>'+templates+`
      <script>
      if(window.TriggleStudentRelease.home){
        const main=document.getElementById('discoveryView');
        main.append(document.getElementById('startup-'+document.documentElement.lang).content.cloneNode(true));
        main.hidden=false;
        document.body.classList.add('home-active','discovery-active','ver-static-home');
        document.querySelector('.app-shell').inert=false;
        for(const id of ['browseBtn','langEn','langTa'])document.getElementById(id).setAttribute('inert','');
        window.addEventListener('triggle:ready',()=>{
          for(const id of ['browseBtn','langEn','langTa'])document.getElementById(id).removeAttribute('inert');
        },{once:true});
      }
      </script>
      <noscript><style>.ver-starting .app-shell,.ver-loading{display:none}</style>
      <main class="triggle-unavailable"><h1>Samacheer Kalvi Mathematics — Grades ${gradesEn}</h1>
      <p lang="ta">சமச்சீர் கல்வி கணிதம் — ${gradesTa} ஆம் வகுப்புகள்</p><p>Enable JavaScript to open interactive lessons.</p>
      ${chapters}${grade12Link}</main></noscript>`);
}

function writeSitemap(out,curriculum,grade12SearchRoutes) {
  const routes = [''];
  for(const row of curriculum.grades){
    routes.push('?class='+row.grade);
    for(const chapter of row.chapters)routes.push('?class='+row.grade+'&chapter='+chapter.id);
  }
  const entry = (loc, enHref, taHref) =>
    '  <url>\n'+
    '    <loc>'+escape(loc)+'</loc>\n'+
    '    <xhtml:link rel="alternate" hreflang="en" href="'+escape(enHref)+'"/>\n'+
    '    <xhtml:link rel="alternate" hreflang="ta" href="'+escape(taHref)+'"/>\n'+
    '    <xhtml:link rel="alternate" hreflang="x-default" href="'+escape(enHref)+'"/>\n'+
    '  </url>';
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'+
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+
    routes.flatMap(route=>{
      const enUrl = publicUrl+route;
      const taUrl = publicUrl+route+(route?'&':'?')+'lang=ta';
      return [entry(enUrl, enUrl, taUrl), entry(taUrl, enUrl, taUrl)];
    }).concat(grade12SearchRoutes.map(route => '  <url><loc>' + escape(publicUrl+route) + '</loc></url>'))
      .join('\n')+'\n</urlset>\n';
  fs.writeFileSync(path.join(out,'sitemap.xml'),xml);
}

function pruneRawGrade12Files(out) {
  const fixed = [
    'data/class-12.js',
    'assets/matrix-core.js',
    'assets/matrix-concepts.js',
    'assets/matrix-concepts.css',
    'videos/triggle-class12-ex4-1-q1-ii.mp4',
    'videos/triggle-class12-ex4-1-q1-ii.webm',
    'videos/posters/triggle-class12-sine.svg',
  ];
  for (const rel of fixed) fs.rmSync(path.join(out, rel), {force:true});
  for (const dir of ['data/textbook-exercises', 'data/textbook-fidelity']) {
    const full = path.join(out, dir);
    if (!fs.existsSync(full)) continue;
    for (const name of fs.readdirSync(full)) {
      if (/^g12-/i.test(name)) fs.rmSync(path.join(full, name), {force:true});
    }
  }
}

function buildStudentRelease(out, {androidRelease} = {}) {
  assert(out !== source, 'Build into a staged copy of site, separate from authoring source');
  const buildG12Bundle = !androidRelease && process.env.TRIGGLE_G12_PREVIEW === '1';
  const grade12Preview = !androidRelease && (buildG12Bundle || process.env.TRIGGLE_G12_HOME_CARD === '1');
  const grade12Mode = !androidRelease && String(process.env.G12_ACCESS_MODE || '').trim().toUpperCase() === 'PUBLIC' ? 'PUBLIC' : 'LOCKED';
  const grade12Search = grade12Preview && grade12Mode === 'PUBLIC' && process.env.G12_INDEXING_RELEASE === 'RELEASED';
  let grade12SearchBank;
  if (buildG12Bundle || grade12Search) {
    const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'samacheer-g12-'));
    try {
      const built = path.join(temporary, 'reader');
      execFileSync('python3', [path.resolve(source, '../development/g12/build.py'), '--production', built], {stdio:'inherit'});
      const questions = path.join(built, 'questions.json');
      assert(fs.existsSync(questions), 'Missing Grade 12 data');
      if (grade12Search) {
        // The search directory needs routes for locked chapters too. Project
        // only exercise numbers from the temporary build, never lesson bodies.
        const released = new Set(JSON.parse(fs.readFileSync(questions, 'utf8')).map(q => q.chapter));
        const sourceRows = JSON.parse(fs.readFileSync(path.join(built, 'teacher', 'questions.json'), 'utf8'));
        grade12SearchBank = sourceRows.filter(q => q.kind !== 'textbook-example')
          .map(({chapter, exercise}) => ({chapter, exercise, locked: !released.has(chapter)}));
      }
      if (buildG12Bundle) {
        const dest = path.join(out,'g12-preview');
        assert(!fs.existsSync(dest),'Use a fresh staging copy for Grade 12 preview');
        fs.cpSync(built,dest,{recursive:true});
        for (const marker of ['.g12-preview', '.infinity-review', '.prism-fusion-review']) fs.rmSync(path.join(dest,marker),{force:true});
      }
    } finally { fs.rmSync(temporary,{recursive:true,force:true}); }
  }

  // Only expose the Class 12 video pathway in a public web build with its reader
  // present and released. Never add a broken link to locked or Android 9/10 builds.
  if (buildG12Bundle && grade12Mode === 'PUBLIC') {
    const prismPath = path.join(out, 'g12-preview', 'prism.js');
    const library = path.join(out, 'video-lessons', 'index.html');
    if (fs.existsSync(prismPath) && fs.existsSync(library) &&
        /const RELEASED = true;/.test(fs.readFileSync(prismPath, 'utf8'))) {
      const entry = fs.readFileSync(library, 'utf8');
      const marker = '<section class="vl-filters" id="vlFilters"';
      assert(entry.includes(marker), 'Missing video library insertion point');
      const fusion = fs.existsSync(path.join(out, 'g12-preview', 'prism-fusion-lessons.js'));
      const route = fusion ? 'concepts-2' : 'chapter-2';
      const label = fusion ? 'Class 12 · Complex Numbers · Visual lessons' : 'Class 12 · Complex Numbers · 5 visual lessons';
      fs.writeFileSync(library, entry.replace(marker,
        `<a id="vlPrismCollection" class="spotlight-btn-secondary" href="../g12-preview/#${route}">${label} →</a>\n  ` + marker));
    }
  }
  let html = androidRelease || grade12Mode === 'PUBLIC' ? read('index.html').replace(/<dialog id="g12ComingSoonDialog"[\s\S]*?<\/dialog>\s*/, '') : read('index.html');
  if (grade12Preview && grade12Mode === 'PUBLIC') {
    const description = 'Free Samacheer Kalvi Maths for Classes 9, 10 and 12 in English and Tamil. Explore textbook solutions, detailed explanations, interactive diagrams, previous-year examination papers and visual lessons.';
    html = html.replace(/(<meta name="description" content=")[^"]+"/,
      (_tag, prefix) => prefix + escape(description) + '"');
  }
  const files = [...html.matchAll(classicTag)].map(match => match[1]);
  assert(files.includes(mathFile) && files.includes(appFile) && files.includes('assets/visual-lessons.js'), 'Incomplete student script roster');
  const js = new Map(files.map(file => [file, read(file)]));
  // The shared renderer includes senior worked contrasts. Only the full
  // teacher reader needs these cases, including in unbundled asset copies.
  const study = 'assets/socrates-study.js';
  if (js.has(study)) {
    const junior = js.get(study).replace(/      case 'g12-ch6-vector-projection':[\s\S]*?(?=      case 'types':)/, '')
      .replace(/      case 'lab-0':[\s\S]*?(?=\n    }\n  }\n  let openHelp)/, '');
    assert(!/case '(g12-|complex-lab-|lab-)/.test(junior));
    js.set(study, junior);
    fs.writeFileSync(path.join(out, study), junior);
  }
  const {classes, curriculum: fullCurriculum, changes, window} = sourceData(files, js);
  const curriculum = androidRelease ? androidRelease.supportedCurriculum(fullCurriculum) :
    {...fullCurriculum, grades:fullCurriculum.grades.filter(row => grades.includes(row.grade))};
  const {ids, first, chapterKeys, lessons} = lessonScopes(classes, curriculum);
  const catalog = Object.fromEntries(Object.entries(classes).filter(([grade])=>grades.includes(Number(grade))).map(([grade, info]) => [grade, {
    ...info, items: info.items.map(item => catalogFields.map(key => item[key] ?? null)),
  }]));
  const assets = [];
  fs.mkdirSync(path.join(out, 'assets'), {recursive:true});
  function writeAsset(label, ext, content) {
    if (ext === 'js') new vm.Script(content, {filename:label});
    const file = `assets/student-${label}.${digest(content)}.${ext}`;
    fs.writeFileSync(path.join(out,file),content);
    assets.push('./'+file);
    return './'+file;
  }
  const styles = [...html.matchAll(cssTag)].map(match => 'assets/'+match[1]);
  // Keep reader-only rules out of the homepage download. Version and
  // cache them alongside each visited chapter for offline direct links.
  const readerFiles = new Set([
    'assets/g12-question-header.css','assets/zen-reader.css','assets/socrates-study.css',
    'assets/g10-ch2-foundations.css','assets/g10-ch2-discovery-labs.css','assets/g10-ch3-concepts.css',
  ]);
  const readerStyle = writeAsset('reader','css',styles.filter(file=>readerFiles.has(file)).map(read).join('\n'));
  const css = styles.filter(file=>!readerFiles.has(file)).map(read).join('\n');
  assert(!/^\s*@import\b/m.test(css), 'CSS imports require separate files');
  const style = writeAsset('styles','css',css);
  const math = grade9Math(js.get(mathFile));
  const parts = new Map(['common','directory','lesson','g9','g10',...chapterKeys].map(key=>[key,[]]));
  const consumers = files.filter(file=>file.startsWith('assets/')&&file!=='assets/student-records.js').map(file=>js.get(file)).join('\n');
  const difficultyFile = 'data/problem-difficulty.js';
  const difficultySource = js.get(difficultyFile);
  const difficultyShape = /const metadata=(\{[\s\S]*?\n\});/;
  const difficulty = JSON.parse(difficultySource.match(difficultyShape)[1]);
  const activeChapters = new Map(Object.entries(ids).flatMap(([,rows])=>Object.entries(rows)));
  const reducedCurriculum = 'window.TRIGGLE_CURRICULUM=JSON.parse('+json(JSON.stringify(curriculum))+');';
  files.forEach((file, slot) => {
    if (file === 'assets/student-records.js' || file === pwaFile ||
        file === syncFile || file === androidBridgeFile ||
        /^data\/class-1[12]\.js$/.test(file) || /^assets\/matrix-(?:core|concepts)\.js$/.test(file)) return;
    if (file === difficultyFile) {
      for (const chapter of chapterKeys) {
        const filter = values => Object.fromEntries(Object.entries(values).filter(([id]) => activeChapters.get(id) === chapter));
        const metadata = {...difficulty, entries:filter(difficulty.entries), solutionReviews:filter(difficulty.solutionReviews)};
        const code = difficultySource.replace(difficultyShape, () => 'const metadata='+json(metadata)+';');
        parts.get(chapter).push(slot+':function(){\n'+code+'\n}');
      }
      return;
    }
    const effect = changes.get(file);
    // Keep initial class objects for supporting scripts. Materialize the exact
    // prepared records below in place of batches that only register questions.
    if (effect?.writesRecords && !/^data\/class-(?:9|10|11|12)\.js$/.test(file) &&
        effect.exports.every(key => !consumers.includes(key))) return;
    if (file === 'assets/diagramguard-coordinate-plot.js') {
      for (const chapter of ['g9-ch3','g9-ch4','g9-ch5','g9-ch6','g9-ch8','g10-ch1','g10-ch3','g10-ch5']) parts.get(chapter).push(slot+':function(){\n'+js.get(file)+'\n}');
      return;
    }
    if (file === 'assets/g10-worked-example-plots.js') {
      for (const chapter of ['g10-ch1','g10-ch3','g10-ch5']) parts.get(chapter).push(slot+':function(){\n'+js.get(file)+'\n}');
      return;
    }
    if (file === 'assets/g9-worked-example-plots.js') {
      for (const chapter of ['g9-ch3','g9-ch5']) parts.get(chapter).push(slot+':function(){\n'+js.get(file)+'\n}');
      return;
    }
    if (file === 'assets/g9-angle-exercise-figures.js') {
      for (const chapter of ['g9-ch4','g9-ch6']) parts.get(chapter).push(slot+':function(){\n'+js.get(file)+'\n}');
      return;
    }
    const key = supportScope(file);
    if (key === 'g12') return;
    assert(parts.has(key), 'Unknown student script scope '+key+' for '+file);
    let code = file === mathFile ? math.script : file === 'data/curriculum.js' ? reducedCurriculum : js.get(file);
    if (file === 'assets/visual-lessons.js') {
      const videos = JSON.parse(read('data/video-lessons.json'));
      const production = JSON.parse(read('data/video-production-plan.json'));
      const isActive = ({questionId}) => activeChapters.has(questionId);
      const lessons = videos.lessons.filter(isActive);
      const plans = production.plans.filter(isActive).map(({questionId})=>({questionId}));
      const metadata = {'./data/video-lessons.json':{lessons}, './data/video-production-plan.json':{plans}};
      // Keep the verified player source intact. Only its small metadata reads
      // resolve from this chapter release. Actual media still loads on demand.
      code = 'const metadata='+json(metadata)+';\n'+
        'const fetch=(url,...options)=>Object.hasOwn(metadata,url)?Promise.resolve({ok:true,json:()=>metadata[url]}):window.fetch(url,...options);\n'+code;
    }
    if (file === appFile) {
      code = 'if(window.SamacheerSyncedCurriculum){window.TRIGGLE_CURRICULUM=window.SamacheerSyncedCurriculum;}\n'+
        'window.TRIGGLE_CLASSES=JSON.parse('+json(JSON.stringify(catalog))+');\n'+
        'const fields='+json(catalogFields)+';\n'+
        'for(const grade of [9,10])window.TRIGGLE_CLASSES[grade].items=window.TRIGGLE_CLASSES[grade].items.map(row=>{const item={};row.forEach((value,i)=>{if(value!==null)item[fields[i]]=value;});return item;});\n'+
        'const completeRecords=new Map(window.TriggleChapterPayload.items.map(item=>[item.id,item]));\n'+
        'if(window.TriggleChapterPayload.overrides)window.TriggleG9Ch5Overrides=new Map(window.TriggleChapterPayload.overrides);\n'+
        'for(const grade of [9,10])window.TRIGGLE_CLASSES[grade].items=window.TRIGGLE_CLASSES[grade].items.map(item=>completeRecords.get(item.id)||item);\n'+code;
    }
    parts.get(key).push(slot+':function(){\n// '+file+'\n'+code+'\n}');
  });
  const packs = {};
  for (const [key, scripts] of parts) {
    const items = lessons.get(key) || [];
    const ids = new Set(items.map(item=>item.id));
    const records = key.startsWith('g9-ch') ? math.records.filter(record=>ids.has(record.id)) : [];
    // Exercise 5.2 distinguishes legacy records from its authored overlay
    // using IDs installed by earlier batches. Carry forward the resolved map.
    const overrides = key==='g9-ch5' ? [...window.TriggleG9Ch5Overrides] : undefined;
    const payload = key==='directory'||lessons.has(key) ?
      'window.TriggleChapterPayload=JSON.parse('+json(JSON.stringify({items,math:records,overrides}))+');\n' : '';
    const code = 'window.TriggleStudentInputs=window.TriggleStudentInputs||{};\nwindow.TriggleStudentInputs['+json(key)+']={\n'+scripts.join(',\n')+'\n};\n';
    packs[key] = writeAsset(key,'js',payload+code);
  }
  const pwa = writeAsset('pwa','js',js.get(pwaFile));
  const syncAsset = writeAsset('sync','js',js.get(syncFile));
  const policyTag = androidRelease ? '<script src="'+writeAsset('android-policy','js',read('assets/android-release-policy.js'))+'"></script>\n' : '';
  const androidBridgeAsset = writeAsset('android-bridge','js',js.get(androidBridgeFile));
  const search = Object.fromEntries(grades.map(grade=>[grade,writeAsset('search-g'+grade,'json',json(
    Object.fromEntries(classes[grade].items.map(item=>[item.id,{q:item.q,title:item.title,topic:item.topic}]))))]));
  const grade12Chapters = fullCurriculum.grades.find(row => row.grade === 12).chapters;
  const grade12ChapterCount = grade12Chapters.length;
  const grade12SearchRoutes = grade12Search
    ? writeGrade12SearchPages(out, grade12Chapters, grade12SearchBank, publicUrl, escape, mirrorMeta) : [];
  const index = {ids,first,chapters:chapterKeys,conceptCounts:counts(window),packs,search,readerStyle,
    ...(!androidRelease && {grade12Preview,grade12Mode,grade12ChapterCount,grade12Search})};
  const boot = bootSource(index);
  new vm.Script(boot,{filename:'student bootstrap'});
  const examRevision = name => digest(read('exam-papers/' + name));
  let stylesInserted = false;
  let scriptsInserted = false;
  const staged = staticHome(html, curriculum, js.get('assets/discovery.js'), js.get('assets/ver-glyph.js'),
    {grade12Preview,grade12Mode,grade12ChapterCount,grade12Search,androidRelease}, grade12Search)
    .replace(/<script data-echo-web>[\s\S]*?<\/script>/, tag => androidRelease ? '' : tag.replace(
      /(echo-index\.js|textbook-references\.js)(?:\?v=\w+)?/g,
      (_url, name) => name + '?v=' + examRevision(name)))
    .replace(cssTag,()=>{if(stylesInserted)return '';stylesInserted=true;return '<link rel="stylesheet" href="'+style+'">';})
    .replace(classicTag,(_tag,file)=>{
      if(file===pwaFile)return '<script defer src="'+pwa+'"></script>';
      if(file===syncFile)return '';
      if(file===androidBridgeFile)return '<script defer src="'+androidBridgeAsset+'"></script>';
      if(scriptsInserted)return '';
      scriptsInserted=true;
      return '<script>window.TriggleStudentRelease.start();</script>';
    })
    .replace('<script>',()=>policyTag+'<script>')
    .replace('</head>',()=>mirrorMeta+'\n<link rel="sitemap" type="application/xml" href="./sitemap.xml">\n<script src="'+syncAsset+'"></script>\n<script>\n'+boot+'\n</script>\n</head>');
  const manifest = JSON.parse(read('manifest.webmanifest'));
  const fonts = fs.readdirSync(path.join(source,'assets/vendor/katex/fonts')).map(name=>'./assets/vendor/katex/fonts/'+name);
  const media = fs.readdirSync(path.join(source,'assets'),{recursive:true})
    .filter(file=>/\.(?:svg|png|webp|jpe?g|woff2?)$/i.test(file) && !file.startsWith('video-posters/'))
    .map(file=>'./assets/'+file).sort();
  const katexStyle = html.match(/href="(\.\/assets\/vendor\/katex\/katex\.min\.css[^"]*)"/)?.[1];
  assert(katexStyle,'Missing KaTeX stylesheet');
  const stylesAndIcons = [katexStyle,'./manifest.webmanifest',
    './icons/favicon.ico','./icons/icon-80.png', ...manifest.icons.map(icon=>icon.src)];
  const shell = [style,pwa,syncAsset,androidBridgeAsset,packs.common,packs.directory,
    './assets/vendor/katex/fonts/KaTeX_Main-Regular.woff2','./assets/vendor/noto-sans-tamil/tamil.woff2',...stylesAndIcons];
  const chapterAssets = Object.fromEntries(chapterKeys.map(key=>[key,[readerStyle,packs.lesson,packs[key.split('-')[0]],packs[key]]]));
  const worker = fs.readFileSync(workerFile,'utf8')
    .replace('/* FRESH_WORKER */', () => read('tools/fresh_worker.js'));
  const webVersion = require('../../package.json').version;
  const versioned = androidRelease ? staged : staged.replace('<html lang="en">', '<html lang="en" data-fresh="1" data-web-version="'+webVersion+'">');
  const examAssets = androidRelease ? '' : ['index.html', 'student.js', 'student.css', 'student-copy.js']
    .map(examRevision).join('');
  const revisionAssets=fs.readdirSync(path.join(source,'revision')).sort().map(name=>'./revision/'+name);
  // Revision pages link the original stylesheet, not the hashed reader bundle.
  revisionAssets.push('./assets/ver-glyph.js','./assets/socrates-study.css','./assets/vendor/katex/katex.min.js','./assets/vendor/katex/katex.min.css');
  const sheetScript = read('revision/revision.js') + '\n' +
    read('tools/fresh_client.js').replace("/* FRESH_SCRIPT */ ''", "'../service-worker.js'");
  const revisionStamp=revisionAssets.map(file=>digest(fs.readFileSync(path.join(source,file)))).join('');
  const stamp = digest(sheetScript+revisionStamp+versioned+assets.join('')+worker+examAssets+[...stylesAndIcons,...media].map(file=>digest(
    fs.readFileSync(path.join(source,file.split('?')[0])))).join(''));
  fs.writeFileSync(path.join(out,'index.html'),versioned.replace('<html lang="en"','<html lang="en" data-student-release="'+stamp+'"'));
  const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
  if (!androidRelease) {
    fs.writeFileSync(path.join(out,'revision/revision.js'),sheetScript);
    fs.writeFileSync(path.join(out,'revision/index.html'),
      read('revision/index.html').replace('<html lang="en">','<html lang="en" data-release="'+stamp+'">'));
  }
  const integrity = {};
  for (const file of new Set(['./index.html',...assets,...stylesAndIcons,...media,...revisionAssets])) {
    const bare = file.split('?')[0];
    const key = file === './revision/index.html' ? './revision/' : file;
    const stagedPath = path.join(out,bare);
    integrity[key] = sha256(fs.readFileSync(fs.existsSync(stagedPath) ? stagedPath : path.join(source,bare)));
  }
  const workerConfig = {version:stamp, shell, revisionAssets, immutable:[...assets,...stylesAndIcons], media, chapters:chapterAssets, fonts, ids, integrity};
  const script = worker.replace('/* STUDENT_RELEASE */ null',()=>json(workerConfig));
  fs.writeFileSync(path.join(out,'service-worker.js'),script);
  if (!androidRelease) {
    // The Pages quality job checks HEAD against GITHUB_SHA before staging.
    const commit = /^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA) ? process.env.GITHUB_SHA : null;
    fs.writeFileSync(path.join(out,'release.json'),json({
      target:'pages', commit, version:stamp, worker:sha256(script), shell:integrity['./index.html'],
    })+'\n');
  }
  for (const legacy of ['matrix-pilot.html','grades-legacy.html','class9-classic.html','playground.html']) {
    const filePath = path.join(out, legacy);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    if (!/<meta name="robots"/i.test(raw)) {
      fs.writeFileSync(filePath, raw.replace(/<head>/i, '<head><meta name="robots" content="noindex,nofollow">'));
    }
  }
  if (!androidRelease && grade12Mode !== 'PUBLIC') {
    const exams = path.join(out, 'exam-papers/index.html');
    if (fs.existsSync(exams)) {
      fs.writeFileSync(exams, read('exam-papers/index.html').replace('data-exam-mode="public"', 'data-exam-mode="reviewer-default"')
        .replace('href="?class=12&amp;mode=public">Class 12', 'href="?class=12">Class 12 reviewer access'));
    }
  }
  // The canonical student reader has its own verified bundle in either access mode.
  pruneRawGrade12Files(out);
  writeSitemap(out,curriculum,grade12SearchRoutes);
  buildCurriculumSync(out);
  return assets;
}

if (require.main === module) {
  const target = process.argv[2];
  assert(target, 'Usage: node site/tools/build_student_release.cjs PATH_TO_STAGED_SITE');
  const files = buildStudentRelease(path.resolve(target));
  console.log('Prepared '+files.length+' versioned student assets');
}
module.exports = {buildStudentRelease};
