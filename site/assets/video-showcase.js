/* Project Spotlight V1.0 — Samacheer Maths Homepage Video Showcase */
(() => {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (r, s) => r.querySelector(s);

  const COPY = {
    en: {
      eyebrow: 'CINEMATIC VIDEO LESSONS',
      sectionTitle: 'Watch video lessons',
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
      speedLabel: 'Speed',
      fullscreen: 'Fullscreen',
      closePlayer: 'Reset',
      errorTitle: 'Video could not load',
      errorText: 'Check connection and retry, or open the interactive concept.',
      retry: 'Retry',
      watchAction: 'Browse all video lessons',
    },
    ta: {
      eyebrow: 'காட்சி வழி காணொளிப் பாடங்கள்',
      sectionTitle: 'காணொளிப் பாடங்கள்',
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
      speedLabel: 'வேகம்',
      fullscreen: 'முழுத்திரை',
      closePlayer: 'மீட்டமை',
      errorTitle: 'காணொளியை ஏற்ற முடியவில்லை',
      errorText: 'இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயல்க.',
      retry: 'மீண்டும் முயல்க',
      watchAction: 'அனைத்துக் காணொளிப் பாடங்களையும் பார்க்க',
    },
  };

  const svg = (vb, w, b) => `<svg viewBox="${vb}" width="${w}" height="${w}" aria-hidden="true">${b}</svg>`;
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
    const [w, h] = l.aspect === '16:9' ? [800, 450] : [450, 800];
    const speeds = [0.75, 1, 1.25, 1.5].map(v => `<option value="${v}"${v === 1 ? ' selected' : ''}>${v}×</option>`).join('');
    return `<div class="spotlight-stage-col"><div class="spotlight-player-frame" data-aspect="${esc(l.aspect)}" data-spotlight-frame><button type="button" class="spotlight-poster-trigger" data-spotlight-play aria-label="${esc(t.playAria(title, s.durationLabel, s.language === 'ta' ? t.langTa : t.langEn))}"><img class="spotlight-poster-img" src="./${esc(s.poster)}" alt="${esc(title)}" width="${w}" height="${h}" decoding="async" fetchpriority="low"><span class="spotlight-poster-scrim" aria-hidden="true"></span><span class="spotlight-play-medallion" aria-hidden="true">${svg('0 0 24 24', 26, '<polygon points="6,4 20,12 6,20" fill="#FFF"/>')}</span></button><div class="spotlight-video-layer" data-spotlight-video-layer hidden></div><div class="spotlight-error-box" data-spotlight-error role="alert" hidden><strong>${esc(t.errorTitle)}</strong><p>${esc(t.errorText)}</p><div class="spotlight-error-actions"><button type="button" class="spotlight-btn-primary" data-spotlight-retry>${esc(t.retry)}</button><a class="spotlight-btn-secondary" href="${esc(cHref)}">${esc(t.openConcept)}</a></div></div></div><div class="spotlight-player-bar" data-spotlight-bar hidden><label class="spotlight-speed-wrap"><span>${esc(t.speedLabel)}</span><select class="spotlight-speed-select" data-spotlight-speed aria-label="${esc(t.speedLabel)}">${speeds}</select></label><button type="button" class="spotlight-bar-btn" data-spotlight-fullscreen>${esc(t.fullscreen)}</button><button type="button" class="spotlight-bar-btn" data-spotlight-reset>${esc(t.closePlayer)}</button></div></div><div class="spotlight-details"><div><div class="spotlight-meta-row"><span class="spotlight-curriculum-tag">${esc(meta)}</span>${s.durationLabel ? `<span class="spotlight-duration-tag">${esc(s.durationLabel)}</span>` : ''}</div><h3 class="spotlight-concept-title">${esc(title)}</h3><p class="spotlight-concept-desc">${esc(l.summary[lang] || l.summary.en)}</p><div class="spotlight-audio-row"><span class="spotlight-audio-label">${esc(t.audioLabel)}</span>${audio}</div><div class="spotlight-cta-row"><button type="button" class="spotlight-btn-primary" data-spotlight-play-btn><span aria-hidden="true">▶</span><span>${esc(t.playLesson)}</span></button><a class="spotlight-btn-secondary" href="${esc(cHref)}" data-spotlight-concept-link><span>${esc(t.openConcept)}</span><span aria-hidden="true">→</span></a></div></div></div>`;
  }

  function renderHomepageShowcase(o) {
    const cat = getCatalog(), feat = getFeatured(cat);
    if (!feat) return '';
    const lang = o.lang === 'ta' ? 'ta' : 'en', t = COPY[lang];
    return `<section class="home-video-showcase" aria-labelledby="spotlight-heading" data-spotlight-showcase data-active-video="${esc(feat.id)}">
      <h2 id="spotlight-heading" class="spotlight-title">${esc(t.sectionTitle)}</h2>
      <div class="spotlight-stage-card" data-spotlight-stage>${renderStage(feat, lang, lang, o.routeBase || './')}</div>
      ${wrap('spotlight-collection-link', lang, o.isAndroidApp, esc(t.watchAction) + ' <span aria-hidden="true">→</span>')}
    </section>`;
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
        v.addEventListener('error', () => { if (vid !== v) return; stop(); l.hidden = true; if (b) b.hidden = true; if (e) e.hidden = false; });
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
      const t = e.target.closest('[data-spotlight-play],[data-spotlight-play-btn],[data-spotlight-retry],[data-spotlight-reset],[data-spotlight-fullscreen],[data-spotlight-audio]');
      if (!t) return;
      if (t.hasAttribute('data-spotlight-play') || t.hasAttribute('data-spotlight-retry')) return play();
      if (t.hasAttribute('data-spotlight-play-btn')) return !vid ? play() : (vid.paused ? vid.play().catch(() => {}) : vid.focus({ preventScroll: true }));
      if (t.hasAttribute('data-spotlight-reset')) return rerender(false);
      if (t.hasAttribute('data-spotlight-fullscreen')) return requestVideoFullscreen(vid);
      if (t.dataset.spotlightAudio && t.dataset.spotlightAudio !== aLang) { const was = Boolean(vid); aLang = t.dataset.spotlightAudio; return rerender(was); }
    });

    sc.addEventListener('change', e => {
      if (e.target.matches('[data-spotlight-speed]') && vid) vid.playbackRate = Number(e.target.value) || 1;
    });

    sc.__selectAndPlay = id => {
      const next = getCatalog().videos.find(v => v.id === id);
      if (!next) return;
      cur = next; aLang = resolveStream(cur, lang)?.language || 'en'; rerender(true);
    };

    sc.addEventListener('click', e => {
      if (!e.target.closest('[data-open-video-library]')) return;
      if (window.TriggleOpenAndroidVideoLibrary) return window.TriggleOpenAndroidVideoLibrary(lang);
      const s = document.createElement('script');
      s.src = './video-lessons/android-dialog.js?v=spotlight-1';
      s.onload = () => window.TriggleOpenAndroidVideoLibrary?.(lang);
      document.head.append(s);
    });
  }

  window.TriggleVideoShowcase = Object.freeze({
    COPY, getCatalog, getConfig, isAllowedStreamUrl, resolveStream, getFeatured,
    conceptHref, renderHomepageShowcase,
    attachHomepageShowcase, requestVideoFullscreen,
  });
})();
