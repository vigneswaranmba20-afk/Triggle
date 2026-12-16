'use strict';
// Only project a disposable, already built public release. Never touch authoring data.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {lockedGrades}=require('./policy.json');
const hash=data=>createHash('sha256').update(data).digest('hex');
function project(directory){
  assert(Array.isArray(lockedGrades));
  if(!lockedGrades.length)return;
  assert.deepEqual(lockedGrades,[9,10],'Both junior grades share one release boundary');
  const root=fs.realpathSync(directory);
  assert.equal(path.basename(root),'site');
  assert.notEqual(root,fs.realpathSync(path.resolve(__dirname,'../..')));
  const read=file=>fs.readFileSync(path.join(root,file),'utf8');
  const source=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
  const metadata=JSON.parse(read('release.json'));
  const old=read('index.html');
  assert(old.includes('data-student-release="'+metadata.version+'"'));
  const scope={window:{}};
  vm.runInNewContext(source('../../assets/discovery.js'),scope);
  function template(lang){
    const view={querySelector:()=>null,querySelectorAll:()=>[]};
    scope.window.TriggleDiscovery.mount(view,{mode:'home',lang,lockedGrades,
      curriculum:{grades:lockedGrades.map(grade=>({grade,chapters:[]}))},
      grade12Preview:true,grade12Mode:'PUBLIC',grade12ChapterCount:12});
    return '<template id="home-'+lang+'">'+view.innerHTML+'</template>';
  }
  const header=old.match(/<div class="appbar-actions">.*?<\/div><\/div>/)[0];
  const dialog=old.match(/<dialog id="triggleInstallDialog"[\s\S]*?<\/dialog>/)[0];
  const pwa=old.match(/<script defer src="\.\/assets\/student-pwa\.[^"]+"><\/script>/)[0];
  const head=old.split('</head>')[0].replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  assert.equal(JSON.parse(old.match(/const index=(.+);/)[1]).grade12Mode,'PUBLIC','Preserve senior publication policy');
  const html=head+`<meta name="vault" content="9,10">
<style>
.home-active .review-card{cursor:default;pointer-events:none}
.home-active .review-card .home-atlas-arrow{display:block}
@media(max-width:480px){
  .home-active .discover-grade-grid:has(> .discover-grade-12){grid-template-columns:1fr}
  .home-active .discover-grade-grid .discover-grade{
    display:grid;grid-template-columns:3rem 1fr;min-height:5.75rem;align-content:center;padding-inline:1rem 2.25rem
  }
  .home-active .home-atlas-number{grid-row:span 2;align-self:center}
  .home-active .discover-grade-grid .discover-grade .home-chapter-count{font-size:.8rem}
}
</style>
</head><body class="ver-glyph home-active discovery-active">
<div class="app-shell"><div class="workspace"><header class="appbar">${header}</header>
<div class="lesson-container"><p id="triggleOffline" hidden></p>
<main id="discoveryView" class="discovery-view"></main></div></div></div>
${template('en')}${template('ta')}${dialog}
<script>${source('home.js')}</script>${pwa}</body></html>`;
  const worker=source('worker.js');
  const version=hash(html+worker).slice(0,16);
  const write=(file,body)=>{
    fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true});
    fs.writeFileSync(path.join(root,file),body);
  };
  const keep=/^(?:g12-preview|class-12|icons|dashboard|assets\/vendor)\/|^(?:privacy\.html|manifest\.webmanifest|teacher-review\.html|sitemap\.xml|data\/teacher-portal-config\.js|assets\/(?:teacher-[\w.-]+|math-notation\.js|math-typesetting\.css|social-share-card\.jpg|student-(?:styles|pwa)\.[a-f0-9]{16}\.(?:css|js))|exam-papers\/pdfs\/tn-g12-[\w-]+\.pdf)$/;
  for(const file of fs.readdirSync(root,{recursive:true})){
    const full=path.join(root,file);
    if(!keep.test(file)&&fs.statSync(full).isFile())fs.unlinkSync(full);
  }
  // Make missing paths real 404s on Pages instead of the SPA fallback.
  write('../404.html','<!doctype html><title>Samacheer Maths</title><a href="/site/">Samacheer Maths</a>');
  write('index.html',html.replace(metadata.version,version));
  // Old launchers request these stable scripts. Send them back to the locked home.
  const redirect="location.replace(new URL('../',document.currentScript.src));\n";
  for(const file of ['assets/app.js','data/class-9.js','data/g9-clear-math.js'])
    write(file,redirect);
  for(const file of ['g9-ch6-ex6-4-q2-q3-en','g10-ch7-ex7-4','g10-ch7-ex7-5','g10-ch7-unit7'])
    write('data/textbook-exercises/'+file+'.js',redirect.replace('../','../../'));
  for(const route of ['revision/index','grades','grades-legacy','class9-classic','matrix-pilot','playground','site/index','exam-papers/index']){
    write(route+'.html','<!doctype html><meta data-release="'+version+'" http-equiv="refresh" content="0;url='+(route.includes('/')?'../':'./')+'">');
  }
  const integrity={};
  for(const file of ['index.html','manifest.webmanifest',...fs.readdirSync(path.join(root,'icons')).filter(f=>/\.(png|ico)$/.test(f)).map(f=>'icons/'+f),
    ...fs.readdirSync(path.join(root,'assets')).filter(f=>f.startsWith('student-')).map(f=>'assets/'+f)]){
    integrity['./'+file]=hash(fs.readFileSync(path.join(root,file)));
  }
  const config={version,integrity};
  if(metadata.target==='cloudflare'){
    config.entry='./';
    integrity['./']=integrity['./index.html'];
    delete integrity['./index.html'];
  }
  const script='const release = '+JSON.stringify(config)+';\n'+worker;
  write('service-worker.js',script);
  write('release.json',JSON.stringify({...metadata,version,worker:hash(script),shell:integrity[config.entry||'./index.html'],lockedGrades})+'\n');
}
module.exports={project,lockedGrades};
if(require.main===module)project(process.argv[2]);
