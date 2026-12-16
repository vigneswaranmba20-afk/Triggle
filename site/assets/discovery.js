/* Triggle Discovery — tiny, accessible, bilingual home and class directory.
   Vanilla JavaScript by design: no build pipeline, subscription or network call. */
(() => {
  'use strict';
  const escapeHtml=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const words={
    en:{
      eyebrow:'WELCOME TO SAMACHEER MATHS',heading:'Maths should make sense.',
      desc:'Explore one idea, see why it works, and solve the next problem yourself. Mathematics for Classes 9–10, in English and Tamil.',
      start:'Start learning',discover:'Find a chapter',
      classes:'Choose your class',class:'Class',chapter:'Chapter',
      mapped:'Chapters mapped',questions:'Existing questions',
      concepts:count=>count===1?'1 concept':count+' concepts',
      learn:'Understand one idea',explore:'Explore a visual',practice:'Try on paper',
      step1:'Short, clear explanations in your language.',
      step2:'Move a shape or number to understand the rule.',
      step3:'Use what you learnt away from the screen.',
      difference:'A simpler way to learn',access:'Free core learning · No sign-in · Offline after the first visit',
      featured:'Try the interactive Set Language lesson',
      featuredDesc:'Seven short ideas, a Venn-diagram lab, and step-by-step reasoning.',
      view:'Open chapter',empty:'No matching chapters. Try another word.',
      board:'Tamil Nadu State Board curriculum',subtitle:'Samacheer Kalvi Mathematics — Grades 9 & 10',about:'About Samacheer Maths',homeChapterCount:'chapters',mathematics:'Mathematics',chapterCount:'chapters',
      yourClass:'Your class',pick:'Pick a chapter and start with what is available today.',
      back:'All classes',chooseClass:'Change class',allChapters:'All chapters in this class',
      tip:'You can always use the Chapters menu or the class numbers below.',
      status:'Curriculum mapped, full lessons being developed',
      startHere:'A good place to start'
    },
    ta:{
      eyebrow:'சமச்சீர் கணிதத்திற்கு நல்வரவு',heading:'கணிதம் எளிதாகப் புரியட்டும்.',
      desc:'ஒரு கருத்தை ஆராய்ந்து, அது ஏன் சரி என்பதைப் புரிந்து, அடுத்த கணக்கை நீங்களே செய்யுங்கள். 9–10 வகுப்புகளுக்கான ஆங்கில, தமிழ்வழிக் கணிதம்.',
      start:'கற்கத் தொடங்கு',discover:'அத்தியாயத்தைத் தேடுக',
      classes:'உங்கள் வகுப்பைத் தேர்ந்தெடுக்கவும்',class:'வகுப்பு',chapter:'அத்தியாயம்',
      mapped:'அத்தியாயங்கள் வரைபடமாக்கப்பட்டன',questions:'ஏற்கெனவே உள்ள வினாக்கள்',
      concepts:count=>count===1?'1 கருத்து':count+' கருத்துகள்',
      learn:'ஒரு கருத்தைப் புரிந்துகொள்',explore:'காட்சியில் ஆராய்க',practice:'தாளில் முயல்க',
      step1:'உங்கள் மொழியில் தெளிவான சிறு விளக்கங்கள்.',
      step2:'ஒரு படம் அல்லது எண்ணை மாற்றி விதியை அறிக.',
      step3:'கைப்பேசியை வைத்துவிட்டு நீங்களே கணக்கிடுக.',
      difference:'கணிதம் கற்க எளிய வழி',access:'அடிப்படைக் கல்வி இலவசம் · கணக்கு தேவையில்லை · முதல் வருகைக்குப் பின் இணையமின்றி இயங்கும்',
      featured:'செயல்வழிக் கண மொழிப் பாடத்தை முயலுங்கள்',
      featuredDesc:'ஏழு சிறு கருத்துகள், வென் பட ஆய்வகம், படிப்படியான காரண விளக்கம்.',
      view:'அத்தியாயத்தைத் திறக்கவும்',empty:'பொருந்தும் அத்தியாயம் இல்லை. வேறு சொல்லை முயலுங்கள்.',
      board:'தமிழ்நாடு மாநிலப் பாடத்திட்டம்',subtitle:'சமச்சீர் கல்வி கணிதம் — 9 மற்றும் 10 ஆம் வகுப்புகள்',about:'சமச்சீர் கணிதம் பற்றி',homeChapterCount:'இயல்கள்',mathematics:'கணிதம்',chapterCount:'அத்தியாயங்கள்',
      yourClass:'உங்கள் வகுப்பு',pick:'இப்போது கிடைக்கும் பாடங்களிலிருந்து கற்க ஒரு அத்தியாயத்தைத் தேர்ந்தெடுக்கவும்.',
      back:'அனைத்து வகுப்புகள்',chooseClass:'வகுப்பை மாற்றுக',allChapters:'இந்த வகுப்பின் எல்லா அத்தியாயங்களும்',
      tip:'மேலுள்ள அத்தியாயப் பட்டியலையோ கீழுள்ள வகுப்பு எண்களையோ எப்போதும் பயன்படுத்தலாம்.',
      status:'அத்தியாயப் பட்டியல் தயார்; முழுப் பாடங்கள் உருவாக்கப்படுகின்றன',
      startHere:'இங்கே தொடங்கலாம்'
    }
  };
  function mount(root,opts){
    if(!root)return;
    const {mode,grade,lang,curriculum,openGrade,openChapter,goHome}=opts;
    const t=words[lang==='ta'?'ta':'en'];
    const tr=x=>typeof x==='string'?x:(x?.[lang]||x?.en||'');
    const grades=curriculum.grades;
    // Show current priorities without deleting legacy curriculum or direct links.
    const androidRelease=opts.androidRelease||window.SamacheerAndroidRelease;
    const visibleGrades=grades.filter(g=>androidRelease?androidRelease.allowsGrade(g.grade):g.grade===9||g.grade===10);
    const chapters=visibleGrades.flatMap(g=>g.chapters.map(c=>({grade:g.grade,chapter:c})));
    // Only advertise a lab when both its lesson data and interactive viewer are loaded.
    const interactiveCount=id=>{
      const cached=window.TriggleStudentRelease?.conceptCounts[id];
      if(cached!==undefined)return cached;
      const stages=window.TriggleChapterHub?.grade9Stages?.(id)??(id==='g9-ch1'&&window.TriggleSetJourney?window.TRIGGLE_SET_PATH?.stages:
        id==='g9-ch2'&&window.TriggleRealJourney?window.TRIGGLE_REAL_PATH?.stages:
        id==='g9-ch9'&&window.TriggleProbabilityConcepts?window.TRIGGLE_PROB_PATH?.stages:
        id==='g10-ch2'?window.TRIGGLE_G10_CH2_PATH?.stages:
        id==='g10-ch3'&&window.TriggleG10Ch3Labs?window.TRIGGLE_G10_CH3_PATH?.stages:
        id==='g10-ch4'&&window.TriggleG10Ch4Labs?window.TRIGGLE_G10_CH4_PATH?.stages:
        id==='g10-ch5'&&window.TriggleG10Ch5Labs?window.TRIGGLE_G10_CH5_PATH?.stages:
        id==='g10-ch6'&&window.TriggleG10Ch6Labs?window.TRIGGLE_G10_CH6_PATH?.stages:
        id==='g10-ch7'&&window.TriggleG10Ch7Labs?window.TRIGGLE_G10_CH7_PATH?.stages:
        id==='g10-ch8'&&typeof window.TriggleG10Ch8Labs?.mount==='function'?window.TRIGGLE_G10_CH8_PATH?.stages:
        id==='g12-ch1'&&lang==='en'?window.TriggleMatrixConcepts?.scenes:null);
      return Array.isArray(stages)?stages.length:0;
    };
    const routeBase=typeof location==='undefined'||location.pathname.endsWith('/index.html')?'./index.html':'./';
    const routeHref=params=>{
      const parts=Object.entries(params).map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v));
      if(lang==='ta')parts.push('lang=ta');
      return routeBase+'?'+parts.join('&');
    };
    function chapterCard(entry){
      const c=entry.chapter,count=interactiveCount(c.id);
      const emblem=window.TriggleGlyph?.chapter(c.id);
      return '<a href="'+escapeHtml(routeHref({class:entry.grade,chapter:c.id}))+'" class="discover-chapter" data-chapter="'+escapeHtml(c.id)+'">'+
        '<span class="chapter-hub-top">'+
        (emblem?'<span class="ver-emblem" aria-hidden="true">'+emblem+'</span>':'')+
        '<span class="discover-card-arrow" aria-hidden="true">'+(window.TriggleGlyph?.icon('chevron')||'›')+'</span></span>'+
        '<span class="discover-chapter-number">'+escapeHtml(t.chapter)+' '+c.number+'</span>'+
        '<strong>'+escapeHtml(tr(c.title))+'</strong>'+
        (count?'<small class="discover-chapter-meta">'+escapeHtml(t.concepts(count))+'</small>':'')+'</a>';
    }
    const arrowIcon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
    const lockIcon='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
    const botanicaStem='<svg class="botanica-stem" viewBox="0 0 150 22" fill="none" aria-hidden="true"><path d="M2 14H112" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/><path d="M112 14C122 14 134 10 144 4C138 12 126 16 112 14Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/><path d="M96 14C104 14 112 17 118 20C110 20 102 18 96 14Z" stroke="currentColor" stroke-width="1.05" stroke-linejoin="round"/></svg>';
    function gradeCard(g){
      if(opts.lockedGrades?.includes(g.grade)){
        return `<div class="discover-grade discover-grade-${g.grade} review-card" role="group" aria-disabled="true">
          <span class="home-atlas-number" aria-hidden="true">${g.grade}</span>
          <span class="home-atlas-arrow" aria-hidden="true">${lockIcon}</span>
          <span class="home-grade-label">${t.class} <b>${g.grade}</b></span>
          <span class="home-chapter-count">${lang==='ta'?'ஆசிரியர் மதிப்பாய்வில் உள்ளது':'Under Teacher Review'}</span>
        </div>`;
      }
      return `<a href="${escapeHtml(routeHref({class:g.grade}))}" data-grade="${g.grade}" class="discover-grade discover-grade-${g.grade}">
        <span class="home-atlas-number" aria-hidden="true">${g.grade}</span>
        <span class="home-atlas-arrow" aria-hidden="true">${arrowIcon}</span>
        <span class="home-grade-label">${escapeHtml(t.class)} <b>${g.grade}</b></span>
        <span class="home-chapter-count">${g.chapters.length} ${escapeHtml(t.homeChapterCount)}</span>
      </a>`;
    }
    const isPublic = (opts.grade12Mode || window.TriggleStudentRelease?.grade12Mode) === 'PUBLIC';
    const isAndroidApp = Boolean(androidRelease ||
      (typeof document !== 'undefined' && (document.documentElement.hasAttribute('data-android-bundled') || document.documentElement.classList.contains('android-native'))) ||
      (typeof window !== 'undefined' && window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform())
    );
    const showGrade12Directory = isPublic && !isAndroidApp && Boolean(opts.grade12Preview || window.TriggleStudentRelease?.grade12Preview);
    const showGrade12Search = showGrade12Directory && Boolean(opts.grade12Search || window.TriggleStudentRelease?.grade12Search);
    const grade12DirectoryHref = './g12-preview/?lang=' + encodeURIComponent(lang) + '#home';
    function grade12Card(){
      if(androidRelease)return '';
      const enabled=opts.grade12Preview||window.TriggleStudentRelease?.grade12Preview;
      if(!enabled)return '';
      const href='./g12-preview/'+(lang==='ta'?'?lang=ta':'?lang=en')+'#home';
      if(isPublic && !isAndroidApp){
        const chapterCount = opts.grade12ChapterCount ?? window.TriggleStudentRelease?.grade12ChapterCount ??
          grades.find(entry => entry.grade === 12)?.chapters.length;
        return `<a class="discover-grade discover-grade-12 g12-preview-entry" href="${href}">
          <span class="home-atlas-number" aria-hidden="true">12</span>
          <span class="home-atlas-arrow" aria-hidden="true">${arrowIcon}</span>
          <span class="home-grade-label">${t.class} <b>12</b></span>
          <span class="home-chapter-count">${chapterCount === undefined ? '' : chapterCount + ' ' + t.homeChapterCount}</span>
        </a>`;
      }
      const lockedInner=`<span class="g12-card-top">
          <span class="home-grade-label">${lang==='ta'?'12 ஆம் வகுப்பு':'Class <b>12</b>'}</span>
          <span class="g12-lock-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>
        </span>
        <span class="g12-card-status">${lang==='ta'?'உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன':'Development in progress'}</span>
        <span class="g12-card-soon">${lang==='ta'?'விரைவில் அறிமுகமாகும்':'Coming soon'}</span>`;
      if(isAndroidApp){
        return `<button type="button" class="g12-preview-entry g12-card-locked" data-g12-coming-soon aria-haspopup="dialog" aria-controls="g12ComingSoonDialog">${lockedInner}</button>`;
      }
      return `<a class="g12-preview-entry g12-card-locked" href="${href}">${lockedInner}</a>`;
    }
    const homeCopy = lang === 'ta' ? {
      privacy: 'தனியுரிமை',
      details: 'செயலி விவரங்கள்',
    } : {
      privacy: 'Privacy',
      details: 'App details',
    };
    let body='';
    if(mode==='home'){
      body=`<div class="discover-home-minimal">
        <section class="discover-home-classes" aria-labelledby="discover-classes-title">
          <div class="botanica-home-intro">
            <h1 id="discover-classes-title">${escapeHtml(t.classes)}</h1>
            ${botanicaStem}
          </div>
          <div class="discover-grade-grid">${visibleGrades.map(gradeCard).join('')}${grade12Card()}</div>
        </section>
        <footer class="home-copyright">
          <small>© 2026 VER labs</small>
          <div class="home-footer-links">
            ${showGrade12Search ? `<a href="./class-12/">${lang === 'ta' ? '12 ஆம் வகுப்புக் கணித அத்தியாயங்கள்' : 'Class 12 Mathematics chapters'}</a>` : ''}
            <button type="button" data-triggle-install hidden></button>
            <a href="./privacy.html">${homeCopy.privacy}</a>
            <button type="button" data-triggle-about>${homeCopy.details}</button>
          </div>
        </footer>
      </div>`;
    }else{
      const g=visibleGrades.find(x=>x.grade===grade)||visibleGrades[0];
      body='<div data-study="directory"><header class="discover-class-header">'+
        '<h1><button type="button" class="discover-class-switch" data-switch-class aria-controls="discover-class-options" aria-expanded="false" aria-label="'+escapeHtml(t.class+' '+g.grade+' '+t.mathematics+' · '+t.chooseClass)+'">'+
        escapeHtml(t.class)+' '+g.grade+' '+escapeHtml(t.mathematics)+' <span aria-hidden="true">'+(window.TriggleGlyph?.icon('down')||'')+'</span></button></h1>'+
        '<span class="discover-class-count">'+g.chapters.length+' '+escapeHtml(t.chapterCount)+'</span></header>'+
        '<div id="discover-class-options" class="discover-class-options" role="group" aria-label="'+escapeHtml(t.chooseClass)+'" hidden>'+
        visibleGrades.map(option=>'<button type="button" class="discover-class-option'+(option.grade===g.grade?' is-current':'')+'" data-grade="'+option.grade+'" aria-pressed="'+(option.grade===g.grade)+'">'+escapeHtml(t.class)+' '+option.grade+'</button>').join('')+
        (showGrade12Directory?'<button type="button" class="discover-class-option" data-g12-directory aria-pressed="false">'+escapeHtml(t.class)+' 12</button>':'')+'</div>'+
        '<section class="discover-directory-list" aria-label="'+escapeHtml(t.allChapters)+'">'+
        '<div class="discover-chapter-grid" data-chapter-grid>'+g.chapters.map(c=>chapterCard({grade:g.grade,chapter:c})).join('')+'</div></section>'+
        '<a class="revision-entry" href="./revision/index.html?grade='+g.grade+'&amp;lang='+lang+'">'+(lang==='ta'?'சூத்திரங்களும் மீள்பார்வையும்':'Formulas &amp; Revision')+' →</a>'+
        '</div>';
    }
    root.innerHTML=body;
    const switchClass=root.querySelector('[data-switch-class]');
    const classOptions=root.querySelector('#discover-class-options');
    if(switchClass&&classOptions){
      const closeClassOptions=()=>{
        classOptions.hidden=true;
        switchClass.setAttribute('aria-expanded','false');
      };
      switchClass.addEventListener('click',()=>{
        const open=classOptions.hidden;
        classOptions.hidden=!open;
        switchClass.setAttribute('aria-expanded',String(open));
      });
      classOptions.addEventListener('keydown',event=>{
        if(event.key==='Escape'){event.preventDefault();closeClassOptions();switchClass.focus();}
      });
      switchClass.addEventListener('keydown',event=>{
        if(event.key==='Escape'&&!classOptions.hidden){event.preventDefault();closeClassOptions();}
      });
    }
    const plainClick=e=>!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0;
    root.querySelectorAll('[data-grade]').forEach(btn=>btn.addEventListener('click',e=>{
      if(btn.tagName==='A'){if(!plainClick(e))return;e.preventDefault();}
      openGrade(Number(btn.dataset.grade));
    }));
    root.querySelector('[data-g12-directory]')?.addEventListener('click',()=>{location.href=grade12DirectoryHref;});
    root.querySelectorAll('[data-home]').forEach(btn=>btn.addEventListener('click',goHome));
    root.querySelectorAll('[data-chapter]').forEach(btn=>btn.addEventListener('click',e=>{
      if(btn.tagName==='A'){if(!plainClick(e))return;e.preventDefault();}
      const id=btn.dataset.chapter;
      const entry=chapters.find(x=>x.chapter.id===id);
      if(entry)openChapter(entry.grade,entry.chapter);
    }));
  }
  window.TriggleDiscovery=Object.freeze({mount});
})();
