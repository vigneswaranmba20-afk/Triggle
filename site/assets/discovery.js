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
      find:'Search by chapter or topic',findPlaceholder:'Try algebra, sets, கண மொழி...',
      quick:'Jump straight to a chapter',choose:'Choose a chapter…',
      classes:'Choose your class',class:'Class',chapter:'Chapter',
      mapped:'Chapters mapped',questions:'Existing questions',
      readytag:'Interactive mini-lessons available',planned:'Chapter mapped · More lessons coming',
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
      find:'அத்தியாயம் அல்லது தலைப்பைத் தேடுக',findPlaceholder:'இயற்கணிதம், கண மொழி, trigonometry...',
      quick:'நேராக அத்தியாயத்திற்குச் செல்ல',choose:'அத்தியாயத்தைத் தேர்ந்தெடுக்கவும்…',
      classes:'உங்கள் வகுப்பைத் தேர்ந்தெடுக்கவும்',class:'வகுப்பு',chapter:'அத்தியாயம்',
      mapped:'அத்தியாயங்கள் வரைபடமாக்கப்பட்டன',questions:'ஏற்கெனவே உள்ள வினாக்கள்',
      readytag:'சிறு செயல்வழிப் பாடங்கள் உள்ளன',planned:'அத்தியாயம் பட்டியலில் உள்ளது · பாடங்கள் உருவாகின்றன',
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
      const c=entry.chapter,count=interactiveCount(c.id),available=count>0;
      const emblem=window.TriggleGlyph?.chapter(c.id);
      return '<a href="'+escapeHtml(routeHref({class:entry.grade,chapter:c.id}))+'" class="discover-chapter" data-chapter="'+escapeHtml(c.id)+'">'+
        (emblem?'<span class="ver-emblem" aria-hidden="true">'+emblem+'</span>':'')+
        '<span class="discover-chapter-number">'+escapeHtml(t.chapter)+' '+c.number+'</span>'+
        '<strong>'+escapeHtml(tr(c.title))+'</strong>'+
        '<span class="discover-chapter-meta'+(available?' is-ready':'')+'">'+
        (available?'✦ '+count+' '+escapeHtml(t.readytag):escapeHtml(t.planned))+'</span>'+
        '<span class="discover-card-arrow" aria-hidden="true">'+(window.TriggleGlyph?.icon('next')||'→')+'</span></a>';
    }
    function jumpOptions(selectedGrade){
      return '<option value="">'+escapeHtml(t.choose)+'</option>'+visibleGrades.filter(g=>!selectedGrade||selectedGrade===g.grade)
        .map(g=>'<optgroup label="'+escapeHtml(t.class)+' '+g.grade+'">'+g.chapters.map(c=>
          '<option value="'+escapeHtml(c.id)+'">'+escapeHtml(t.chapter)+' '+c.number+' · '+escapeHtml(tr(c.title))+'</option>'
        ).join('')+'</optgroup>').join('');
    }
    function gradeCard(g){
      return `<a href="${escapeHtml(routeHref({class:g.grade}))}" data-grade="${g.grade}" class="discover-grade discover-grade-${g.grade}">
        <span class="home-grade-label">${escapeHtml(t.class)} <b>${g.grade}</b></span>
        <span class="home-chapter-count">${g.chapters.length} ${escapeHtml(t.homeChapterCount)}</span>
      </a>`;
    }
    const isPublic = (opts.grade12Mode || window.TriggleStudentRelease?.grade12Mode) === 'PUBLIC';
    const isAndroidApp = Boolean(androidRelease ||
      (typeof document !== 'undefined' && (document.documentElement.hasAttribute('data-android-bundled') || document.documentElement.classList.contains('android-native'))) ||
      (typeof window !== 'undefined' && window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform())
    );
    function grade12Card(){
      if(androidRelease)return '';
      const enabled=opts.grade12Preview||window.TriggleStudentRelease?.grade12Preview;
      if(!enabled)return '';
      const href='./g12-preview/'+(lang==='ta'?'?lang=ta':'?lang=en')+'#home';
      if(isPublic && !isAndroidApp){
        const chapterCount = opts.grade12ChapterCount ?? window.TriggleStudentRelease?.grade12ChapterCount ??
          grades.find(entry => entry.grade === 12)?.chapters.length;
        return `<a class="discover-grade discover-grade-12 g12-preview-entry" href="${href}">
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
      papers: 'பொதுத் தேர்வு வினாத்தாள்கள்',
      papersIntro: 'முந்தைய வினாத்தாள்களையும் படிப்படியான விடைகளையும் பார்க்கலாம்.',
      intro: 'தமிழ்நாடு மாநிலப் பாடத்திட்ட மாணவர்களுக்கு இலவசக் கல்வி.',
      publicStudy: '9, 10, 12 ஆம் வகுப்புகளுக்கான பாடங்களும், 10, 12 ஆம் வகுப்புகளுக்கான தேர்வுப் பயிற்சியும் ஆங்கிலத்திலும் தமிழிலும் உள்ளன. கணக்கு தேவையில்லை.',
      study: '9, 10 ஆம் வகுப்புகளுக்கான பாடங்களையும் படிப்படியான விளக்கங்களையும் ஆங்கிலத்திலும் தமிழிலும் படிக்கலாம். கணக்கு தேவையில்லை.',
      privacy: 'தனியுரிமை',
      details: 'செயலி விவரங்கள்',
    } : {
      papers: 'Public Exam Papers',
      papersIntro: 'Explore past papers and worked answers.',
      intro: 'Free learning for Tamil Nadu State Board students.',
      publicStudy: 'Study chapters for Classes 9, 10 and 12, and practise for Class 10 and 12 exams in English and Tamil. No account required.',
      study: 'Read chapters and step-by-step explanations for Classes 9 and 10 in English and Tamil. No account required.',
      privacy: 'Privacy',
      details: 'App details',
    };
    function examPapersSection() {
      if (isAndroidApp) return '';
      const glyph = window.TriggleGlyph;
      const destinations = (isPublic ? [10, 12] : [10]).map(grade => {
        const query = grade === 12 ? '?class=12&amp;mode=public' + (lang === 'ta' ? '&amp;lang=ta' : '')
          : lang === 'ta' ? '?lang=ta' : '';
        return `<a class="home-exam-entry" href="./exam-papers/${query}" data-exam-papers-entry>
          <span>${t.class} ${grade}</span><span class="home-exam-arrow" aria-hidden="true">${glyph?.icon('next') || '→'}</span>
        </a>`;
      }).join('');
      return `<section class="home-exam-section" aria-labelledby="home-exam-title">
        <div class="home-section-heading">
          <span class="home-exam-icon" aria-hidden="true">${glyph?.icon('papers') || ''}</span>
          <div><h2 id="home-exam-title">${homeCopy.papers}</h2><p>${homeCopy.papersIntro}</p></div>
        </div>
        <div class="home-exam-destinations">${destinations}</div>
      </section>`;
    }
    let body='';
    if(mode==='home'){
      body=`<div class="discover-home-minimal">
        <section class="discover-home-classes" aria-labelledby="discover-classes-title">
          <h1 id="discover-classes-title">${escapeHtml(t.classes)}</h1>
          <div class="discover-grade-grid">${visibleGrades.map(gradeCard).join('')}${grade12Card()}</div>
        </section>
        ${examPapersSection()}
        <section class="home-about" aria-labelledby="home-about-title">
          <div class="home-section-heading">
            <img src="./icons/icon-80.png" width="36" height="36" alt="">
            <div><h2 id="home-about-title">${t.about}</h2><p>${homeCopy.intro}</p></div>
          </div>
          <p>${isPublic && !isAndroidApp ? homeCopy.publicStudy : homeCopy.study}</p>
          <button type="button" class="triggle-app-info" data-triggle-install hidden></button>
        </section>
        <footer class="home-copyright">
          <small>© 2026 VER labs</small>
          <div class="home-footer-links">
            <a href="./privacy.html">${homeCopy.privacy}</a>
            <button type="button" data-triggle-about>${homeCopy.details}</button>
          </div>
        </footer>
      </div>`;
    }else{
      const g=visibleGrades.find(x=>x.grade===grade)||visibleGrades[0];
      // Chapter-first directory: a single compact, interactive heading followed
      // immediately by Chapter 1. Class switching expands in document flow.
      body='<header class="discover-class-header">'+
        '<h1><button type="button" class="discover-class-switch" data-switch-class aria-controls="discover-class-options" aria-expanded="false" aria-label="'+escapeHtml(t.class+' '+g.grade+' '+t.mathematics+' · '+t.chooseClass)+'">'+
        escapeHtml(t.class)+' '+g.grade+' '+escapeHtml(t.mathematics)+' <span aria-hidden="true">⌄</span></button></h1>'+
        '<span class="discover-class-count">'+g.chapters.length+' '+escapeHtml(t.chapterCount)+'</span></header>'+
        '<div id="discover-class-options" class="discover-class-options" role="group" aria-label="'+escapeHtml(t.chooseClass)+'" hidden>'+
        visibleGrades.map(option=>'<button type="button" class="discover-class-option'+(option.grade===g.grade?' is-current':'')+'" data-grade="'+option.grade+'" aria-pressed="'+(option.grade===g.grade)+'">'+escapeHtml(t.class)+' '+option.grade+'</button>').join('')+'</div>'+
        '<section class="discover-directory-list" aria-label="'+escapeHtml(t.allChapters)+'">'+
        '<div class="discover-chapter-grid" data-chapter-grid>'+g.chapters.map(c=>chapterCard({grade:g.grade,chapter:c})).join('')+'</div></section>'+
        '<section class="discover-section discover-find"><label for="discover-search">'+escapeHtml(t.find)+'</label>'+
        '<input id="discover-search" data-search type="search" autocomplete="off" enterkeyhint="search" placeholder="'+escapeHtml(t.findPlaceholder)+'">'+
        '<p class="discover-filter-status" data-filter-status role="status"></p>'+
        '<label for="discover-jump">'+escapeHtml(t.quick)+'</label>'+
        '<select id="discover-jump" data-jump>'+jumpOptions(g.grade)+'</select></section>';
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
    root.querySelectorAll('[data-home]').forEach(btn=>btn.addEventListener('click',goHome));
    root.querySelectorAll('[data-chapter]').forEach(btn=>btn.addEventListener('click',e=>{
      if(btn.tagName==='A'){if(!plainClick(e))return;e.preventDefault();}
      const id=btn.dataset.chapter;
      const entry=chapters.find(x=>x.chapter.id===id);
      if(entry)openChapter(entry.grade,entry.chapter);
    }));
    root.querySelector('[data-jump]')?.addEventListener('change',e=>{
      const entry=chapters.find(x=>x.chapter.id===e.target.value);
      if(entry)openChapter(entry.grade,entry.chapter);
    });
    const search=root.querySelector('[data-search]');
    if(search)search.addEventListener('input',()=>{
      const query=search.value.trim().toLocaleLowerCase(),items=chapters.filter(x=>
        (mode==='home'||x.grade===grade)&&[x.chapter.title.en,x.chapter.title.ta,x.chapter.number,String(x.grade),t.class+' '+x.grade].join(' ').toLocaleLowerCase().includes(query)
      );
      if(mode==='home'){
        const results=root.querySelector('[data-results]');
        results.hidden=!query;
        if(!query){results.replaceChildren();return;}
        results.innerHTML=items.slice(0,10).map(x=>chapterCard(x)).join('')||'<p class="discover-empty">'+escapeHtml(t.empty)+'</p>';
        results.querySelectorAll('[data-chapter]').forEach(b=>b.addEventListener('click',e=>{
          if(b.tagName==='A'){if(!plainClick(e))return;e.preventDefault();}
          const entry=items.find(x=>x.chapter.id===b.dataset.chapter);
          if(entry)openChapter(entry.grade,entry.chapter);
        }));
      }else{
        root.querySelectorAll('[data-chapter-grid] [data-chapter]').forEach(b=>{b.hidden=!items.some(x=>x.chapter.id===b.dataset.chapter);});
        root.querySelector('[data-filter-status]').textContent=items.length+' / '+grades.find(x=>x.grade===grade).chapters.length;
      }
    });
  }
  window.TriggleDiscovery=Object.freeze({mount});
})();
