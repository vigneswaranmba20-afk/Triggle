/* Triggle Phase 2 — seven short, original, textbook-aligned mini-lessons.
   No network, accounts, trackers or external API dependencies. */
(() => {
  'use strict';
  const book=window.TRIGGLE_SET_PATH;
  if(!book || book.chapterId!=='g9-ch1')return;
  const STORAGE='triggle.g9.set-path.v1';
  const selectedModes=new Map();
  const auroraDiscoveries=new Map();
  let overlapCount=6;
  const pick=(v,l)=>typeof v==='string'?v:(v?.[l]||v?.en||'');
  // Student display labels keyed by canonical concept IDs. The source book and
  // generated offline TeX lookup stay immutable; revision uses the same labels.
  const displayTitles=Object.freeze({"set":{"en":"Set Membership","ta":"கண உறுப்புகள்"},"forms":{"en":"Forms of a Set","ta":"கணத்தைக் குறிப்பிடும் முறைகள்"},"types":{"en":"Types of Sets, Subsets and Cardinality","ta":"கண வகைகள், உட்கணம், ஆதி எண்"},"operations":{"en":"Set Operations","ta":"கணச் செயல்கள்"},"properties":{"en":"Laws of Set Operations","ta":"கணச் செயல்களின் பண்புகள்"},"demorgan":{"en":"De Morgan’s Laws","ta":"டி மார்கன் விதிகள்"},"cardinality":{"en":"Cardinality of Sets","ta":"கணங்களின் ஆதி எண்"}});
  const displayTitle=(stage,lang)=>pick(displayTitles[stage.id]||stage.title,lang);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const plain=s=>Array.isArray(s)?s.map(plain).join(''):typeof s==='object'?(s?.fallback||''):String(s??'');
  const htmlMath=s=>{s=window.TriggleG9Math?.text(s)??s;return window.TriggleNotation?.render(s)||esc(s);};
  const words={
    en:{label:'YOUR SHORT LEARNING PATH',title:'Build Set Language, one idea at a time',
      intro:'Seven short explorations follow the 2025 textbook. Choose one, try it, then practise on paper. You can stop whenever you understand.',
      state:'Ideas checked on this device',learned:'learned',source:'Textbook section',enPage:'English page',taPage:'Tamil page',
      select:'Pick an idea',try:'Try a quick check',understand:'Understand the idea',detective:'Rule Detective',hint:'Hint',why:'Explanation',
      correct:'You got it. This idea is ready for paper practice.',retry:'Not yet. Try the clue, then choose again.',
      paper:'Notebook challenge',tryVenn:'Open the interactive Venn diagram ↓',
      deeper:'Harder example · Explain it one step at a time',next:'Show next reasoning step',
      finish:'All reasoning steps revealed. Check the answer on paper.',
      saved:'Only brief checkmarks are saved on this phone. No account or online tracking.',
      membership:'Tap a number to test membership',forms:'Change the representation',
      types:'Explore a set type',properties:'Choose a property',law:'Switch the law',
      count:'Move the common-member count',atleast:'At least one',none:'Neither',
      onlyA:'Only A',onlyB:'Only B',overlap:'Both',lawResult:'Both sides give',
      extra:'Another practice question',reason:'Show the reasoning',top:'Back to learning path',
      previousIdea:'Previous idea',nextIdea:'Next idea',backConcepts:'Back to concepts',position:(n,total)=>'Idea '+n+' of '+total,
      navTip:'Choose one of seven numbered ideas. The question appears directly above its answers and scrolls naturally.',
       questionLabel:'CURRENT QUESTION',nextPage:'Next page',backChapter:'Back to Chapter 1',sliderTip:'Drag left or right (or use arrow keys) to change how many students are in BOTH groups. Tap − or + to change one student at a time. Watch the numbers and equation update.',sliderFormula:(both,union,neither)=>({
 union:{latex:'n(A\\cup B)=14+11-'+both+'='+union,fallback:'n(A ∪ B) = 14 + 11 − '+both+' = '+union},
 neither:{latex:'n((A\\cup B)^{\\prime})=30-'+union+'='+neither,fallback:'n((A ∪ B)′) = 30 − '+union+' = '+neither},
 note:'The overlap was counted twice, so subtract it once.'
})},
    ta:{label:'சிறிய கற்றல் பாதை',title:'கண மொழியை ஒவ்வொரு கருத்தாகக் கற்போம்',
      intro:'2025 பாடநூலை அடிப்படையாகக் கொண்ட ஏழு சிறு ஆராய்ச்சிகள். ஒன்றைத் தேர்ந்து முயலுங்கள்; பிறகு தாளில் பயிற்சி செய்யுங்கள்.',
      state:'இந்த சாதனத்தில் சரிபார்த்த கருத்துகள்',learned:'கற்றவை',source:'பாடநூல் பகுதி',enPage:'ஆங்கிலம் பக்கம்',taPage:'தமிழ் பக்கம்',
      select:'ஒரு கருத்தைத் தேர்ந்தெடுக்கவும்',try:'ஒரு சிறிய வினா',understand:'கருத்தைப் புரிந்துகொள்',detective:'விதியைக் கண்டறி',hint:'ஒரு குறிப்பு',why:'இது ஏன் சரி?',
      correct:'சரி! இப்போது தாளில் நீங்களே முயலலாம்.',retry:'இன்னும் இல்லை. குறிப்பைப் பார்த்து மீண்டும் முயலுங்கள்.',
      paper:'நோட்டுப் பயிற்சி',tryVenn:'வென் பட ஆய்வகத்தைத் திறக்க ↓',
      deeper:'கடினமான எடுத்துக்காட்டு · ஒவ்வொரு காரணப் படியாகப் பார்ப்போம்',next:'அடுத்த காரணப் படியைக் காட்டு',
      finish:'எல்லா காரணப் படிகளும் காட்டப்பட்டன. தாளில் விடையைச் சரிபார்க்கவும்.',
      saved:'சிறு சரிபார்ப்புக் குறிகள் இச்சாதனத்தில் மட்டும் சேமிக்கப்படுகின்றன. கணக்கு / இணையக் கண்காணிப்பு இல்லை.',
      membership:'ஒரு எண்ணைத் தொட்டு உறுப்பா எனக் காண்க',forms:'குறிப்பிடும் முறையை மாற்றுங்கள்',
      types:'கண வகையை ஆராயுங்கள்',properties:'ஒரு பண்பைத் தேர்ந்தெடுக்கவும்',law:'விதியை மாற்றுங்கள்',
      count:'பொதுவான உறுப்புகளின் எண்ணிக்கையை மாற்றுங்கள்',atleast:'குறைந்தது ஒன்று',none:'எதுவுமில்லை',
      onlyA:'A மட்டும்',onlyB:'B மட்டும்',overlap:'இரண்டும்',lawResult:'இருபுறங்களிலும் கிடைப்பது',
      extra:'இன்னொரு பயிற்சி வினா',reason:'காரணத்தைப் பார்க்க',top:'கற்றல் பாதைக்குத் திரும்புக',
      previousIdea:'முந்தைய கருத்து',nextIdea:'அடுத்த கருத்து',backConcepts:'கருத்துகளுக்குத் திரும்பு',position:(n,total)=>total+' இல் கருத்து '+n,
      navTip:'எண்ணிடப்பட்ட ஏழு கருத்துகளில் ஒன்றைத் தேர்ந்தெடுக்கவும். ஒவ்வொரு வினாவும் விடைத்தேர்வுகளுக்கு மேலே தோன்றும்; பக்கத்துடன் இயல்பாக நகரும்.',
       questionLabel:'தற்போதைய வினா',nextPage:'அடுத்த பக்கம்',backChapter:'அத்தியாயம் 1-க்குத் திரும்பு',sliderTip:'இரு குழுக்களிலும் உள்ள மாணவர்களின் எண்ணிக்கையை மாற்ற ஸ்லைடரை இடம் அல்லது வலமாக நகர்த்துங்கள் (அல்லது அம்பு விசைகளைப் பயன்படுத்துங்கள்). − அல்லது + பொத்தானைத் தொட்டு ஒரு மாணவராக மாற்றலாம். எண்ணிக்கையும் கணக்கும் மாறுவதைக் கவனியுங்கள்.',sliderFormula:(both,union,neither)=>({
 union:{latex:'n(A\\cup B)=14+11-'+both+'='+union,fallback:'n(A ∪ B) = 14 + 11 − '+both+' = '+union},
 neither:{latex:'n((A\\cup B)^{\\prime})=30-'+union+'='+neither,fallback:'n((A ∪ B)′) = 30 − '+union+' = '+neither},
 note:'பொதுவானவர்களை இருமுறை எண்ணியதால் ஒருமுறை கழிக்க வேண்டும்.'
})}
  };
  function load(){
    try{
      const value=JSON.parse(localStorage.getItem(STORAGE)||'[]');
      return new Set(Array.isArray(value)?value.filter(x=>book.stages.some(s=>s.id===x)):[]);
    }catch{return new Set();}
  }
  function save(done){try{localStorage.setItem(STORAGE,JSON.stringify([...done]))}catch{}}
  function mount(container,chapter,language,onBack,initialConcept=null,onConcept=null,{onQuestion,chapterQuestions=[]}={}){
    if(!container||chapter?.id!=='g9-ch1')return false;
    const lang=language==='ta'?'ta':'en',t=words[lang],done=load();
    // Each visit to Concepts starts at an index. The URL's ?concept=N
    // alone selects a lesson, so browser navigation and language changes work.
    let active=-1;
    // Normal lessons are concise; preserve the original reference reader for deep links and audit.
    const route=new URL(location.href);
    const compact=route.searchParams.get('conceptView')!=='reference'&&!route.searchParams.has('explore')&&!route.hash.startsWith('#idea-');
    const root=document.createElement('section');
    root.className='sp2-journey g9-set-journey';
    root.dataset.folio='sets';
    root.dataset.conceptView=compact?'compact':'reference';
    root.setAttribute('aria-label',t.select);
    root.innerHTML='<div class="sp2-index-view" data-index-view>'+
      '<p class="sp2-progress" role="status" aria-live="polite" data-progress></p>'+
      '<ol class="sp2-nav" role="list" aria-label="'+esc(t.select)+'" data-nav></ol>'+
      '<p class="sp2-private">'+esc(t.saved)+'</p></div>'+
      '<div class="sp2-detail-view" data-detail-view hidden>'+
      '<div class="sp2-detail-navigation">'+
      '<button type="button" class="sp2-back-index" data-back-index>'+esc('← '+t.backConcepts)+'</button>'+
      '<button type="button" class="sp2-top-next" data-top-next></button><span data-journey-index role="status" aria-live="polite"></span></div>'+
      '<div class="sp2-panel" data-panel></div>'+
      '<nav class="sp2-journey-footer" data-adaptive-dock aria-label="'+esc(t.select)+'">'+
      '<button type="button" class="sp2-footer-prev" data-footer-prev>'+esc('← '+t.previousIdea)+'</button>'+
      '<button type="button" class="sp2-footer-next" data-footer-next></button></nav></div>';
    container.append(root);
    const nav=root.querySelector('[data-nav]'),panel=root.querySelector('[data-panel]');
    const indexView=root.querySelector('[data-index-view]'),detailView=root.querySelector('[data-detail-view]');
    const updateTop=compact?()=>{}:window.TriggleOrigami.lessonNavigation(root,lang==='ta',()=>show(active-1,true));
    const icon=d=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
    if(compact){
      const header=root.querySelector('.sp2-detail-navigation');
      header.classList.add('folio-compact-header');
      const identity=header.querySelector('[data-back-index]');
      identity.classList.add('folio-identity');
      identity.innerHTML='<strong>'+esc(pick(chapter.title,lang))+'</strong><small>'+esc(lang==='ta'?'9 ஆம் வகுப்பு · அத்தியாயம் 1':'Class 9 · Chapter 1')+'</small>';
      identity.setAttribute('aria-label',lang==='ta'?'கணங்கள்: கருத்துப் பட்டியலைத் திறக்க':'Sets: choose a concept');
      const previous=document.createElement('button');previous.type='button';previous.className='study-top-previous';
      previous.onclick=()=>show(active-1,true);
      const count=header.querySelector('[data-journey-index]');count.className='study-lesson-count';
      const controls=document.createElement('nav');controls.className='study-lesson-navigation';
      controls.setAttribute('aria-label',lang==='ta'?'கருத்து வழிசெலுத்தல்':'Concept navigation');
      controls.append(previous,count,header.querySelector('[data-top-next]'));header.append(controls);
    }else{
    const exits=document.createElement('nav');
    exits.className='folio-exits';
    exits.setAttribute('aria-label',lang==='ta'?'பக்க வழிசெலுத்தல்':'Page navigation');
    const indexExit=root.querySelector('[data-back-index]');
    indexExit.innerHTML=icon('m15 18-6-6 6-6')+'<span>'+esc(lang==='ta'?'கருத்துகள்':'Concepts')+'</span>';
    indexExit.setAttribute('aria-label',t.backConcepts);
    const home=document.createElement('a');
    home.className='folio-home';home.dataset.folioHome='';home.href='./index.html';
    home.innerHTML=icon('m3 10 9-7 9 7v10h-6v-7H9v7H3z')+'<span>'+esc(lang==='ta'?'முகப்பு':'Home')+'</span>';
    home.addEventListener('click',e=>{
      const target=document.getElementById('homeBtn');
      if(target&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();target.click();}
    });
    exits.append(indexExit,home);detailView.prepend(exits);
    }
    function showIndex(focus=false,notify=true){
      active=-1;
      root.dataset.view='index';
      indexView.hidden=false;
      detailView.hidden=true;
      updateProgress();
      if(notify&&typeof onConcept==='function')onConcept(null,true);
      if(focus){
        nav.querySelector('.sp2-nav-button')?.focus({preventScroll:true});
        root.scrollIntoView({behavior:'auto',block:'start'});
      }
    }
    root.querySelector('[data-back-index]').addEventListener('click',()=>showIndex(true));
    function updateProgress(){
      updateTop(active,book.stages.length);
      root.querySelector('[data-progress]').textContent=done.size+' / '+book.stages.length+' '+t.learned;
      nav.querySelectorAll('.sp2-nav-button').forEach(button=>{
        const stage=book.stages[Number(button.dataset.index)];
        button.classList.toggle('sp2-done',done.has(stage.id));
        button.classList.toggle('sp2-current',active>=0&&Number(button.dataset.index)===active);
        button.setAttribute('aria-current',active>=0&&Number(button.dataset.index)===active?'step':'false');
        button.querySelector('.sp2-done-mark').textContent=done.has(stage.id)?'✓':'';
        button.querySelector('.sp2-done-mark').hidden=!done.has(stage.id);
        const arrow=button.querySelector('.study-index-chevron');if(arrow)arrow.hidden=done.has(stage.id);
        button.setAttribute('aria-label',displayTitle(stage,lang)+(done.has(stage.id)?(lang==='ta'?' · கற்றது':' · learned'):''));
      });
      if(active>=0)root.querySelector('[data-journey-index]').textContent=compact?((active+1)+' / '+book.stages.length):t.position(active+1,book.stages.length);
      root.querySelector('[data-footer-prev]').disabled=active===0;
       root.querySelector('[data-footer-next]').textContent=active===book.stages.length-1?t.backConcepts+' →':t.nextIdea+' →';
       root.querySelector('[data-footer-next]').classList.toggle('is-return',active===book.stages.length-1);
       const topNext=root.querySelector('[data-top-next]');
       topNext.textContent=active===book.stages.length-1 ? root.querySelector('[data-footer-next]').textContent : (lang==='ta'?'அடுத்த கருத்து →':'Next concept →');
       topNext.classList.toggle('is-return',active===book.stages.length-1);
       const previous=root.querySelector('.study-top-previous');
       if(previous){previous.disabled=active<=0;previous.setAttribute('aria-label',t.previousIdea);previous.title=t.previousIdea;previous.innerHTML=icon('m15 18-6-6 6-6');}
       const nextLabel=active===book.stages.length-1?t.backConcepts:t.nextIdea;
       topNext.setAttribute('aria-label',nextLabel);topNext.title=nextLabel;topNext.innerHTML=icon('m9 18 6-6-6-6');
    }
    book.stages.forEach((stage,i)=>{
      const button=window.TriggleOrigami.conceptLink(i,()=>show(i,true));button.dataset.index=String(i);
      button.innerHTML='<span class="sp2-nav-number">'+(i+1)+'</span><span class="sp2-nav-name">'+esc(displayTitle(stage,lang))+'</span><span class="sp2-done-mark" aria-hidden="true"></span>';
      window.TriggleOrigami.appendConcept(nav,button);
    });
     root.querySelector('[data-footer-prev]').addEventListener('click',()=>show(active-1,true));
     for(const button of root.querySelectorAll('[data-footer-next], [data-top-next]'))button.addEventListener('click',()=>{
       if(active===book.stages.length-1){showIndex(true);return;}
       show(active+1,true);
     });
    function demoShell(title){return '<div class="sp2-demo" data-demo><p class="sp2-demo-title">'+esc(title)+'</p><div class="sp2-demo-controls" data-demo-controls></div><p class="sp2-demo-output" data-demo-output role="status" aria-live="polite"></p></div>';}
    function btn(name,key){return '<button type="button" data-demo-mode="'+esc(key)+'" aria-label="'+esc(plain(name))+'">'+htmlMath(name)+'</button>';}
    function setDemo(state,options,paint){
      const controls=panel.querySelector('[data-demo-controls]');
      controls.innerHTML=options.map(([name,key])=>btn(name,key)).join('');
      controls.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>paint(button.dataset.demoMode,update)));
      const stageId=book.stages[active].id;
      function update(key,value){
        selectedModes.set(stageId,key);
        controls.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.demoMode===key)));
        panel.querySelector('[data-demo-output]').innerHTML=htmlMath(value);
      }
      paint(selectedModes.get(stageId)??state,update);
      return update;
    }
    function demo(stage){
      const out=panel.querySelector('[data-demo]');
      if(!out)return;
      if(stage.visual==='membership'){
        const options=[2,3,4,5,6,8].map(n=>[{latex:String(n),fallback:String(n)},String(n)]);
        setDemo('2',options,(n,update)=>{
          const yes=[2,4,6,8].includes(Number(n));
          const fallback=n+(yes?' ∈ A':' ∉ A');
          update(n,[{latex:n+(yes?'\\in A':'\\notin A'),fallback},(lang==='ta'?(yes?' · உறுப்பு':' · உறுப்பு அல்ல'):(yes?' · belongs':' · does not belong'))]);
        });
      }else if(stage.visual==='forms'){
        const options=lang==='ta'
          ?[['விவரித்தல் முறை','description'],['பட்டியல் முறை','roster'],['கணக்கட்டமைப்பு முறை','builder']]
          :[['Descriptive Form','description'],['Roster Form','roster'],['Set-Builder Form','builder']];
        const forms={
          description:lang==='ta'?'10-ஐ விடச் சிறிய நேர்ம இரட்டைப்படை முழு எண்களின் கணம்':'Positive even whole numbers less than 10',
          roster:{"latex": "E=\\{2,4,6,8\\}", "fallback": "E = {2, 4, 6, 8}"},
          builder:lang==='ta'
            ?{latex:'E=\\{2k:k\\in\\mathbb{N},\\ 2k<10\\}',fallback:'E = {2k : k ∈ ℕ, 2k < 10}'}
            :{"latex": "\\begin{aligned}E=\\{x\\in\\mathbb{N}: {}&x<10,\\\\ &x\\text{ is even}\\}\\end{aligned}", "fallback": "E = {x ∈ ℕ : x < 10, x is even}"}
        };
        const symbols=document.createElement('p');
        symbols.className='sp2-venn-explain';
        symbols.textContent=lang==='ta'?'ℕ என்பது இயல் எண்களின் கணம். k என்பது ஓர் இயல் எண். 2k என்பது இரட்டைப்படை எண். ∈ என்பது «உறுப்பு». : என்பது «என்ற நிபந்தனைக்குட்பட்டு».':'ℕ is the set of natural numbers. ∈ means “belongs to”. The colon means “such that”.';
        out.querySelector('[data-demo-output]').before(symbols);
        setDemo('roster',options,(key,update)=>{
          symbols.hidden=key!=='builder';
          update(key,forms[key]);
        });
      }else if(stage.visual==='types'){
        const options=lang==='ta'
          ?[['வெற்று','empty'],['ஓருறுப்பு','single'],['முடிவுறு','finite'],['முடிவுறா','infinite'],['உட்கணம்','subset'],['சம / சமான','equivalent']]
          :[['Empty','empty'],['Singleton','single'],['Finite','finite'],['Infinite','infinite'],['Subset','subset'],['Equal vs same size','equivalent']];
        const values={
          empty:{"latex": "\\varnothing=\\{\\};\\quad n(\\varnothing)=0", "fallback": "∅ = {} ; n(∅) = 0"},
          single:{"latex": "\\{7\\};\\quad n(\\{7\\})=1", "fallback": "{7} ; n({7}) = 1"},
          finite:{"latex": "\\{1,2,3\\};\\quad n(A)=3", "fallback": "{1, 2, 3} ; n(A) = 3"},
          infinite:{"latex": "N=\\{1,2,3,\\ldots\\}", "fallback": "N = {1, 2, 3, …}"},
          subset:{"latex": "\\begin{gathered}\\{1,3\\}\\subset\\{1,2,3\\}\\\\\\{1,2,3\\}\\subseteq\\{1,2,3\\}\\end{gathered}", "fallback": "{1, 3} ⊂ {1, 2, 3} ; {1, 2, 3} ⊆ {1, 2, 3}"},
          equivalent:lang==='ta'
            ?'{a, b} ≠ {1, 2}; ஆதி எண் இரண்டிலும் 2. சமான கணங்கள்; சம கணங்கள் அல்ல.'
            :'{a, b} ≠ {1, 2}; both have 2 members (same size), but are not equal sets.'
        };
        setDemo('empty',options,(key,update)=>update(key,values[key]));
      }else if(stage.visual==='venn'){
        // AUD01-01: the lesson itself must contain a working, five-operation Venn
        // diagram. Do not rely on the optional full-size Phase 2 lab.
        const universe=[1,2,3,4,5,6,7],A=new Set([1,2,3,5]),B=new Set([3,4,5,6]);
        const controls=panel.querySelector('[data-demo-controls]');
        const operations=[
          {key:'union',latex:'A\\cup B',symbol:'A ∪ B',regions:['a','both','b'],has:n=>A.has(n)||B.has(n),
            en:'Union includes each member of A or B once.',ta:'சேர்ப்பு: A அல்லது B-இல் உள்ள உறுப்புகள் அனைத்தும் ஒருமுறை மட்டும்.'},
          {key:'intersection',latex:'A\\cap B',symbol:'A ∩ B',regions:['both'],has:n=>A.has(n)&&B.has(n),
            en:'Intersection keeps only the common members.',ta:'வெட்டு: இரண்டு கணங்களிலும் உள்ள பொதுவான உறுப்புகள் மட்டும்.'},
          {key:'difference',latex:'A\\setminus B',symbol:'A − B',regions:['a'],has:n=>A.has(n)&&!B.has(n),
            en:'Difference keeps members in A but not B.',ta:'வித்தியாசம்: A-இல் இருந்து B-இல் இல்லாத உறுப்புகள்.'},
          {key:'complement',latex:'A^{\\prime}',symbol:'A′',regions:['b','outside'],has:n=>!A.has(n),
            en:'The complement of A is everything in U that is not in A.',ta:'A-இன் நிரப்புக் கணம்: U-இல் இருந்து A-இல் இல்லாத உறுப்புகள்.'},
          {key:'symmetric',latex:'A\\triangle B',symbol:'A Δ B',regions:['a','b'],has:n=>A.has(n)!==B.has(n),
            en:'Symmetric difference keeps members in exactly one of the two sets.',ta:'சமச்சீர் வித்தியாசம்: இரண்டில் ஒன்றில் மட்டும் உள்ள உறுப்புகள்.'}
        ];
        controls.classList.add('sp2-venn-controls');
        controls.setAttribute('role','group');
        controls.setAttribute('aria-label',lang==='ta'?'கணச் செயல்பாடுகளைத் தேர்க':'Choose a set operation');
        controls.innerHTML=operations.map(op=>btn({latex:op.latex,fallback:op.symbol},op.key)).join('');
        const given='<div class="sp2-venn-defs"><p>'+
          htmlMath({latex:'U=\\{1,2,3,4,5,6,7\\}',fallback:'U = {1, 2, 3, 4, 5, 6, 7}'})+
          ' · '+htmlMath({latex:'A=\\{1,2,3,5\\}',fallback:'A = {1, 2, 3, 5}'})+
          ' · '+htmlMath({latex:'B=\\{3,4,5,6\\}',fallback:'B = {3, 4, 5, 6}'})+'</p>'+
          '<p>'+esc(lang==='ta'
            ?'U என்பது அனைத்துக் கணம். A′ என்பது U-இல் இருந்து A-இல் இல்லாத எண்கள்.'
            :'U is the universal set (all seven numbers). A′ means every number in U that is not in A.')+'</p></div>';
        controls.insertAdjacentHTML('beforebegin',given);
        const description=lang==='ta'
          ?'A மட்டும்: 1, 2. இரண்டிலும்: 3, 5. B மட்டும்: 4, 6. இரண்டிற்கும் வெளியே: 7.'
          :'A only: 1, 2. In both: 3, 5. B only: 4, 6. Outside both: 7.';
        const graphic=[
          '<svg class="sp2-venn-svg" viewBox="0 0 420 235" role="img" aria-labelledby="sp2-venn-title sp2-venn-desc">',
          '<title id="sp2-venn-title">'+esc(lang==='ta'?'இரு கணங்களின் வென் படம்':'Interactive two-set Venn diagram')+'</title>',
          '<desc id="sp2-venn-desc">'+esc(description)+'</desc>',
          '<defs>',
          '<mask id="sp2-venn-not-b" maskUnits="userSpaceOnUse"><rect width="420" height="235" fill="#fff"/><circle cx="238" cy="112" r="76" fill="#000"/></mask>',
          '<mask id="sp2-venn-not-a" maskUnits="userSpaceOnUse"><rect width="420" height="235" fill="#fff"/><circle cx="166" cy="112" r="76" fill="#000"/></mask>',
          '<mask id="sp2-venn-outside-mask" maskUnits="userSpaceOnUse"><rect width="420" height="235" fill="#fff"/><circle cx="166" cy="112" r="76" fill="#000"/><circle cx="238" cy="112" r="76" fill="#000"/></mask>',
          '<clipPath id="sp2-venn-clip-b"><circle cx="238" cy="112" r="76"/></clipPath>',
          '</defs>',
          '<rect x="10" y="13" width="400" height="208" rx="11" fill="#fbf9ff" stroke="#d6cde5" stroke-width="2"/>',
          '<rect data-venn-region="outside" x="10" y="13" width="400" height="208" rx="11" mask="url(#sp2-venn-outside-mask)" fill="#fbf9ff"/>',
          '<circle data-venn-region="a" cx="166" cy="112" r="76" mask="url(#sp2-venn-not-b)" fill="#fff"/>',
          '<circle data-venn-region="b" cx="238" cy="112" r="76" mask="url(#sp2-venn-not-a)" fill="#fff"/>',
          '<circle data-venn-region="both" cx="166" cy="112" r="76" clip-path="url(#sp2-venn-clip-b)" fill="#fff"/>',
          '<circle cx="166" cy="112" r="76" fill="none" stroke="#846cae" stroke-width="2.5"/>',
          '<circle cx="238" cy="112" r="76" fill="none" stroke="#479276" stroke-width="2.5"/>',
          '<g fill="#332b48" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle">',
          '<text x="33" y="39" font-weight="750">U</text><text x="128" y="75" font-weight="750">A</text>',
          '<text x="278" y="75" font-weight="750">B</text><text x="123" y="120">1, 2</text>',
          '<text x="202" y="120" font-weight="750">3, 5</text><text x="281" y="120">4, 6</text>',
          '<text x="368" y="190">7</text></g></svg>'
        ].join('');
        controls.insertAdjacentHTML('afterend',graphic);
        out.querySelector('[data-demo-output]').insertAdjacentHTML(
          'afterend','<p class="sp2-venn-explain" data-venn-explain></p>');
        function chooseVenn(key){
          const op=operations.find(item=>item.key===key);
          if(!op)return;
          selectedModes.set(stage.id,key);
          controls.querySelectorAll('button').forEach(button=>
            button.setAttribute('aria-pressed',String(button.dataset.demoMode===key)));
          out.querySelectorAll('[data-venn-region]').forEach(region=>{
            const selected=op.regions.includes(region.dataset.vennRegion);
            region.setAttribute('fill',selected?'#c4ecd9':(region.dataset.vennRegion==='outside'?'#fbf9ff':'#fff'));
          });
          const members=universe.filter(op.has);
          out.querySelector('[data-demo-output]').innerHTML=htmlMath({
            latex:op.latex+'=\\{'+members.join(',')+'\\}',
            fallback:op.symbol+' = {'+members.join(', ')+ '}'
          });
          out.querySelector('[data-venn-explain]').textContent=lang==='ta'?op.ta:op.en;
        }
        controls.querySelectorAll('button').forEach(button=>
          button.addEventListener('click',()=>chooseVenn(button.dataset.demoMode)));
        const selected=selectedModes.get(stage.id);
        if(selected)chooseVenn(selected);
        else chooseVenn('intersection');
      }else if(stage.visual==='properties'){
        const options=lang==='ta'
          ?[['பரிமாற்று','commutative'],['சேர்ப்பு','associative'],['பங்கீட்டு ∩','distributive'],['பங்கீட்டு ∪','distributive-union']]
          :[['Commutative','commutative'],['Associative','associative'],['Distributive ∩','distributive'],['Distributive ∪','distributive-union']];
        const values={
          commutative:{"latex": "\\begin{aligned}A\\cup B&=B\\cup A\\\\&=\\{1,2,3\\}\\end{aligned}", "fallback": "A ∪ B = B ∪ A = {1, 2, 3}"},
          associative:{"latex": "\\begin{aligned}(A\\cup B)\\cup C&=A\\cup(B\\cup C)\\\\&=\\{1,2,3,4\\}\\end{aligned}", "fallback": "(A ∪ B) ∪ C = A ∪ (B ∪ C) = {1, 2, 3, 4}"},
          distributive:{"latex": "\\begin{aligned}A\\cap(B\\cup C)&=(A\\cap B)\\cup(A\\cap C)\\\\&=\\{2\\}\\end{aligned}", "fallback": "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) = {2}"},
          'distributive-union':{"latex": "\\begin{aligned}A\\cup(B\\cap C)&=(A\\cup B)\\cap(A\\cup C)\\\\&=\\{1,2,3\\}\\end{aligned}", "fallback": "A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) = {1, 2, 3}"}
        };
        const details=lang==='ta'
          ?{title:'கணச் செயல்களின் பண்புகளுக்கான வென் படம்',associative:'எந்த இரண்டு கணங்களை முதலில் சேர்த்தாலும் 1, 2, 3, 4 ஆகிய அனைத்து உறுப்புகளும் கிடைக்கும்.',intersection:'இரு பக்கங்களிலும் A-க்கும் B அல்லது C-க்கும் பொதுவான உறுப்பு 2 மட்டும்.',union:'இரு பக்கங்களிலும் A-இன் உறுப்புகள் 1, 2 மற்றும் B, C-க்குப் பொதுவான உறுப்பு 3 ஆகியவை உள்ளன.'}
          :{title:'Venn diagram for set-operation rules',associative:'Grouping either pair first keeps all four members in the union.',intersection:'Both sides keep the members in A and also in B or C. Only 2 is shaded.',union:'Both sides keep members 1 and 2 from A and member 3 from the overlap of B and C.'};
        const a='<circle cx="110" cy="85" r="78"/>',b='<circle cx="230" cy="85" r="78"/>',c='<circle cx="170" cy="165" r="78"/>';
        const graphic=document.createElement('div');
        graphic.hidden=true;
        graphic.innerHTML=
          '<svg class="sp2-venn-svg" viewBox="18 0 304 249" role="img" aria-labelledby="sp2-distributive-title sp2-distributive-desc">'+
          '<title id="sp2-distributive-title">'+esc(details.title)+'</title><desc id="sp2-distributive-desc"></desc>'+
          '<defs><clipPath id="sp2-distributive-a">'+a+'</clipPath><clipPath id="sp2-distributive-b">'+b+'</clipPath></defs>'+
          '<g fill="#c4ecd9" data-distributive="associative">'+a+b+c+'</g>'+
          '<g fill="#c4ecd9" data-distributive="intersection" clip-path="url(#sp2-distributive-a)">'+b+c+'</g>'+
          '<g fill="#c4ecd9" data-distributive="union">'+a+'<g clip-path="url(#sp2-distributive-b)">'+c+'</g></g>'+
          '<g fill="none" stroke="#514462" stroke-width="2">'+a+b+c+'</g>'+
          '<g fill="#262137" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">'+
          '<text x="76" y="38">A</text><text x="264" y="38">B</text><text x="170" y="225">C</text>'+
          '<text x="63" y="78">1</text><text x="170" y="62">2</text><text x="218" y="140">3</text><text x="174" y="196">4</text></g></svg>'+
          '<p class="sp2-venn-explain"></p>';
        const givens=document.createElement('div');
        givens.className='sp2-count-givens';
        givens.setAttribute('role','group');
        givens.setAttribute('aria-label',lang==='ta'?'கொடுக்கப்பட்ட கணங்கள்':'Given sets');
        givens.innerHTML=['A=\\{1,2\\}','B=\\{2,3\\}','C=\\{3,4\\}'].map(latex=>
          '<span>'+htmlMath({latex,fallback:latex.replaceAll('\\','')})+'</span>').join('');
        out.querySelector('[data-demo-controls]').before(givens);
        const description=graphic.querySelector('desc'),caption=graphic.querySelector('p');
        const shadings=graphic.querySelectorAll('[data-distributive]');
        const diagramModes={associative:'associative',distributive:'intersection','distributive-union':'union'};
        out.querySelector('[data-demo-output]').after(graphic);
        setDemo('commutative',options,(key,update)=>{
          update(key,values[key]);
          const mode=diagramModes[key];
          graphic.hidden=!mode;
          shadings.forEach(group=>{group.style.display=group.dataset.distributive===mode?'':'none';});
          description.textContent=caption.textContent=details[mode]||'';
        });
      }else if(stage.visual==='demorgan'){
        const options=[[{latex:'(A\\cup B)^{\\prime}',fallback:'(A ∪ B)′'},'union'],[{latex:'(A\\cap B)^{\\prime}',fallback:'(A ∩ B)′'},'intersection']];
        const values={
          union:{"latex": "\\begin{aligned}(A\\cup B)^{\\prime}&=A^{\\prime}\\cap B^{\\prime}\\\\&=\\{5,6\\}\\end{aligned}", "fallback": "(A ∪ B)′ = A′ ∩ B′ = {5, 6}"},
          intersection:{"latex": "\\begin{aligned}(A\\cap B)^{\\prime}&=A^{\\prime}\\cup B^{\\prime}\\\\&=\\{1,2,4,5,6\\}\\end{aligned}", "fallback": "(A ∩ B)′ = A′ ∪ B′ = {1, 2, 4, 5, 6}"}
        };
        setDemo('union',options,(key,update)=>update(key,values[key]));
        const difference=document.createElement('section');
        difference.dataset.setDifference='';
        const differenceTitle=lang==='ta'?'கண வித்தியாசத்திற்கான டி மார்கன் விதிகள்':'De Morgan’s laws for set difference';
        const differenceIdea=lang==='ta'
          ?'கண வித்தியாசம் A − B என்பது A-இல் இருந்து B-இல் உள்ளவற்றை நீக்குவதாகும். சேர்ப்பை நீக்கினால் இரண்டிலும் இல்லாத உறுப்புகள் மட்டுமே மீதமிருக்கும். வெட்டை நீக்கினால் இரண்டில் ஒன்றிலாவது இல்லாத உறுப்புகள் மீதமிருக்கும்.'
          :'Set difference A − B keeps members of A outside B. Removing a union keeps members outside both sets. Removing an intersection keeps members outside at least one of the two sets.';
        difference.innerHTML='<h5>'+esc(differenceTitle)+'</h5><p>'+esc(differenceIdea)+'</p>'+
          '<p>'+htmlMath({latex:'A=\\{1,2,3\\},\\ B=\\{3,4\\},\\ C=\\{2,4,5\\}',fallback:'A = {1, 2, 3}, B = {3, 4}, C = {2, 4, 5}'})+'</p>'+
          '<p>'+htmlMath({latex:'\\begin{aligned}A-(B\\cup C)&=(A-B)\\cap(A-C)\\\\&=\\{1\\}\\end{aligned}',fallback:'A − (B ∪ C) = (A − B) ∩ (A − C) = {1}'})+'</p>'+
          '<p>'+htmlMath({latex:'\\begin{aligned}A-(B\\cap C)&=(A-B)\\cup(A-C)\\\\&=\\{1,2,3\\}\\end{aligned}',fallback:'A − (B ∩ C) = (A − B) ∪ (A − C) = {1, 2, 3}'})+'</p>';
        panel.querySelector('.sp2-explanation-body').append(difference);
      }else if(stage.visual==='count'){
        const controls=panel.querySelector('[data-demo-controls]');
        const id='sp2-overlap-control';
        controls.insertAdjacentHTML('beforebegin',
          '<div class="sp2-count-givens" role="group" aria-label="'+
          esc(lang==='ta'?'கொடுக்கப்பட்ட எண்ணிக்கைகள்':'Given set sizes')+'">'+
          ['n(U)=30','n(A)=14','n(B)=11'].map(expression=>
            '<span>'+htmlMath({latex:expression,fallback:expression})+'</span>').join('')+
          '</div>');
        controls.innerHTML='<label class="sp2-range-label" for="'+id+'">'+esc(t.overlap)+
          ' <output data-overlap-count>6</output></label>'+
          '<p class="sp2-slider-guide">'+esc(t.sliderTip)+'</p>'+
           '<div class="sp2-slider-touch" role="group" aria-label="'+esc(t.count)+'">'+
           '<button type="button" data-overlap-decrease aria-label="'+esc(lang==='ta'?'பொதுவான எண்ணிக்கையை ஒன்று குறைக்கவும்':'Decrease common members by one')+'">−</button>'+
           '<input type="range" id="'+id+'" min="0" max="11" step="1" value="6" aria-label="'+esc(t.count)+'">'+
           '<button type="button" data-overlap-increase aria-label="'+esc(lang==='ta'?'பொதுவான எண்ணிக்கையை ஒன்று அதிகரிக்கவும்':'Increase common members by one')+'">+</button></div>'+
           '<p class="sp2-slider-formula" data-slider-formula aria-live="polite"></p>';
        const input=controls.querySelector('input');
        input.value=String(overlapCount);
        const decrease=controls.querySelector('[data-overlap-decrease]');
        const increase=controls.querySelector('[data-overlap-increase]');
        const update=()=>{
          const both=Number(input.value),union=25-both;
          overlapCount=both;
          controls.querySelector('[data-overlap-count]').textContent=String(both);
           const formula=t.sliderFormula(both,union,30-union);
          controls.querySelector('[data-slider-formula]').innerHTML=
            '<span class="sp2-count-equation">'+htmlMath(formula.union)+'</span>'+
            '<span class="sp2-count-equation">'+htmlMath(formula.neither)+'</span>'+
            '<span class="sp2-count-note">'+esc(formula.note)+'</span>';
           input.setAttribute('aria-valuetext',String(both)+' · '+t.overlap);
           decrease.disabled=both===0;
           increase.disabled=both===11;
          panel.querySelector('[data-demo-output]').innerHTML=
            '<span>'+esc(t.onlyA)+': <b>'+(14-both)+'</b></span>'+
            '<span>'+esc(t.overlap)+': <b>'+both+'</b></span>'+
            '<span>'+esc(t.onlyB)+': <b>'+(11-both)+'</b></span>'+
            '<span>'+esc(t.atleast)+': <b>'+union+'</b></span>'+
            '<span>'+esc(t.none)+': <b>'+(30-union)+'</b></span>';
        };
        input.addEventListener('input',update);
        decrease.addEventListener('click',()=>{input.value=String(Math.max(0,Number(input.value)-1));update();});
        increase.addEventListener('click',()=>{input.value=String(Math.min(11,Number(input.value)+1));update();});
        update();
      }
    }
    function extraPractice(stage){
      const item=book.extraPractice?.find(entry=>entry.stageId===stage.id);
      const holder=panel.querySelector('[data-extra-practice]');
      if(!holder||!item)return;
      const q=pick(item.question,lang);
      holder.innerHTML='<details class="sp2-paper sp2-extra"><summary>'+esc(t.extra)+'</summary>'+
        '<div class="sp2-recall"><p>'+htmlMath(q)+'</p>'+
        '<div class="sp2-answers" role="group" aria-label="'+esc(q)+'" data-extra-answers></div>'+
        '<div class="sp2-recall-actions"><button type="button" data-extra-hint>'+esc(t.hint)+'</button>'+
        '<button type="button" data-extra-why-button>'+esc(t.reason)+'</button></div>'+
        '<p data-extra-feedback role="status" aria-live="polite"></p>'+
        '<div class="sp2-why" data-extra-why hidden>'+htmlMath(pick(item.why,lang))+'</div></div></details>';
      const choices=holder.querySelector('[data-extra-answers]');
      const feedback=holder.querySelector('[data-extra-feedback]');
      item.choices.forEach((choice,i)=>{
        const button=document.createElement('button');
        button.type='button';button.dataset.extraChoice=String(i);button.setAttribute('aria-pressed','false');button.innerHTML=htmlMath(pick(choice,lang));button.setAttribute('aria-label',plain(pick(choice,lang)));
        button.addEventListener('click',()=>{
          choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
          const correct=i===item.correct;
          window.TriggleFeedback.evaluate(button,feedback,correct);
          feedback.textContent=correct?t.correct:t.retry;
        });
        choices.append(button);
      });
      holder.querySelector('[data-extra-hint]').addEventListener('click',()=>{
        window.TriggleFeedback.neutral(feedback);
        feedback.textContent=pick(item.hint,lang);
      });
      holder.querySelector('[data-extra-why-button]').addEventListener('click',()=>{
        const target=holder.querySelector('[data-extra-why]');target.hidden=!target.hidden;
      });
    }
    function hard(){
      const data=book.hard,holder=panel.querySelector('[data-hard]');
      if(!holder)return;
      const details=document.createElement('details');
      details.className='sp2-hard';
      details.innerHTML='<summary>'+esc(t.deeper)+'</summary>'+
        '<p>'+htmlMath(pick(data.prompt,lang))+'</p>'+
        '<ol data-hard-steps></ol>'+
        '<button class="sp2-reveal" type="button" data-hard-next>'+esc(t.next)+'</button>'+
        '<p class="sp2-hard-done" aria-live="polite" data-hard-done></p>';
      let revealed=0;
      details.querySelector('[data-hard-next]').addEventListener('click',()=>{
        if(revealed>=data.steps.length)return;
        const li=document.createElement('li');
        li.innerHTML=htmlMath(pick(data.steps[revealed++],lang));
        details.querySelector('[data-hard-steps]').append(li);
        if(revealed===data.steps.length){
          details.querySelector('[data-hard-next]').hidden=true;
          details.querySelector('[data-hard-done]').textContent=t.finish;
        }
      });
      holder.append(details);
    }

    // FOLIO: continuous lesson using the existing textbook-aligned content.
    function aurora(stage,index){
      const tr=(en,ta)=>lang==='ta'?ta:en;
      const prompts=[
        [tr('Imagine a collection of vehicles with exactly two wheels. Which vehicle belongs?','சரியாக இரண்டு சக்கரங்கள் கொண்ட வாகனங்களின் தொகுப்பைக் கருதுக. எந்த வாகனம் இதில் சேரும்?'),
          [tr('Bicycle','மிதிவண்டி'),tr('Car','மகிழுந்து')],0,
          tr('A bicycle has two wheels; a car has four. A clear rule decides membership.','மிதிவண்டியில் இரண்டு சக்கரங்கள் உள்ளன; மகிழுந்தில் நான்கு. தெளிவான விதியே உறுப்பைத் தீர்மானிக்கிறது.')],
        [tr('The list 2, 4, 6, 8 and the rule “positive even numbers less than 10”: do they describe the same set?','2, 4, 6, 8 என்ற பட்டியலும் “10-ஐ விடச் சிறிய நேர்ம இரட்டைப்படை எண்கள்” என்ற விதியும் ஒரே கணத்தைக் குறிக்கின்றனவா?'),
          [tr('Yes, the same set','ஆம், ஒரே கணம்'),tr('No, different sets','இல்லை, வேறு கணங்கள்')],0,
          tr('Both descriptions identify exactly 2, 4, 6 and 8. The representation changes; the members do not.','இரண்டு முறைகளும் 2, 4, 6, 8 ஆகியவற்றையே குறிக்கின்றன. குறிப்பிடும் முறை மாறும்; உறுப்புகள் மாறாது.')],
        [tr('Three baskets: one empty, one with an apple, and one with an apple and a pear. How many distinct kinds of fruit are in each?','மூன்று கூடைகள்: ஒன்று காலி, ஒன்றில் ஆப்பிள், இன்னொன்றில் ஆப்பிள் மற்றும் பேரிக்காய். ஒவ்வொன்றிலும் எத்தனை வகைப் பழங்கள் உள்ளன?'),
          ['0, 1, 2','1, 2, 3'],0,
          tr('The empty basket has zero kinds, the next has one, and the last has two. Count distinct members.','காலிக் கூடையில் 0; அடுத்ததில் 1; கடைசியில் 2 வகைகள். தனித்த உறுப்புகளை எண்ணுக.')],
        [tr('Some students play chess, some play badminton, and some play both. Which students belong to the shared group?','சில மாணவர்கள் சதுரங்கம், சிலர் இறகுப்பந்து, சிலர் இரண்டையும் விளையாடுகின்றனர். பொதுக் குழுவில் யார் உள்ளனர்?'),
          [tr('Only one group','ஒரு குழு மட்டும்'),tr('Both groups','இரு குழுக்களும்')],1,
          tr('The shared group consists of students in both sets. This is their intersection.','இரு கணங்களிலும் உள்ள மாணவர்களே பொதுக் குழு. இதுவே வெட்டு.')],
        [tr('Combine a basket of apples with a basket of pears. If you reverse the order of the baskets, do the kinds of fruit change?','ஆப்பிள், பேரிக்காய் கூடைகளைச் சேர்க்கவும். கூடைகளின் வரிசையை மாற்றினால் பழ வகைகள் மாறுமா?'),
          [tr('They stay the same','அவை மாறாது'),tr('They change','அவை மாறும்')],0,
          tr('Changing the order does not change the resulting set. This is the idea of commutativity.','வரிசை மாறினாலும் கிடைக்கும் கணம் மாறாது. இதுவே பரிமாற்றுப் பண்பு.')],
        [tr('A school has two clubs. To choose students in neither club, should you keep students outside just one club or outside both?','பள்ளியில் இரண்டு மன்றங்கள் உள்ளன. எந்த மன்றத்திலும் இல்லாதவர்களைத் தேர்ந்தெடுக்க, ஒன்றிற்கு வெளியே உள்ளவர்களா அல்லது இரண்டிற்கும் வெளியே உள்ளவர்களா தேவை?'),
          [tr('Outside just one','ஒன்றிற்கு மட்டும் வெளியே'),tr('Outside both','இரண்டிற்கும் வெளியே')],1,
          tr('Neither club means outside A and outside B. This is the first De Morgan law.','எந்த மன்றத்திலும் இல்லை என்றால் A மற்றும் B இரண்டிற்கும் வெளியே. இதுவே முதல் டி மார்கன் விதி.')],
        [tr('Of 30 students, 14 play chess, 11 play badminton and 6 play both. If we add 14 + 11, do we count some students twice?','30 மாணவர்களில் 14 பேர் சதுரங்கம், 11 பேர் இறகுப்பந்து, 6 பேர் இரண்டையும் விளையாடுகின்றனர். 14 + 11 எனக் கூட்டினால் சிலரை இருமுறை எண்ணுகிறோமா?'),
          [tr('Yes','ஆம்'),tr('No','இல்லை')],0,
          tr('The six shared students are counted twice in 14 + 11. Subtract six once.','இரு குழுக்களிலும் உள்ள 6 பேர் 14 + 11-இல் இருமுறை எண்ணப்படுகின்றனர். 6-ஐ ஒருமுறை கழிக்க வேண்டும்.')]
      ];
      const [prompt,choices,correct,reason]=prompts[index];
      const discover=document.createElement('section');
      discover.className='aurora-discover';
      discover.innerHTML='<h5>'+esc(tr('Start with something familiar','அறிந்த ஒன்றிலிருந்து தொடங்குவோம்'))+'</h5>'+
        '<p>'+esc(prompt)+'</p>';
      const graphic=document.createElement('div');
      graphic.className='aurora-discover-visual';
      graphic.setAttribute('aria-hidden','true');
      const svg=(body,view='0 0 320 150')=>'<svg viewBox="'+view+'" focusable="false" aria-hidden="true">'+body+'</svg>';
      const text=(x,y,value,size=17)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="currentColor">'+esc(value)+'</text>';
      const circles='<circle cx="119" cy="75" r="59" class="aurora-set-a"/><circle cx="201" cy="75" r="59" class="aurora-set-b"/>'+text(85,41,'A')+text(235,41,'B');
      if(stage.id==='set'){
        graphic.innerHTML=svg('<g stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none"><rect x="5" y="5" width="150" height="137" rx="14" class="aurora-figure-card"/><rect x="165" y="5" width="150" height="137" rx="14" class="aurora-figure-card"/><circle cx="34" cy="86" r="21"/><circle cx="122" cy="86" r="21"/><path d="M34 86 56 48 79 86 34 86M56 48h48L79 86 122 86 103 35h10M49 48h16"/><path d="M180 80 190 62 207 41h47l23 21 20 6 4 18H180Z"/><path d="m198 62 15-16h38l17 16Z"/><circle cx="205" cy="87" r="11" class="aurora-figure-card"/><circle cx="277" cy="87" r="11" class="aurora-figure-card"/></g>'+text(80,128,choices[0],12)+text(240,128,choices[1],12));
      }else if(stage.id==='forms'){
        graphic.innerHTML=svg('<rect x="24" y="10" width="272" height="50" rx="12" class="aurora-figure-card"/>'+text(160,42,'2, 4, 6, 8',24)+'<path d="M160 65v20m-6-6 6 6 6-6" stroke="currentColor" stroke-width="2" fill="none"/><rect x="24" y="90" width="272" height="50" rx="12" class="aurora-set-a"/>'+text(160,112,tr('Even numbers below 10','10-ஐ விடச் சிறிய இரட்டை எண்கள்'),12)+text(160,129,tr('Positive natural numbers','நேர்ம இயல் எண்கள்'),11));
      }else if(stage.id==='types'){
        graphic.innerHTML=svg([0,1,2].map(i=>{const x=10+i*104;return '<rect x="'+x+'" y="10" width="92" height="130" rx="13" class="aurora-figure-card"/><path d="M'+(x+15)+' 75h62l-8 37h-46Z" class="aurora-set-a"/>'+(i>0?'<circle cx="'+(x+34)+'" cy="65" r="11" class="aurora-fruit"/>':'')+(i===2?'<ellipse cx="'+(x+59)+'" cy="63" rx="10" ry="14" class="aurora-pear"/>':'')+text(x+46,130,'?');}).join(''));
      }else if(stage.id==='properties'){
        graphic.innerHTML=svg('<rect x="10" y="15" width="140" height="87" rx="14" class="aurora-figure-card"/><rect x="170" y="15" width="140" height="87" rx="14" class="aurora-figure-card"/>'+[43,80,117].map(x=>'<circle cx="'+x+'" cy="59" r="13" class="aurora-fruit"/>').join('')+[203,240,277].map(x=>'<ellipse cx="'+x+'" cy="59" rx="12" ry="16" class="aurora-pear"/>').join('')+'<path d="M88 120h144m-7-7 7 7-7 7M232 136H88m7-7-7 7 7 7" stroke="currentColor" stroke-width="1.8" fill="none"/>');
      }else{
        graphic.innerHTML=svg('<rect x="5" y="5" width="310" height="140" rx="12" class="aurora-figure-card"/>'+circles+(stage.id==='cardinality'?text(95,84,'8',22)+text(160,84,'6',22)+text(225,84,'5',22)+text(290,131,'11',17):text(160,84,'?',26)));
      }
      const choiceBox=document.createElement('div');choiceBox.className='aurora-discover-choices';
      const feedback=document.createElement('p');feedback.className='aurora-discover-feedback';
      feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
      choices.forEach((choice,i)=>{
        const button=document.createElement('button');button.type='button';button.textContent=choice;
        button.dataset.auroraChoice=String(i);
        button.addEventListener('click',()=>{auroraDiscoveries.set(stage.id,i);paintChoice();});
        choiceBox.append(button);
      });
      function paintChoice(){
        const selected=auroraDiscoveries.get(stage.id);
        choiceBox.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
        feedback.hidden=selected===undefined;
        if(selected!==undefined){
          feedback.dataset.correct=String(selected===correct);
          feedback.textContent=(selected===correct?tr('Exactly! ','சரியே! '):tr('Think about the rule. ','விதியைச் சிந்திக்கவும். '))+reason;
        }
      }
      discover.append(graphic,choiceBox,feedback);paintChoice();
      // FOLIO: one continuous lesson; preserve authored practice on demand.
      const footer=document.createElement('nav');footer.className='aurora-footer';
      footer.setAttribute('aria-label',tr('Concept navigation','கருத்து வழிசெலுத்தல்'));
      const back=document.createElement('button'),next=document.createElement('button');
      back.type=next.type='button';back.innerHTML=icon('m15 18-6-6 6-6');next.className='aurora-next';
      back.setAttribute('aria-label',index===0?t.backConcepts:t.previousIdea);back.title=back.getAttribute('aria-label');
      next.textContent=(index===book.stages.length-1?t.backConcepts:t.nextIdea)+' →';
      back.onclick=()=>index===0?showIndex(true):root.querySelector('[data-footer-prev]').click();
      next.onclick=()=>root.querySelector('[data-footer-next]').click();
      footer.append(back,next);
      const practice=document.createElement('button');
      practice.type='button';practice.className='folio-practice';practice.dataset.folioPractice='';
      practice.innerHTML='<span>'+esc(tr('Optional practice','விருப்பப் பயிற்சி'))+'</span>'+icon('m6 9 6 6 6-6');
      const registered=new Map(),restored=history.state?.aurora;
      let phase=restored?.id===stage.id&&restored.phase===3?3:2;
      const optional=n=>n===0||n===3;
      function paint(){
        const open=phase===3;
        practice.setAttribute('aria-expanded',String(open));
        practice.setAttribute('aria-controls',[...registered].filter(([,n])=>optional(n)).map(([node])=>node.id).join(' '));
        panel.dataset.auroraPhase=String(phase);
        for(const [node,n] of registered)node.classList.toggle('aurora-away',optional(n)&&!open);
      }
      function register(node,number){
        if(!node)return;
        registered.set(node,number);node.dataset.auroraSection=String(number);
        if(optional(number)){if(!node.id)node.id='folio-'+stage.id+'-practice-'+registered.size;footer.before(node);}
        paint();
      }
      function setPhase(number,{historyEntry=false,focus=false,part=null}={}){
        if(!Number.isInteger(number)||number<0||number>3)return;
        phase=number===3?3:2;paint();
        if(historyEntry){
          const u=new URL(location.href);
          if(u.searchParams.get('chapter')==='g9-ch1'){
            if(number===1&&part)u.searchParams.set('explore',part);else u.searchParams.delete('explore');
            if(u.hash.startsWith('#idea-'))u.hash='';
            history.replaceState({...history.state,aurora:{id:stage.id,phase}},'',u);
          }
        }
        if(focus&&number===1)panel.querySelector('[data-demo]')?.scrollIntoView({block:'nearest',behavior:'auto'});
      }
      practice.onclick=()=>setPhase(phase===3?2:3,{historyEntry:true});
      const explanation=panel.querySelector('.sp2-explanation'),lab=panel.querySelector('[data-demo]');
      lab.before(explanation);panel.append(practice,footer);
      register(explanation,2);register(lab,1);register(discover,0);
      for(const n of panel.querySelectorAll(':scope > .sp2-recall,:scope > .sp2-paper,:scope > [data-extra-practice],:scope > [data-hard],:scope > .g10ch2-practice-link'))register(n,3);
      footer.after(panel.querySelector('.sp2-stage-reference'));
      panel.aurora={register,select:setPhase,get phase(){return phase;},restore(){
        const state=history.state?.aurora;setPhase(state?.id===stage.id&&state.phase===3?3:2);
      }};
      paint();
    }


    function compactLesson(stage,index){
      const title=panel.querySelector('.sp2-concept-heading');
      title.querySelector('h4').textContent=displayTitle(stage,lang);
      const lab=panel.querySelector('[data-demo]'),controls=lab.querySelector('[data-demo-controls]'),result=lab.querySelector('[data-demo-output]');
      const formula=document.createElement('div');formula.className='sp2-formula folio-formula';
      formula.setAttribute('role','group');formula.setAttribute('aria-label',lang==='ta'?'சூத்திரம்':'Formula');
      const eq=(latex,fallback)=>htmlMath({latex,fallback});
      const selected=()=>controls.querySelector('[aria-pressed="true"]')?.dataset.demoMode;
      const model=document.createElement('div');model.className='folio-model';model.hidden=true;
      const graphic=(body,label)=>'<svg class="folio-scene" viewBox="0 0 320 155" role="img" aria-label="'+esc(label)+'">'+body+'</svg>';
      const dot=(x,y,value)=>'<g><circle cx="'+x+'" cy="'+y+'" r="17" class="folio-dot"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" class="folio-digit">'+esc(value)+'</text></g>';
      const oval='<ellipse class="folio-boundary" cx="160" cy="77" rx="142" ry="57"/>';
      const setLabel=(en,ta)=>lang==='ta'?ta:en;
      const ops={union:['A\\cup B','A ∪ B'],intersection:['A\\cap B','A ∩ B'],difference:['A\\setminus B','A − B'],complement:["A^{\\prime}","A′"],symmetric:['A\\triangle B','A △ B']};
      const properties={
        commutative:['A\\cup B=B\\cup A','A ∪ B = B ∪ A','1,2,3'],
        associative:['(A\\cup B)\\cup C=A\\cup(B\\cup C)','(A ∪ B) ∪ C = A ∪ (B ∪ C)','1,2,3,4'],
        distributive:['A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)','A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)','2'],
        'distributive-union':['A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)','A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)','1,2,3']
      };
      const setTypes={empty:['n(\\varnothing)=0','n(∅) = 0'],single:['n(A)=1','n(A) = 1'],finite:['n(A)=3','n(A) = 3'],infinite:['\\mathbb N','ℕ'],subset:['A\\subseteq B','A ⊆ B'],equivalent:['n(A)=n(B)','n(A) = n(B)']};
      // The union complement excludes both circles; the intersection
      // complement excludes only their common lens. Use the actual native geometry.
      const dsvg=lab.querySelector('.lc-demorgan svg');
      if(dsvg){
        const ns=dsvg.namespaceURI,defs=document.createElementNS(ns,'defs');
        defs.innerHTML='<clipPath id="folio-d-a"><circle cx="131" cy="90" r="62"/></clipPath>'+
          '<mask id="folio-d-outside" maskUnits="userSpaceOnUse" x="0" y="0" width="330" height="198"><rect width="330" height="198" fill="white"/><circle cx="131" cy="90" r="62" fill="black"/><circle cx="199" cy="90" r="62" fill="black"/></mask>'+
          '<mask id="folio-d-nonintersection" maskUnits="userSpaceOnUse" x="0" y="0" width="330" height="198"><rect width="330" height="198" fill="white"/><g clip-path="url(#folio-d-a)"><circle cx="199" cy="90" r="62" fill="black"/></g></mask>';
        dsvg.prepend(defs);
        const shade=document.createElementNS(ns,'rect');
        for(const [k,v] of Object.entries({x:'9',y:'8',width:'312',height:'180',rx:'12',class:'folio-region-fill','data-folio-region':''}))shade.setAttribute(k,v);
        dsvg.querySelector('.lc-universe').after(shade);
      }
      function paint(){
        const mode=selected();model.hidden=true;
        if(stage.visual==='membership'){
          formula.innerHTML=eq('A=\\{2,4,6,8\\}','A = {2, 4, 6, 8}');
        }else if(stage.visual==='forms'){
          formula.innerHTML=eq('E=\\{2,4,6,8\\}','E = {2, 4, 6, 8}');
          model.hidden=false;
          model.innerHTML=graphic(oval+'<text class="folio-digit" x="31" y="45">E</text>'+['2','4','6','8'].map((v,i)=>dot(55+i*70,77,v)).join(''),setLabel('Set E contains the same four elements','E கணத்தில் அதே நான்கு உறுப்புகள் உள்ளன'));
        }else if(stage.visual==='types'){
          formula.innerHTML=eq(...(setTypes[mode]||setTypes.empty));model.hidden=false;
          let shape,label;
          if(mode==='subset'){
            shape='<ellipse class="folio-boundary" cx="160" cy="77" rx="142" ry="61"/><ellipse class="folio-subset" cx="128" cy="77" rx="82" ry="39"/><text class="folio-digit" x="32" y="42">B</text><text class="folio-digit" x="72" y="65">A</text>'+dot(111,83,'1')+dot(161,83,'3')+dot(248,77,'2');
            label=setLabel('A contains 1 and 3, inside B containing 1, 2 and 3','1, 3 உள்ள A கணம் 1, 2, 3 உள்ள B கணத்தின் உட்கணம்');
          }else if(mode==='equivalent'){
            shape='<rect class="folio-boundary" x="14" y="30" width="138" height="92" rx="24"/><rect class="folio-boundary" x="168" y="30" width="138" height="92" rx="24"/>'+dot(52,76,'a')+dot(112,76,'b')+dot(208,76,'1')+dot(268,76,'2');
            label=setLabel('Two different sets have two members each','இரு வேறுபட்ட கணங்களிலும் இரண்டு உறுப்புகள் உள்ளன');
          }else if(mode==='infinite'){
            shape='<path d="M22 77H295m-12-9 12 9-12 9" class="folio-axis"/>'+dot(48,77,'1')+dot(104,77,'2')+dot(160,77,'3')+'<text class="folio-digit" x="221" y="80">…</text>';
            label=setLabel('Natural numbers continue without end','இயல் எண்கள் முடிவின்றித் தொடர்கின்றன');
          }else{
            const members=mode==='single'?['7']:mode==='finite'?['1','2','3']:[];
            shape=oval+'<text class="folio-digit" x="32" y="45">A</text>'+members.map((v,i)=>dot(160+(i-(members.length-1)/2)*65,77,v)).join('');
            label=setLabel('Set has '+members.length+' members','கணத்தில் '+members.length+' உறுப்புகள் உள்ளன');
          }
          model.innerHTML=graphic(shape,label);
        }else if(stage.visual==='venn'){
          formula.innerHTML=eq(...(ops[mode]||ops.intersection));
        }else if(stage.visual==='properties'){
          const rule=properties[mode]||properties.commutative;
          formula.innerHTML=eq(rule[0],rule[1]);result.innerHTML=eq('\\{'+rule[2]+'\\}','{'+rule[2]+'}');
          if(mode==='commutative'){
            model.hidden=false;
            model.innerHTML=graphic('<circle class="folio-subset" cx="124" cy="79" r="60"/><circle class="folio-subset" cx="196" cy="79" r="60"/><text class="folio-digit" x="89" y="43">A</text><text class="folio-digit" x="225" y="43">B</text>'+dot(95,88,'1')+dot(160,88,'2')+dot(225,88,'3'),setLabel('Union contains 1, 2 and 3 regardless of set order','கணங்களின் வரிசை மாறினாலும் சேர்ப்பில் 1, 2, 3 இருக்கும்'));
          }
        }else if(stage.visual==='demorgan'){
          const intersection=mode==='intersection';
          formula.innerHTML=intersection?eq("(A\\cap B)^{\\prime}=A^{\\prime}\\cup B^{\\prime}","(A ∩ B)′ = A′ ∪ B′"):eq("(A\\cup B)^{\\prime}=A^{\\prime}\\cap B^{\\prime}","(A ∪ B)′ = A′ ∩ B′");
          result.innerHTML=intersection?eq("A^{\\prime}\\cup B^{\\prime}=\\{1,2,4,5,6\\}","A′ ∪ B′ = {1, 2, 4, 5, 6}"):eq("A^{\\prime}\\cap B^{\\prime}=\\{5,6\\}","A′ ∩ B′ = {5, 6}");
          dsvg?.querySelector('[data-folio-region]')?.setAttribute('mask','url(#'+(intersection?'folio-d-nonintersection':'folio-d-outside')+')');
        }else if(stage.visual==='count'){
          formula.innerHTML=eq('\\begin{aligned}n(A\\cup B)&=n(A)+n(B)\\\\&\\quad-n(A\\cap B)\\end{aligned}','n(A ∪ B) = n(A) + n(B) − n(A ∩ B)');
        }
      }
      const venn=lab.querySelector(':scope > .sp2-venn-svg');
      if(venn)controls.before(venn);
      const propertyDiagram=lab.querySelector('svg[aria-labelledby="sp2-distributive-title sp2-distributive-desc"]');
      if(propertyDiagram)controls.before(propertyDiagram.parentElement);
      if(controls.parentElement===lab)controls.before(model);else lab.prepend(model);
      if(stage.visual==='forms'||stage.visual==='types')lab.dataset.folioModel='true';
      lab.addEventListener('click',event=>{if(event.target.closest('[data-demo-mode]'))paint();});
      // Move the live nodes, not cloned DOM: keep all native handlers intact.
      panel.replaceChildren(title,formula,lab);paint();
      window.TriggleDiagramGuard?.watchLesson(panel);
    }

    function show(index,focus=false,notify=true){
      if(index<0||index>=book.stages.length)return;
      active=index;
      root.dataset.view='lesson';
      indexView.hidden=true;
      detailView.hidden=false;
      if(notify&&typeof onConcept==='function')onConcept(index);
      const stage=book.stages[index];
      const demoTitle=({membership:t.membership,forms:t.forms,types:t.types,
        venn:(lang==='ta'?'படத்தை மாற்ற ஒரு கணிதக் கோவையைத் தொடுக':'Tap an expression to change the diagram'),properties:t.properties,demorgan:t.law,count:t.count})[stage.visual]||t.select;
      // Keep the textbook rule unchanged; only its mobile presentation uses
      // aligned two-line KaTeX to avoid a clipped long equation.
      const visibleRule=stage.visual==='count'
        ? {latex:String.raw`\begin{aligned}n(A\cup B)&=n(A)+n(B)\\&\quad-n(A\cap B)\end{aligned}`,fallback:stage.rule}
        : stage.rule;
      const threeSetBridge=stage.visual==='count'
        ? '<div class="sp2-count-three-bridge">'+
          '<strong>'+esc(lang==='ta'?'மூன்று கணங்களைக் கணக்கிடுதல்':'Now count three sets')+'</strong>'+
          '<p>'+esc(lang==='ta'
            ?'மூன்று கணங்களின் எண்ணிக்கைகளைக் கூட்டி, இரண்டிரண்டு பொதுவான எண்ணிக்கைகளைக் கழித்து, மூன்றிலும் உள்ள எண்ணிக்கையை ஒருமுறை மீண்டும் சேர்க்கவும்.'
            :'Add the three set sizes, subtract each pairwise overlap, then add the triple overlap back once.')+'</p>'+
          '<div class="sp2-three-set-math" tabindex="0">'+htmlMath({
             latex:'\\begin{aligned}n(A\\cup B\\cup C)&=n(A)+n(B)+n(C)\\\\&\\quad-n(A\\cap B)-n(B\\cap C)\\\\&\\quad-n(A\\cap C)+n(A\\cap B\\cap C)\\end{aligned}',
             fallback:'n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(A ∩ C) + n(A ∩ B ∩ C)'
           })+'</div></div>'
        : '';
      // Retain the underlying learning source while avoiding the old "11sum"
      // typography collision caused by compiling dense numeric prose.
      const whyContent=stage.visual==='count'
        ? (lang==='ta'
          ? ['குறைந்தது ஒரு விளையாட்டு: ',{latex:'14+11-6=19',fallback:'14 + 11 − 6 = 19'},'. எதுவுமில்லை: ',{latex:'30-19=11',fallback:'30 − 19 = 11'},'. சரிபார்ப்பு: ',{latex:'8+6+5+11=30',fallback:'8 + 6 + 5 + 11 = 30'},'.']
          : ['At least one game: ',{latex:'14+11-6=19',fallback:'14 + 11 − 6 = 19'},'. Neither game: ',{latex:'30-19=11',fallback:'30 − 19 = 11'},'. Check the four regions: ',{latex:'8+6+5+11=30',fallback:'8 + 6 + 5 + 11 = 30'},'.'])
        : pick(stage.why,lang);
      panel.innerHTML=
        '<div class="sp2-concept-heading" tabindex="-1">'+
         '<h4>'+esc((index+1)+'. '+displayTitle(stage,lang))+'</h4></div>'+
        demoShell(demoTitle)+
        '<details class="sp2-explanation" open><summary>'+esc(t.understand)+'</summary>'+
        '<div class="sp2-explanation-body">'+
        '<p class="sp2-idea">'+htmlMath(pick(stage.idea,lang))+'</p>'+
        '<p class="sp2-example">'+htmlMath(stage.visual==='venn'
          ?pick(stage.example,lang).replace(lang==='ta'?'கீழுள்ள வென் ஆய்வகத்தில் ஆராய்க.':'Explore these same sets in the interactive Venn lab below.',
            lang==='ta'?'கீழுள்ள வென் படத்தை ஆராய்க.':'Explore the Venn diagram below.')
          :pick(stage.example,lang))+'</p>'+
        '<div class="sp2-formula" role="group" aria-label="'+esc(lang==='ta'?'கணிதக் கோவை':'Mathematics expression')+'">'+htmlMath(visibleRule)+'</div>'+threeSetBridge+'</div></details>'+
        '<div class="sp2-recall"><h5>'+esc(stage.visual==='membership'?t.detective:t.try)+'</h5>'+
        '<p class="sp2-concept-question"><span class="sp2-question-label">'+esc(t.questionLabel)+'</span>'+htmlMath(pick(stage.question,lang))+'</p>'+
        '<div class="sp2-answers" data-answers role="group" aria-label="'+esc(pick(stage.question,lang))+'"></div>'+
        '<div class="sp2-recall-actions"><button type="button" data-hint>'+esc(t.hint)+
        '</button><button type="button" data-why-button>'+esc(t.why)+'</button></div>'+
        '<p data-feedback role="status" aria-live="polite"></p>'+
        '<div class="sp2-why" data-why hidden>'+htmlMath(whyContent)+'</div></div>'+
        '<details class="sp2-paper"><summary>✎ '+esc(t.paper)+'</summary>'+
        '<p>'+htmlMath(pick(stage.paper,lang))+'</p></details>'+
        '<div data-extra-practice></div>'+ (stage.id==='cardinality'?'<div data-hard></div>':'')+
        '<div class="sp2-stage-reference">'+esc(t.source)+' '+esc(stage.section)+
        ' · '+esc(t.enPage)+' '+stage.page.en+' · '+esc(t.taPage)+' '+stage.page.ta+'</div>';
      const answers=panel.querySelector('[data-answers]');
      const feedback=panel.querySelector('[data-feedback]');
      let wrongAttempts=0;
      stage.choices.forEach((choice,i)=>{
        const button=document.createElement('button');
        button.type='button';button.dataset.choice=String(i);button.setAttribute('aria-pressed','false');button.innerHTML=htmlMath(pick(choice,lang));button.setAttribute('aria-label',plain(pick(choice,lang)));
        button.addEventListener('click',()=>{
          answers.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
          const good=i===stage.correct;
          window.TriggleFeedback.evaluate(button,feedback,good);
          if(good){feedback.innerHTML=htmlMath(t.correct+' '+pick(stage.why,lang));done.add(stage.id);save(done);updateProgress();}
          else if(stage.id==='types'){
            feedback.textContent=t.retry+' '+(i===0
              ?(lang==='ta'?'a இருமுறை எழுதப்பட்டாலும் ஒரே உறுப்புதான்.':'The two copies of a count as a single member.')
              :(lang==='ta'?'a மட்டுமல்ல, b என்பதும் வேறு ஓர் உறுப்பு.':'The letter b is also present and differs from a.'));
          }
          else{wrongAttempts++;const guidance=' '+pick(wrongAttempts===1?stage.hint:stage.why,lang);
            feedback.innerHTML=htmlMath(t.retry+guidance);}
        });
        answers.append(button);
      });
      panel.querySelector('[data-hint]').addEventListener('click',()=>{
        window.TriggleFeedback.neutral(feedback);
        feedback.textContent=pick(stage.hint,lang);
      });
      panel.querySelector('[data-why-button]').addEventListener('click',()=>{
        const target=panel.querySelector('[data-why]');target.hidden=!target.hidden;
      });
      demo(stage);
      window.TriggleLivingConcepts?.decorate(stage,panel,lang,htmlMath);
      if(compact){
        compactLesson(stage,index);updateProgress();
        if(focus){root.scrollIntoView({behavior:'auto',block:'start'});panel.querySelector('.sp2-concept-heading')?.focus({preventScroll:true});}
        return;
      }
      extraPractice(stage);
      if(stage.id==='cardinality')hard();
      if(typeof onQuestion==='function'){
        const related=new Map();
        const pinned=chapterQuestions.find(question=>question.id===stage.practiceId);
        if(pinned)related.set(pinned.exercise,pinned);
        for(const question of chapterQuestions){
          if(question.setConcept===stage.id&&!related.has(question.exercise)){
            related.set(question.exercise,question);
          }
        }
        for(const question of related.values()){
          const button=document.createElement('button');
          button.type='button';button.className='g10ch2-practice-link';
          const exerciseLabel=lang==='ta'&&!question.q?.ta
            ?'பயிற்சி '+question.exercise+' (ஆங்கிலத்தில்)'
            :pick(question.label,lang);
          button.textContent=exerciseLabel+' →';
          button.addEventListener('click',()=>onQuestion(question));
          panel.append(button);
        }
      }
      aurora(stage,index);
      updateProgress();
      if(focus){
        // Keep the single Back to concepts action visible when opening an idea.
        // Focus the mathematical heading without scrolling it over the Back button.
        root.scrollIntoView({behavior:'auto',block:'start'});
        panel.querySelector('.sp2-concept-heading')?.focus({preventScroll:true});
      }
    }
    if(Number.isInteger(initialConcept)&&initialConcept>=0&&initialConcept<book.stages.length)
      show(initialConcept,false,false);
    else showIndex(false,false);
    return true;
  }
  window.TriggleSetJourney=Object.freeze({mount,displayTitle});
})();