'use strict';
/* PRISM: approved Grade 12 visual lessons with verified R2 object hashes.
 * Media loads only when a student opens its existing lesson player.
 * Publication remains subject to the quality gate and focused browser checks.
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
  rows.push(Object.freeze({
    id:'rank-geometry',title:'Rank and Geometry',duration:'1:43',
    sha:'3207fd3e8a840540a8f4a54d16568019a1b04c1cedd3e18941951c641d87beec',
    src:'https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/prism-g12-ch1/PRISM_G12_Rank_and_Geometry.mp4'
  }));
  const byId = new Map(rows.map(row=>[row.id,row]));
  const routes = Object.freeze({
    'lab-7': {primary:'rank-geometry', extra:[]},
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
  // Original, lightweight concept illustrations, not video frames. No MP4 preview requests.
  const visuals = {
    '001':['x² = −1','<path d="M14 45H82M48 40V24"/><circle cx="48" cy="45" r="4"/>','See why real numbers are not enough.','மெய்யெண்கள் மட்டும் ஏன் போதாது எனக் காண்க.'],
    '002':['3 + 2i','<path d="M24 36V44H43V36M53 36V44H74V36"/><circle cx="34" cy="51" r="2"/><circle cx="64" cy="51" r="2"/>','Understand what a complex number means.','கலப்பெண்ணின் பொருளைப் புரிந்துகொள்க.'],
    '003':['(3, 2)','<path d="M10 53H86M28 9V65M28 53L67 27M67 27V53M28 27H67"/><circle cx="67" cy="27" r="3" fill="#a8eed0"/>','See complex numbers on a graph.','கலப்பெண்களை வரைபடத்தில் காண்க.'],
    '004':['z₁ + z₂','<path d="M12 58L42 47L75 16M12 58L75 16M36 44L42 47L38 52M69 17L75 16L74 23"/>','Understand addition through movement.','நகர்வின் மூலம் கூட்டலைப் புரிந்துகொள்க.'],
    '005':['i² = −1','<circle cx="47" cy="39" r="22"/><path d="M20 39H74M47 12V66"/>','See how multiplying by i turns a point.','i ஆல் பெருக்கும்போது புள்ளி சுழல்வதைக் காண்க.'],
    '006':['z ↔ z̄','<path d="M12 36H85M28 8V64M28 36L63 16M28 36L63 56"/><path d="M63 16V56" stroke-dasharray="3 3"/>','See conjugates as mirror images.','இணைக் கலப்பெண்களைப் பிரதிபலிப்பாகக் காண்க.'],
    '007':['|z|','<path d="M15 57H75V16ZM68 57V50H75"/>','Connect modulus with distance.','மட்டுக்கும் தொலைவுக்கும் உள்ள தொடர்பைக் காண்க.'],
    '008':['|z − a| = r','<circle cx="45" cy="40" r="22"/><path d="M45 40L63 27"/>','Connect equations with shapes.','சமன்பாடுகளையும் வடிவங்களையும் தொடர்புபடுத்துக.'],
    '009':['r, θ','<path d="M10 57H85M25 64V9M25 57L70 22M43 57A18 18 0 0 0 39 46"/>','Connect coordinates, distance and angle.','ஆயங்கள், தொலைவு, கோணம் ஆகியவற்றைத் தொடர்புபடுத்துக.'],
    '010':['zⁿ','<circle cx="48" cy="38" r="23"/><path d="M48 38L71 38M48 38L37 18M48 38L37 58"/>','See how powers change angles.','அடுக்குகள் கோணங்களை மாற்றுவதைக் காண்க.'],
    '011':['z³ = 1','<circle cx="48" cy="38" r="23"/><path d="M71 38L36.5 18.1L36.5 57.9Z"/>','Locate roots on the complex plane.','கலப்பெண் தளத்தில் மூலங்களைக் காண்க.'],
    '012':['x² + 1','<path d="M12 58H85M48 11V64M22 15Q48 77 74 15"/>','Understand why some roots are non-real.','சில மூலங்கள் ஏன் மெய்யல்ல எனப் புரிந்துகொள்க.'],
    '013':['eⁱᶿ','<circle cx="47" cy="38" r="24"/><path d="M18 38H76M47 9V67M47 38L64 21"/>','Connect rotation and exponential form.','சுழற்சியையும் அடுக்குக்குறி வடிவத்தையும் தொடர்புபடுத்துக.'],
    '014':['y = 0','<path d="M10 47H86M20 10V64M25 12Q48 92 79 12"/>','Connect equations with their graphs.','சமன்பாடுகளையும் வரைபடங்களையும் தொடர்புபடுத்துக.'],
    '015':['α + β','<path d="M16 47H80M29 41V53M66 41V53"/><circle cx="29" cy="47" r="3"/><circle cx="66" cy="47" r="3"/>','See how roots relate to coefficients.','மூலங்களுக்கும் கெழுக்களுக்கும் உள்ள தொடர்பைக் காண்க.'],
    '016':['a ± bi','<path d="M12 36H85M30 10V62M63 16V56"/><circle cx="63" cy="16" r="4"/><circle cx="63" cy="56" r="4"/>','Recognize conjugate root pairs.','இணை மூலங்களை அறிக.'],
    '017':['x → x + k','<path d="M12 48H85M27 43V53M64 43V53M32 35H59L54 30M59 35L54 40"/>','See how changes move the roots.','மாற்றங்கள் மூலங்களை நகர்த்துவதைக் காண்க.'],
    '018':['r ↔ 1/r','<path d="M12 47H86M30 43V51M48 43V51M67 43V51M30 35Q48 12 67 35"/>','Recognize symmetry between roots.','மூலங்களுக்கு இடையிலான சமச்சீர்மையைக் காண்க.'],
    '019':['+  −  +','<path d="M20 44H76M32 40V48M64 40V48"/>','Use coefficient signs to reason about roots.','கெழுக்களின் குறிகளைக் கொண்டு மூலங்களைப் பற்றி அறிக.'],
    '020':["sin⁻¹ x","<path d=\"M10 40H84M47 18V65M24 61Q47 40 70 19\"/>","Reverse a sine value to its principal angle.","சைன் மதிப்பிலிருந்து முதன்மைக் கோணத்தைக் காண்க."],
    '021':["cos⁻¹ x","<path d=\"M12 58H85M45 20V62M20 20Q43 39 75 58\"/>","Choose the correct cosine branch.","சரியான கொசைன் கிளையைத் தேர்ந்தெடுக்கவும்."],
    '022':["tan⁻¹ x","<path d=\"M10 26H86M10 58H86\" stroke-dasharray=\"3 3\"/><path d=\"M10 54C38 54 42 30 86 30\"/>","Understand open endpoints and asymptotes.","திறந்த முனைகளையும் தொலைத்தொடுகோடுகளையும் அறிக."],
    '023':["sec⁻¹ x","<path d=\"M10 42H86\" stroke-dasharray=\"3 3\"/><path d=\"M10 36Q29 30 33 18M61 66Q66 49 86 47\"/>","Compare the three reciprocal inverse functions.","மூன்று தலைகீழி நேர்மாறுகளை ஒப்பிடுக."],
    '024':["θ → α","<circle cx=\"46\" cy=\"41\" r=\"22\"/><path d=\"M18 41H74M46 15V67M46 41L26 30M46 41L66 30\"/>","Fold an angle into its principal range.","கோணத்தை முதன்மை வீச்சகத்திற்கு மாற்றுக."],
    '025':["A + B","<path d=\"M17 58H73M17 58V18M17 58L57 30M36 58A19 19 0 0 0 31 44\"/>","Check the angle range before applying identities.","முற்றொருமைக்கு முன் கோண வீச்சகத்தைச் சரிபார்க்கவும்."],
    '026':["(x−h)²","<circle cx=\"41\" cy=\"39\" r=\"21\"/><path d=\"M41 39H55V23Z\"/><circle cx=\"41\" cy=\"39\" r=\"2\"/>","Build the circle from a radius and a right triangle.","ஆரத்திலிருந்தும் செங்கோண முக்கோணத்திலிருந்தும் வட்டத்தை உருவாக்குக."],
    '027':["r² = g²+f²−c","<rect x=\"22\" y=\"24\" width=\"32\" height=\"32\"/><path d=\"M22 45H54M43 24V56\"/><circle cx=\"62\" cy=\"38\" r=\"12\"/>","Complete the square to reveal a hidden circle.","முழு வர்க்கமாக்கி மறைந்த வட்டத்தைக் காண்க."],
    '028':["y² = 4ax","<path d=\"M26 18V62\" stroke-dasharray=\"3 3\"/><path d=\"M64 18Q8 40 64 62M26 28H49L45 40\"/><circle cx=\"45\" cy=\"40\" r=\"2\"/>","See why two equal distances create a parabola.","இரு சமத் தொலைவுகள் பரவளையத்தை உருவாக்குவதை அறிக."]
  };
  const completed = new Set();
  const completionKey = lesson => 'prism-finished-v1:' + lesson.id + ':' + lesson.src;
  const visualFor = id => Object.prototype.hasOwnProperty.call(visuals,id)?visuals[id]:null;
  function finished(lesson){
    const key=completionKey(lesson);
    try{return completed.has(key)||localStorage.getItem(key)==='1';}catch{return completed.has(key);}
  }
  function markFinished(lesson){
    const key=completionKey(lesson);
    completed.add(key);
    try{localStorage.setItem(key,'1');}catch{/* Playback works without storage. */}
  }
  function thumbnail(lesson){
    const box=node('span','prism-thumb');
    box.setAttribute('aria-hidden','true');
    // Only fixed artwork enters the template; future IDs get a neutral play tile.
    const art=visualFor(lesson.id)||['',''];
    box.innerHTML='<svg viewBox="0 0 96 72" focusable="false" aria-hidden="true"><rect width="96" height="72" rx="10" fill="#244d42"/><g stroke="#9bdab9" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">'+art[1]+'</g><text x="8" y="13" font-size="10" font-weight="600" fill="#f0fff7">'+art[0]+'</text><circle cx="80" cy="56" r="11" fill="#d4f5e3"/><path d="M77 50L77 62L85 56Z" fill="#153c31"/></svg>';
    return box;
  }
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
    const journeyIds=[config.primary,...config.extra].filter(Boolean);
    const journeyButtons=new Map();
    let countLabel=null,progress=null;
    function refreshProgress(){
      if(!isFusion)return;
      const done=journeyIds.filter(id=>finished(lookup.get(id))).length;
      if(countLabel)countLabel.textContent=t(done+'/'+journeyIds.length+' completed',journeyIds.length+' இல் '+done+' முடிந்தது');
      if(progress)progress.value=done;
      const recommended=journeyIds.find(id=>!finished(lookup.get(id)));
      journeyIds.forEach((id,index)=>{
        const label=journeyButtons.get(id)?.querySelector('.prism-step');
        if(!label)return;
        const prefix=journeyIds.length>1?String(index+1).padStart(2,'0')+' · ':'';
        label.textContent=prefix+(finished(lookup.get(id))?t('✓ Completed','✓ முடிந்தது'):id===recommended?(index===0?t('Start here','இங்கே தொடங்குக'):t('Up next','அடுத்து')):t('Watch','பார்க்கவும்'));
      });
    }
    function journeyHeader(){
      const header=node('div','prism-journey-head');
      header.append(node('h2','prism-journey-title',t('Learn through visuals','காட்சிகள் மூலம் கற்போம்')));
      const stats=node('div','prism-journey-stats');
      const seconds=journeyIds.reduce((sum,id)=>{
        const [m,s]=lookup.get(id).duration.split(':').map(Number);return sum+m*60+s;
      },0);
      const time=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
      stats.append(node('span','',journeyIds.length+' '+t(journeyIds.length===1?'video':'short videos',journeyIds.length===1?'காணொளி':'குறுங்காணொளிகள்')+' · '+time));
      countLabel=node('span','prism-count');
      countLabel.setAttribute('role','status');
      stats.append(countLabel);
      progress=node('progress','prism-progress');
      progress.max=journeyIds.length;progress.value=0;
      progress.setAttribute('aria-label',t('Visual lesson completion','காட்சிப் பாட நிறைவு'));
      header.append(stats,progress);
      return header;
    }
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
      if(isFusion){
        video.addEventListener('ended',()=>{
          if(!stage.isConnected||currentButton!==button)return;
          markFinished(lesson);refreshProgress();
          const upcoming=journeyIds.slice(journeyIds.indexOf(lesson.id)+1).find(id=>!finished(lookup.get(id)));
          if(!upcoming||stage.querySelector('.prism-next'))return;
          const nextButton=node('button','prism-next',t('Watch next: ','அடுத்த காணொளி: ')+lookup.get(upcoming).title+' →');
          nextButton.type='button';
          nextButton.addEventListener('click',()=>{const target=journeyButtons.get(upcoming);if(target?.isConnected){target.focus({preventScroll:true});open(lookup.get(upcoming),target);}});
          stage.append(nextButton);
        });
      }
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
      if(isFusion)copy.append(node('span','prism-step'));
      else if(primary)copy.append(node('strong','',t('Watch visual lesson','காட்சிப் பாடத்தைப் பார்க்கவும்')));
      const label=node(isFusion||!primary?'strong':'span','',lesson.title);label.lang='en';
      copy.append(label);
      const art=visualFor(id);
      if(isFusion&&art)copy.append(node('span','prism-outcome',t(art[2],art[3])));
      const meta=node('span','prism-meta',lesson.duration+' · '+t('English','ஆங்கிலம்'));
      copy.append(meta);
      button.append(isFusion?thumbnail(lesson):play,copy);
      if(isFusion)journeyButtons.set(id,button);
      button.addEventListener('click',()=>open(lesson,button));
      return button;
    }
    if(isFusion){
      section.classList.add('prism-journey');
      section.append(journeyHeader());
      journeyIds.forEach((id,index)=>section.append(lessonButton(id,index===0)));
      refreshProgress();
    }else{
      if(config.primary)section.append(lessonButton(config.primary,true));
      if(config.extra.length)section.append(lessonList());
    }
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
