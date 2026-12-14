/* Samacheer Maths — Dedicated Video Lessons Discovery Library (Project Spotlight V1.0)
   Auto-organizes verified Grade 9 & 10 videos by class, chapter and concept.
   Zero fabricated videos, zero empty categories, deferred streaming on click only. */
(() => {
  'use strict';

  if(window.TriggleFeatureFlags?.learnThroughVisuals !== true){
    let lang=new URLSearchParams(location.search).get('lang');
    if(!lang){try{lang=localStorage.getItem('triggle-language');}catch{}}
    const home=new URL('../index.html',location.href);
    home.searchParams.set('lang',lang==='ta'||lang==='"ta"'?'ta':'en');
    location.replace(home.href);
    return;
  }
  const showcase = window.TriggleVideoShowcase;
  if (!showcase) return;
  document.getElementById('vlMain').hidden=false;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const $ = id => document.getElementById(id);

  const UI = {
    en: {
      pageTitle: 'Video Lessons — Samacheer Maths (Classes 9 & 10)',
      skip: 'Skip to video lessons',
      backHome: '← Home',
      footerHome: 'Back to Samacheer Maths home',
      eyebrow: 'CINEMATIC VIDEO LESSONS',
      heading: 'Mathematics in Motion',
      subheading: 'Short, narrated mathematical animations for Samacheer Kalvi Classes 9 & 10. Free, ad-free, and built for mobile clarity.',
      statVideos: n => `${n} verified videos`,
      filterGrade: 'Class',
      filterChapter: 'Chapter',
      all: 'All',
      allChapters: 'All chapters',
      classLabel: g => `Class ${g}`,
      chapterShort: n => `Ch ${n}`,
      chapterLabel: n => `Chapter ${n}`,
      showing: (shown, total) => shown === total ? `Showing all ${total} verified video lessons` : `Showing ${shown} of ${total} verified video lessons`,
      watch: 'Watch',
      concept: 'Concept',
      openConcept: 'Open interactive concept',
      englishOnlyBadge: 'English audio',
      englishOnlyNote: 'English narration',
      close: 'Close',
      speed: 'Speed',
      fullscreen: 'Fullscreen',
      errorTitle: 'Video could not load',
      errorText: 'Please check your connection and try again. The interactive written concept lesson is ready below.',
      retry: 'Retry video',
      playAria: (title, dur, audio) => `Watch video lesson: ${title}${dur ? ', ' + dur : ''}, ${audio}`,
    },
    ta: {
      pageTitle: 'காணொளிப் பாடங்கள் — சமச்சீர் கணிதம் (வகுப்பு 9 & 10)',
      skip: 'காணொளிப் பாடங்களுக்குச் செல்லவும்',
      backHome: '← முகப்பு',
      footerHome: 'சமச்சீர் கணிதம் முகப்பிற்குத் திரும்பு',
      eyebrow: 'காட்சி வழி காணொளிப் பாடங்கள்',
      heading: 'இயக்கத்தில் கணிதம்',
      subheading: 'சமச்சீர் கல்வி 9 மற்றும் 10 ஆம் வகுப்புகளுக்கான சுருக்கமான, குரல் விளக்கக் கணிதக் காணொளிகள். முற்றிலும் இலவசம்.',
      statVideos: n => `${n} சரிபார்க்கப்பட்ட காணொளிகள்`,
      filterGrade: 'வகுப்பு',
      filterChapter: 'இயல்',
      all: 'அனைத்தும்',
      allChapters: 'அனைத்து இயல்கள்',
      classLabel: g => `வகுப்பு ${g}`,
      chapterShort: n => `இயல் ${n}`,
      chapterLabel: n => `இயல் ${n}`,
      showing: (shown, total) => shown === total ? `அனைத்து ${total} சரிபார்க்கப்பட்ட காணொளிப் பாடங்களும் காட்டப்படுகின்றன` : `${total} இல் ${shown} காணொளிப் பாடங்கள் காட்டப்படுகின்றன`,
      watch: 'பார்க்க',
      concept: 'கருத்து',
      openConcept: 'செயல்வழிக் கருத்தைத் திறக்கவும்',
      englishOnlyBadge: 'ஆங்கிலக் குரல்',
      englishOnlyNote: 'ஆங்கிலக் குரல் விளக்கம்',
      close: 'மூடு',
      speed: 'வேகம்',
      fullscreen: 'முழுத்திரை',
      errorTitle: 'காணொளியை ஏற்ற முடியவில்லை',
      errorText: 'இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள். எழுத்து வடிவ செயல்வழிப் பாடம் கீழே கிடைக்கும்.',
      retry: 'மீண்டும் முயல்க',
      playAria: (title, dur, audio) => `காணொளிப் பாடத்தை இயக்கவும்: ${title}${dur ? ', ' + dur : ''}, ${audio}`,
    }
  };

  const params = new URLSearchParams(location.search);
  let lang = 'en';
  try {
    const requestedLang = params.get('lang') || localStorage.getItem('triggle-language');
    if (requestedLang === 'ta' || requestedLang === '"ta"') lang = 'ta';
  } catch {}

  const videos = (window.TRIGGLE_VIDEO_CATALOG?.videos || []).filter(showcase.resolveStream);
  const availableGrades = [...new Set(videos.map(v => v.grade))].sort((a, b) => a - b);
  let selectedGrade = availableGrades.includes(Number(params.get('grade'))) ? Number(params.get('grade')) : null;
  let selectedChapter = null;

  let activeLesson = null;
  let modalOpener = null;

  const dialog = $('vlTheaterDialog');
  const modalVideo = $('vlModalVideo');

  function homeHref() {
    const base = location.pathname.endsWith('/index.html') ? '../index.html' : '../';
    return base + (lang === 'ta' ? '?lang=ta' : '');
  }

  function conceptLinkFor(video) {
    const base = location.pathname.endsWith('/index.html') ? '../index.html' : '../';
    return showcase.conceptHref(video, lang, base);
  }

  function syncSeoAndChrome() {
    const t = UI[lang];
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    $('vlSkipLink').textContent = t.skip;
    $('vlHomeLink').href = homeHref();
    $('vlBackLabel').textContent = t.backHome;
    $('vlFooterHome').href = homeHref();
    $('vlFooterHome').textContent = t.footerHome;
    $('vlEyebrow').textContent = t.eyebrow;
    $('vlHeading').textContent = t.heading;
    $('vlSubheading').textContent = t.subheading;
    $('vlLangEn').classList.toggle('active', lang === 'en');
    $('vlLangTa').classList.toggle('active', lang === 'ta');
    $('vlLangEn').setAttribute('aria-pressed', String(lang === 'en'));
    $('vlLangTa').setAttribute('aria-pressed', String(lang === 'ta'));

    const canonical = document.querySelector('link[rel=canonical]');
    if (canonical) {
      canonical.href = 'https://samacheermaths.in/site/video-lessons/' + (lang === 'ta' ? '?lang=ta' : '');
    }

    $('vlStatsBar').textContent = t.statVideos(videos.length);
    const prism = $('vlPrismCollection');
    if (prism) {
      prism.textContent = lang === 'ta' ? 'வகுப்பு 12 · கலப்பு எண்கள் · 5 காட்சிப் பாடங்கள் →' : 'Class 12 · Complex Numbers · 5 visual lessons →';
      prism.href = '../g12-preview/' + (lang === 'ta' ? '?lang=ta' : '?lang=en') + '#chapter-2';
    }
  }

  function filteredVideos() {
    return videos.filter(v => {
      if (selectedGrade !== null && v.grade !== selectedGrade) return false;
      if (selectedChapter !== null && v.chapterId !== selectedChapter) return false;
      return true;
    });
  }

  function renderFilters() {
    const t = UI[lang];
    const gradeScoped = videos.filter(v => selectedGrade === null || v.grade === selectedGrade);
    // Derive unique chapters that actually have verified videos — never render empty categories.
    const chapterMap = new Map();
    for (const v of gradeScoped) {
      if (!chapterMap.has(v.chapterId)) {
        chapterMap.set(v.chapterId, {
          id: v.chapterId,
          grade: v.grade,
          number: v.chapterNumber,
          title: v.chapterTitle,
          count: 0,
        });
      }
      chapterMap.get(v.chapterId).count++;
    }
    const chapters = [...chapterMap.values()];
    if (selectedChapter && !chapterMap.has(selectedChapter)) selectedChapter = null;

    $('vlFilters').innerHTML = `
      <div class="vl-filter-group" role="group" aria-label="${esc(t.filterGrade)}">
        <span class="vl-filter-label">${esc(t.filterGrade)}</span>
        <button type="button" class="vl-filter-chip" data-filter-grade="all" aria-pressed="${selectedGrade === null}">${esc(t.all)} (${videos.length})</button>
        ${availableGrades.map(g => {
          const n = videos.filter(v => v.grade === g).length;
          return `<button type="button" class="vl-filter-chip" data-filter-grade="${g}" aria-pressed="${selectedGrade === g}">${esc(t.classLabel(g))} (${n})</button>`;
        }).join('')}
      </div>
      <div class="vl-filter-group" role="group" aria-label="${esc(t.filterChapter)}">
        <span class="vl-filter-label">${esc(t.filterChapter)}</span>
        <button type="button" class="vl-filter-chip" data-filter-chapter="all" aria-pressed="${selectedChapter === null}">${esc(t.allChapters)}</button>
        ${chapters.map(ch => {
          const gradePrefix = selectedGrade === null ? `${t.classLabel(ch.grade)} · ` : '';
          const label = `${gradePrefix}${t.chapterShort(ch.number)} · ${ch.title[lang] || ch.title.en} (${ch.count})`;
          return `<button type="button" class="vl-filter-chip" data-filter-chapter="${esc(ch.id)}" aria-pressed="${selectedChapter === ch.id}">${esc(label)}</button>`;
        }).join('')}
      </div>
      `;

    $('vlFilters').querySelectorAll('[data-filter-grade]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedGrade = btn.dataset.filterGrade === 'all' ? null : Number(btn.dataset.filterGrade);
        selectedChapter = null;
        renderAll();
      });
    });
    $('vlFilters').querySelectorAll('[data-filter-chapter]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedChapter = btn.dataset.filterChapter === 'all' ? null : btn.dataset.filterChapter;
        renderAll();
      });
    });

  }

  function renderGrid() {
    const t = UI[lang];
    const items = filteredVideos();
    $('vlResultStatus').textContent = t.showing(items.length, videos.length);

    $('vlGrid').innerHTML = items.map(v => {
      const stream = showcase.resolveStream(v);
      const title = v.title[lang] || v.title.en;
      const summary = v.summary[lang] || v.summary.en;
      const kicker = `${t.classLabel(v.grade)} · ${t.chapterLabel(v.chapterNumber)} · ${v.chapterTitle[lang] || v.chapterTitle.en}`;
      return `<article class="vl-card" data-video-card="${esc(v.id)}">
        <button type="button" class="vl-card-thumb-btn" data-open-video="${esc(v.id)}" aria-label="${esc(t.playAria(title, stream.durationLabel, t.englishOnlyNote))}">
          <img class="vl-card-thumb" src="../${esc(stream.cardPoster)}" alt="${esc(title)}" width="520" height="390" loading="lazy" decoding="async">
          <span class="vl-card-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20"><polygon points="6,4 20,12 6,20" fill="#FFFFFF"/></svg>
          </span>
          ${stream?.durationLabel ? `<span class="vl-card-duration">${esc(stream.durationLabel)}</span>` : ''}
        </button>
        <div class="vl-card-body">
          <span class="vl-card-kicker">${esc(kicker)}</span>
          <h2 class="vl-card-title">${esc(title)}</h2>
          <p class="vl-card-summary">${esc(summary)}</p>
          <div class="vl-card-footer">
            <span class="vl-lang-tag">${esc(t.englishOnlyBadge)}</span>
            <span class="vl-card-links">
              <button type="button" class="vl-card-watch-btn" data-open-video="${esc(v.id)}">▶ ${esc(t.watch)}</button>
              <a class="vl-card-concept-link" href="${esc(conceptLinkFor(v))}">${esc(t.concept)} →</a>
            </span>
          </div>
        </div>
      </article>`;
    }).join('');

    $('vlGrid').querySelectorAll('[data-open-video]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = videos.find(v => v.id === btn.dataset.openVideo);
        if (target) openModal(target, btn);
      });
    });
  }

  function stopModalVideo() {
    try {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
    } catch {}
  }

  function loadModalStream() {
    if (!activeLesson) return;
    const t = UI[lang];
    const stream = showcase.resolveStream(activeLesson);
    const wrap = $('vlModalVideoWrap');
    const errorBox = $('vlModalError');
    const bar = $('vlModalBar');

    wrap.dataset.aspect = activeLesson.aspect;
    $('vlModalKicker').textContent = `${t.classLabel(activeLesson.grade)} · ${t.chapterLabel(activeLesson.chapterNumber)} · ${activeLesson.chapterTitle[lang] || activeLesson.chapterTitle.en}`;
    const displayTitle = activeLesson.title[lang] || activeLesson.title.en;
    $('vlModalTitle').textContent = displayTitle;
    $('vlModalSummary').textContent = activeLesson.summary[lang] || activeLesson.summary.en;
    $('vlModalCloseLabel').textContent = t.close;
    $('vlModalSpeedLabel').textContent = t.speed;
    $('vlModalFullscreen').textContent = t.fullscreen;
    $('vlModalErrorTitle').textContent = t.errorTitle;
    $('vlModalErrorText').textContent = t.errorText;
    $('vlModalRetry').textContent = t.retry;
    $('vlModalConceptLabel').textContent = t.openConcept;
    const conceptUrl = conceptLinkFor(activeLesson);
    $('vlModalConceptLink').href = conceptUrl;
    $('vlModalErrorConcept').href = conceptUrl;

    $('vlModalAudioBox').textContent = t.englishOnlyNote;

    stopModalVideo();
    if (!stream) {
      errorBox.hidden = false;
      modalVideo.hidden = true;
      bar.hidden = true;
      return;
    }

    errorBox.hidden = true;
    modalVideo.hidden = false;
    bar.hidden = false;
    modalVideo.poster = '../' + stream.poster;
    modalVideo.setAttribute('aria-label', displayTitle);
    modalVideo.src = stream.src;
    modalVideo.playbackRate = Number($('vlModalSpeed').value) || 1;

  }

  function openModal(lesson, opener) {
    activeLesson = lesson;
    modalOpener = opener || document.activeElement;
    if (!dialog.open) dialog.showModal();
    loadModalStream();
    $('vlModalClose').focus({ preventScroll: true });
  }

  function closeModal() {
    stopModalVideo();
    if (dialog.open) dialog.close();
  }

  modalVideo.addEventListener('error', () => {
    if (!modalVideo.getAttribute('src')) return;
    $('vlModalError').hidden = false;
    modalVideo.hidden = true;
    $('vlModalBar').hidden = true;
  });
  $('vlModalClose').addEventListener('click', closeModal);
  $('vlModalRetry').addEventListener('click', () => loadModalStream());
  $('vlModalSpeed').addEventListener('change', () => {
    modalVideo.playbackRate = Number($('vlModalSpeed').value) || 1;
  });
  $('vlModalFullscreen').addEventListener('click', () => showcase.requestVideoFullscreen(modalVideo));
  dialog.addEventListener('click', e => { if (e.target === dialog) closeModal(); });
  dialog.addEventListener('close', () => {
    stopModalVideo();
    if (modalOpener && modalOpener.isConnected) modalOpener.focus({ preventScroll: true });
  });

  function setLanguage(next) {
    lang = next === 'ta' ? 'ta' : 'en';
    try { localStorage.setItem('triggle-language', lang); } catch {}
    const u = new URL(location.href);
    if (lang === 'ta') u.searchParams.set('lang', 'ta');
    else u.searchParams.delete('lang');
    try { history.replaceState(null, '', u.pathname + u.search + u.hash); } catch {}
    renderAll();
    if (dialog.open && activeLesson) {
      loadModalStream();
    }
  }

  $('vlLangEn').addEventListener('click', () => setLanguage('en'));
  $('vlLangTa').addEventListener('click', () => setLanguage('ta'));

  function renderAll() {
    syncSeoAndChrome();
    renderFilters();
    renderGrid();
  }

  renderAll();

  // Support optional deep link ?play=<conceptId> (no forced autoplay audio: opens ready in modal)
  const playParam = params.get('play');
  if (playParam) {
    const found = videos.find(v => v.id === playParam);
    if (found) {
      activeLesson = found;
      if (!dialog.open) dialog.showModal();
      loadModalStream();
      $('vlModalClose').focus({ preventScroll: true });
    }
  }
})();
