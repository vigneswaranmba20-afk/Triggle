/**
 * Samacheer Maths — Project Exam Intelligence V0.5 Mobile Review Preview
 * Loads the exact verified canonical payload (../canonical-exam-dataset-g10.json)
 * and renders offline KaTeX, SVG diagrams, bilingual switching, and separated
 * verification evidence.
 */
(function () {
  'use strict';

  var state = {
    payload: null,
    byId: {},
    filter: '2024',
    lang: 'en',
    selectedId: null
  };

  var UI_TEXT = {
    en: {
      brandSub: 'Grade 10 SSLC Exam Review Preview (V0.5 — Internal)',
      noticePrefix: 'Internal Review Preview (Not Publicly Deployed): ',
      noticeBody: 'Human teacher sign-off and written DGE permission are pending (0/138 cleared for publication).',
      tabAll: 'All (138)',
      tabGeom: 'Geometry Review (9)',
      prev: '← Prev',
      next: 'Next →',
      studentKicker: 'Student-Style Presentation',
      quickTitle: 'Quick Solution',
      stepsTitle: 'Step-by-Step Solution',
      stepLabel: 'Step',
      answerTitle: 'Final Answer',
      deeplyTitle: 'Understand Deeply',
      reviewMetaTitle: 'Review Metadata & Verification Evidence (Separated from Student View)',
      incompleteBanner: 'Verified verbatim question wording is incomplete (pending verified source). Showing analytical descriptor / concept title only — not a verbatim question.',
      partialScopeBadge: 'Exam-Scoped Partial Fix',
      compulsoryBadge: 'Compulsory',
      marksSuffix: 'Marks',
      geomBadge: 'Geometry Review Required',
      diagramTitle: 'Figure / Diagram',
      geomChecklistTitle: 'Geometry Teacher Review Checklist (Human Sign-Off Mandatory)'
    },
    ta: {
      brandSub: '10-ஆம் வகுப்பு பொதுத் தேர்வு மதிப்பாய்வு முன்னோட்டம் (V0.5 — உள்ளக)',
      noticePrefix: 'உள்ளக மதிப்பாய்வு முன்னோட்டம் (பொதுவெளியீடு அல்ல): ',
      noticeBody: 'ஆசிரியர் ஒப்புதல் மற்றும் DGE எழுத்துப்பூர்வ அனுமதி நிலுவையில் உள்ளது (0/138 வெளியீட்டு அனுமதி).',
      tabAll: 'அனைத்தும் (138)',
      tabGeom: 'வடிவியல் மதிப்பாய்வு (9)',
      prev: '← முந்தைய',
      next: 'அடுத்தது →',
      studentKicker: 'மாணவர் பார்வை வடிவம்',
      quickTitle: 'விரைவுத் தீர்வு (Quick Solution)',
      stepsTitle: 'படிப்படியான தீர்வு',
      stepLabel: 'படி',
      answerTitle: 'இறுதி விடை',
      deeplyTitle: 'ஆழமாகப் புரிந்துகொள்க (Understand Deeply)',
      reviewMetaTitle: 'மதிப்பாய்வு விவரங்கள் & சரிபார்ப்பு ஆதாரங்கள் (தனிப்பிரிவு)',
      incompleteBanner: 'சரிபார்க்கப்பட்ட முழுமையான வினா வாசகம் இன்னும் கிடைக்கவில்லை (மூல சரிபார்ப்பு நிலுவையில்). கீழே காட்டப்படுவது கருத்துத் தலைப்பு / பகுப்பாய்வுக் குறிப்பு மட்டுமே — முழு வினா அல்ல.',
      partialScopeBadge: 'தேர்வுக்குரிய பகுதித் திருத்தம்',
      compulsoryBadge: 'கட்டாய வினா',
      marksSuffix: 'மதிப்பெண்',
      geomBadge: 'வடிவியல் ஆசிரியர் மதிப்பாய்வு அவசியம்',
      diagramTitle: 'படம் / வரைபடம்',
      geomChecklistTitle: 'வடிவியல் ஆசிரியர் சரிபார்ப்புப் பட்டியல் (மனித ஒப்புதல் கட்டாயம்)'
    }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMathInto(container, latexStr, fallbackPlain) {
    container.innerHTML = '';
    var src = (latexStr || '').trim();
    if (!src) {
      if (fallbackPlain) {
        var fb = document.createElement('div');
        fb.textContent = fallbackPlain;
        container.appendChild(fb);
      }
      return;
    }
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(src, container, {
          displayMode: true,
          throwOnError: true,
          strict: 'ignore'
        });
        return;
      } catch (err) {
        // Fallback safely to plain text
      }
    }
    var plain = document.createElement('div');
    plain.textContent = fallbackPlain || src;
    container.appendChild(plain);
  }

  function getFilteredRecords() {
    if (!state.payload) return [];
    var recs = state.payload.records;
    if (state.filter === 'all') return recs;
    if (state.filter === 'geometry') {
      return recs.filter(function (r) { return r.geometry_review && r.geometry_review.required; });
    }
    return recs.filter(function (r) { return String(r.examination_year) === state.filter; });
  }

  function parseHash() {
    var raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) return {};
    var out = {};
    raw.split('&').forEach(function (kv) {
      var parts = kv.split('=');
      if (parts.length === 2) {
        out[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1]);
      }
    });
    return out;
  }

  function updateHash() {
    if (!state.selectedId) return;
    var target = '#id=' + encodeURIComponent(state.selectedId) + '&lang=' + encodeURIComponent(state.lang) + '&filter=' + encodeURIComponent(state.filter);
    if (window.location.hash !== target) {
      window.history.replaceState(null, '', target);
    }
  }

  function setLanguage(lang) {
    state.lang = lang === 'ta' ? 'ta' : 'en';
    document.documentElement.lang = state.lang;
    updateHash();
    renderAll();
  }

  function setFilter(filterKey) {
    state.filter = filterKey;
    var list = getFilteredRecords();
    if (list.length && !list.some(function (r) { return r.exam_question_id === state.selectedId; })) {
      state.selectedId = list[0].exam_question_id;
    }
    updateHash();
    renderAll();
  }

  function selectQuestion(eid) {
    if (!state.byId[eid]) return;
    state.selectedId = eid;
    var list = getFilteredRecords();
    if (!list.some(function (r) { return r.exam_question_id === eid; })) {
      state.filter = String(state.byId[eid].examination_year);
    }
    updateHash();
    renderAll();
  }

  function renderAll() {
    var t = UI_TEXT[state.lang];
    document.getElementById('brand-sub').textContent = t.brandSub;
    document.getElementById('preview-notice').innerHTML =
      '<strong>' + esc(t.noticePrefix) + '</strong>' + esc(t.noticeBody) +
      ' <span class="hash-inline">SHA-256: <code>' + esc(state.payload.canonical_payload_sha256.slice(0, 12)) + '…</code></span>';

    document.getElementById('btn-lang-en').classList.toggle('active', state.lang === 'en');
    document.getElementById('btn-lang-ta').classList.toggle('active', state.lang === 'ta');
    document.getElementById('btn-lang-en').setAttribute('aria-pressed', String(state.lang === 'en'));
    document.getElementById('btn-lang-ta').setAttribute('aria-pressed', String(state.lang === 'ta'));

    var tabs = [
      { key: '2024', label: '2024 (7722)' },
      { key: '2025', label: '2025 (8512)' },
      { key: '2026', label: '2026 (9212)' },
      { key: 'geometry', label: t.tabGeom, cls: 'geom-tab' },
      { key: 'all', label: t.tabAll }
    ];
    var filterBar = document.getElementById('filter-bar');
    filterBar.innerHTML = '';
    tabs.forEach(function (tab) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-btn' + (tab.cls ? ' ' + tab.cls : '') + (state.filter === tab.key ? ' active' : '');
      btn.textContent = tab.label;
      btn.dataset.filter = tab.key;
      btn.addEventListener('click', function () { setFilter(tab.key); });
      filterBar.appendChild(btn);
    });

    var list = getFilteredRecords();
    var idx = list.findIndex(function (r) { return r.exam_question_id === state.selectedId; });
    if (idx < 0 && list.length) {
      idx = 0;
      state.selectedId = list[0].exam_question_id;
    }

    document.getElementById('qnav-count').textContent = (idx + 1) + ' / ' + list.length;
    var chipsEl = document.getElementById('qnav-chips');
    chipsEl.innerHTML = '';
    list.forEach(function (r) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'qchip' +
        (r.exam_question_id === state.selectedId ? ' active' : '') +
        (r.compulsory ? ' compulsory' : '') +
        (r.geometry_review && r.geometry_review.required ? ' geom' : '');
      b.dataset.eid = r.exam_question_id;
      var labelPrefix = (state.filter === 'geometry' || state.filter === 'all') ? (r.examination_year + ' ') : '';
      b.textContent = labelPrefix + 'Q' + r.question_number;
      b.addEventListener('click', function () { selectQuestion(r.exam_question_id); });
      chipsEl.appendChild(b);
    });

    var rec = list[idx];
    if (!rec) return;
    var ver = state.payload.verification_by_id[rec.exam_question_id];

    var chName = state.lang === 'ta' ? rec.chapter_name_ta : rec.chapter_name_en;
    document.getElementById('breadcrumbs').textContent =
      'G10 Exam Review › ' + rec.examination_year + ' (' + rec.paper_code + ') › ' + rec.part + ' › Q' + rec.question_number + ' · Ch ' + rec.chapter + ' ' + chName;

    var prevBtn = document.getElementById('btn-prev');
    var nextBtn = document.getElementById('btn-next');
    prevBtn.textContent = t.prev;
    nextBtn.textContent = t.next;
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= list.length - 1;
    prevBtn.onclick = function () { if (idx > 0) selectQuestion(list[idx - 1].exam_question_id); };
    nextBtn.onclick = function () { if (idx < list.length - 1) selectQuestion(list[idx + 1].exam_question_id); };

    renderStudentCard(rec, ver, t);
    renderReviewMetaCard(rec, ver, t);
  }

  function renderStudentCard(rec, ver, t) {
    var card = document.getElementById('student-card');
    var lang = state.lang;

    var pills = [
      '<span class="pill">' + esc(rec.examination_year) + ' · Q' + esc(rec.question_number) + '</span>',
      '<span class="pill">' + esc(rec.marks) + ' ' + esc(t.marksSuffix) + '</span>',
      '<span class="pill">Ch ' + esc(rec.chapter) + ': ' + esc(lang === 'ta' ? rec.chapter_name_ta : rec.chapter_name_en) + '</span>'
    ];
    if (rec.compulsory) {
      pills.push('<span class="pill compulsory">★ ' + esc(t.compulsoryBadge) + '</span>');
    }
    if (rec.partial_scope_fix && rec.partial_scope_fix.applied) {
      pills.push('<span class="pill scope">' + esc(t.partialScopeBadge) + ': ' + esc(rec.partial_scope_fix.scope_label) + '</span>');
    }
    if (rec.geometry_review && rec.geometry_review.required) {
      pills.push('<span class="pill geom">' + esc(t.geomBadge) + '</span>');
    }

    var qText = lang === 'ta' ? rec.question_ta : rec.question_en;
    var qStatus = lang === 'ta' ? rec.question_ta_status : rec.question_en_status;
    var isIncomplete = !qText || String(qStatus).indexOf('incomplete') === 0;

    var qHtml = '';
    if (isIncomplete) {
      qHtml += '<div class="incomplete-banner" data-testid="incomplete-question-banner">' + esc(t.incompleteBanner) + '</div>';
      var fallbackDesc = lang === 'ta'
        ? ((rec.concept_ta ? rec.concept_ta + ' — ' : '') + rec.analytical_descriptor_en)
        : rec.analytical_descriptor_en;
      qHtml += '<p class="question-text" data-testid="question-text">' + esc(fallbackDesc) + '</p>';
    } else {
      qHtml += '<p class="question-text" data-testid="question-text">' + esc(qText) + '</p>';
    }

    var diagHtml = '';
    var diagApi = window.EXAM_PREVIEW_DIAGRAMS;
    var svgMarkup = diagApi && (diagApi.renderDiagram ? diagApi.renderDiagram(rec.exam_question_id, lang) : (diagApi.renderSvg ? diagApi.renderSvg(rec.exam_question_id, lang) : null));
    if (svgMarkup) {
      diagHtml = '<div class="diagram-box" data-testid="diagram-box">' + svgMarkup +
        '<div class="diagram-caption">' + esc(t.diagramTitle) + ' — ' + esc(rec.exam_question_id) + '</div></div>';
    } else if (rec.diagram && (rec.diagram.live_figure_src || rec.diagram.live_figure_src_ta)) {
      var figRel = (lang === 'ta' && rec.diagram.live_figure_src_ta) ? rec.diagram.live_figure_src_ta : rec.diagram.live_figure_src;
      var figPath = '/site/' + String(figRel).replace(/^\.\//, '');
      diagHtml = '<div class="diagram-box" data-testid="diagram-box">' +
        '<img class="live-figure-img" src="' + esc(figPath) + '" alt="' + esc(rec.diagram.live_figure_alt || rec.exam_question_id) + '"/>' +
        '</div>';
    }

    var quickText = lang === 'ta' ? rec.quick_solution_ta : rec.quick_solution_en;
    var deeplyText = lang === 'ta' ? rec.understand_deeply_ta : rec.understand_deeply_en;

    card.innerHTML =
      '<div class="section-kicker">' + esc(t.studentKicker) + '</div>' +
      '<div class="question-meta-pills">' + pills.join('') + '</div>' +
      qHtml +
      '<div id="question-math-slot"></div>' +
      diagHtml +
      '<div class="callout-box callout-quick" data-testid="quick-solution">' +
        '<div class="callout-title">' + esc(t.quickTitle) + '</div>' +
        '<div>' + esc(quickText) + '</div>' +
      '</div>' +
      '<div class="section-kicker" style="margin-top:12px;">' + esc(t.stepsTitle) + ' (' + rec.steps.length + ')</div>' +
      '<ol class="steps-list" id="steps-list"></ol>' +
      '<div class="final-answer-card" data-testid="final-answer">' +
        '<div class="final-answer-label">' + esc(t.answerTitle) + '</div>' +
        '<div class="math-scroll" tabindex="0" id="final-answer-math"></div>' +
        '<div class="final-answer-plain" id="final-answer-plain"></div>' +
      '</div>' +
      '<div class="callout-box callout-deeply" data-testid="understand-deeply">' +
        '<div class="callout-title">' + esc(t.deeplyTitle) + '</div>' +
        '<div>' + esc(deeplyText) + '</div>' +
      '</div>';

    if (rec.question_math) {
      var qmWrap = document.createElement('div');
      qmWrap.className = 'math-scroll';
      qmWrap.tabIndex = 0;
      renderMathInto(qmWrap, rec.question_math, '');
      document.getElementById('question-math-slot').appendChild(qmWrap);
    }

    var stepsList = document.getElementById('steps-list');
    rec.steps.forEach(function (st) {
      var li = document.createElement('li');
      li.className = 'step-item';
      var stText = lang === 'ta' ? st.ta : st.en;
      var stMath = lang === 'ta' ? (st.math_ta || st.math_en) : st.math_en;
      var stEq = lang === 'ta' ? (st.eq_ta || st.eq_en) : st.eq_en;

      li.innerHTML =
        '<div class="step-num">' + esc(t.stepLabel) + ' ' + esc(st.step_number) + '</div>' +
        '<div class="step-text">' + esc(stText) + '</div>';

      if (stMath || stEq) {
        var ms = document.createElement('div');
        ms.className = 'math-scroll';
        ms.tabIndex = 0;
        renderMathInto(ms, stMath, stEq);
        li.appendChild(ms);
      }
      stepsList.appendChild(li);
    });

    var ansMath = lang === 'ta' ? (rec.final_answer_math_ta || rec.final_answer_math_en) : rec.final_answer_math_en;
    var ansPlain = lang === 'ta' ? (rec.final_answer_ta || rec.final_answer_en) : rec.final_answer_en;
    var ansMathEl = document.getElementById('final-answer-math');
    if (ansMath) {
      renderMathInto(ansMathEl, ansMath, ansPlain);
    } else {
      ansMathEl.style.display = 'none';
    }
    document.getElementById('final-answer-plain').textContent = ansPlain;
  }

  function renderReviewMetaCard(rec, ver, t) {
    var box = document.getElementById('review-meta-card');

    var mathCls = ver.automated_math_status === 'passed' ? 'ok' : (ver.automated_math_status === 'needs_human_geometry_review' ? 'warn' : 'block');
    var langCls = ver.automated_language_check_status === 'passed_automated_checks' ? 'ok' : (ver.automated_language_check_status.indexOf('needs_review') === 0 ? 'warn' : 'block');

    var tidsText = rec.referenced_triggle_ids && rec.referenced_triggle_ids.length
      ? rec.referenced_triggle_ids.join(', ')
      : 'None (worked-example / concept-level origin)';

    var weText = rec.worked_example_provenance && rec.worked_example_provenance.worked_example_ref
      ? rec.worked_example_provenance.worked_example_ref + ' (provenance metadata only — no student Worked Examples section)'
      : 'N/A';

    var patchesText = rec.patches_applied && rec.patches_applied.length
      ? rec.patches_applied.map(function (p) { return p.patch_id; }).join(', ')
      : 'None';

    var geomHtml = '';
    if (rec.geometry_review && rec.geometry_review.required) {
      var qs = (rec.geometry_review.teacher_review_questions || []).map(function (q) {
        return '<li>' + esc(q) + '</li>';
      }).join('');
      geomHtml =
        '<div class="geom-checklist" data-testid="geometry-checklist">' +
          '<strong>' + esc(t.geomChecklistTitle) + '</strong>' +
          '<div><strong>Topic:</strong> ' + esc(rec.geometry_review.theorem_or_construction) + '</div>' +
          '<div><strong>Measurements checked:</strong> ' + esc(rec.geometry_review.measurements_verified) + '</div>' +
          (qs ? '<ul>' + qs + '</ul>' : '') +
        '</div>';
    }

    box.innerHTML =
      '<div class="review-meta-title">' + esc(t.reviewMetaTitle) + '</div>' +
      '<div class="status-grid">' +
        '<div class="status-box ' + mathCls + '" data-testid="status-math">' +
          '<strong>Automated Math Checks (ExamGuard V0.3)</strong>' +
          esc(ver.automated_math_status) +
        '</div>' +
        '<div class="status-box ' + langCls + '" data-testid="status-lang">' +
          '<strong>Automated Language Checks (Narrow Scope)</strong>' +
          esc(ver.automated_language_check_status) +
          '<div style="font-size:11px;margin-top:2px;opacity:0.9;">' + esc(ver.automated_language_check_scope_note) + '</div>' +
        '</div>' +
        '<div class="status-box warn" data-testid="status-human">' +
          '<strong>Human Editorial & Teacher Review</strong>' +
          'pending (human_editorial_approval: false)' +
        '</div>' +
        '<div class="status-box block" data-testid="status-pub">' +
          '<strong>Publication Clearance</strong>' +
          esc(ver.publication_status) + ' (publication_cleared: false)' +
        '</div>' +
      '</div>' +
      '<div class="meta-kv">' +
        '<div><span class="k">Exam ID:</span> ' + esc(rec.exam_question_id) + ' · <span class="k">PDF Page:</span> ' + esc(rec.source_pdf_page) + '</div>' +
        '<div><span class="k">Classification:</span> ' + esc(rec.classification) + ' · <span class="k">Source Type:</span> ' + esc(rec.source_type) + '</div>' +
        '<div><span class="k">Mapping Scope:</span> ' + esc(rec.reuse_scope) + '</div>' +
        '<div><span class="k">Referenced Triggle IDs:</span> ' + esc(tidsText) + '</div>' +
        '<div><span class="k">Worked-Example Provenance:</span> ' + esc(weText) + '</div>' +
        '<div><span class="k">Question Wording Status:</span> EN=' + esc(rec.question_en_status) + ' | TA=' + esc(rec.question_ta_status) + '</div>' +
        '<div><span class="k">Patches Applied:</span> ' + esc(patchesText) + '</div>' +
      '</div>' +
      geomHtml +
      '<div class="hash-footer" data-testid="payload-hash">Canonical Records SHA-256: ' + esc(state.payload.canonical_payload_sha256) + '</div>';
  }

  function applyHashFromUrl() {
    if (!state.payload) return;
    var h = parseHash();
    if (h.lang === 'ta' || h.lang === 'en') state.lang = h.lang;
    if (h.filter && ['2024', '2025', '2026', 'geometry', 'all'].indexOf(h.filter) >= 0) {
      state.filter = h.filter;
    }
    if (h.id && state.byId[h.id]) {
      state.selectedId = h.id;
      if (!h.filter) state.filter = String(state.byId[h.id].examination_year);
    } else if (!state.selectedId) {
      var first = getFilteredRecords()[0];
      state.selectedId = first ? first.exam_question_id : state.payload.records[0].exam_question_id;
    }
    document.documentElement.lang = state.lang;
    updateHash();
    renderAll();
  }

  function init() {
    document.getElementById('btn-lang-en').addEventListener('click', function () { setLanguage('en'); });
    document.getElementById('btn-lang-ta').addEventListener('click', function () { setLanguage('ta'); });
    window.addEventListener('hashchange', applyHashFromUrl);

    fetch('../canonical-exam-dataset-g10.json', { cache: 'no-store' })
      .then(function (resp) {
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        return resp.json();
      })
      .then(function (payload) {
        state.payload = payload;
        payload.records.forEach(function (r) { state.byId[r.exam_question_id] = r; });
        applyHashFromUrl();
        window.__EXAM_PREVIEW_READY__ = true;
      })
      .catch(function (err) {
        document.getElementById('student-card').innerHTML =
          '<div class="incomplete-banner">Failed to load canonical dataset: ' + esc(err.message) +
          '. Serve this preview via HTTP from the repository root (see run instructions).</div>';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
