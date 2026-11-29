'use strict';
const root=document.querySelector('#main');
const language=document.querySelector('#language');
const release=document.documentElement.dataset.release;
const releaseAsset=path=>release?path+'?v='+encodeURIComponent(release):path;
const read=(k,d)=>{try{return localStorage.getItem(k)||d;}catch{return d;}};
const save=(k,v)=>{try{localStorage.setItem(k,v);}catch{/* Private browsing. */}};
const requestedLanguage=new URLSearchParams(location.search).get('lang');
let lang=(requestedLanguage==='en'||requestedLanguage==='ta'?requestedLanguage:read('g12-preview-language','en'))==='ta'?'ta':'en';
if(requestedLanguage==='en'||requestedLanguage==='ta'){save('g12-preview-language',lang);const url=new URL(location.href);url.searchParams.delete('lang');history.replaceState(null,'',url.href);}
let questions=[],glossary=[];
const T=(en,ta)=>lang==='ta'?ta:en;
function el(tag,text='',cls=''){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function link(text,hash,cls='link'){const a=el('a',text,cls);a.href='#'+hash;return a;}
function math(tex){
  const n=el('div','','formula');
  if(lang==='ta')tex=tex.replaceAll('nonzero rows','பூச்சியமற்ற நிரைகள்').replaceAll('one man: ','ஆண்: ').replaceAll('one woman: ','பெண்: ').replaceAll(' days',' நாட்கள்');
  katex.render(tex,n,{displayMode:true,throwOnError:true,trust:false,strict:'ignore',output:'htmlAndMathml'});
  requestAnimationFrame(()=>{if(n.scrollWidth>n.clientWidth+1){n.tabIndex=0;n.setAttribute('role','region');n.setAttribute('aria-label',T('Scrollable equation','நகர்த்திப் படிக்கக்கூடிய சமன்பாடு'));}});
  return n;
}
function paragraph(b){
  const n=el('div','','step');
  const parts=(b[lang]||'').split(/«([^»]+)»/);
  parts.forEach((p,i)=>{if(p.trim())n.append(i%2?math(p):el('p',p));});
  for(const formula of b.math)n.append(math(formula));
  return n;
}
function section(title,blocks,style='card'){
  const n=el('section','',style);n.append(el('h2',title),...blocks.map(paragraph));return n;
}
function grid(){return el('nav','','grid');}
const special=()=>location.hash.slice(1)||'home';
const partLabel=key=>key.replace(/-(.+)$/, '($1)');
const countLabel=(n)=>T(n+' items',n+' வினாக்கள்');
function home(){
  root.append(el('p',T('Class 12 · Chapter 1','வகுப்பு 12 · அத்தியாயம் 1'),'eyebrow'));
  const title=el('div','','chapter-title'),mark=el('span','','matrix-mark');mark.setAttribute('aria-hidden','true');
  mark.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 8H7v32h7m20-32h7v32h-7" stroke-linecap="round"/><rect x="15" y="15" width="6" height="6" rx="1"/><rect x="27" y="15" width="6" height="6" rx="1"/><rect x="15" y="27" width="6" height="6" rx="1"/><rect x="27" y="27" width="6" height="6" rx="1"/></svg>';
  title.append(mark,el('h1',T('Applications of Matrices and Determinants','அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்')));root.append(title);
  const sections=el('div','','section-links');
  const concepts=link(T('Concepts','கருத்துகள்'),'labs');concepts.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5h7v15H4zM13 5h7v15h-7zM7 9h1m8 0h1"/></svg>');
  const workshop=link(T('Interactive workshop','ஊடாடும் பயிற்சிக்கூடம்'),'workshop');workshop.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 7v10m8-10v10M6 10h4m4 4h4"/></svg>');
  sections.append(concepts,workshop);root.append(sections,el('h2',T('Exercises','பயிற்சிகள்'),'section'));
  const g=grid();g.classList.add('chapter-grid');g.setAttribute('aria-label',T('Chapter exercises','அத்தியாயப் பயிற்சிகள்'));root.append(g);
  for(let i=1;i<=8;i++){
    const ex='1.'+i,a=link(T('Exercise ','பயிற்சி ')+ex,'ex-'+ex);
    a.append(el('small',countLabel(questions.filter(q=>q.exercise===ex).length)));g.append(a);
  }
}
function exercise(ex){
  const items=questions.filter(x=>x.exercise===ex),heading=el('div','','exercise-heading');
  heading.append(el('h1',T('Exercise ','பயிற்சி ')+ex),el('p',countLabel(items.length),'exercise-count'));
  root.append(link(T('← Chapter 1','← அத்தியாயம் 1'),'home','back'),heading);
  const g=grid();g.classList.add('exercise-grid');g.setAttribute('aria-label',T('Exercise questions','பயிற்சி வினாக்கள்'));root.append(g);
  for(const q of items)g.append(link(T('Question ','வினா ')+partLabel(q.key),q.id));
}
function questionNav(q,top=false){
  const idx=questions.indexOf(q),nav=el('nav','',top?'nav nav-top':'nav');nav.setAttribute('aria-label',top?T('Question navigation, top','வினா வழிசெலுத்தல், மேல்'):T('Question navigation, bottom','வினா வழிசெலுத்தல், கீழ்'));
  if(idx)nav.append(link(T('← Previous','← முந்தைய வினா'),questions[idx-1].id));
  if(idx+1<questions.length)nav.append(link(T('Next →','அடுத்த வினா →'),questions[idx+1].id,'link next'));
  return nav;
}
function answerOptions(q){
  const group=el('div','','options'),status=el('p');
  status.setAttribute('role','status');
  q.options.forEach((opt,i)=>{
    const b=el('button');b.type='button';b.append(el('b',String(i+1)),paragraph(opt));
    b.onclick=()=>{
      for(const p of group.querySelectorAll('button')){p.className='';p.setAttribute('aria-pressed','false');}
      const right=q.correct.includes(i+1);
      b.className=right?'good':'bad';b.setAttribute('aria-pressed','true');
      status.className=right?'good-text':'bad-text';
      status.textContent=right?T('Correct.','சரியான விடை.'):T('Try again. Compare this choice with the working below.','மீண்டும் முயல்க. இந்த விடையைச் செய்முறையுடன் ஒப்பிடுக.');
      if(right){void status.offsetWidth;status.classList.add('burst');}
    };
    group.append(b);
  });
  return [group,status];
}
function question(q,keepOpen=false){
  const items=questions.filter(x=>x.exercise===q.exercise),heading=el('div','','question-heading');heading.append(el('h1',T('Question ','வினா ')+partLabel(q.key)),el('p',(items.indexOf(q)+1)+' / '+items.length,'question-position'));
  root.append(link(T('← Exercise ','← பயிற்சி ')+q.exercise,'ex-'+q.exercise,'back'),el('p',T('Class 12 · Chapter 1','வகுப்பு 12 · அத்தியாயம் 1'),'eyebrow'),heading,questionNav(q,true));
  const prompt=el('article','','card prompt');prompt.append(...q.prompt.map(paragraph));root.append(prompt);
  if(q.options)root.append(...answerOptions(q));
  root.append(section(T('Quick Solution','சுருக்கமான தீர்வு'),q.quick,'card quick'),section(T('Answer','விடை'),[q.answer],'card answer'));
  const d=el('details');let remembered=false;try{remembered=sessionStorage.getItem('g12-open-'+q.id)==='true';}catch{}
  d.open=keepOpen||remembered;d.id='deep';
  d.ontoggle=()=>{try{sessionStorage.setItem('g12-open-'+q.id,String(d.open));}catch{}};const summary=el('summary',T('Understand Deeply','விரிவாகப் புரிந்துகொள்க'));
  d.append(summary,...q.deep.map(paragraph),link(T('Look up a matrix symbol','அணிக் குறியீட்டின் பொருளைக் காண்க'),'lab-9'));root.append(d);
  const p=q.pages[lang];root.append(questionNav(q),el('p',T('2025 edition · English volume 1 · p. ','2025 பதிப்பு · தமிழ் தொகுதி 1 · ப. ')+p+' · PDF '+(p+8),'meta'));
}
function labs(index){
  root.append(link(T('← Chapter 1','← அத்தியாயம் 1'),'home','back'));
  if(index===null){
    root.append(el('h1',T('Matrix concepts','அணி கருத்துகள்')));
    const g=grid();root.append(g);
    Labs.forEach((s,i)=>g.append(link(s[0][lang],'lab-'+i)));
    root.append(link(T('Open the matrix workshop','ஊடாடும் அணிப் பயிற்சிக்கூடம்'),'workshop','back'));
    return;
  }
  const [title,explain,choices,calc]=Labs[index];
  root.append(el('h1',title[lang]),el('p',explain[lang]));
  const panel=el('section','','card lab'),label=el('label',T('Explore a case','ஒரு நிலையைத் தேர்ந்தெடுக்க')),pick=el('select'),out=el('div','','lab-output');
  label.htmlFor='lab-case';pick.id='lab-case';
  choices.forEach((c,i)=>{const opt=el('option',typeof c==='string'?c:c[lang]);opt.value=i;pick.append(opt);});
  pick.value=read('g12-lab-'+index,'0');if(pick.selectedIndex<0)pick.selectedIndex=0;
  const draw=()=>{out.replaceChildren(...calc(pick.selectedIndex).map(math));save('g12-lab-'+index,pick.value);};
  out.setAttribute('aria-live','polite');pick.onchange=draw;draw();panel.append(label,el('br'),pick,out);
  root.append(panel,link(T('← All concepts','← அனைத்துக் கருத்துகள்'),'labs'));
  if(index===9){const terms=el('dl');glossary.forEach(([symbol,en,ta])=>{terms.append(el('dt',symbol),el('dd',T(en,ta)));});root.append(terms);}
}
function render(keepOpen=false){
  const id=special();root.dataset.route=id;root.replaceChildren();document.documentElement.lang=lang;document.body.lang=lang;
  document.querySelector('.skip').textContent=T('Skip to lesson','பாடத்திற்குச் செல்க');const previewNote=document.getElementById('preview-note');if(previewNote)previewNote.textContent=T('Preview · Independent editorial review pending.','முன்னோட்டம் · ஆசிரியர் மதிப்பாய்வு நிலுவையில் உள்ளது.');const lockBtn=document.getElementById('lock-preview');if(lockBtn){const label=lockBtn.querySelector('span');if(label)label.textContent=T('Lock preview','முன்னோட்டத்தைப் பூட்டுக');lockBtn.setAttribute('aria-label',T('Lock preview and sign out','முன்னோட்டத்தைப் பூட்டி வெளியேறுக'));}language.textContent=T('தமிழ்','EN');language.lang=T('ta','en');const currentLanguage=document.getElementById('current-language');currentLanguage.textContent=T('EN','தமிழ்');currentLanguage.lang=lang;
  language.setAttribute('aria-label',T('தமிழுக்கு மாற்று','Switch to English'));const siteHome=document.getElementById('site-home');if(siteHome){siteHome.setAttribute('aria-label',T('Home','முகப்பு'));siteHome.href=location.pathname.includes('/g12-preview/')?('../'+(lang==='ta'?'?lang=ta':'')):'#home';}
  if(id.startsWith('ex-')&&questions.some(q=>q.exercise===id.slice(3)))exercise(id.slice(3));
  else if(id==='labs')labs(null);
  else if(/^lab-[0-9]$/.test(id))labs(Number(id.slice(4)));
  else if(/^workshop(?:\/[0-8])?$/.test(id)){
    root.append(link(T('← All concepts','← அனைத்துக் கருத்துகள்'),'labs','back'));
    root.append(el('h1',T('Matrix workshop','அணிப் பயிற்சிக்கூடம்')));
    Workshop.mount(root,{
      initialConcept:id.includes('/')?Number(id.split('/')[1]):null,
      availableExercises:[...new Set(questions.map(q=>q.exercise))],
      onExercises:()=>location.hash='home',
      onExercise:ex=>{location.hash=questions.find(q=>q.exercise===ex).id;},
      onConcept:(i,replace)=>{
        const fragment='workshop'+(i===null?'':'/'+i);
        if(fragment!==special())history[replace?'replaceState':'pushState'](null,'','#'+fragment);
        root.dataset.route=fragment;
      }
    },lang);
  }
  else {const q=questions.find(q=>q.id===id);if(q)question(q,keepOpen);else home();}
}
async function lockPreview(){
  const lockBtn=document.getElementById('lock-preview');
  if(lockBtn)lockBtn.disabled=true;
  try{
    await fetch('./__auth/logout',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'X-Requested-With':'samacheer-g12-gate'}});
  }catch{}
  try{
    if('caches'in window){
      const keys=await caches.keys();
      await Promise.all(keys.filter(k=>k.startsWith('samacheer-g12-preview-')).map(k=>caches.delete(k)));
    }
  }catch{}
  try{
    for(const key of Object.keys(sessionStorage))if(key.startsWith('g12-open-'))sessionStorage.removeItem(key);
  }catch{}
  const dest='./?lang='+encodeURIComponent(lang)+'#home';
  history.replaceState(null,'',dest);
  location.reload();
}
const lockBtnInit=document.getElementById('lock-preview');
if(lockBtnInit)lockBtnInit.onclick=lockPreview;
document.querySelector('.skip').onclick=event=>{event.preventDefault();root.focus();};
language.onclick=()=>{const open=!!document.querySelector('#deep')?.open;lang=T('ta','en');save('g12-preview-language',lang);render(open);};
window.addEventListener('hashchange',()=>{render();root.focus({preventScroll:true});window.scrollTo(0,0);});
Promise.all(['questions.json','glossary.json'].map(p=>fetch(releaseAsset(p),{credentials:'same-origin'}).then(r=>{
  if(r.status===401){location.reload();return new Promise(()=>{});}
  if(!r.ok)throw Error(p);
  if(p==='questions.json'){
    const mode=(r.headers.get('X-G12-Access-Mode')||'').toUpperCase();
    const lockBtn=document.getElementById('lock-preview');
    if(lockBtn&&mode==='LOCKED')lockBtn.hidden=false;
  }
  return r.json();
}))).then(([q,g])=>{questions=q;glossary=g;render();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{/* Online lessons remain usable if offline setup is unavailable. */});}).catch(()=>{root.textContent=T('Could not load chapter data. Reload to retry.','அத்தியாயத் தரவைத் திறக்க இயலவில்லை. மீண்டும் ஏற்றுக.');});
