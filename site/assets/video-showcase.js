/* Project Spotlight V1.0 — Samacheer Maths Homepage Video Showcase */
(() => {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (r, s) => r.querySelector(s);

  const COPY = {
    en: {
      heroSubtitle: 'Free Class 9 & 10 Samacheer Kalvi maths — solutions, interactive concepts & video lessons in English & Tamil.',
      heroVideoCta: 'Watch Video Lessons',
      heroTrust: 'Free · No sign-in · English & Tamil',
      eyebrow: 'CINEMATIC VIDEO LESSONS',
      sectionTitle: 'Mathematics in Motion',
      sectionLead: 'Don’t just memorize mathematics. See how it works.',
      countPill: (c, s) => `${c} concepts · ${s} videos`,
      classLabel: g => `Class ${g}`,
      chapterLabel: n => `Ch ${n}`,
      audioLabel: 'Narration:',
      langEn: 'English',
      langTa: 'தமிழ்',
      bilingualBadge: 'English & தமிழ்',
      englishOnlyBadge: 'English audio',
      englishOnlyNote: 'English narration',
      playLesson: 'Play lesson',
      playingNow: 'Playing',
      playAria: (t, d, a) => `Play ${t}${d ? ', ' + d : ''}, ${a}`,
      openConcept: 'Open concept',
      moreFeatured: 'More featured lessons',
      speedLabel: 'Speed',
      fullscreen: 'Fullscreen',
      closePlayer: 'Reset',
      errorTitle: 'Video could not load',
      errorText: 'Check connection and retry, or open the interactive concept.',
      retry: 'Retry',
      watchTitle: 'Watch Video Lessons',
      watchSub: (c, s) => `${c} animated concepts for Classes 9 & 10 · ${s} videos`,
      watchAction: 'Browse library',
      pathwaysTitle: 'Everything you need to understand maths',
      pathways: [
        ['solutions', 'Textbook Solutions', 'Step-by-step Samacheer Kalvi worked solutions.'],
        ['concepts', 'Interactive Concepts', 'Visual models showing why every formula works.'],
        ['videos', 'Video Lessons', 'Short narrated animations for mobile screens.'],
        ['bilingual', 'English & Tamil', 'Switch anytime — free, ad-free, no login.'],
      ],
      examTitle: 'Examination preparation',
    },
    ta: {
      heroSubtitle: '9 & 10 ஆம் வகுப்பு இலவச சமச்சீர் கணிதம் — தீர்வுகள், செயல்வழிக் கருத்துகள் மற்றும் காணொளிகள்.',
      heroVideoCta: 'காணொளிப் பாடங்களைப் பாருங்கள்',
      heroTrust: 'இலவசம் · கணக்கு தேவையில்லை · தமிழ் & ஆங்கிலம்',
      eyebrow: 'காட்சி வழி காணொளிப் பாடங்கள்',
      sectionTitle: 'இயக்கத்தில் கணிதம்',
      sectionLead: 'கணிதத்தை மனப்பாடம் செய்யாதீர்கள். அது எப்படி இயங்குகிறது என்பதைப் பாருங்கள்.',
      countPill: (c, s) => `${c} கருத்துகள் · ${s} காணொளிகள்`,
      classLabel: g => `வகுப்பு ${g}`,
      chapterLabel: n => `இயல் ${n}`,
      audioLabel: 'குரல்:',
      langEn: 'English',
      langTa: 'தமிழ்',
      bilingualBadge: 'தமிழ் & English',
      englishOnlyBadge: 'ஆங்கிலக் குரல்',
      englishOnlyNote: 'ஆங்கிலக் குரல் மட்டும்',
      playLesson: 'இயக்கவும்',
      playingNow: 'இயங்குகிறது',
      playAria: (t, d, a) => `காணொளி: ${t}${d ? ', ' + d : ''}, ${a}`,
      openConcept: 'செயல்வழிக் கருத்து',
      moreFeatured: 'மேலும் சிறப்பு காணொளிகள்',
      speedLabel: 'வேகம்',
      fullscreen: 'முழுத்திரை',
      closePlayer: 'மீட்டமை',
      errorTitle: 'காணொளியை ஏற்ற முடியவில்லை',
      errorText: 'இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயல்க.',
      retry: 'மீண்டும் முயல்க',
      watchTitle: 'காணொளிப் பாடங்களைப் பாருங்கள்',
      watchSub: (c, s) => `9 & 10 ஆம் வகுப்பு ${c} கருத்துப் பாடங்கள் · ${s} காணொளிகள்`,
      watchAction: 'நூலகம்',
      pathwaysTitle: 'கணிதத்தை ஆழமாகப் புரிந்துகொள்ள அனைத்தும்',
      pathways: [
        ['solutions', 'பாடநூல் தீர்வுகள்', 'சமச்சீர் கல்வி பயிற்சிகளுக்கான படிப்படியான தீர்வுகள்.'],
        ['concepts', 'செயல்வழிக் கருத்துகள்', 'சூத்திரங்கள் ஏன் வேலை செய்கின்றன என்பதை அறிக.'],
        ['videos', 'காணொளிப் பாடங்கள்', 'கைப்பேசியில் பார்க்கக்கூடிய காட்சி விளக்கங்கள்.'],
        ['bilingual', 'தமிழ் & ஆங்கிலம்', 'எப்போதும் மொழி மாற்றலாம் — முற்றிலும் இலவசம்.'],
      ],
      examTitle: 'தேர்வுத் தயாரிப்பு',
    },
  };

  const svg = (vb, w, b) => `<svg viewBox="${vb}" width="${w}" height="${w}" aria-hidden="true">${b}</svg>`;
  const orbitalPlaySvg = sz => svg('0 0 60 60', sz, '<g class="spotlight-orbit-ring"><ellipse cx="30" cy="30" rx="25" ry="12" fill="none" stroke="#B79253" stroke-width="1.35" transform="rotate(-26 30 30)"/><circle cx="52" cy="19" r="2.7" fill="#B79253"/></g><g class="spotlight-orbit-ring-inner"><ellipse cx="30" cy="30" rx="22" ry="10.5" fill="none" stroke="#FFF" opacity=".4" transform="rotate(34 30 30)"/><circle cx="12" cy="40" r="2" fill="#FFF" opacity=".85"/></g><circle cx="30" cy="30" r="14" fill="#6E2933" stroke="#FFF" stroke-width="1.4"/><polygon points="27,23.5 38,30 27,36.5" fill="#FFF"/>');
  const heroBadgeSvg = () => svg('0 0 40 40', 34, '<g class="spotlight-orbit-ring"><circle cx="20" cy="20" r="16" fill="none" stroke="#B79253" stroke-width="1.2" stroke-dasharray="5 4"/><circle cx="36" cy="20" r="2.2" fill="#B79253"/></g><polygon points="16.5,14 27,20 16.5,26" fill="#FFF"/>');

  const getCatalog = () => (typeof window !== 'undefined' && window.TRIGGLE_VIDEO_CATALOG?.videos) ? window.TRIGGLE_VIDEO_CATALOG : { videos: [], stats: { conceptCount: 0, streamCount: 0, englishCount: 0, tamilCount: 0, bilingualCount: 0 } };
  const getConfig = () => (typeof window !== 'undefined' && window.TRIGGLE_VIDEO_SHOWCASE_CONFIG) || {};

  function isAllowedStreamUrl(src) {
    try {
      const u = new URL(src, typeof document !== 'undefined' ? document.baseURI : 'https://samacheermaths.in/site/');
      const lb = typeof location !== 'undefined' && u.origin === location.origin && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
      return Boolean(src) && (u.protocol === 'https:' || (lb && u.protocol === 'http:')) && /\.mp4$/i.test(u.pathname) && (lb || u.hostname === getConfig().allowedMediaHost);
    } catch { return false; }
  }

  const resolveStream = (l, p) => l?.streams?.[p === 'ta' ? 'ta' : 'en'] || l?.streams?.en || l?.streams?.ta || null;
  const getFeatured = c => c.videos.find(v => v.id === getConfig().featuredId) || c.videos[0] || null;
  const getHighlights = c => {
    const m = new Map(c.videos.map(v => [v.id, v]));
    const p = (getConfig().highlightIds || []).map(id => m.get(id)).filter(Boolean);
    return p.length ? p : c.videos.slice(0, 1);
  };
  const chTitle = (l, lang) => {
    if (l.chapterTitle) return l.chapterTitle[lang] || l.chapterTitle.en || '';
    const g = typeof window !== 'undefined' && window.TRIGGLE_CURRICULUM?.grades?.find(x => x.grade === l.grade);
    const ch = g?.chapters?.find(x => x.id === l.chapterId);
    return ch ? (ch.title[lang] || ch.title.en || '') : '';
  };
  const conceptHref = (v, lang, base = './') => `${base}?class=${v.grade}&chapter=${encodeURIComponent(v.chapterId)}&section=concepts&concept=${v.conceptIndex}${lang === 'ta' ? '&lang=ta' : ''}`;
  const wrap = (cls, lang, a, inner) => a
    ? `<button type="button" class="${cls}" data-open-video-library>${inner}</button>`
    : `<a class="${cls}" href="./video-lessons/${lang === 'ta' ? '?lang=ta' : ''}" data-video-library-link>${inner}</a>`;

  function renderHeroExtension(o) {
    const lang = o.lang === 'ta' ? 'ta' : 'en', t = COPY[lang];
    return getCatalog().videos.length
      ? `<div class="home-hero-actions">${wrap('home-hero-video-cta', lang, o.isAndroidApp, `<span class="home-hero-cta-badge" aria-hidden="true">${heroBadgeSvg()}</span><span>${esc(t.heroVideoCta)}</span><span class="home-hero-cta-arrow" aria-hidden="true">→</span>`)}<p class="home-hero-trust">${esc(t.heroTrust)}</p></div>`
      : '';
  }

  function renderStage(l, sLang, lang, base) {
    const t = COPY[lang], s = resolveStream(l, sLang);
    if (!s) return '';
    const bi = l.languages.length > 1;
    const title = s.language === 'ta' && s.title ? s.title : (l.title[lang] || l.title.en);
    const ct = chTitle(l, lang);
    const meta = `${t.classLabel(l.grade)} · ${t.chapterLabel(l.chapterNumber)}${ct ? ' · ' + ct : ''}`;
    const cHref = conceptHref(l, lang, base);
    const audio = bi
      ? `<div class="spotlight-audio-pills" role="group" aria-label="${esc(t.audioLabel)}">${l.languages.map(c => `<button type="button" class="spotlight-audio-btn${c === s.language ? ' is-active' : ''}" data-spotlight-audio="${c}" aria-pressed="${c === s.language}">${esc((c === 'ta' ? t.langTa : t.langEn) + (l.streams[c].durationLabel ? ' · ' + l.streams[c].durationLabel : ''))}</button>`).join('')}</div>`
      : `<span class="spotlight-audio-only">${esc(t.englishOnlyNote)}</span>`;
    const picks = getHighlights(getCatalog());
    const reel = picks.length > 1 ? `<div class="spotlight-reel"><p class="spotlight-reel-label">${esc(t.moreFeatured)}</p><div class="spotlight-reel-list" role="list">${picks.map(i => {
      const is = resolveStream(i, lang), sel = i.id === l.id;
      return `<button type="button" class="spotlight-reel-item${sel ? ' is-selected' : ''}" data-spotlight-pick="${esc(i.id)}" aria-pressed="${sel}"><span class="spotlight-reel-name">${esc(i.title[lang] || i.title.en)}</span><span class="spotlight-reel-meta">${esc(`${t.classLabel(i.grade)} · ${is?.durationLabel || ''} · ${i.languages.length > 1 ? t.bilingualBadge : t.englishOnlyBadge}`)}</span></button>`;
    }).join('')}</div></div>` : '';
    const [w, h] = l.aspect === '16:9' ? [800, 450] : [450, 800];
    const speeds = [0.75, 1, 1.25, 1.5].map(v => `<option value="${v}"${v === 1 ? ' selected' : ''}>${v}×</option>`).join('');
    return `<div class="spotlight-stage-col"><div class="spotlight-player-frame" data-aspect="${esc(l.aspect)}" data-spotlight-frame><button type="button" class="spotlight-poster-trigger" data-spotlight-play aria-label="${esc(t.playAria(title, s.durationLabel, s.language === 'ta' ? t.langTa : t.langEn))}"><img class="spotlight-poster-img" src="./${esc(s.poster)}" alt="${esc(title)}" width="${w}" height="${h}" decoding="async" fetchpriority="low"><span class="spotlight-poster-scrim" aria-hidden="true"></span><span class="spotlight-play-medallion" aria-hidden="true">${svg('0 0 24 24', 26, '<polygon points="6,4 20,12 6,20" fill="#FFF"/>')}</span><span class="spotlight-poster-meta" aria-hidden="true"><span class="spotlight-stage-pill${bi ? ' is-bilingual' : ''}">${esc(bi ? t.bilingualBadge : t.englishOnlyBadge)}</span>${s.durationLabel ? `<span class="spotlight-stage-pill">${esc(s.durationLabel)}</span>` : ''}</span></button><div class="spotlight-video-layer" data-spotlight-video-layer hidden></div><div class="spotlight-error-box" data-spotlight-error role="alert" hidden><strong>${esc(t.errorTitle)}</strong><p>${esc(t.errorText)}</p><div class="spotlight-error-actions"><button type="button" class="spotlight-btn-primary" data-spotlight-retry>${esc(t.retry)}</button><a class="spotlight-btn-secondary" href="${esc(cHref)}">${esc(t.openConcept)}</a></div></div></div><div class="spotlight-player-bar" data-spotlight-bar hidden><label class="spotlight-speed-wrap"><span>${esc(t.speedLabel)}</span><select class="spotlight-speed-select" data-spotlight-speed aria-label="${esc(t.speedLabel)}">${speeds}</select></label><button type="button" class="spotlight-bar-btn" data-spotlight-fullscreen>${esc(t.fullscreen)}</button><button type="button" class="spotlight-bar-btn" data-spotlight-reset>${esc(t.closePlayer)}</button></div></div><div class="spotlight-details"><div><div class="spotlight-meta-row"><span class="spotlight-curriculum-tag">${esc(meta)}</span>${s.durationLabel ? `<span class="spotlight-duration-tag">${esc(s.durationLabel)}</span>` : ''}</div><h3 class="spotlight-concept-title">${esc(title)}</h3><p class="spotlight-concept-desc">${esc(l.summary[lang] || l.summary.en)}</p><div class="spotlight-audio-row"><span class="spotlight-audio-label">${esc(t.audioLabel)}</span>${audio}</div><div class="spotlight-cta-row"><button type="button" class="spotlight-btn-primary" data-spotlight-play-btn><span aria-hidden="true">▶</span><span>${esc(t.playLesson)}</span></button><a class="spotlight-btn-secondary" href="${esc(cHref)}" data-spotlight-concept-link><span>${esc(t.openConcept)}</span><span aria-hidden="true">→</span></a></div></div>${reel}</div>`;
  }

  function renderHomepageShowcase(o) {
    const cat = getCatalog(), feat = getFeatured(cat);
    if (!feat) return '';
    const lang = o.lang === 'ta' ? 'ta' : 'en', t = COPY[lang], { conceptCount: cc, streamCount: sc } = cat.stats;
    return `<section class="home-video-showcase" id="mathematics-in-motion" aria-labelledby="spotlight-heading" data-spotlight-showcase data-active-video="${esc(feat.id)}"><div class="spotlight-header"><div class="spotlight-header-copy"><p class="spotlight-eyebrow">${esc(t.eyebrow)}</p><h2 id="spotlight-heading" class="spotlight-title">${esc(t.sectionTitle)}</h2><p class="spotlight-lead">${esc(t.sectionLead)}</p></div><span class="spotlight-count-pill">${esc(t.countPill(cc, sc))}</span></div><div class="spotlight-stage-card" data-spotlight-stage>${renderStage(feat, lang, lang, o.routeBase || './')}</div>${wrap('spotlight-library-entry', lang, o.isAndroidApp, `<span class="spotlight-orbital-emblem" aria-hidden="true">${orbitalPlaySvg(50)}</span><span class="spotlight-library-copy"><span class="spotlight-library-title">${esc(t.watchTitle)}</span><span class="spotlight-library-sub">${esc(t.watchSub(cc, sc))}</span></span><span class="spotlight-library-action">${esc(t.watchAction)} <span aria-hidden="true">→</span></span>`)}</section>`;
  }

  function renderPathways(o) {
    const t = COPY[o.lang === 'ta' ? 'ta' : 'en'];
    return `<section class="home-pathways" aria-labelledby="home-pathways-title"><h2 id="home-pathways-title">${esc(t.pathwaysTitle)}</h2><div class="home-pathways-grid">${t.pathways.map(([k, title, desc]) => `<article class="home-pathway-card"><span class="home-pathway-icon" data-icon="${k}" aria-hidden="true"></span><h3>${esc(title)}</h3><p>${esc(desc)}</p></article>`).join('')}</div></section>`;
  }

  function requestVideoFullscreen(el) {
    if (!el) return;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el.webkitEnterFullscreen) try { el.webkitEnterFullscreen(); } catch {}
    else if (el.webkitRequestFullscreen) try { el.webkitRequestFullscreen(); } catch {}
  }

  function attachHomepageShowcase(root, o) {
    const cat = getCatalog(), sc = root && $(root, '[data-spotlight-showcase]');
    if (!sc || !cat.videos.length) return;
    const lang = o.lang === 'ta' ? 'ta' : 'en', base = o.routeBase || './';
    let cur = getFeatured(cat), aLang = resolveStream(cur, lang)?.language || 'en', vid = null;
    const stop = () => { if (!vid) return; try { vid.pause(); vid.removeAttribute('src'); vid.load(); } catch {} vid = null; };

    function play() {
      const st = $(sc, '[data-spotlight-stage]');
      if (!st) return;
      const s = resolveStream(cur, aLang);
      const p = $(st, '[data-spotlight-play]'), l = $(st, '[data-spotlight-video-layer]'), e = $(st, '[data-spotlight-error]'), b = $(st, '[data-spotlight-bar]'), sp = $(st, '[data-spotlight-speed]'), pb = $(st, '[data-spotlight-play-btn]');
      if (!s || !isAllowedStreamUrl(s.src)) { if (e) e.hidden = false; if (p) p.hidden = true; return; }
      stop();
      if (e) e.hidden = true;
      if (p) p.hidden = true;
      if (l) {
        l.hidden = false;
        l.replaceChildren();
        const v = Object.assign(document.createElement('video'), { className: 'spotlight-video-el', controls: true, playsInline: true, preload: 'metadata', poster: './' + s.poster, src: s.src });
        v.setAttribute('aria-label', cur.title[lang] || cur.title.en);
        if (sp) v.playbackRate = Number(sp.value) || 1;
        v.addEventListener('error', () => { stop(); l.hidden = true; if (b) b.hidden = true; if (e) e.hidden = false; });
        l.append(v);
        vid = v;
        v.play?.().catch(() => {});
        v.focus({ preventScroll: true });
      }
      if (b) b.hidden = false;
      if (pb) pb.lastElementChild.textContent = COPY[lang].playingNow;
    }

    function rerender(auto) {
      stop();
      const st = $(sc, '[data-spotlight-stage]');
      if (!st) return;
      sc.dataset.activeVideo = cur.id;
      st.innerHTML = renderStage(cur, aLang, lang, base);
      if (auto) play();
    }

    sc.addEventListener('click', e => {
      const t = e.target.closest('[data-spotlight-play],[data-spotlight-play-btn],[data-spotlight-retry],[data-spotlight-reset],[data-spotlight-fullscreen],[data-spotlight-audio],[data-spotlight-pick]');
      if (!t) return;
      if (t.hasAttribute('data-spotlight-play') || t.hasAttribute('data-spotlight-retry')) return play();
      if (t.hasAttribute('data-spotlight-play-btn')) return !vid ? play() : (vid.paused ? vid.play().catch(() => {}) : vid.focus({ preventScroll: true }));
      if (t.hasAttribute('data-spotlight-reset')) return rerender(false);
      if (t.hasAttribute('data-spotlight-fullscreen')) return requestVideoFullscreen(vid);
      if (t.dataset.spotlightAudio && t.dataset.spotlightAudio !== aLang) { const was = Boolean(vid); aLang = t.dataset.spotlightAudio; return rerender(was); }
      if (t.dataset.spotlightPick) {
        const next = getCatalog().videos.find(v => v.id === t.dataset.spotlightPick);
        if (next && next.id !== cur.id) { cur = next; aLang = resolveStream(cur, lang)?.language || 'en'; rerender(false); }
      }
    });

    sc.addEventListener('change', e => {
      if (e.target.matches('[data-spotlight-speed]') && vid) vid.playbackRate = Number(e.target.value) || 1;
    });

    sc.__selectAndPlay = id => {
      const next = getCatalog().videos.find(v => v.id === id);
      if (!next) return;
      cur = next; aLang = resolveStream(cur, lang)?.language || 'en'; rerender(true);
    };

    root.addEventListener('click', e => {
      if (!e.target.closest('[data-open-video-library]')) return;
      if (window.TriggleOpenAndroidVideoLibrary) return window.TriggleOpenAndroidVideoLibrary(lang);
      const s = document.createElement('script');
      s.src = './video-lessons/android-dialog.js?v=spotlight-1';
      s.onload = () => window.TriggleOpenAndroidVideoLibrary?.(lang);
      document.head.append(s);
    });
  }

  window.TriggleVideoShowcase = Object.freeze({
    COPY, getCatalog, getConfig, isAllowedStreamUrl, resolveStream, getFeatured, getHighlights,
    orbitalPlaySvg, conceptHref, renderHeroExtension, renderHomepageShowcase, renderPathways,
    attachHomepageShowcase, requestVideoFullscreen,
  });
})();
