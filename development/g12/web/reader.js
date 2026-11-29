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
const TA_TEX_MAP=[
  ['number of nonzero rows in row-echelon form','படி வடிவ பூச்சியமற்ற நிரைகளின் எண்ணிக்கை'],
  ['does not exist','இல்லை'],
  ['in general','பொதுவாக'],
  ['no solution','தீர்வு இல்லை'],
  ['inconsistent','ஒருங்கமைவு இல்லை'],
  ['nonzero rows','பூச்சியமற்ற நிரைகள்'],
  ['one man: ','ஆண்: '],
  ['one woman: ','பெண்: '],
  [' days',' நாட்கள்'],
  ['unique','ஒரே தீர்வு'],
  ['infinite','எண்ணற்றவை']
];
function localizeTex(tex){
  if(lang!=='ta')return tex;
  let out=tex;
  for(const [en,ta] of TA_TEX_MAP)out=out.replaceAll(en,ta);
  return out;
}
function math(tex,display=true){
  const n=el(display?'div':'span','',display?'formula':'formula-inline');
  katex.render(localizeTex(tex),n,{displayMode:display,throwOnError:true,trust:false,strict:'ignore',output:'htmlAndMathml'});
  if(display)requestAnimationFrame(()=>{if(n.scrollWidth>n.clientWidth+1){n.tabIndex=0;n.setAttribute('role','region');n.setAttribute('aria-label',T('Scrollable equation','நகர்த்திப் படிக்கக்கூடிய சமன்பாடு'));}});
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

function hubTile(hash,iconSvg,titleText,descText,metaText){
  const a=el('a','','hub-tile');
  a.href='#'+hash;
  const top=el('span','','hub-tile-top');
  const icon=el('span','','hub-tile-icon');
  icon.setAttribute('aria-hidden','true');
  icon.innerHTML=iconSvg;
  const arrow=el('span','→','hub-tile-arrow');
  arrow.setAttribute('aria-hidden','true');
  top.append(icon,arrow);
  a.append(top,el('strong',titleText,'hub-tile-title'),el('span',descText,'hub-tile-desc'),el('small',metaText,'hub-tile-meta'));
  return a;
}

function home(){
  root.append(el('p',T('Class 12 · Chapter 1','வகுப்பு 12 · அத்தியாயம் 1'),'eyebrow'));
  const title=el('div','','chapter-title'),mark=el('span','','matrix-mark');mark.setAttribute('aria-hidden','true');
  mark.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 8H7v32h7m20-32h7v32h-7" stroke-linecap="round"/><rect x="15" y="15" width="6" height="6" rx="1"/><rect x="27" y="15" width="6" height="6" rx="1"/><rect x="15" y="27" width="6" height="6" rx="1"/><rect x="27" y="27" width="6" height="6" rx="1"/></svg>';
  title.append(mark,el('h1',T('Applications of Matrices and Determinants','அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்')));root.append(title);

  const sections=el('div','','section-links hub-tiles');
  sections.append(
    hubTile(
      'labs',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22z"/></svg>',
      T('Concepts','கருத்துகள்'),
      T('Visual ideas & rules','காட்சி விளக்கங்களும் விதிகளும்'),
      T(Labs.length+' concepts',Labs.length+' கருத்துகள்')
    ),
    hubTile(
      'workshop',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4H4v16h3M17 4h3v16h-3"/><circle cx="10" cy="9" r="1.4" fill="currentColor"/><circle cx="14" cy="9" r="1.4" fill="currentColor"/><circle cx="10" cy="15" r="1.4" fill="currentColor"/><circle cx="14" cy="15" r="1.4" fill="currentColor"/></svg>',
      T('Interactive workshop','ஊடாடும் பயிற்சிக்கூடம்'),
      T('Hands-on matrix labs','நேரடி அணிப் பயிற்சிகள்'),
      T('9 labs','9 ஆய்வகங்கள்')
    )
  );
  root.append(sections,el('h2',T('Exercises','பயிற்சிகள்'),'section'));
  const g=grid();g.classList.add('chapter-grid');g.setAttribute('aria-label',T('Chapter exercises','அத்தியாயப் பயிற்சிகள்'));root.append(g);
  for(let i=1;i<=8;i++){
    const ex='1.'+i,count=questions.filter(q=>q.exercise===ex).length;
    const a=el('a','','link exercise-tile');a.href='#ex-'+ex;
    const badge=el('span',ex,'ex-badge');badge.setAttribute('aria-hidden','true');
    const titleSpan=el('span',T('Exercise ','பயிற்சி ')+ex,'ex-title');
    a.append(badge,titleSpan,el('small',countLabel(count)));
    g.append(a);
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
  if(index===null){
    root.append(link(T('← Chapter 1','← அத்தியாயம் 1'),'home','back'));
    root.append(el('p',T('Class 12 · Chapter 1','வகுப்பு 12 · அத்தியாயம் 1'),'eyebrow'));
    root.append(el('h1',T('Matrix concepts','அணி கருத்துகள்')));
    const list=el('nav','','concept-index');
    list.setAttribute('aria-label',T('Matrix concepts','அணி கருத்துகள்'));
    Labs.forEach((s,i)=>{
      const a=el('a','','concept-index-card');a.href='#lab-'+i;
      const num=el('span',String(i+1).padStart(2,'0'),'concept-num');
      const body=el('span','','concept-copy');
      body.append(el('strong',s.title[lang]),el('small',s.subtitle[lang]));
      const chev=el('span','›','concept-chev');chev.setAttribute('aria-hidden','true');
      a.append(num,body,chev);
      list.append(a);
    });
    root.append(list);
    const wsLink=link(T('Open the interactive matrix workshop →','ஊடாடும் அணிப் பயிற்சிக்கூடத்தைத் திறக்க →'),'workshop','link workshop-cta');
    root.append(wsLink);
    return;
  }

  const s=Labs[index];
  const topBar=el('div','','concept-topbar');
  topBar.append(link(T('← All concepts','← அனைத்துக் கருத்துகள்'),'labs','back'),el('span',(index+1)+' / '+Labs.length,'concept-counter'));
  root.append(topBar);
  root.append(el('h1',s.title[lang]),el('p',s.subtitle[lang],'concept-subtitle'));

  /* 1. What does the concept mean? & 2. Why does it work? */
  const brief=el('section','','card concept-brief');
  const briefGrid=el('div','','concept-brief-grid');
  const col1=el('div','','concept-brief-item');
  col1.append(el('span',T('What it means','பொருள் என்ன?'),'micro-label'),el('p',s.meaning[lang]));
  const col2=el('div','','concept-brief-item');
  col2.append(el('span',T('Why it works','ஏன் செயல்படுகிறது?'),'micro-label'),el('p',s.why[lang]));
  briefGrid.append(col1,col2);
  brief.append(briefGrid);

  /* 3. What is the mathematical rule? */
  const ruleWrap=el('div','','concept-rule');
  ruleWrap.append(el('span',T('Mathematical rule','கணித விதி'),'micro-label'),math(s.rule));
  brief.append(ruleWrap);
  root.append(brief);

  /* 4. Interactive exploration with inline mathematical option buttons (ZERO <select>) */
  const panel=el('section','','card lab');
  const promptId='lab-prompt-'+index;
  const promptEl=el('span',s.prompt[lang],'micro-label lab-prompt');
  promptEl.id=promptId;
  const picker=el('div','','lab-picker');
  picker.setAttribute('role','group');
  picker.setAttribute('aria-labelledby',promptId);
  picker.dataset.labPicker=String(index);

  const cipherWrap=el('div','','lab-cipher-strip');
  const out=el('div','','lab-output');
  out.setAttribute('aria-live','polite');
  const effectBox=el('div','','lab-effect');
  effectBox.setAttribute('aria-live','polite');

  let selected=Number(read('g12-lab-'+index,'0'));
  if(!Number.isInteger(selected)||selected<0||selected>=s.choices.length)selected=0;

  const buttons=[];
  function draw(idx){
    selected=idx;
    save('g12-lab-'+index,String(idx));
    buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===idx)));
    const res=s.calc(idx);
    if(res.cipher){
      cipherWrap.hidden=false;
      cipherWrap.replaceChildren();
      const stages=[
        [T('1. Original P ('+res.cipher.letters+')','1. தொடக்க P ('+res.cipher.letters+')'),res.cipher.plain],
        [T('2. Coded PK','2. குறியாக்கிய PK'),res.cipher.coded],
        [T('3. Decoded (PK)K⁻¹','3. மீட்ட (PK)K⁻¹'),res.cipher.decoded]
      ];
      stages.forEach(([lbl,texStr])=>{
        const card=el('div','','lab-cipher-card');
        card.append(el('span',lbl,'lab-cipher-label'),math(texStr));
        cipherWrap.append(card);
      });
    }else{
      cipherWrap.hidden=true;
      cipherWrap.replaceChildren();
    }
    out.replaceChildren(...res.math.map(m=>math(m)));
    effectBox.replaceChildren(
      el('span',T('What changes','என்ன மாறுகிறது?'),'micro-label'),
      el('p',res.note[lang])
    );
  }

  s.choices.forEach((c,i)=>{
    const b=el('button','','lab-chip');
    b.type='button';
    b.dataset.choice=String(i);
    b.setAttribute('aria-pressed',String(i===selected));
    if(c&&typeof c==='object'&&c.tex){
      b.append(math(c.tex,false));
      if(c.label)b.setAttribute('aria-label',c.label);
    }else if(c&&typeof c==='object'&&c[lang]){
      b.textContent=c[lang];
    }else if(c&&typeof c==='object'&&c.label){
      b.textContent=c.label;
    }else{
      b.textContent=String(c);
    }
    b.onclick=()=>draw(i);
    b.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();const n=(i+1)%s.choices.length;buttons[n].focus();draw(n);}
      else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();const p=(i-1+s.choices.length)%s.choices.length;buttons[p].focus();draw(p);}
    };
    buttons.push(b);
    picker.append(b);
  });

  draw(selected);
  panel.append(promptEl,picker,cipherWrap,out,effectBox);
  root.append(panel);

  /* 6. What should the student remember? */
  const rem=el('aside','','concept-remember');
  rem.append(el('span',T('Remember','நினைவில் கொள்க'),'micro-label'),el('p',s.remember[lang]));
  root.append(rem);

  if(index===9){
    const gSec=el('section','','card glossary-card');
    gSec.append(el('h2',T('Chapter 1 notation guide','அத்தியாயம் 1 குறியீட்டு வழிகாட்டி')));
    const terms=el('dl','','glossary-grid');
    glossary.forEach(([symbol,en,ta])=>{
      const item=el('div','','glossary-row');
      item.append(el('dt',symbol),el('dd',T(en,ta)));
      terms.append(item);
    });
    gSec.append(terms);
    root.append(gSec);
  }

  if(s.workshop!==null){
    root.append(link(T('Open in Interactive Workshop →','ஊடாடும் பயிற்சிக்கூடத்தில் திறக்க →'),'workshop/'+s.workshop,'link workshop-cta'));
  }

  /* Static non-overlapping Previous / Next concept navigation */
  const nav=el('nav','','nav concept-nav');
  nav.setAttribute('aria-label',T('Concept navigation','கருத்து வழிசெலுத்தல்'));
  if(index>0)nav.append(link(T('← Previous concept','← முந்தைய கருத்து'),'lab-'+(index-1)));
  if(index+1<Labs.length)nav.append(link(T('Next concept →','அடுத்த கருத்து →'),'lab-'+(index+1),'link next'));
  else nav.append(link(T('All concepts →','அனைத்துக் கருத்துகள் →'),'labs','link next'));
  root.append(nav);
}

