/* On-demand in-app Video Library dialog for Android WebView (keeps web homepage JS minimal). */
(() => {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  window.TriggleOpenAndroidVideoLibrary = async function openAndroidLibraryDialog(lang) {
    const api = window.TriggleVideoShowcase;
    if (!api) return;
    if (!document.querySelector('link[data-spotlight-lib-css]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = './video-lessons/library.css?v=spotlight-1';
      link.dataset.spotlightLibCss = '1';
      document.head.append(link);
    }
    const current = api.getCatalog();
    if (current.videos.length < (current.stats?.conceptCount || 0)) {
      await new Promise(resolve => {
        const s = document.createElement('script');
        s.src = './data/video-showcase-catalog.js?v=spotlight-1';
        s.onload = s.onerror = resolve;
        document.head.append(s);
      });
    }
    const catalog = api.getCatalog();
    const isTa = lang === 'ta';
    const t = api.COPY[isTa ? 'ta' : 'en'];
    const dlgTitle = isTa ? 'காணொளிப் பாட நூலகம்' : 'Video Lessons Library';
    const closeLbl = isTa ? 'மூடு' : 'Close';
    let dialog = document.getElementById('spotlightAndroidLibraryDialog');
    if (dialog) dialog.remove();
    dialog = document.createElement('dialog');
    dialog.id = 'spotlightAndroidLibraryDialog';
    dialog.className = 'spotlight-modal';
    dialog.setAttribute('aria-labelledby', 'spotlightAndroidLibTitle');
    dialog.innerHTML = `<div class="spotlight-modal-shell">
      <header class="spotlight-modal-header">
        <div><p class="spotlight-eyebrow">${esc(t.eyebrow)}</p><h2 id="spotlightAndroidLibTitle">${esc(dlgTitle)}</h2></div>
        <button type="button" class="spotlight-modal-close" data-close-lib>✕ ${esc(closeLbl)}</button>
      </header>
      <div style="padding:1rem;display:grid;gap:.85rem;">
        <div class="vl-grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr));">
          ${catalog.videos.map(v => {
            const s = api.resolveStream(v, lang);
            const isBi = v.languages.length > 1;
            const poster = s?.cardPoster || s?.poster || '';
            const title = v.title[lang] || v.title.en;
            return `<article class="vl-card">
              <button type="button" class="vl-card-thumb-btn" data-dialog-play="${esc(v.id)}" aria-label="${esc(t.playAria(title, s?.durationLabel || '', s?.language === 'ta' ? t.langTa : t.langEn))}">
                <img class="vl-card-thumb" src="./${esc(poster)}" alt="${esc(title)}" width="520" height="390" loading="lazy" decoding="async">
                <span class="vl-card-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><polygon points="6,4 20,12 6,20" fill="#FFFFFF"/></svg></span>
                ${s?.durationLabel ? `<span class="vl-card-duration">${esc(s.durationLabel)}</span>` : ''}
              </button>
              <div class="vl-card-body">
                <span class="vl-card-kicker">${esc(t.classLabel(v.grade))} · ${esc(t.chapterLabel(v.chapterNumber))}</span>
                <h3 class="vl-card-title">${esc(title)}</h3>
                <div class="vl-card-footer">
                  <span class="vl-lang-tag${isBi ? ' is-bilingual' : ''}">${esc(isBi ? t.bilingualBadge : t.englishOnlyBadge)}</span>
                  <button type="button" class="vl-card-watch-btn" data-dialog-play="${esc(v.id)}">▶ ${esc(t.playLesson)}</button>
                </div>
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>
    </div>`;
    document.body.append(dialog);
    const closeBtn = dialog.querySelector('[data-close-lib]');
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    dialog.querySelectorAll('[data-dialog-play]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.dialogPlay;
        dialog.close();
        const sc = document.querySelector('[data-spotlight-showcase]');
        if (sc && typeof sc.__selectAndPlay === 'function') {
          sc.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
          sc.__selectAndPlay(id);
        }
      });
    });
    dialog.showModal();
    closeBtn.focus({ preventScroll: true });
  };
})();
