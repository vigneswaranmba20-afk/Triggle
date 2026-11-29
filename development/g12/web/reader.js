'use strict';
const root=document.querySelector('#main');
const language=document.querySelector('#language');
const read=(k,d)=>{try{return localStorage.getItem(k)||d;}catch{return d;}};
const save=(k,v)=>{try{localStorage.setItem(k,v);}catch{/* Private browsing. */}};
let lang=read('g12-preview-language','en')==='ta'?'ta':'en';
let questions=[],glossary=[],ch2Glossary=[];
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
  for(const formula of (b.math||[]))n.append(math(formula));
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
  root.append(
    el('p',T('Grade 12 · Chapter 1','வகுப்பு 12 · அத்தியாயம் 1'),'eyebrow'),
    el('h1',T('Applications of Matrices and Determinants','அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்')),
    link(T('Explore matrix concepts','அணி கருத்துகளை ஆராய்க'),'labs'),
    el('h2',T('Chapter 1 Exercises','அத்தியாயம் 1 பயிற்சிகள்'),'section')
  );
  const g1=grid();root.append(g1);
  for(let i=1;i<=8;i++){
    const ex='1.'+i,a=link(T('Exercise ','பயிற்சி ')+ex,'ex-'+ex);
    a.append(el('small',countLabel(questions.filter(q=>q.exercise===ex).length)));g1.append(a);
  }
  root.append(
    el('p',T('Grade 12 · Chapter 2','வகுப்பு 12 · அத்தியாயம் 2'),'eyebrow section'),
    el('h2',T('Complex Numbers','கலப்பு எண்கள்')),
    link(T('Explore complex numbers','கலப்பெண் கருத்துகளை ஆராய்க'),'complex-labs'),
    el('h2',T('Chapter 2 Exercises','அத்தியாயம் 2 பயிற்சிகள்'),'section')
  );
  const g2=grid();root.append(g2);
  for(let i=1;i<=9;i++){
    const ex='2.'+i,a=link(T('Exercise ','பயிற்சி ')+ex,'ex-'+ex);
    a.append(el('small',countLabel(questions.filter(q=>q.exercise===ex).length)));g2.append(a);
  }
}
function exercise(ex){
  const ch=ex.startsWith('2.')?2:1;
  root.append(link(T('← Chapter '+ch,'← அத்தியாயம் '+ch),'home','back'),el('h1',T('Exercise ','பயிற்சி ')+ex));
  const g=grid();root.append(g);
  for(const q of questions.filter(x=>x.exercise===ex))g.append(link(T('Question ','வினா ')+partLabel(q.key),q.id));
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
  const ch=q.chapter||(q.exercise.startsWith('2.')?2:1);
  root.append(link(T('← Exercise ','← பயிற்சி ')+q.exercise,'ex-'+q.exercise,'back'),
    el('p',T('Grade 12  /  Exercise ','வகுப்பு 12  /  பயிற்சி ')+q.exercise,'eyebrow'),el('h1',T('Question ','வினா ')+partLabel(q.key)));
  const prompt=el('article','','card');prompt.append(...q.prompt.map(paragraph));root.append(prompt);
  if(q.options)root.append(...answerOptions(q));
  root.append(section(T('Quick Solution','சுருக்கமான தீர்வு'),q.quick),section(T('Answer','விடை'),[q.answer],'card answer'));
  const d=el('details');let remembered=false;try{remembered=sessionStorage.getItem('g12-open-'+q.id)==='true';}catch{}
  d.open=keepOpen||remembered;d.id='deep';
  d.ontoggle=()=>{try{sessionStorage.setItem('g12-open-'+q.id,String(d.open));}catch{}};const summary=el('summary',T('Understand Deeply','விரிவாகப் புரிந்துகொள்க'));
  const glossaryLink=ch===2
    ?link(T('Look up a complex number symbol','கலப்பெண் குறியீட்டின் பொருளைக் காண்க'),'complex-glossary')
    :link(T('Look up a matrix symbol','அணிக் குறியீட்டின் பொருளைக் காண்க'),'lab-9');
  d.append(summary,...q.deep.map(paragraph),glossaryLink);root.append(d);
  const sameCh=questions.filter(x=>(x.chapter||(x.exercise.startsWith('2.')?2:1))===ch);
  const idx=sameCh.indexOf(q),nav=el('nav','','nav');
  if(idx>0)nav.append(link(T('← Previous','← முந்தைய வினா'),sameCh[idx-1].id));
  if(idx+1<sameCh.length)nav.append(link(T('Next →','அடுத்த வினா →'),sameCh[idx+1].id));
  const p=q.pages[lang];root.append(nav,el('p',T('2025 edition · English volume 1 · p. ','2025 பதிப்பு · தமிழ் தொகுதி 1 · ப. ')+p+' · PDF '+(p+8),'meta'));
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
function complexLabs(index){
  root.append(link(T('← Chapter 2','← அத்தியாயம் 2'),'home','back'));
  if(index===null){
    root.append(el('h1',T('Complex number concepts','கலப்பெண் கருத்துகள்')));
    const g=grid();root.append(g);
    ComplexLabs.scenes.forEach((s,i)=>g.append(link(s.title[lang],'complex-lab-'+i)));
    root.append(link(T('Complex number symbol guide','கலப்பெண் குறியீட்டு வழிகாட்டி'),'complex-glossary','back'));
    return;
  }
  const scene=ComplexLabs.scenes[index];
  root.append(el('h1',scene.title[lang]),el('p',scene.desc[lang]));
  const panel=el('section','','card lab');
  scene.mount(panel,lang,math);
  root.append(panel,link(T('← All complex concepts','← அனைத்துக் கலப்பெண் கருத்துகள்'),'complex-labs'));
}
function complexGlossaryView(){
  root.append(link(T('← All complex concepts','← அனைத்துக் கலப்பெண் கருத்துகள்'),'complex-labs','back'),
    el('h1',T('Complex number symbols','கலப்பெண் குறியீடுகள்')));
  const terms=el('dl','card');
  ch2Glossary.forEach(([symbol,en,ta])=>{terms.append(el('dt',symbol),el('dd',T(en,ta)));});
  root.append(terms);
}
function render(keepOpen=false){
  const id=special();root.dataset.route=id;root.replaceChildren();document.documentElement.lang=lang;document.body.lang=lang;
  document.querySelector('.skip').textContent=T('Skip to lesson','பாடத்திற்குச் செல்க');language.textContent=T('தமிழ்','English');language.lang=T('ta','en');
  language.setAttribute('aria-label',T('தமிழுக்கு மாற்று','Switch to English'));
  if(id.startsWith('ex-')&&questions.some(q=>q.exercise===id.slice(3)))exercise(id.slice(3));
  else if(id==='labs')labs(null);
  else if(/^lab-[0-9]$/.test(id))labs(Number(id.slice(4)));
  else if(id==='complex-labs')complexLabs(null);
  else if(/^complex-lab-[0-6]$/.test(id))complexLabs(Number(id.slice(12)));
  else if(id==='complex-glossary')complexGlossaryView();
  else if(/^workshop(?:\/[0-8])?$/.test(id)){
    root.append(link(T('← All concepts','← அனைத்துக் கருத்துகள்'),'labs','back'));
    root.append(el('h1',T('Matrix workshop','அணிப் பயிற்சிக்கூடம்')));
    Workshop.mount(root,{
      initialConcept:id.includes('/')?Number(id.split('/')[1]):null,
      availableExercises:[...new Set(questions.filter(q=>q.exercise.startsWith('1.')).map(q=>q.exercise))],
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
document.querySelector('.skip').onclick=event=>{event.preventDefault();root.focus();};
language.onclick=()=>{const open=!!document.querySelector('#deep')?.open;lang=T('ta','en');save('g12-preview-language',lang);render(open);};
window.addEventListener('hashchange',()=>{render();root.focus({preventScroll:true});window.scrollTo(0,0);});
Promise.all(['questions.json','glossary.json','ch2_glossary.json'].map(p=>fetch(p).then(r=>{if(!r.ok)throw Error(p);return r.json();}))).then(([q,g,cg])=>{questions=q;glossary=g;ch2Glossary=cg;render();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js');}).catch(()=>{root.textContent=T('Could not load chapter data. Reload to retry.','அத்தியாயத் தரவைத் திறக்க இயலவில்லை. மீண்டும் ஏற்றுக.');});