function render(keepOpen=false){
  const id=special();root.dataset.route=id;root.replaceChildren();document.documentElement.lang=lang;document.body.lang=lang;
  document.querySelector('.skip').textContent=T('Skip to lesson','பாடத்திற்குச் செல்க');const previewNote=document.getElementById('preview-note');if(previewNote)previewNote.textContent=T('Preview · Independent editorial review pending.','முன்னோட்டம் · ஆசிரியர் மதிப்பாய்வு நிலுவையில் உள்ளது.');const lockBtn=document.getElementById('lock-preview');if(lockBtn){const label=lockBtn.querySelector('span');if(label)label.textContent=T('Lock preview','முன்னோட்டத்தைப் பூட்டுக');lockBtn.setAttribute('aria-label',T('Lock preview and sign out','முன்னோட்டத்தைப் பூட்டி வெளியேறுக'));}language.textContent=T('தமிழ்','EN');language.lang=T('ta','en');const currentLanguage=document.getElementById('current-language');currentLanguage.textContent=T('EN','தமிழ்');currentLanguage.lang=lang;
  language.setAttribute('aria-label',T('தமிழுக்கு மாற்று','Switch to English'));const siteHome=document.getElementById('site-home');if(siteHome){siteHome.setAttribute('aria-label',T('Home','முகப்பு'));siteHome.href=location.pathname.includes('/g12-preview/')?('../'+(lang==='ta'?'?lang=ta':'')):'#home';}
  if(id.startsWith('ex-')&&questions.some(q=>q.exercise===id.slice(3)))exercise(id.slice(3));
  else if(id==='labs')labs(null);
  else if(/^lab-[0-9]$/.test(id))labs(Number(id.slice(4)));
  else if(/^workshop(?:\/[0-8])?$/.test(id)){
    root.append(link(T('← All concepts','← அனைத்துக் கருத்துகள்'),'labs','back workshop-back'));
    root.append(el('h1',T('Matrix workshop','அணிப் பயிற்சிக்கூடம்'),'workshop-title'));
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
