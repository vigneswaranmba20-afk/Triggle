/* Project Spotlight — homepage video showcase & Watch Video Lessons entry. */
(() => {
  'use strict';

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => { const n = Math.round(Number(s) || 0); return n > 0 ? (n / 60 | 0) + ':' + String(n % 60).padStart(2, '0') : ''; };
  const T = {
    en: ['CONCEPT VIDEOS', 'Mathematics in Motion', "Don't just memorize mathematics. See how it works.", 'Watch Video Lessons', 'lessons', 'FEATURED', 'Play lesson', 'Playing', 'Tap to watch', 'Open concept', 'All videos', 'Class', 'Ch', 'EN & தமிழ்', 'English & Tamil audio', 'English', 'English audio', 'தமிழ்', 'Tamil audio', 'Audio:', 'Speed', 'Fullscreen', 'Close', 'Retry', 'Video unavailable', 'Check connection and retry. Written lessons work offline.', 'Explore all', 'Grade, chapter & language'],
    ta: ['காட்சிப் பாடங்கள்', 'இயக்கத்தில் கணிதம்', 'கணிதத்தை மனப்பாடம் செய்ய வேண்டாம். அது எவ்வாறு இயங்குகிறது என்பதைப் பாருங்கள்.', 'காணொளிப் பாடங்களைப் பார்க்க', 'பாடங்கள்', 'சிறப்புப் பாடம்', 'பாடத்தை இயக்கு', 'இயங்குகிறது', 'காணத் தட்டவும்', 'கருத்துப் பாடம்', 'அனைத்து காணொளிகள்', 'வகுப்பு', 'இயல்', 'EN & தமிழ்', 'ஆங்கிலம் & தமிழ் குரல்', 'ஆங்கிலக் குரல்', 'ஆங்கிலக் குரல் விளக்கம்', 'தமிழ்', 'தமிழ் குரல் விளக்கம்', 'குரல்:', 'வேகம்', 'முழுத்திரை', 'மூடு', 'மீண்டும்', 'காணொளி கிடைக்கவில்லை', 'இணையத்தைச் சரிபார்த்து முயலுங்கள். எழுத்துப் பாடம் இணையமின்றி இயங்கும்.', 'அனைத்தையும் காண்க', 'வகுப்பு, இயல் & மொழி'],
  };
  const CYL = '<svg class="sp-motif-svg" viewBox="0 0 320 168" aria-hidden="true"><path d="M0 42h320M0 84h320M0 126h320M80 0v168M160 0v168M240 0v168" stroke="#FFF" stroke-opacity=".06"/><path d="M48 46v74a34 11 0 0 0 68 0V46z" fill="#166353" fill-opacity=".38" stroke="#6BD4BC" stroke-width="2"/><ellipse cx="82" cy="46" rx="34" ry="11" fill="#1E3C37" stroke="#E0BE84" stroke-width="2"/><ellipse cx="82" cy="120" rx="34" ry="11" fill="none" stroke="#6BD4BC" stroke-dasharray="4 4"/><path d="M128 84c14-12 28-12 42 0m-7-6 8 6-9 3" fill="none" stroke="#E0BE84" stroke-width="2"/><rect x="184" y="48" width="104" height="72" rx="4" fill="#6E2933" fill-opacity=".38" stroke="#E0BE84" stroke-width="2"/><text x="236" y="90" text-anchor="middle" fill="#FFF" font-size="16">2πrh</text><text x="236" y="40" text-anchor="middle" fill="#E0BE84" font-size="12">2πr</text><text x="296" y="88" fill="#D7D4CC" font-size="12">h</text></svg>';
  const LIB = ' data-open-video-library aria-haspopup="dialog" aria-controls="spotlightLibraryDialog"';
  const B = (c, a, h) => '<button type="button" class="' + c + '"' + a + '>' + h + '</button>';
  const S = (c, h) => '<span class="' + c + '">' + h + '</span>';
  const okUrl = u => typeof u === 'string' && /^(?:https:\/\/pub-ed71b86e97a64b428086e292b26fb7a2\.r2\.dev\/|http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/|\.?\/).+\.mp4$/i.test(u);
  const getData = () => (typeof window !== 'undefined' && window.TRIGGLE_VIDEO_SPOTLIGHT?.featured) ? window.TRIGGLE_VIDEO_SPOTLIGHT : null;
  const trackOf = (l, p) => {
    const k = l?.tracks?.[p] && okUrl(l.tracks[p].src) ? p : (l?.tracks?.en ? 'en' : Object.keys(l?.tracks || {})[0]);
    return k && okUrl(l.tracks[k]?.src) ? { lang: k, ...l.tracks[k] } : null;
  };
  const badge = (ls, t) => ls.includes('en') && ls.includes('ta') ? [t[13], t[14], 1] : ls.includes('ta') ? [t[17], t[18], 0] : [t[15], t[16], 0];
  const hrefOf = (l, lang, fn) => typeof fn === 'function'
    ? fn({ class: l.grade, chapter: l.chapterId, section: 'concepts', concept: l.stageIndex })
    : (typeof location === 'undefined' || location.pathname.endsWith('/index.html') ? './index.html' : './') + '?class=' + l.grade + '&chapter=' + encodeURIComponent(l.chapterId) + '&section=concepts&concept=' + l.stageIndex + (lang === 'ta' ? '&lang=ta' : '');

  function renderWatchCta(lang) {
    const d = getData();
    if (!d) return '';
    const t = T[lang === 'ta' ? 'ta' : 'en'];
    return B('sp-watch-cta', LIB,
      '<span class="sp-orbit-wrap" aria-hidden="true"><svg class="sp-orbit-svg" viewBox="0 0 44 44" width="38" height="38"><circle cx="22" cy="22" r="19" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2"/><g class="sp-orbit-spin"><ellipse cx="22" cy="22" rx="18" ry="8.5" transform="rotate(-26 22 22)" fill="none" stroke="#E0BE84" stroke-width="1.35"/><circle cx="38" cy="14" r="2.6" fill="#E0BE84"/></g><circle cx="22" cy="22" r="11.5" fill="#6E2933"/><polygon points="19.5,16.8 28.2,22 19.5,27.2" fill="#FFF"/></svg></span>' +
      S('sp-watch-cta-copy', S('sp-watch-cta-title', esc(t[3])) + S('sp-watch-cta-meta', d.totalLessons + ' ' + esc(t[4]) + ' · EN &amp; தமிழ்')) +
      '<span class="sp-watch-cta-arrow" aria-hidden="true">→</span>');
  }

  function renderInner(d, a, tLang, lang, fn, motif) {
    const t = T[lang], tr = trackOf(a, tLang) || trackOf(a, 'en'), dur = fmt(tr?.durationSeconds);
    const [bs, bf, bi] = badge(a.languages, t), title = a.title[lang] || a.title.en, sum = a.summary[lang] || a.summary.en;
    const ch = t[11] + ' ' + a.grade + ' · ' + t[12] + ' ' + a.chapterNumber + ' · ' + (a.chapterTitle[lang] || a.chapterTitle.en), href = hrefOf(a, lang, fn);
    const langUi = a.languages.length > 1
      ? '<div class="sp-lang-toggle" role="group" aria-label="' + esc(t[19]) + '">' + S('sp-lang-toggle-label', esc(t[19])) +
        a.languages.map(c => B('sp-track-btn' + (tr?.lang === c ? ' is-active' : ''), ' data-spotlight-track="' + c + '" aria-pressed="' + (tr?.lang === c) + '"', (c === 'ta' ? 'தமிழ்' : 'English') + ' · ' + fmt(a.tracks[c]?.durationSeconds))).join('') + '</div>'
      : '<p class="sp-audio-note">' + esc(bf) + (dur ? ' · ' + dur : '') + '</p>';

    return '<div class="sp-showcase-card" data-active-video="' + esc(a.id) + '" data-active-track="' + esc(tr?.lang || 'en') + '">' +
      '<div class="sp-stage" data-aspect="' + esc(a.aspect) + '">' +
        B('sp-poster-btn', ' data-spotlight-play aria-label="' + esc(t[6] + ': ' + title) + '"',
          '<span class="sp-poster-canvas" aria-hidden="true">' + (motif || CYL) + '</span>' +
          S('sp-poster-top', S('sp-pill sp-pill-grade', esc(t[11] + ' ' + a.grade + ' · ' + t[12] + ' ' + a.chapterNumber)) + S('sp-pill' + (bi ? ' sp-pill-bilingual' : ''), esc(bs))) +
          '<span class="sp-play-orb" aria-hidden="true"><span class="sp-play-pulse"></span><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><polygon points="8,5 20,12 8,19"/></svg></span>' +
          S('sp-poster-bottom', S('sp-poster-hint', esc(t[8])) + (dur ? S('sp-duration-pill', esc(dur)) : ''))) +
        '<div class="sp-player-shell" data-spotlight-player hidden></div></div>' +
      '<div class="sp-info">' + S('sp-featured-tag', esc(t[5])) + '<p class="sp-chapter-line">' + esc(ch) + '</p><h3 class="sp-lesson-title">' + esc(title) + '</h3><p class="sp-lesson-summary">' + esc(sum) + '</p>' + langUi +
        '<div class="sp-info-actions">' + B('sp-btn-primary', ' data-spotlight-play-cta', '<span aria-hidden="true">▶</span> <span>' + esc(t[6]) + '</span>') + '<a class="sp-btn-secondary" href="' + esc(href) + '" data-spotlight-concept="' + esc(a.id) + '">' + esc(t[9]) + '</a></div></div></div>' +
      '<div class="sp-picks" role="list" aria-label="' + esc(t[1]) + '">' +
        d.picks.map(p => {
          const cur = p.id === a.id, [ps, , pbi] = badge(p.languages, t);
          return B('sp-pick-card' + (cur ? ' is-current' : ''), ' role="listitem" data-spotlight-select="' + esc(p.id) + '" aria-pressed="' + cur + '"',
            S('sp-pick-top', '<span>' + esc(t[11] + ' ' + p.grade + ' · ' + t[12] + ' ' + p.chapterNumber) + '</span>' + S('sp-pick-dur', esc(fmt(p.durationSeconds)))) +
            '<strong>' + esc(p.title[lang] || p.title.en) + '</strong>' + S('sp-pick-lang' + (pbi ? ' is-bilingual' : ''), esc(ps)));
        }).join('') +
        B('sp-pick-card sp-pick-more', ' role="listitem"' + LIB, S('sp-pick-more-count', d.totalLessons + ' ' + esc(t[4])) + '<strong>' + esc(t[26]) + ' →</strong>' + S('sp-pick-lang', esc(t[27]))) + '</div>';
  }

  function renderHomeSpotlight(lang, routeHref) {
    const d = getData();
    if (!d) return '';
    const ui = lang === 'ta' ? 'ta' : 'en', t = T[ui];
    return '<div class="home-video-showcase" role="region" aria-labelledby="spotlight-heading" data-video-showcase><div class="sp-section-head"><div class="sp-section-copy"><p class="sp-eyebrow">' + esc(t[0]) + '</p><h2 id="spotlight-heading">' + esc(t[1]) + '</h2><p class="sp-lead">' + esc(t[2]) + '</p></div>' +
      B('sp-head-library-btn', LIB, '<span>' + esc(t[10]) + '</span>' + S('sp-count-pill', d.totalLessons) + '<span aria-hidden="true">→</span>') +
      '</div><div data-spotlight-body>' + renderInner(d, d.featured, ui, ui, routeHref, CYL) + '</div></div>';
  }

  let libP = null;
  const loadLib = () => window.TriggleVideoLibrary?.open ? Promise.resolve(window.TriggleVideoLibrary) : (libP || (libP = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = './assets/video-library.js?v=spotlight-1';
    s.onload = () => window.TriggleVideoLibrary?.open ? res(window.TriggleVideoLibrary) : rej();
    s.onerror = rej;
    document.head.append(s);
  }).catch(() => { libP = null; throw 0; })));

  const openLibrary = opts => loadLib().then(lib => lib.open(opts)).catch(() => {
    const el = document.querySelector('[data-spotlight-play]');
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus({ preventScroll: true }); }
  });

  function wire(root, { lang, routeHref }) {
    const d = getData();
    if (!root || !d) return;
    const ui = lang === 'ta' ? 'ta' : 'en', t = T[ui], body = root.querySelector('[data-spotlight-body]');
    let active = d.featured, tLang = ui, motif = CYL;
    const bindLib = s => s.querySelectorAll('[data-open-video-library]').forEach(b => {
      if (!b.dataset.spW) { b.dataset.spW = '1'; b.addEventListener('click', () => openLibrary({ lang: ui, routeHref, trigger: b })); }
    });
    bindLib(root);
    if (!body) return;

    function bindBody() {
      const stage = body.querySelector('.sp-stage'), poster = body.querySelector('[data-spotlight-play]');
      const cta = body.querySelector('[data-spotlight-play-cta]'), shell = body.querySelector('[data-spotlight-player]');
      const stop = () => {
        const v = shell?.querySelector('video');
        if (v) { try { v.pause(); } catch {} v.removeAttribute('src'); v.load(); }
        if (shell) { shell.hidden = true; shell.replaceChildren(); }
        if (poster) poster.hidden = false;
        stage?.classList.remove('is-playing');
        const sp = cta?.querySelectorAll('span')[1];
        if (sp) sp.textContent = t[6];
        cta?.classList.remove('is-playing');
      };
      const start = () => {
        const tr = trackOf(active, tLang) || trackOf(active, 'en'), title = active.title[ui] || active.title.en, href = hrefOf(active, ui, routeHref);
        if (!shell) return;
        if (poster) poster.hidden = true;
        shell.hidden = false;
        stage?.classList.add('is-playing');
        shell.innerHTML = '<div class="sp-video-frame" data-aspect="' + esc(active.aspect) + '"><video class="sp-video" controls playsinline preload="none" aria-label="' + esc(title) + '"></video></div>' +
          '<div class="sp-player-bar"><label class="sp-speed-wrap"><span>' + esc(t[20]) + '</span><select class="sp-speed" data-spotlight-speed aria-label="' + esc(t[20]) + '">' + [0.75, 1, 1.25, 1.5, 2].map(x => '<option value="' + x + '"' + (x === 1 ? ' selected' : '') + '>' + x + '×</option>').join('') + '</select></label>' +
          B('sp-bar-btn', ' data-spotlight-fullscreen', esc(t[21])) + B('sp-bar-btn sp-bar-close', ' data-spotlight-stop', '✕ ' + esc(t[22])) + '</div>' +
          '<div class="sp-video-error" data-spotlight-error role="alert" hidden><strong>' + esc(t[24]) + '</strong><p>' + esc(t[25]) + '</p><div class="sp-error-actions">' + B('sp-retry-btn', ' data-spotlight-retry', esc(t[23])) + '<a class="sp-concept-link" href="' + esc(href) + '">' + esc(t[9]) + ' →</a></div></div>';
        const v = shell.querySelector('video'), err = shell.querySelector('[data-spotlight-error]');
        const play = () => { err.hidden = true; if (!tr?.src) { err.hidden = false; return; } v.src = tr.src; v.playbackRate = Number(shell.querySelector('[data-spotlight-speed]')?.value) || 1; v.play().catch(() => {}); };
        v.addEventListener('error', () => { if (v.getAttribute('src')) err.hidden = false; });
        shell.querySelector('[data-spotlight-stop]')?.addEventListener('click', () => { stop(); poster?.focus({ preventScroll: true }); });
        shell.querySelector('[data-spotlight-retry]')?.addEventListener('click', play);
        shell.querySelector('[data-spotlight-speed]')?.addEventListener('change', e => { v.playbackRate = Number(e.target.value) || 1; });
        shell.querySelector('[data-spotlight-fullscreen]')?.addEventListener('click', () => { if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); });
        const sp = cta?.querySelectorAll('span')[1];
        if (sp) sp.textContent = t[7];
        cta?.classList.add('is-playing');
        play();
        v.focus({ preventScroll: true });
      };

      poster?.addEventListener('click', start);
      cta?.addEventListener('click', start);
      body.querySelectorAll('[data-spotlight-track]').forEach(b => b.addEventListener('click', () => {
        const playing = shell && !shell.hidden;
        stop(); tLang = b.dataset.spotlightTrack;
        body.innerHTML = renderInner(d, active, tLang, ui, routeHref, motif);
        bindBody();
        if (playing) body.querySelector('[data-spotlight-play]')?.click();
      }));
      body.querySelectorAll('[data-spotlight-select]').forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.spotlightSelect;
        if (id === active.id) return;
        stop();
        if (id === d.featured.id) { active = d.featured; tLang = ui; motif = CYL; body.innerHTML = renderInner(d, active, tLang, ui, routeHref, motif); bindBody(); return; }
        loadLib().then(lib => lib.getLesson(id)).then(res => {
          if (!res?.lesson) return;
          active = res.lesson; tLang = ui; motif = res.motifHtml || CYL;
          body.innerHTML = renderInner(d, active, tLang, ui, routeHref, motif);
          bindBody();
        }).catch(() => {});
      }));
      bindLib(body);
    }

    bindBody();
  }

  window.TriggleVideoShowcase = Object.freeze({ renderWatchCta, renderHomeSpotlight, wire, openLibrary, getSpotlight: getData });
})();
