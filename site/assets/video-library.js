/* Project Spotlight — lazy-loaded Video Lesson Discovery Library.
   Fetches verified site/data/video-showcase-catalog.json on demand and renders
   grade, chapter, and language filters with an integrated responsive theater player. */
(() => {
  'use strict';

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => {
    const n = Math.round(Number(s) || 0);
    return n > 0 ? Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0') : '';
  };

  const COPY = {
    en: {
      eyebrow: 'CINEMATIC CONCEPT LESSONS',
      libTitle: 'Video Lesson Library',
      libSub: 'Verified animated concept lessons for Grades 9 & 10 — free, ad-free, play directly here.',
      filterAll: 'All',
      filterAllChapters: 'All chapters',
      filterTamil: 'Tamil narration',
      lessons: 'lessons',
      cls: 'Class',
      ch: 'Ch',
      watch: 'Watch now',
      watching: 'Playing',
      openConcept: 'Open concept',
      close: 'Close library',
      closePlayer: 'Close player',
      speed: 'Speed',
      fullscreen: 'Fullscreen',
      audio: 'Audio:',
      biShort: 'EN & தமிழ்',
      biFull: 'English & Tamil narration',
      enShort: 'English',
      enFull: 'English narration',
      taShort: 'தமிழ்',
      taFull: 'Tamil narration',
      retry: 'Retry video',
      errTitle: 'Video could not load',
      errText: 'Check your internet connection and try again. The written concept lesson works offline.',
      noMatch: 'No video lessons match this filter.',
      loading: 'Loading verified video catalog…',
      loadErr: 'Could not load the video catalog. Check your connection and try again.',
    },
    ta: {
      eyebrow: 'காட்சி வழி கருத்துப் பாடங்கள்',
      libTitle: 'காணொளிப் பாட நூலகம்',
      libSub: '9 & 10 ஆம் வகுப்புகளுக்கான சரிபார்க்கப்பட்ட காட்சிப் பாடங்கள் — இலவசம், விளம்பரமில்லை.',
      filterAll: 'அனைத்தும்',
      filterAllChapters: 'அனைத்து இயல்கள்',
      filterTamil: 'தமிழ் குரல்',
      lessons: 'பாடங்கள்',
      cls: 'வகுப்பு',
      ch: 'இயல்',
      watch: 'இப்போது பார்க்க',
      watching: 'இயங்குகிறது',
      openConcept: 'கருத்துப் பாடம்',
      close: 'நூலகத்தை மூடு',
      closePlayer: 'மூடு',
      speed: 'வேகம்',
      fullscreen: 'முழுத்திரை',
      audio: 'குரல்:',
      biShort: 'EN & தமிழ்',
      biFull: 'ஆங்கிலம் மற்றும் தமிழ் குரல்',
      enShort: 'ஆங்கிலக் குரல்',
      enFull: 'ஆங்கிலக் குரல் விளக்கம்',
      taShort: 'தமிழ்',
      taFull: 'தமிழ் குரல் விளக்கம்',
      retry: 'மீண்டும் முயல்க',
      errTitle: 'காணொளியை ஏற்ற முடியவில்லை',
      errText: 'இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும். எழுத்துப் பாடம் இணையமின்றி இயங்கும்.',
      noMatch: 'இந்த வடிகட்டிக்குப் பொருந்தும் காணொளிகள் இல்லை.',
      loading: 'காணொளிப் பட்டியல் ஏற்றப்படுகிறது…',
      loadErr: 'காணொளிப் பட்டியலை ஏற்ற முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.',
    },
  };

  const MOTIFS = {
    cylinder: '<g fill="none" stroke-linecap="round"><path d="M46 46v74a34 11 0 0 0 68 0V46z" fill="#166353" fill-opacity=".36" stroke="#6BD4BC" stroke-width="2"/><ellipse cx="80" cy="46" rx="34" ry="11" fill="#1E3C37" stroke="#E0BE84" stroke-width="2"/><ellipse cx="80" cy="120" rx="34" ry="11" stroke="#6BD4BC" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M126 84c14-12 28-12 42 0m-7-6 8 6-9 3" stroke="#E0BE84" stroke-width="2"/><rect x="182" y="48" width="106" height="72" rx="4" fill="#6E2933" fill-opacity=".36" stroke="#E0BE84" stroke-width="2"/><text x="235" y="90" text-anchor="middle" fill="#FFF" font-family="Georgia,serif" font-size="16">2πrh</text><text x="235" y="40" text-anchor="middle" fill="#E0BE84" font-family="Georgia,serif" font-size="12">2πr</text><text x="296" y="88" fill="#D7D4CC" font-family="Georgia,serif" font-style="italic" font-size="12">h</text></g>',
    gp: '<g font-family="system-ui,sans-serif" text-anchor="middle"><rect x="108" y="34" width="38" height="90" rx="6" fill="#166353" fill-opacity=".32" stroke="#6BD4BC" stroke-width="1.5"/><rect x="154" y="34" width="38" height="90" rx="6" fill="#166353" fill-opacity=".32" stroke="#6BD4BC" stroke-width="1.5"/><rect x="200" y="34" width="38" height="90" rx="6" fill="#166353" fill-opacity=".32" stroke="#6BD4BC" stroke-width="1.5"/><text x="48" y="66" fill="#E0BE84" font-size="15" font-weight="700">2S</text><text x="48" y="106" fill="#FFF" font-size="15" font-weight="700">S</text><text x="82" y="106" fill="#FFF" font-size="16">1</text><text x="127" y="66" fill="#A9EBD9" font-size="16" font-weight="700">2</text><text x="173" y="66" fill="#A9EBD9" font-size="16" font-weight="700">4</text><text x="219" y="66" fill="#A9EBD9" font-size="16" font-weight="700">8</text><text x="266" y="66" fill="#E0BE84" font-size="16" font-weight="700">16</text><text x="127" y="106" fill="#A9EBD9" font-size="16" font-weight="700">2</text><text x="173" y="106" fill="#A9EBD9" font-size="16" font-weight="700">4</text><text x="219" y="106" fill="#A9EBD9" font-size="16" font-weight="700">8</text></g>',
    ap: '<g font-family="system-ui,sans-serif" text-anchor="middle"><path d="M56 72C56 26 264 26 264 72" fill="none" stroke="#E0BE84" stroke-width="2"/><path d="M108 72C108 42 212 42 212 72" fill="none" stroke="#6BD4BC" stroke-width="2"/><rect x="38" y="76" width="36" height="36" rx="8" fill="#232936" stroke="#E0BE84"/><rect x="90" y="76" width="36" height="36" rx="8" fill="#232936" stroke="#6BD4BC"/><rect x="142" y="76" width="36" height="36" rx="8" fill="#6E2933" stroke="#E0BE84"/><rect x="194" y="76" width="36" height="36" rx="8" fill="#232936" stroke="#6BD4BC"/><rect x="246" y="76" width="36" height="36" rx="8" fill="#232936" stroke="#E0BE84"/><text x="56" y="100" fill="#FFF" font-size="15" font-weight="700">2</text><text x="108" y="100" fill="#FFF" font-size="15" font-weight="700">4</text><text x="160" y="100" fill="#FFF" font-size="15" font-weight="700">6</text><text x="212" y="100" fill="#FFF" font-size="15" font-weight="700">8</text><text x="264" y="100" fill="#FFF" font-size="15" font-weight="700">10</text><text x="160" y="142" fill="#E0BE84" font-family="Georgia,serif" font-size="13">2 + 10 = 4 + 8 = 12</text></g>',
    parabola: '<g fill="none"><line x1="42" y1="112" x2="278" y2="112" stroke="#FFF" stroke-opacity=".35" stroke-width="1.5"/><line x1="78" y1="26" x2="78" y2="146" stroke="#FFF" stroke-opacity=".28" stroke-width="1.5"/><path d="M92 34Q174 176 256 34" stroke="#E0BE84" stroke-width="3"/><circle cx="131" cy="112" r="5" fill="#6BD4BC" stroke="#151820" stroke-width="1.5"/><circle cx="217" cy="112" r="5" fill="#6BD4BC" stroke="#151820" stroke-width="1.5"/><text x="174" y="144" text-anchor="middle" fill="#D7D4CC" font-family="Georgia,serif" font-size="13">Δ = b² − 4ac</text></g>',
    thales: '<g fill="none" stroke-linecap="round"><polygon points="160,26 76,136 244,136" fill="#166353" fill-opacity=".16" stroke="#D7D4CC" stroke-width="2"/><line x1="122" y1="76" x2="198" y2="76" stroke="#E0BE84" stroke-width="2.5"/><line x1="160" y1="26" x2="122" y2="76" stroke="#6BD4BC" stroke-width="3"/><line x1="160" y1="26" x2="198" y2="76" stroke="#6BD4BC" stroke-width="3"/><circle cx="160" cy="26" r="3.5" fill="#E0BE84"/><circle cx="122" cy="76" r="3.5" fill="#E0BE84"/><circle cx="198" cy="76" r="3.5" fill="#E0BE84"/><text x="160" y="156" text-anchor="middle" fill="#E0BE84" font-family="Georgia,serif" font-size="12">AD / DB = AE / EC</text></g>',
    'triangle-area': '<g fill="none"><line x1="48" y1="128" x2="274" y2="128" stroke="#FFF" stroke-opacity=".3"/><line x1="68" y1="24" x2="68" y2="136" stroke="#FFF" stroke-opacity=".3"/><polygon points="98,108 176,38 246,112" fill="#166353" fill-opacity=".35" stroke="#6BD4BC" stroke-width="2.2"/><circle cx="98" cy="108" r="4" fill="#E0BE84"/><circle cx="176" cy="38" r="4" fill="#E0BE84"/><circle cx="246" cy="112" r="4" fill="#E0BE84"/><text x="160" y="152" text-anchor="middle" fill="#E0BE84" font-family="Georgia,serif" font-size="12.5">Area = ½ |Σ x₁(y₂−y₃)|</text></g>',
    distance: '<g fill="none"><line x1="48" y1="126" x2="274" y2="126" stroke="#FFF" stroke-opacity=".28"/><line x1="66" y1="22" x2="66" y2="134" stroke="#FFF" stroke-opacity=".28"/><path d="M96 108H228V42" stroke="#6BD4BC" stroke-width="2" stroke-dasharray="5 4"/><line x1="96" y1="108" x2="228" y2="42" stroke="#E0BE84" stroke-width="3"/><rect x="218" y="98" width="10" height="10" stroke="#6BD4BC" stroke-width="1.5"/><circle cx="96" cy="108" r="4.5" fill="#FFF"/><circle cx="228" cy="42" r="4.5" fill="#FFF"/><text x="160" y="152" text-anchor="middle" fill="#E0BE84" font-family="Georgia,serif" font-style="italic" font-size="13">d = √(Δx² + Δy²)</text></g>',
    cone: '<g fill="none"><path d="M116 32L64 124A52 14 0 0 0 168 124Z" fill="#166353" fill-opacity=".32" stroke="#6BD4BC" stroke-width="2"/><ellipse cx="116" cy="124" rx="52" ry="14" stroke="#E0BE84" stroke-width="1.8" stroke-dasharray="4 4"/><line x1="116" y1="32" x2="116" y2="124" stroke="#D7D4CC" stroke-dasharray="3 3"/><line x1="116" y1="124" x2="168" y2="124" stroke="#E0BE84" stroke-width="2"/><path d="M210 120V46A74 74 0 0 1 274 86Z" fill="#6E2933" fill-opacity=".38" stroke="#E0BE84" stroke-width="2"/><text x="234" y="138" text-anchor="middle" fill="#E0BE84" font-family="Georgia,serif" font-size="13">πrl</text></g>',
    frustum: '<g fill="none"><path d="M124 44L90 124A70 16 0 0 0 230 124L196 44Z" fill="#166353" fill-opacity=".32" stroke="#6BD4BC" stroke-width="2"/><ellipse cx="160" cy="44" rx="36" ry="10" fill="#1E3C37" stroke="#E0BE84" stroke-width="2"/><ellipse cx="160" cy="124" rx="70" ry="16" stroke="#6BD4BC" stroke-width="1.6" stroke-dasharray="4 4"/><text x="160" y="92" text-anchor="middle" fill="#FFF" font-family="Georgia,serif" font-size="14">π(R + r)l</text></g>',
    'volume-ratio': '<g fill="none"><rect x="64" y="42" width="66" height="84" rx="4" fill="#166353" fill-opacity=".28" stroke="#6BD4BC" stroke-width="2"/><ellipse cx="97" cy="42" rx="33" ry="9" fill="#1E3C37" stroke="#E0BE84" stroke-width="1.8"/><text x="155" y="92" fill="#E0BE84" font-family="Georgia,serif" font-size="18">=</text><path d="M196 48L178 122H214ZM234 48L216 122H252ZM272 48L254 122H290Z" fill="#6E2933" fill-opacity=".42" stroke="#E0BE84" stroke-width="1.6"/><text x="234" y="144" text-anchor="middle" fill="#D7D4CC" font-family="Georgia,serif" font-size="12">3 × (⅓ πr²h) = πr²h</text></g>',
    combined: '<g fill="none"><path d="M116 66A44 44 0 0 1 204 66" fill="#6E2933" fill-opacity=".4" stroke="#E0BE84" stroke-width="2"/><rect x="116" y="66" width="88" height="62" fill="#166353" fill-opacity=".3" stroke="#6BD4BC" stroke-width="2"/><ellipse cx="160" cy="66" rx="44" ry="10" stroke="#E0BE84" stroke-width="1.6" stroke-dasharray="4 4"/><ellipse cx="160" cy="128" rx="44" ry="10" stroke="#6BD4BC" stroke-width="1.8"/></g>',
    conservation: '<g fill="none"><circle cx="96" cy="84" r="36" fill="#6E2933" fill-opacity=".38" stroke="#E0BE84" stroke-width="2"/><path d="M144 84H184M176 76L186 84L176 92" stroke="#E0BE84" stroke-width="2.2" stroke-linecap="round"/><rect x="202" y="46" width="54" height="76" rx="4" fill="#166353" fill-opacity=".34" stroke="#6BD4BC" stroke-width="2"/><ellipse cx="229" cy="46" rx="27" ry="8" fill="#1E3C37" stroke="#E0BE84" stroke-width="1.8"/><text x="160" y="146" text-anchor="middle" fill="#D7D4CC" font-family="Georgia,serif" font-size="13">V₁ = V₂</text></g>',
  };

  function motifSvg(key) {
    return '<svg class="sp-motif-svg" viewBox="0 0 320 168" aria-hidden="true" focusable="false">' +
      '<g stroke="#FFF" stroke-opacity=".06" stroke-width="1"><path d="M0 42h320M0 84h320M0 126h320M80 0v168M160 0v168M240 0v168"/></g>' +
      (MOTIFS[key] || MOTIFS.cylinder) + '</svg>';
  }

  function validSrc(src) {
    if (typeof src !== 'string') return false;
    try {
      const u = new URL(src, document.baseURI);
      const loop = location.origin === u.origin && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
      if ((u.protocol !== 'https:' && !(loop && u.protocol === 'http:')) || !u.pathname.toLowerCase().endsWith('.mp4')) return false;
      return u.hostname === 'pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev' || u.origin === location.origin;
    } catch { return false; }
  }

  function pickTrack(lesson, pref) {
    if (!lesson?.tracks) return null;
    if (lesson.tracks[pref] && validSrc(lesson.tracks[pref].src)) return { lang: pref, ...lesson.tracks[pref] };
    const k = lesson.tracks.en ? 'en' : Object.keys(lesson.tracks)[0];
    return lesson.tracks[k] && validSrc(lesson.tracks[k].src) ? { lang: k, ...lesson.tracks[k] } : null;
  }

  function langInfo(lesson, lang) {
    const t = COPY[lang];
    const en = Boolean(lesson.tracks?.en), ta = Boolean(lesson.tracks?.ta);
    if (en && ta) return { short: t.biShort, full: t.biFull, bi: true };
    if (ta) return { short: t.taShort, full: t.taFull, bi: false };
    return { short: t.enShort, full: t.enFull, bi: false };
  }

  function conceptHref(lesson, lang, routeHref) {
    if (typeof routeHref === 'function') {
      return routeHref({ class: lesson.grade, chapter: lesson.chapterId, section: 'concepts', concept: lesson.stageIndex });
    }
    const base = location.pathname.endsWith('/index.html') ? './index.html' : './';
    return base + '?class=' + lesson.grade + '&chapter=' + encodeURIComponent(lesson.chapterId) +
      '&section=concepts&concept=' + lesson.stageIndex + (lang === 'ta' ? '&lang=ta' : '');
  }

  function reqFullscreen(v) {
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
  }

  function clearVideo(v) {
    if (!v) return;
    try { v.pause(); } catch {}
    v.removeAttribute('src');
    v.load();
  }

  let catalogCache = null;
  function loadCatalog() {
    if (catalogCache) return Promise.resolve(catalogCache);
    return fetch('./data/video-showcase-catalog.json', { cache: 'default' })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(data => {
        if (!Array.isArray(data?.lessons)) throw new Error('Invalid catalog');
        catalogCache = data;
        return data;
      });
  }

  let dialog = null;
  let triggerEl = null;
  let historyOpen = false;
  let popWired = false;

  function open({ lang, routeHref, initialLessonId, trigger }) {
    const uiLang = lang === 'ta' ? 'ta' : 'en';
    const t = COPY[uiLang];
    triggerEl = trigger || document.activeElement;

    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'spotlightLibraryDialog';
      dialog.className = 'sp-library-dialog';
      dialog.setAttribute('aria-labelledby', 'spLibTitle');
      dialog.setAttribute('aria-modal', 'true');
      document.body.append(dialog);
    }
    if (!document.getElementById('sp-lib-style')) {
      const st = document.createElement('style');
      st.id = 'sp-lib-style';
      st.textContent = '.sp-lib-theater[hidden]{display:none!important}' +
        '.sp-library-dialog{width:min(94vw,68rem);max-width:none;max-height:min(92dvh,58rem);padding:0;border:1px solid var(--bond-border);border-radius:1.25rem;background:var(--surface-page);color:var(--text-primary);box-shadow:0 24px 70px rgba(15,18,25,.32);overflow:hidden}' +
        '.sp-library-dialog::backdrop{background:rgba(18,21,28,.66);backdrop-filter:blur(4px)}' +
        '.sp-lib-shell{display:flex;flex-direction:column;max-height:min(92dvh,58rem)}' +
        '.sp-lib-header{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;padding:1.05rem clamp(1rem,2.5vw,1.5rem);background:var(--surface-content);border-bottom:1px solid var(--bond-border)}' +
        '.sp-lib-header h2{margin:0;font:740 clamp(1.2rem,2.2vw,1.55rem)/1.25 system-ui,"Triggle Noto Sans Tamil",sans-serif;color:var(--text-primary)}' +
        '.sp-lib-sub{margin:.22rem 0 0;font:460 .86rem/1.45 system-ui,"Triggle Noto Sans Tamil",sans-serif;color:var(--text-secondary)}' +
        '.sp-lib-close{flex:none;display:inline-grid;place-items:center;width:44px;height:44px;border:1px solid var(--bond-border);border-radius:12px;background:var(--surface-page);color:var(--text-primary);font-size:1.05rem;cursor:pointer}' +
        '.sp-lib-body{overflow-y:auto;padding:1rem clamp(.95rem,2.5vw,1.5rem) 1.4rem;display:flex;flex-direction:column;gap:1rem}' +
        '.sp-lib-theater{border:1px solid var(--bond-border);border-radius:1rem;overflow:hidden;background:#141720;color:#FFF}' +
        '.sp-lib-theater-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}' +
        '.sp-lib-theater-meta{display:flex;flex-direction:column;justify-content:space-between;gap:.85rem;padding:1rem 1.15rem;background:#181C26}' +
        '.sp-lib-theater-head{display:flex;align-items:flex-start;justify-content:space-between;gap:.75rem}' +
        '.sp-lib-theater-head .sp-chapter-line{color:#F7F6F2}' +
        '.sp-lib-theater-head h3{margin:.2rem 0 0;font:700 1.12rem/1.35 system-ui,"Triggle Noto Sans Tamil",sans-serif;color:#FFF}' +
        '.sp-lib-theater-meta .sp-player-bar{background:transparent;border-top-color:rgba(255,255,255,.12);padding:.75rem 0 0}' +
        '.sp-lib-theater-meta .sp-concept-link{color:#FFF}' +
        '.sp-lib-audio-pill{padding:.24rem .62rem;border-radius:999px;background:rgba(255,255,255,.1);color:#F7F6F2;font:600 .76rem/1.3 system-ui,"Triggle Noto Sans Tamil",sans-serif}' +
        '.sp-lib-filters{display:flex;flex-direction:column;gap:.55rem}' +
        '.sp-filter-row{display:flex;flex-wrap:wrap;gap:.45rem}' +
        '.sp-chip{min-height:40px;padding:.38rem .8rem;border:1px solid var(--bond-border);border-radius:999px;background:var(--surface-content);color:var(--text-primary);font:620 .82rem/1.3 system-ui,"Triggle Noto Sans Tamil",sans-serif;cursor:pointer}' +
        '.sp-chip.is-active{background:var(--text-primary);border-color:var(--text-primary);color:#FFF}' +
        '.sp-chip-ta.is-active{background:var(--text-correct);border-color:var(--text-correct)}' +
        '.sp-lib-status{margin:0;font:600 .8rem/1.4 system-ui,"Triggle Noto Sans Tamil",sans-serif;color:var(--text-secondary)}' +
        '.sp-lib-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.9rem}' +
        '.sp-lib-card{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--bond-border);border-radius:1rem;background:var(--surface-content);transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}' +
        '.sp-lib-card.is-playing{border-color:var(--text-navigation);box-shadow:0 6px 20px rgba(110,41,51,.12)}' +
        '.sp-lib-thumb{position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;background:#141720 linear-gradient(145deg,#141720 0%,#1D2330 100%);cursor:pointer;overflow:hidden}' +
        '.sp-lib-play-badge{position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:rgba(110,41,51,.9);border:1.5px solid rgba(224,190,132,.85);color:#FFF;font-size:.95rem}' +
        '.sp-lib-thumb .sp-duration-pill{position:absolute;right:.55rem;bottom:.55rem}' +
        '.sp-lib-lang{position:absolute;left:.55rem;top:.55rem}' +
        '.sp-lib-card-body{display:flex;flex-direction:column;flex:1 1 auto;gap:.38rem;padding:.85rem .9rem}' +
        '.sp-lib-card-body h3{margin:0;font:700 .96rem/1.35 system-ui,"Triggle Noto Sans Tamil",sans-serif;color:var(--text-primary)}' +
        '.sp-lib-card-desc{margin:0;font:450 .82rem/1.48 system-ui,"Triggle Noto Sans Tamil",sans-serif;color:var(--text-explanation);flex:1 1 auto}' +
        '.sp-lib-card-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem;margin-top:.45rem}' +
        '.sp-lib-watch-btn{min-height:40px;padding:.38rem .82rem;border:0;border-radius:10px;background:var(--text-navigation);color:#FFF;font:660 .82rem/1.3 system-ui,"Triggle Noto Sans Tamil",sans-serif;cursor:pointer}' +
        '.sp-lib-lesson-link{color:var(--text-secondary);font:620 .8rem/1.35 system-ui,"Triggle Noto Sans Tamil",sans-serif;text-decoration:underline;text-underline-offset:3px}' +
        '.sp-lib-empty{margin:.5rem 0;color:var(--text-secondary)}' +
        ':is(.sp-lib-close,.sp-chip,.sp-lib-thumb,.sp-lib-watch-btn,.sp-lib-lesson-link):focus-visible{outline:3px solid var(--text-navigation);outline-offset:3px}' +
        '@media (hover:hover){.sp-lib-card:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(24,27,32,.08);border-color:#C7C1B5}.sp-lib-watch-btn:hover{filter:brightness(1.08)}}' +
        '@media (max-width:960px){.sp-lib-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
        '@media (max-width:820px){.sp-lib-theater-inner{grid-template-columns:1fr}}' +
        '@media (max-width:600px){.sp-lib-grid{grid-template-columns:1fr}.sp-filter-chapters{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:.2rem}.sp-filter-chapters .sp-chip{flex:none;white-space:nowrap}.sp-library-dialog{width:96vw;max-height:94dvh;border-radius:1rem}.sp-lib-shell{max-height:94dvh}}' +
        '@media (prefers-reduced-motion:reduce){.sp-lib-card{transition:none!important;transform:none!important}}';
      document.head.append(st);
    }

    function cleanup() {
      clearVideo(dialog.querySelector('[data-lib-video]'));
      if (dialog.open) dialog.close();
      requestAnimationFrame(() => { if (triggerEl?.isConnected) triggerEl.focus({ preventScroll: true }); });
    }
    function closeDialog() {
      if (!dialog.open) return;
      if (historyOpen && history.state?.triggleSpotlightLib) { history.back(); return; }
      historyOpen = false;
      cleanup();
    }

    dialog.oncancel = e => { e.preventDefault(); closeDialog(); };
    dialog.onclick = e => { if (e.target === dialog) closeDialog(); };
    if (!popWired) {
      popWired = true;
      window.addEventListener('popstate', e => {
        if (!dialog?.open) return;
        historyOpen = false;
        cleanup();
        e.stopImmediatePropagation();
      }, true);
    }

    dialog.innerHTML = '<div class="sp-lib-shell">' +
      '<header class="sp-lib-header">' +
        '<div><p class="sp-eyebrow">' + esc(t.eyebrow) + '</p><h2 id="spLibTitle">' + esc(t.libTitle) + '</h2><p class="sp-lib-sub">' + esc(t.libSub) + '</p></div>' +
        '<button type="button" class="sp-lib-close" data-lib-close aria-label="' + esc(t.close) + '">✕</button>' +
      '</header>' +
      '<div class="sp-lib-body" data-lib-body><p class="sp-lib-status" role="status">' + esc(t.loading) + '</p></div>' +
    '</div>';
    dialog.querySelector('[data-lib-close]')?.addEventListener('click', closeDialog);

    if (!dialog.open) dialog.showModal();
    try { history.pushState({ triggleSpotlightLib: true }, '', location.href); historyOpen = true; } catch { historyOpen = false; }
    dialog.querySelector('[data-lib-close]')?.focus({ preventScroll: true });

    loadCatalog().then(catalog => {
      const body = dialog.querySelector('[data-lib-body]');
      if (!body) return;
      const lessons = catalog.lessons.filter(l => Object.values(l.tracks || {}).some(tr => validSrc(tr?.src)));
      let filterGrade = 'all';
      let filterLang = 'all';
      let filterChapter = 'all';
      let playing = initialLessonId ? lessons.find(l => l.id === initialLessonId) || null : null;
      let playingTrackLang = uiLang;

      const grades = [...new Set(lessons.map(l => l.grade))].sort((a, b) => a - b);
      const tamilCount = lessons.filter(l => l.languages.includes('ta')).length;
      const chapters = [];
      const seenCh = new Set();
      for (const l of lessons) {
        if (!seenCh.has(l.chapterId)) {
          seenCh.add(l.chapterId);
          chapters.push({ id: l.chapterId, grade: l.grade, num: l.chapterNumber, title: l.chapterTitle[uiLang] || l.chapterTitle.en });
        }
      }

      body.innerHTML = '<section class="sp-lib-theater" data-lib-theater aria-label="' + esc(t.libTitle) + '" hidden></section>' +
        '<div class="sp-lib-filters">' +
          '<div class="sp-filter-row" role="group" aria-label="' + esc(t.libTitle) + '">' +
            '<button type="button" class="sp-chip is-active" data-filter-grade="all" aria-pressed="true">' + esc(t.filterAll) + ' (' + lessons.length + ')</button>' +
            grades.map(g => '<button type="button" class="sp-chip" data-filter-grade="' + g + '" aria-pressed="false">' + esc(t.cls + ' ' + g) + ' (' + lessons.filter(l => l.grade === g).length + ')</button>').join('') +
            (tamilCount > 0 ? '<button type="button" class="sp-chip sp-chip-ta" data-filter-lang="ta" aria-pressed="false">' + esc(t.filterTamil) + ' (' + tamilCount + ')</button>' : '') +
          '</div>' +
          '<div class="sp-filter-row sp-filter-chapters" role="group" aria-label="' + esc(t.ch) + '">' +
            '<button type="button" class="sp-chip is-active" data-filter-chapter="all" aria-pressed="true">' + esc(t.filterAllChapters) + '</button>' +
            chapters.map(c => '<button type="button" class="sp-chip" data-filter-chapter="' + esc(c.id) + '" aria-pressed="false">' + esc(t.cls + ' ' + c.grade + ' · ' + t.ch + ' ' + c.num + ' · ' + c.title) + '</button>').join('') +
          '</div>' +
          '<p class="sp-lib-status" data-lib-status role="status" aria-live="polite"></p>' +
        '</div>' +
        '<div class="sp-lib-grid" data-lib-grid></div>';

      function filtered() {
        return lessons.filter(l => {
          if (filterGrade !== 'all' && String(l.grade) !== filterGrade) return false;
          if (filterLang === 'ta' && !l.languages.includes('ta')) return false;
          if (filterChapter !== 'all' && l.chapterId !== filterChapter) return false;
          return true;
        });
      }

      function renderTheater() {
        const box = body.querySelector('[data-lib-theater]');
        clearVideo(box.querySelector('[data-lib-video]'));
        if (!playing) { box.hidden = true; box.replaceChildren(); return; }
        const track = pickTrack(playing, playingTrackLang) || pickTrack(playing, 'en');
        const title = playing.title[uiLang] || playing.title.en;
        const badge = langInfo(playing, uiLang);
        const href = conceptHref(playing, uiLang, routeHref);
        const chText = t.cls + ' ' + playing.grade + ' · ' + t.ch + ' ' + playing.chapterNumber + ' · ' + (playing.chapterTitle[uiLang] || playing.chapterTitle.en);
        const trackUi = playing.languages.length > 1 ? (
          '<div class="sp-lang-toggle" role="group" aria-label="' + esc(t.audio) + '">' +
            playing.languages.map(code => {
              const tr = playing.tracks[code], act = track?.lang === code;
              return '<button type="button" class="sp-track-btn' + (act ? ' is-active' : '') + '" data-lib-track="' + code + '" aria-pressed="' + act + '">' +
                (code === 'ta' ? 'தமிழ்' : 'English') + (tr?.durationSeconds ? ' · ' + fmt(tr.durationSeconds) : '') + '</button>';
            }).join('') + '</div>'
        ) : '<span class="sp-lib-audio-pill">' + esc(badge.full) + '</span>';

        box.hidden = false;
        box.innerHTML = '<div class="sp-lib-theater-inner">' +
          '<div class="sp-video-frame" data-aspect="' + esc(playing.aspect) + '"><video class="sp-video" data-lib-video controls playsinline preload="none" aria-label="' + esc(title) + '"></video></div>' +
          '<div class="sp-lib-theater-meta">' +
            '<div class="sp-lib-theater-head"><div><p class="sp-chapter-line">' + esc(chText) + '</p><h3>' + esc(title) + '</h3></div>' +
            '<button type="button" class="sp-bar-btn sp-bar-close" data-lib-stop>✕ ' + esc(t.closePlayer) + '</button></div>' +
            '<div class="sp-player-bar">' + trackUi +
              '<label class="sp-speed-wrap"><span>' + esc(t.speed) + '</span><select class="sp-speed" data-lib-speed aria-label="' + esc(t.speed) + '"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>' +
              '<button type="button" class="sp-bar-btn" data-lib-fullscreen>' + esc(t.fullscreen) + '</button>' +
              '<a class="sp-concept-link" href="' + esc(href) + '">' + esc(t.openConcept) + ' →</a>' +
            '</div>' +
            '<div class="sp-video-error" data-lib-error role="alert" hidden><strong>' + esc(t.errTitle) + '</strong><p>' + esc(t.errText) + '</p>' +
              '<div class="sp-error-actions"><button type="button" class="sp-retry-btn" data-lib-retry>' + esc(t.retry) + '</button>' +
              '<a class="sp-concept-link" href="' + esc(href) + '">' + esc(t.openConcept) + ' →</a></div></div>' +
          '</div></div>';

        const v = box.querySelector('[data-lib-video]');
        const err = box.querySelector('[data-lib-error]');
        const playNow = () => {
          err.hidden = true;
          if (!track?.src) { err.hidden = false; return; }
          v.src = track.src;
          v.playbackRate = Number(box.querySelector('[data-lib-speed]')?.value) || 1;
          v.play().catch(() => {});
        };
        v.addEventListener('error', () => { if (v.getAttribute('src')) err.hidden = false; });
        box.querySelector('[data-lib-retry]')?.addEventListener('click', playNow);
        box.querySelector('[data-lib-speed]')?.addEventListener('change', e => { v.playbackRate = Number(e.target.value) || 1; });
        box.querySelector('[data-lib-fullscreen]')?.addEventListener('click', () => reqFullscreen(v));
        box.querySelector('[data-lib-stop]')?.addEventListener('click', () => { playing = null; renderTheater(); renderGrid(); });
        box.querySelectorAll('[data-lib-track]').forEach(btn => btn.addEventListener('click', () => {
          playingTrackLang = btn.dataset.libTrack;
          renderTheater();
        }));
        playNow();
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      function renderGrid() {
        const grid = body.querySelector('[data-lib-grid]');
        const status = body.querySelector('[data-lib-status]');
        const items = filtered();
        status.textContent = items.length + ' / ' + lessons.length + ' ' + t.lessons;
        if (!items.length) {
          grid.innerHTML = '<p class="sp-lib-empty">' + esc(t.noMatch) + '</p>';
          return;
        }
        grid.innerHTML = items.map(item => {
          const tr = pickTrack(item, uiLang) || pickTrack(item, 'en');
          const dur = fmt(tr?.durationSeconds);
          const badge = langInfo(item, uiLang);
          const href = conceptHref(item, uiLang, routeHref);
          const isPlay = playing?.id === item.id;
          return '<article class="sp-lib-card' + (isPlay ? ' is-playing' : '') + '" data-lib-card="' + esc(item.id) + '">' +
            '<button type="button" class="sp-lib-thumb" data-lib-play="' + esc(item.id) + '" aria-label="' + esc(t.watch + ': ' + (item.title[uiLang] || item.title.en)) + '">' +
              '<span class="sp-poster-canvas" aria-hidden="true">' + motifSvg(item.motif) + '</span>' +
              '<span class="sp-lib-play-badge" aria-hidden="true">▶</span>' +
              (dur ? '<span class="sp-duration-pill">' + esc(dur) + '</span>' : '') +
              '<span class="sp-pill sp-lib-lang' + (badge.bi ? ' sp-pill-bilingual' : '') + '">' + esc(badge.short) + '</span>' +
            '</button>' +
            '<div class="sp-lib-card-body">' +
              '<p class="sp-chapter-line">' + esc(t.cls + ' ' + item.grade + ' · ' + t.ch + ' ' + item.chapterNumber + ' · ' + (item.chapterTitle[uiLang] || item.chapterTitle.en)) + '</p>' +
              '<h3>' + esc(item.title[uiLang] || item.title.en) + '</h3>' +
              '<p class="sp-lib-card-desc">' + esc(item.summary[uiLang] || item.summary.en) + '</p>' +
              '<div class="sp-lib-card-actions">' +
                '<button type="button" class="sp-lib-watch-btn" data-lib-play="' + esc(item.id) + '">▶ ' + esc(isPlay ? t.watching : t.watch) + '</button>' +
                '<a class="sp-lib-lesson-link" href="' + esc(href) + '">' + esc(t.openConcept) + '</a>' +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('');
        grid.querySelectorAll('[data-lib-play]').forEach(btn => btn.addEventListener('click', () => {
          playing = lessons.find(l => l.id === btn.dataset.libPlay) || null;
          playingTrackLang = uiLang;
          renderTheater();
          renderGrid();
        }));
      }

      const syncChips = () => {
        body.querySelectorAll('[data-filter-grade]').forEach(b => {
          const act = b.dataset.filterGrade === filterGrade;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', String(act));
        });
        body.querySelectorAll('[data-filter-lang]').forEach(b => {
          const act = filterLang === 'ta';
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', String(act));
        });
        body.querySelectorAll('[data-filter-chapter]').forEach(b => {
          const act = b.dataset.filterChapter === filterChapter;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', String(act));
        });
      };

      body.querySelectorAll('[data-filter-grade]').forEach(b => b.addEventListener('click', () => {
        filterGrade = b.dataset.filterGrade; filterChapter = 'all'; syncChips(); renderGrid();
      }));
      body.querySelectorAll('[data-filter-lang]').forEach(b => b.addEventListener('click', () => {
        filterLang = filterLang === 'ta' ? 'all' : 'ta'; syncChips(); renderGrid();
      }));
      body.querySelectorAll('[data-filter-chapter]').forEach(b => b.addEventListener('click', () => {
        filterChapter = b.dataset.filterChapter; filterGrade = 'all'; syncChips(); renderGrid();
      }));

      renderGrid();
      if (playing) renderTheater();
    }).catch(() => {
      const body = dialog.querySelector('[data-lib-body]');
      if (body) body.innerHTML = '<div class="sp-video-error" role="alert"><strong>' + esc(t.errTitle) + '</strong><p>' + esc(t.loadErr) + '</p></div>';
    });
  }

  function getLesson(id) {
    return loadCatalog().then(catalog => {
      const lesson = catalog.lessons.find(l => l.id === id) || null;
      return lesson ? { lesson, motifHtml: motifSvg(lesson.motif) } : null;
    });
  }

  window.TriggleVideoLibrary = Object.freeze({ open, getLesson });
})();
