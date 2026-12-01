/* Samacheer Maths — Public Exam Papers (Exam Intelligence V1.0)
 * Vanilla JS, zero external dependencies, on-demand PDF loading only. */
(() => {
  'use strict';

  const mode = document.documentElement.dataset.examMode || 'public';
  const isG12Protected = mode === 'g12-protected';
  const isAndroidApp = Boolean(
    document.documentElement.hasAttribute('data-android-bundled') ||
    document.documentElement.classList.contains('android-native') ||
    (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform())
  );

  const I18N = {
    en: {
      pageTitle: 'Public Exam Papers — Samacheer Maths',
      pageTitleG12: 'Class 12 Public Exam Papers (Reviewer) — Samacheer Maths',
      home: 'Home',
      skip: 'Skip to examination papers',
      classChoice: 'Choose class',
      paperDetails: 'Paper details',
      preparation: 'Exam preparation',
      officialOnly: 'Open the Mathematics paper in the official question bank PDF using the page links above.',
      eyebrow: 'OFFICIAL PUBLIC EXAMINATION LIBRARY',
      eyebrowG12: 'REVIEWER ACCESS · CLASS 12 PUBLIC EXAM PAPERS',
      heading: 'Public Exam Papers',
      desc: 'Authentic Tamil Nadu State Board (TNDGE) Mathematics public examination question papers, newest first. Free, ad-free, and loaded on demand.',
      descG12: 'Verified Higher Secondary Second Year (+2) Mathematics public examination papers (2022–2026) under reviewer access.',
      grade10: 'Class 10 (SSLC)',
      grade12: 'Class 12 (+2)',
      papersCount: n => `${n} verified papers (2022–2026)`,
      verified: 'Verified',
      paperCode: code => `Code ${code}`,
      marks: m => `${m} Marks`,
      pages: p => `${p} Pages`,
      officialPages: (s, e) => `Official PDF pp. ${s}–${e}`,
      viewPaper: 'View paper',
      downloadPdf: size => `Download PDF (${size})`,
      officialPdf: (s, e, size) => `Official DGE PDF · pp. ${s}–${e} (${size})`,
      sourceLine: 'Source: Directorate of Government Examinations, Tamil Nadu (TNDGE)',
      attributionTitle: 'Official Source & Integrity',
      attributionBody: 'All question papers are unmodified Mathematics (Part-III, Tamil & English Version) booklets sourced directly from the Directorate of Government Examinations, Tamil Nadu Question Bank. Business Mathematics, model papers, and supplementary exams are excluded.',
      attributionPortal: 'Open official TNDGE Question Bank',
      attributionFree: 'Free forever · No advertisements, subscriptions, or student accounts required.',
      g12LockedTitle: 'Class 12 Public Exam Papers — Reviewer Access',
      g12LockedDesc: 'Class 12 Mathematics content and public examination papers are currently protected under reviewer access while Grade 12 development is in progress.',
      g12LockedAndroid: 'Class 12 Mathematics is currently in development and will be unlocked in a future release.',
      g12LockedAction: 'Open Class 12 Reviewer Portal',
      g12SwitchBack: 'View Class 10 Papers',
      g12BackToLessons: 'Class 12 Chapters',
      viewerOpenTab: 'Open in new tab',
      viewerClose: 'Close',
      viewerNote: 'If your mobile browser does not display embedded PDFs, use "Open in new tab" or "Download PDF".',
      loading: 'Loading verified examination papers…',
      loadError: 'Could not load the examination paper manifest. Please check your connection and reload.',
    },
    ta: {
      pageTitle: 'பொதுத் தேர்வு வினாத்தாள்கள் — சமச்சீர் கணிதம்',
      pageTitleG12: '12 ஆம் வகுப்பு பொதுத் தேர்வு வினாத்தாள்கள் — சமச்சீர் கணிதம்',
      home: 'முகப்பு',
      skip: 'வினாத்தாள்களுக்குச் செல்க',
      classChoice: 'வகுப்பைத் தேர்ந்தெடுக்கவும்',
      paperDetails: 'வினாத்தாள் விவரங்கள்',
      preparation: 'தேர்வுத் தயாரிப்பு',
      officialOnly: 'மேலுள்ள பக்க இணைப்புகள் மூலம் அதிகாரப்பூர்வ வினாத்தாள் வங்கியின் PDF-இல் கணித வினாத்தாளைப் பார்க்கலாம்.',
      eyebrow: 'அரசுப் பொதுத் தேர்வு வினாத்தாள் நூலகம்',
      eyebrowG12: 'மதிப்பாய்வாளர் அணுகல் · 12 ஆம் வகுப்பு வினாத்தாள்கள்',
      heading: 'பொதுத் தேர்வு வினாத்தாள்கள்',
      desc: 'தமிழ்நாடு அரசுத் தேர்வுகள் இயக்ககத்தின் (TNDGE) அதிகாரப்பூர்வ கணிதப் பொதுத் தேர்வு வினாத்தாள்கள், புதியவை முதலில். இலவசம், விளம்பரமில்லாது, தேவைப்படும்போது மட்டுமே பதிவிறக்கப்படும்.',
      descG12: 'மதிப்பாய்வாளர் அணுகலின் கீழ் சரிபார்க்கப்பட்ட மேல்நிலை இரண்டாம் ஆண்டு (+2) கணிதப் பொதுத் தேர்வு வினாத்தாள்கள் (2022–2026).',
      grade10: '10 ஆம் வகுப்பு (SSLC)',
      grade12: '12 ஆம் வகுப்பு (+2)',
      papersCount: n => `${n} சரிபார்க்கப்பட்ட வினாத்தாள்கள் (2022–2026)`,
      verified: 'சரிபார்க்கப்பட்டது',
      paperCode: code => `குறியீடு ${code}`,
      marks: m => `${m} மதிப்பெண்கள்`,
      pages: p => `${p} பக்கங்கள்`,
      officialPages: (s, e) => `அதிகாரப்பூர்வ PDF பக். ${s}–${e}`,
      viewPaper: 'வினாத்தாளைப் பார்க்க',
      downloadPdf: size => `PDF பதிவிறக்கம் (${size})`,
      officialPdf: (s, e, size) => `அரசுத் தேர்வுகள் இயக்கக PDF · பக். ${s}–${e} (${size})`,
      sourceLine: 'மூலம்: அரசுத் தேர்வுகள் இயக்ககம், தமிழ்நாடு (TNDGE)',
      attributionTitle: 'அதிகாரப்பூர்வ மூலம் மற்றும் நம்பகத்தன்மை',
      attributionBody: 'அனைத்து வினாத்தாள்களும் தமிழ்நாடு அரசுத் தேர்வுகள் இயக்ககத்தின் அதிகாரப்பூர்வ வினாத்தாள் வங்கியிலிருந்து மாற்றமின்றிப் பெறப்பட்ட கணிதம் (பகுதி-III, தமிழ் மற்றும் ஆங்கில வழி) வினாத்தாள்கள் ஆகும். வணிகக் கணிதம், மாதிரி மற்றும் துணைத் தேர்வுகள் இதில் சேர்க்கப்படவில்லை.',
      attributionPortal: 'அதிகாரப்பூர்வ TNDGE வினாத்தாள் வங்கியைத் திறக்கவும்',
      attributionFree: 'என்றும் இலவசம் · விளம்பரங்கள், சந்தாக்கள் அல்லது கணக்கு தேவையில்லை.',
      g12LockedTitle: '12 ஆம் வகுப்பு பொதுத் தேர்வு வினாத்தாள்கள் — மதிப்பாய்வாளர் அணுகல்',
      g12LockedDesc: '12 ஆம் வகுப்பு கணிதப் பாடங்கள் மற்றும் பொதுத் தேர்வு வினாத்தாள்கள் உருவாக்க நிலையில் உள்ளதால், தற்போது மதிப்பாய்வாளர் அணுகலுக்கு மட்டுமே திறக்கப்பட்டுள்ளன.',
      g12LockedAndroid: '12 ஆம் வகுப்பு கணிதம் தற்போது உருவாக்கத்தில் உள்ளது. எதிர்கால வெளியீட்டில் திறக்கப்படும்.',
      g12LockedAction: '12 ஆம் வகுப்பு மதிப்பாய்வாளர் பகுதியைத் திறக்கவும்',
      g12SwitchBack: '10 ஆம் வகுப்பு வினாத்தாள்களைப் பார்க்க',
      g12BackToLessons: '12 ஆம் வகுப்பு அத்தியாயங்கள்',
      viewerOpenTab: 'புதிய தாவலில் திற',
      viewerClose: 'மூடு',
      viewerNote: 'கைப்பேசி உலாவியில் PDF நேரடியாகத் தெரியவில்லை என்றால் "புதிய தாவலில் திற" அல்லது "PDF பதிவிறக்கம்" என்பதைப் பயன்படுத்தவும்.',
      loading: 'சரிபார்க்கப்பட்ட வினாத்தாள்கள் ஏற்றப்படுகின்றன…',
      loadError: 'வினாத்தாள் பட்டியலை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலவும்.',
    },
  };

  const escapeHtml = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '';
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    return Math.round(bytes / 1024) + ' KB';
  }

  function initialLang() {
    const params = new URLSearchParams(location.search);
    const q = params.get('lang');
    if (q === 'ta' || q === 'en') return q;
    try {
      const saved = localStorage.getItem('triggle-language');
      if (saved === 'ta' || saved === '"ta"') return 'ta';
    } catch {}
    return 'en';
  }

  let lang = initialLang();
  let activeGrade = isG12Protected ? 12 : 10;
  let manifest = null;

  const $ = id => document.getElementById(id);

  function pdfHrefFor(paper) {
    return paper.mathsOnlyPdf.path;
  }

  function syncLangUrl() {
    try {
      localStorage.setItem('triggle-language', lang);
    } catch {}
    document.documentElement.lang = lang;
    const url = new URL(location.href);
    if (lang === 'ta') url.searchParams.set('lang', 'ta');
    else url.searchParams.delete('lang');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  function openViewer(paper) {
    const t = I18N[lang];
    const dialog = $('epViewerDialog');
    const frame = $('epViewerFrame');
    const title = $('epViewerTitle');
    const openTab = $('epViewerOpenTab');
    const closeBtn = $('epViewerClose');
    const note = $('epViewerNote');
    const href = pdfHrefFor(paper);
    const sessionLabel = paper.session[lang] || paper.session.en;
    const subjLabel = paper.subject[lang] || paper.subject.en;

    title.textContent = `${sessionLabel} · ${subjLabel} (${paper.subject.code})`;
    openTab.href = href;
    openTab.textContent = t.viewerOpenTab;
    closeBtn.textContent = t.viewerClose;
    note.textContent = t.viewerNote;
    // Load PDF strictly on demand when the user clicks "View paper".
    frame.src = href;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  }

  function closeViewer() {
    const dialog = $('epViewerDialog');
    const frame = $('epViewerFrame');
    frame.removeAttribute('src');
    if (dialog.open) dialog.close();
  }

  function renderPaperCard(paper) {
    const t = I18N[lang];
    const session = paper.session[lang] || paper.session.en;
    const exam = paper.examination[lang] || paper.examination.en;
    const subject = paper.subject[lang] || paper.subject.en;
    const language = paper.language[lang] || paper.language.en;
    const duration = paper.durationLabel[lang] || paper.durationLabel.en;
    const mathSize = formatBytes(paper.mathsOnlyPdf?.fileSizeBytes);
    const officialSize = formatBytes(paper.officialSource.fileSizeBytes);
    const pdfHref = isG12Protected ? pdfHrefFor(paper) : '';
    const filename = pdfHref.split('/').pop();

    return `<article class="ep-card" data-paper-id="${escapeHtml(paper.id)}" data-year="${paper.year}">
      <div class="ep-card-head">
        <span class="ep-year-badge">${escapeHtml(session)}</span>
        <span class="ep-verified-badge" aria-label="${escapeHtml(t.verified)}">✓ ${escapeHtml(t.verified)}</span>
      </div>
      <div>
        <h2 class="ep-card-title">${escapeHtml(subject)} · ${escapeHtml(t.paperCode(paper.subject.code))}</h2>
        <p class="ep-card-sub">${escapeHtml(exam)}</p>
      </div>
      <ul class="ep-meta-list" aria-label="${escapeHtml(t.paperDetails)}">
        <li class="ep-meta-pill">${escapeHtml(language)}</li>
        <li class="ep-meta-pill">${escapeHtml(t.marks(paper.marks))}</li>
        <li class="ep-meta-pill">${escapeHtml(duration)}</li>
        <li class="ep-meta-pill">${escapeHtml(t.pages(paper.pageRange.count))}</li>
      </ul>
      <div class="ep-card-actions">
        ${isG12Protected ? `<button type="button" class="ep-btn ep-btn-primary" data-view-paper="${escapeHtml(paper.id)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
          <span>${escapeHtml(t.viewPaper)}</span>
        </button>
        <a class="ep-btn ep-btn-secondary" href="${escapeHtml(pdfHref)}" download="${escapeHtml(filename)}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"/></svg>
          <span>${escapeHtml(t.downloadPdf(mathSize))}</span>
        </a>
        ` : ''}
        <a class="ep-btn ${isG12Protected ? 'ep-btn-ghost' : 'ep-btn-primary'}" href="${escapeHtml(paper.officialSource.pdfUrlWithPage)}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3h7v7m0-7L10 14M5 7v12h12"/></svg>
          <span>${escapeHtml(t.officialPdf(paper.pageRange.start, paper.pageRange.end, officialSize))}</span>
        </a>
      </div>
      <p class="ep-card-source">${escapeHtml(t.sourceLine)}</p>
    </article>`;
  }

  function render() {
    const t = I18N[lang];
    document.title = isG12Protected ? t.pageTitleG12 : t.pageTitle;
    $('epHomeLabel').textContent = t.home;
    const homeLink = $('epHomeLink');
    const brandLink = $('epBrandLink');
    const baseHome = isG12Protected ? '../' : '../index.html';
    const homeHref = lang === 'ta' ? `${baseHome}?lang=ta` : baseHome;
    homeLink.href = homeHref;
    homeLink.setAttribute('aria-label', t.home);
    document.querySelector('.skip-link').textContent = t.skip;
    document.querySelector('.ep-grade-tabs').setAttribute('aria-label', t.classChoice);
    brandLink.href = homeHref;

    $('epLangEn').classList.toggle('active', lang === 'en');
    $('epLangEn').setAttribute('aria-pressed', String(lang === 'en'));
    $('epLangTa').classList.toggle('active', lang === 'ta');
    $('epLangTa').setAttribute('aria-pressed', String(lang === 'ta'));

    $('epEyebrowText').textContent = isG12Protected ? t.eyebrowG12 : t.eyebrow;
    $('epHeading').textContent = t.heading;
    $('epDesc').textContent = isG12Protected ? t.descG12 : t.desc;

    $('epTabG10Label').textContent = t.grade10;
    $('epTabG12Label').textContent = t.grade12;
    $('epTabG10').setAttribute('aria-pressed', String(activeGrade === 10));
    $('epTabG12').setAttribute('aria-pressed', String(activeGrade === 12));

    const content = $('epContent');
    const countEl = $('epCount');

    if (!manifest) {
      countEl.textContent = '';
      content.innerHTML = `<p class="ep-status" role="status">${escapeHtml(t.loading)}</p>`;
      return;
    }

    if (activeGrade === 12 && !isG12Protected) {
      countEl.textContent = '';
      const previewPath = manifest.gradeAccess?.['12']?.previewPath || '../g12-preview/exam-papers/';
      const previewHref = lang === 'ta' ? `${previewPath}?lang=ta` : previewPath;
      const actionHtml = isAndroidApp
        ? `<p>${escapeHtml(t.g12LockedAndroid)}</p>`
        : `<div class="ep-card-actions">
            <a class="ep-btn ep-btn-primary" href="${escapeHtml(previewHref)}">${escapeHtml(t.g12LockedAction)}</a>
            <button type="button" class="ep-btn ep-btn-secondary" data-switch-g10>${escapeHtml(t.g12SwitchBack)}</button>
          </div>`;
      content.innerHTML = `<section class="ep-locked-panel" aria-labelledby="epG12LockedTitle">
        <div class="ep-locked-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
        </div>
        <h2 id="epG12LockedTitle">${escapeHtml(t.g12LockedTitle)}</h2>
        <p>${escapeHtml(t.g12LockedDesc)}</p>
        ${actionHtml}
      </section>`;
      content.querySelector('[data-switch-g10]')?.addEventListener('click', () => {
        activeGrade = 10;
        render();
      });
    } else if (activeGrade === 10 && isG12Protected) {
      const publicPath = manifest.gradeAccess?.['10']?.publicPath || '../../exam-papers/';
      location.href = lang === 'ta' ? `${publicPath}?lang=ta` : publicPath;
      return;
    } else {
      const papers = [...(manifest.papers || [])]
        .filter(p => p.grade === activeGrade)
        .sort((a, b) => b.year - a.year);
      countEl.textContent = t.papersCount(papers.length);
      content.innerHTML = `<section class="ep-grid" aria-label="${escapeHtml(t.heading)}">${papers.map(renderPaperCard).join('')}</section>`;
      content.querySelectorAll('[data-view-paper]').forEach(btn => {
        btn.addEventListener('click', () => {
          const paper = papers.find(p => p.id === btn.dataset.viewPaper);
          if (paper) openViewer(paper);
        });
      });
    }

    $('epAttrTitle').textContent = t.attributionTitle;
    $('epAttrBody').textContent = isG12Protected ? t.attributionBody : t.officialOnly;
    const jump = $('epPreparationLink');
    if (jump) {
      jump.hidden = activeGrade !== 10;
      jump.textContent = t.preparation;
    }
    window.updateExamIntelligence?.({ language: lang, active: !isG12Protected && activeGrade === 10, manifest });
    $('epAttrPortal').textContent = t.attributionPortal;
    $('epAttrPortal').href = manifest.primarySource?.portalUrl || 'https://apply1.tndge.org/dge-notification/questbank';
    $('epAttrFree').textContent = t.attributionFree;
  }

  function init() {
    syncLangUrl();
    $('epLangEn').addEventListener('click', () => { lang = 'en'; syncLangUrl(); render(); });
    $('epLangTa').addEventListener('click', () => { lang = 'ta'; syncLangUrl(); render(); });
    $('epTabG10').addEventListener('click', () => { activeGrade = 10; render(); });
    $('epTabG12').addEventListener('click', () => { activeGrade = 12; render(); });
    $('epViewerClose').addEventListener('click', closeViewer);
    $('epViewerDialog').addEventListener('cancel', closeViewer);
    $('epViewerDialog').addEventListener('click', e => {
      if (e.target === $('epViewerDialog')) closeViewer();
    });

    render();

    fetch('./manifest.json', { cache: 'no-cache' })
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(data => {
        manifest = data;
        render();
      })
      .catch(() => {
        const t = I18N[lang];
        $('epContent').innerHTML = `<p class="ep-status" role="alert">${escapeHtml(t.loadError)}</p>`;
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
