/* Samacheer Maths — Dedicated Video Lessons Discovery Library (Project Spotlight V1.0)
   Auto-organizes verified Grade 9 & 10 videos by Grade, Chapter, Concept, and Language.
   Zero fabricated videos, zero empty categories, deferred streaming on click only. */
(() => {
  'use strict';

  const showcase = window.TriggleVideoShowcase;
  const catalog = showcase?.getCatalog();
  if (!showcase || !catalog) return;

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
      statConcepts: n => `${n} concepts`,
      statVideos: n => `${n} verified videos`,
      statBilingual: n => `${n} in Tamil & English`,
      filterGrade: 'Class',
      filterChapter: 'Chapter',
      filterLang: 'Audio language',
      all: 'All',
      allChapters: 'All chapters',
      allLangs: 'All',
      tamilAvailable: 'Tamil available',
      englishAudio: 'English',
      classLabel: g => `Class ${g}`,
      chapterShort: n => `Ch ${n}`,
      chapterLabel: n => `Chapter ${n}`,
      showing: (shown, total) => shown === total ? `Showing all ${total} verified video lessons` : `Showing ${shown} of ${total} verified video lessons`,
      watch: 'Watch',
      concept: 'Concept',
      openConcept: 'Open interactive concept',
      bilingualBadge: 'English & தமிழ்',
      englishOnlyBadge: 'English audio',
      englishOnlyNote: 'English narration available (Tamil recording not yet available)',
      audioLabel: 'Narration:',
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
      statConcepts: n => `${n} கருத்துகள்`,
      statVideos: n => `${n} சரிபார்க்கப்பட்ட காணொளிகள்`,
      statBilingual: n => `${n} தமிழ் & ஆங்கிலம்`,
      filterGrade: 'வகுப்பு',
      filterChapter: 'இயல்',
      filterLang: 'குரல் மொழி',
      all: 'அனைத்தும்',
      allChapters: 'அனைத்து இயல்கள்',
      allLangs: 'அனைத்தும்',
      tamilAvailable: 'தமிழ் குரல் உள்ளது',
      englishAudio: 'ஆங்கிலம்',
      classLabel: g => `வகுப்பு ${g}`,
      chapterShort: n => `இயல் ${n}`,
      chapterLabel: n => `இயல் ${n}`,
      showing: (shown, total) => shown === total ? `அனைத்து ${total} சரிபார்க்கப்பட்ட காணொளிப் பாடங்களும் காட்டப்படுகின்றன` : `${total} இல் ${shown} காணொளிப் பாடங்கள் காட்டப்படுகின்றன`,
      watch: 'பார்க்க',
      concept: 'கருத்து',
      openConcept: 'செயல்வழிக் கருத்தைத் திறக்கவும்',
      bilingualBadge: 'தமிழ் & English',
      englishOnlyBadge: 'ஆங்கிலக் குரல்',
      englishOnlyNote: 'ஆங்கிலக் குரல் விளக்கம் மட்டும் உள்ளது (தமிழ் பதிப்பு இன்னும் இல்லை)',
      audioLabel: 'குரல் விளக்கம்:',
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

  const videos = catalog.videos;
  const availableGrades = [...new Set(videos.map(v => v.grade))].sort((a, b) => a - b);
  let selectedGrade = availableGrades.includes(Number(params.get('grade'))) ? Number(params.get('grade')) : null;
  let selectedChapter = null;
  let selectedAudio = null; // null | 'ta' | 'en'

  let activeLesson = null;
  let activeStreamLang = 'en';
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

    const stats = catalog.stats;
    $('vlStatsBar').innerHTML = [
      `<span class="vl-stat-chip">${esc(t.statConcepts(stats.conceptCount))}</span>`,
      `<span class="vl-stat-chip">${esc(t.statVideos(stats.streamCount))}</span>`,
      stats.tamilCount > 0 ? `<span class="vl-stat-chip">${esc(t.statBilingual(stats.tamilCount))}</span>` : ''
    ].join('');
  }

  function filteredVideos() {
    return videos.filter(v => {
      if (selectedGrade !== null && v.grade !== selectedGrade) return false;
      if (selectedChapter !== null && v.chapterId !== selectedChapter) return false;
      if (selectedAudio !== null && !v.languages.includes(selectedAudio)) return false;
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

    const hasTamil = videos.some(v => v.languages.includes('ta'));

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
      ${hasTamil ? `
      <div class="vl-filter-group" role="group" aria-label="${esc(t.filterLang)}">
        <span class="vl-filter-label">${esc(t.filterLang)}</span>
        <button type="button" class="vl-filter-chip" data-filter-audio="all" aria-pressed="${selectedAudio === null}">${esc(t.allLangs)}</button>
        <button type="button" class="vl-filter-chip" data-filter-audio="ta" aria-pressed="${selectedAudio === 'ta'}">${esc(t.tamilAvailable)} (${videos.filter(v => v.languages.includes('ta')).length})</button>
        <button type="button" class="vl-filter-chip" data-filter-audio="en" aria-pressed="${selectedAudio === 'en'}">${esc(t.englishAudio)} (${videos.filter(v => v.languages.includes('en')).length})</button>
      </div>` : ''}`;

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
    $('vlFilters').querySelectorAll('[data-filter-audio]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedAudio = btn.dataset.filterAudio === 'all' ? null : btn.dataset.filterAudio;
        renderAll();
      });
    });
  }

  function renderGrid() {
    const t = UI[lang];
    const items = filteredVideos();
    $('vlResultStatus').textContent = t.showing(items.length, videos.length);

    $('vlGrid').innerHTML = items.map(v => {
      const stream = showcase.resolveStream(v, selectedAudio || lang);
      const isBilingual = v.languages.length > 1;
      const title = (stream?.language === 'ta' && stream.title) ? stream.title : (v.title[lang] || v.title.en);
      const summary = v.summary[lang] || v.summary.en;
      const kicker = `${t.classLabel(v.grade)} · ${t.chapterLabel(v.chapterNumber)} · ${v.chapterTitle[lang] || v.chapterTitle.en}`;
      const audioName = stream?.language === 'ta' ? 'தமிழ்' : 'English';
      return `<article class="vl-card" data-video-card="${esc(v.id)}">
        <button type="button" class="vl-card-thumb-btn" data-open-video="${esc(v.id)}" aria-label="${esc(t.playAria(title, stream?.durationLabel || '', audioName))}">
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
            <span class="vl-lang-tag${isBilingual ? ' is-bilingual' : ''}">${esc(isBilingual ? t.bilingualBadge : t.englishOnlyBadge)}</span>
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

  function loadModalStream(autoPlay) {
    if (!activeLesson) return;
    const t = UI[lang];
    const stream = showcase.resolveStream(activeLesson, activeStreamLang);
    const wrap = $('vlModalVideoWrap');
    const errorBox = $('vlModalError');
    const bar = $('vlModalBar');

    wrap.dataset.aspect = activeLesson.aspect;
    $('vlModalKicker').textContent = `${t.classLabel(activeLesson.grade)} · ${t.chapterLabel(activeLesson.chapterNumber)} · ${activeLesson.chapterTitle[lang] || activeLesson.chapterTitle.en}`;
    const displayTitle = (stream?.language === 'ta' && stream.title) ? stream.title : (activeLesson.title[lang] || activeLesson.title.en);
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

    const isBilingual = activeLesson.languages.length > 1;
    $('vlModalAudioBox').innerHTML = isBilingual
      ? `<div class="spotlight-audio-row">
          <span class="spotlight-audio-label">${esc(t.audioLabel)}</span>
          <div class="spotlight-audio-pills" role="group" aria-label="${esc(t.audioLabel)}">
            ${activeLesson.languages.map(code => {
              const s = activeLesson.streams[code];
              const label = (code === 'ta' ? 'தமிழ்' : 'English') + (s.durationLabel ? ` · ${s.durationLabel}` : '');
              const active = code === stream.language;
              return `<button type="button" class="spotlight-audio-btn${active ? ' is-active' : ''}" data-modal-audio="${code}" aria-pressed="${active}">${esc(label)}</button>`;
            }).join('')}
          </div>
        </div>`
      : `<div class="spotlight-audio-row">
          <span class="spotlight-audio-label">${esc(t.audioLabel)}</span>
          <span class="spotlight-audio-only">${esc(t.englishOnlyNote)}</span>
        </div>`;

    $('vlModalAudioBox').querySelectorAll('[data-modal-audio]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.modalAudio;
        if (nextLang && nextLang !== activeStreamLang) {
          activeStreamLang = nextLang;
          loadModalStream(true);
        }
      });
    });

    stopModalVideo();
    if (!stream || !showcase.isAllowedStreamUrl(stream.src)) {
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
    if (autoPlay) {
      const p = modalVideo.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }

  function openModal(lesson, opener) {
    activeLesson = lesson;
    activeStreamLang = showcase.resolveStream(lesson, selectedAudio || lang)?.language || 'en';
    modalOpener = opener || document.activeElement;
    if (!dialog.open) dialog.showModal();
    loadModalStream(true);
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
  $('vlModalRetry').addEventListener('click', () => loadModalStream(true));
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
      activeStreamLang = showcase.resolveStream(activeLesson, lang)?.language || 'en';
      loadModalStream(false);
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
      activeStreamLang = showcase.resolveStream(found, lang)?.language || 'en';
      if (!dialog.open) dialog.showModal();
      loadModalStream(false);
      $('vlModalClose').focus({ preventScroll: true });
    }
  }
})();
