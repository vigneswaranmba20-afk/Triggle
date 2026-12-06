'use strict';
/* PRISM Ascension v1: five owner-narrated, SHA-pinned Grade 12 lesson previews.
 * Release candidate: all five R2 object hashes verified, owner confirmed public 004 playback.
 * Merge and deployment remain subject to the mandatory quality gate and focused browser checks.
 * Review explicitly with ?prism-preview=1. No change to the rest of the curriculum.
 */
window.PrismLessons = (() => {
  const RELEASED = true;
  const BASE = 'https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/prism-g12-ch2/';
  const rows = [
    ['001','Why do complex numbers exist?','1:43','e573211ac0ff4fbff57154e11cdf7ed46f88fbab272a986f50b8b503f7be322b'],
    ['002','Real and imaginary numbers','1:35','aff1dda460653fbf91426fb4f8ada801ff661c4e7935775d6178a9efb3f109e7'],
    ['003','Understanding the Argand plane','1:55','4a553313f8b4d1da32ae2ce89a0f49eabdfcc2a30fc0e76ddd27c4038018c612'],
    ['004','Complex numbers and vector addition','2:25','c37782e2acb3abef04317fa4981131ded5468519f5aa27e15f14898017e8e4a4'],
    ['005','The magic of multiplying by i','2:46','467d0b9b14f247881b041f4f9ecc455ed0fb72c3d23e9dd6706ee7faed6b0b44']
  ].map(([id,title,duration,sha])=>Object.freeze({id,title,duration,sha,src:BASE+'prism-'+id+'-'+sha+'.mp4'}));
  const byId = new Map(rows.map(row=>[row.id,row]));
  const routes = Object.freeze({
    'chapter-2': {primary:null, extra:['001','002','003','004','005']},
    'complex-lab-0': {primary:'005', extra:['001','002','003']},
    'complex-lab-1': {primary:'004', extra:['001','002','003']}
  });
  // Each video leads to the interaction that illustrates its mathematical idea.
  const next = {
    '001': {route:'complex-lab-0',en:'Try the powers of i: watch the arrow cycle through four quarter-turns.',ta:'i-ன் அடுக்குகளை முயல்க: நான்கு கால் சுழற்சிகளைக் கவனிக்கவும்.'},
    '002': {route:'complex-lab-1',mode:'plot',en:'Move the real and imaginary coordinates to see where a complex number lies.',ta:'கலப்பெண் எங்கே அமைகிறது என்பதைக் காண மெய் மற்றும் கற்பனை ஆயங்களை மாற்றுக.'},
    '003': {route:'complex-lab-1',mode:'plot',en:'Recreate a point on the Argand plane. Change x or y and watch the arrow move.',ta:'ஆர்கண்ட் தளத்தில் ஒரு புள்ளியைக் குறிக்கவும். x அல்லது y மாறும்போது அம்பு நகர்வதைக் காண்க.'},
    '004': {route:'complex-lab-1',mode:'add',en:'Recreate vector addition. Start with z and iz, or choose Any two numbers for independent vectors.',ta:'வெக்டர் கூட்டலை முயல்க. z, iz உடன் தொடங்குக அல்லது தனித்தனி வெக்டர்களுக்கு ஏதேனும் இரு எண்களைத் தேர்ந்தெடுக்கவும்.'},
    '005': {route:'complex-lab-0',en:'Set the exponent to 1, 2, 3 and 4. See each 90° turn and the repeating pattern.',ta:'அடுக்கை 1, 2, 3, 4 என மாற்றுக. ஒவ்வொரு 90° சுழற்சியையும் மீளும் முறையையும் காண்க.'}
  };
  let pendingExplore = null;
  function activate(panel, step){
    if(!panel?.isConnected)return;
    if(step.mode)panel.dispatchEvent(new CustomEvent('prism-explore',{detail:{mode:step.mode,relation:'plus'}}));
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:'start',behavior:'auto'});
  }
  function continueExploration(panel,route){
    if(pendingExplore?.route!==route)return;
    const step=pendingExplore;pendingExplore=null;
    requestAnimationFrame(()=>activate(panel,step));
  }
  let cleanup = null;
  function dispose(){if(cleanup){const fn=cleanup;cleanup=null;fn();}}
  function node(tag,cls='',value=''){
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(value)n.textContent=value;
    return n;
  }
  function mount(root,route,lang='en',fusionLessons=null){
    const isFusion=Array.isArray(fusionLessons);
    if(isFusion && !fusionLessons.length)return;
    const config=isFusion
      ? {primary:fusionLessons[0].id,extra:fusionLessons.slice(1).map(lesson=>lesson.id)}
      : routes[route];
    const lookup=isFusion ? new Map(fusionLessons.map(lesson=>[lesson.id,lesson])) : byId;
    if(!config||(!RELEASED&&new URLSearchParams(location.search).get('prism-preview')!=='1'))return;
    if(root.querySelector('[data-prism]'))return;
    const t=(en,ta)=>lang==='ta'?ta:en;
    const section=node('section','prism-lessons');
    section.dataset.prism=route;
    if(isFusion)section.dataset.fusionMedia='';
    section.setAttribute('aria-label',t('Visual lessons','காட்சி வழிப் பாடங்கள்'));
    const stage=node('div','prism-stage');
    stage.hidden=true;
    let currentButton=null;
    function stop(){
      dispose();
      stage.replaceChildren();
      stage.hidden=true;
      if(currentButton)currentButton.setAttribute('aria-expanded','false');
      currentButton=null;
    }
    function open(lesson,button){
      stop();
      currentButton=button;
      button.setAttribute('aria-expanded','true');
      stage.hidden=false;
      const head=node('div','prism-player-head');
      const title=node('h3','',lesson.title);
      title.lang='en';
      const close=node('button','prism-close',t('Close video','காணொளியை மூடு'));
      close.type='button';
      close.addEventListener('click',()=>{stop();if(button.isConnected)button.focus();});
      head.append(title,close);
      const video=node('video','prism-video');
      video.controls=true;
      video.playsInline=true;
      video.preload='none';
      video.setAttribute('aria-label',lesson.title);
      const error=node('p','prism-status');
      error.setAttribute('role','status');
      const onError=()=>{error.textContent=t('Video could not load. Check your connection and reopen it.','காணொளியை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் திறக்கவும்.');};
      video.addEventListener('error',onError);
      const speedLabel=node('label','prism-speed',t('Playback speed','இயக்க வேகம்'));
      const speed=node('select');
      for(const n of [0.75,1,1.25,1.5,2]){
        const opt=node('option','',n+'×');opt.value=String(n);opt.selected=n===1;speed.append(opt);
      }
      speed.addEventListener('change',()=>{video.playbackRate=Number(speed.value);});
      speedLabel.append(speed);
      stage.append(head,video,speedLabel,error);
      const step=isFusion ? null : next[lesson.id];
      if(step)stage.append(exploration(step,video));
      cleanup=()=>{
        video.pause();
        video.removeAttribute('src');
        video.load();
      };
      video.src=lesson.src;
      stage.scrollIntoView({block:'nearest',behavior:'auto'});
    }
    function exploration(step,video){
      const bridge=node('div','prism-bridge');
      bridge.append(node('p','nexus-guide',t(step.en,step.ta)));
      const explore=node('button','lab-chip prism-explore',t('Try it yourself →','நீங்களே முயல்க →'));
      explore.type='button';
      explore.addEventListener('click',()=>{
        video.pause();
        if(step.route===route)activate(root.querySelector('[data-prism-explore]'),step);
        else{pendingExplore=step;location.hash=step.route;}
      });
      const onEnded=()=>{explore.textContent=t('Lesson complete · Try it yourself →','பாடம் முடிந்தது · நீங்களே முயல்க →');};
      video.addEventListener('ended',onEnded);
      bridge.append(explore);
      return bridge;
    }
    function lessonButton(id,primary=false){
      const lesson=lookup.get(id);
      const button=node('button',primary?'prism-primary':'prism-lesson');
      button.type='button';
      button.dataset.lesson=id;
      button.setAttribute('aria-expanded','false');
      const play=node('span','prism-play','▶');play.setAttribute('aria-hidden','true');
      const copy=node('span','prism-copy');
      if(primary)copy.append(node('strong','',t('Watch visual lesson','காட்சிப் பாடத்தைப் பார்க்கவும்')));
      const label=node(primary?'span':'strong','',lesson.title);label.lang='en';
      copy.append(label);
      const meta=node('span','prism-meta',lesson.duration+' · '+t('English','ஆங்கிலம்'));
      copy.append(meta);button.append(play,copy);
      button.addEventListener('click',()=>open(lesson,button));
      return button;
    }
    if(config.primary)section.append(lessonButton(config.primary,true));
    if(config.extra.length)section.append(lessonList());
    section.append(stage);
    if(route==='chapter-2'){
      const target=root.querySelector('.chapter-block h2.section');
      if(target)target.before(section);else root.append(section);
    }else root.append(section);
    function lessonList(){
      const details=node('details','prism-path');
      const title=isFusion ? t('More videos','மேலும் காணொளிகள்') : config.primary
        ?t('New to complex numbers?','கலப்பு எண்களுக்குப் புதியவரா?')
        :t('Watch visual lessons','காட்சிப் பாடங்களைப் பார்க்கவும்');
      const heading=node('summary','prism-summary',title);
      const duration=isFusion ? '' : ' · '+(config.primary?'5:13':'10:24');
      heading.append(node('span','prism-meta',config.extra.length+' '+t('lessons','பாடங்கள்')+duration));
      const list=node('div','prism-list');
      for(const id of config.extra)list.append(lessonButton(id));
      details.append(heading,list);
      return details;
    }
  }
  return Object.freeze({mount,dispose,continueExploration});
})();
