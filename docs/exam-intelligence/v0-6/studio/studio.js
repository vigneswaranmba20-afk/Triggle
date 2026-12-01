/**
 * Teacher Review Studio V1.0 — Controller
 * Project Exam Intelligence V0.6 | VER labs | Samacheer Maths
 *
 * - Loads exact canonical V0.6 payload (../canonical-exam-dataset-g10-v0-6.json)
 * - Zero questions approved by default
 * - Persists separated reviewer decisions in localStorage with per-record SHA-256 fingerprint
 * - Automatically invalidates approvals when a record's SHA-256 fingerprint changes
 * - Exports structured JSON and CSV decision ledgers
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'samacheer_exam_v06_teacher_reviews_v1';

  var state = {
    payload: null,
    byId: {},
    lang: 'en',
    year: 'all',
    chapter: 'all',
    marks: 'all',
    status: 'all',
    selectedId: null,
    decisions: {}
  };

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadDecisions() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      state.decisions = raw ? JSON.parse(raw) : {};
    } catch (_) {
      state.decisions = {};
    }
  }

  function saveDecisions() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.decisions));
    } catch (_) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function getDecisionState(rec) {
    var d = state.decisions[rec.exam_question_id];
    if (!d) {
      return {
        exists: false,
        stale: false,
        math_approved: false,
        tamil_approved: false,
        correction_requested: false,
        diagram_flagged: false,
        comment: '',
        reviewed_at: null,
        stored_fingerprint: null
      };
    }
    var isStale = d.record_fingerprint_sha256 !== rec.record_fingerprint_sha256;
    return {
      exists: true,
      stale: isStale,
      math_approved: !isStale && Boolean(d.math_approved),
      tamil_approved: !isStale && Boolean(d.tamil_approved),
      correction_requested: Boolean(d.correction_requested),
      diagram_flagged: Boolean(d.diagram_flagged),
      comment: d.comment || '',
      reviewed_at: d.reviewed_at || null,
      stored_fingerprint: d.record_fingerprint_sha256 || null
    };
  }

  function renderMathInto(el, latexStr, fallback) {
    el.innerHTML = '';
    var src = (latexStr || '').trim();
    if (!src) {
      if (fallback) {
        var d = document.createElement('div');
        d.textContent = fallback;
        el.appendChild(d);
      }
      return;
    }
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(src, el, { displayMode: true, throwOnError: true, strict: 'ignore' });
        return;
      } catch (_) {
        // Safe fallback
      }
    }
    var fb = document.createElement('div');
    fb.textContent = fallback || src;
    el.appendChild(fb);
  }

  function getFilteredRecords() {
    if (!state.payload) return [];
    return state.payload.records.filter(function (rec) {
      if (state.year !== 'all' && String(rec.examination_year) !== state.year) return false;
      if (state.chapter !== 'all' && String(rec.chapter) !== state.chapter) return false;
      if (state.marks !== 'all' && String(rec.marks) !== state.marks) return false;
      var ds = getDecisionState(rec);
      if (state.status === 'geometry' && !(rec.geometry_review && rec.geometry_review.required)) return false;
      if (state.status === 'incomplete' && rec.source_type !== 'v0_3_answer_factory') return false;
      if (state.status === 'math_passed' && rec.mathematical_verification.status !== 'passed') return false;
      if (state.status === 'math_geom' && rec.mathematical_verification.status !== 'needs_human_geometry_review') return false;
      if (state.status === 'human_pending' && (ds.math_approved && ds.tamil_approved)) return false;
      if (state.status === 'human_approved' && !(ds.math_approved || ds.tamil_approved)) return false;
      if (state.status === 'human_correction' && !ds.correction_requested) return false;
      if (state.status === 'human_diagram' && !ds.diagram_flagged) return false;
      if (state.status === 'pub_restricted' && rec.publication_permission.cleared) return false;
      return true;
    });
  }

  function parseHash() {
    var raw = (window.location.hash || '').replace(/^#/, '');
    var out = {};
    if (!raw) return out;
    raw.split('&').forEach(function (kv) {
      var parts = kv.split('=');
      if (parts.length === 2) out[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1]);
    });
    return out;
  }

  function updateHash() {
    if (!state.selectedId) return;
    var h = '#id=' + encodeURIComponent(state.selectedId) + '&lang=' + encodeURIComponent(state.lang);
    if (window.location.hash !== h) window.history.replaceState(null, '', h);
  }

  function applyHash() {
    if (!state.payload) return;
    var h = parseHash();
    if (h.lang === 'en' || h.lang === 'ta') state.lang = h.lang;
    if (h.id && state.byId[h.id]) {
      state.selectedId = h.id;
    } else if (!state.selectedId) {
      state.selectedId = state.payload.records[0].exam_question_id;
    }
    document.documentElement.lang = state.lang;
    renderAll();
  }

  function renderDashboard() {
    var recs = state.payload.records;
    var total = recs.length;
    var mathPass = 0, geomQueue = 0, incCount = 0;
    var humanMath = 0, humanTa = 0, flagged = 0, staleCount = 0;
    recs.forEach(function (r) {
      if (r.mathematical_verification.status === 'passed') mathPass++;
      if (r.geometry_review && r.geometry_review.required) geomQueue++;
      if (r.source_type === 'v0_3_answer_factory') incCount++;
      var ds = getDecisionState(r);
      if (ds.math_approved) humanMath++;
      if (ds.tamil_approved) humanTa++;
      if (ds.correction_requested || ds.diagram_flagged) flagged++;
      if (ds.stale) staleCount++;
    });

    var grid = document.getElementById('kpiGrid');
    grid.innerHTML =
      '<div class="kpi"><div class="kpi-val">' + total + '</div><div class="kpi-lbl">Total Exam Items (2024–26)</div></div>' +
      '<div class="kpi ok"><div class="kpi-val">' + mathPass + ' / ' + total + '</div><div class="kpi-lbl">Auto Math Passed (0 fail)</div></div>' +
      '<div class="kpi warn"><div class="kpi-val">' + geomQueue + '</div><div class="kpi-lbl">Geometry Queue (Human Req)</div></div>' +
      '<div class="kpi warn"><div class="kpi-val">' + incCount + '</div><div class="kpi-lbl">Withheld Verbatim (Paraphrased)</div></div>' +
      '<div class="kpi"><div class="kpi-val" data-testid="kpi-human">' + humanMath + 'M / ' + humanTa + 'T</div><div class="kpi-lbl">Session Approvals' + (staleCount ? ' (' + staleCount + ' stale)' : '') + (flagged ? ' · ' + flagged + ' flag' : '') + '</div></div>' +
      '<div class="kpi block"><div class="kpi-val">0 / ' + total + '</div><div class="kpi-lbl">Publication Cleared (Blocked)</div></div>';
  }

  function renderAll() {
    document.getElementById('btnLangEn').classList.toggle('active', state.lang === 'en');
    document.getElementById('btnLangTa').classList.toggle('active', state.lang === 'ta');
    document.getElementById('btnLangEn').setAttribute('aria-pressed', String(state.lang === 'en'));
    document.getElementById('btnLangTa').setAttribute('aria-pressed', String(state.lang === 'ta'));

    renderDashboard();

    var list = getFilteredRecords();
    var idx = list.findIndex(function (r) { return r.exam_question_id === state.selectedId; });
    if (idx < 0 && list.length) {
      idx = 0;
      state.selectedId = list[0].exam_question_id;
    }

    document.getElementById('qnavCount').textContent = list.length ? ((idx + 1) + ' / ' + list.length) : '0 / 0';

    var chips = document.getElementById('qchips');
    chips.innerHTML = '';
    list.forEach(function (r) {
      var ds = getDecisionState(r);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'qchip' +
        (r.exam_question_id === state.selectedId ? ' active' : '') +
        (r.geometry_review && r.geometry_review.required ? ' geom' : '') +
        (ds.stale ? ' stale' : (ds.correction_requested || ds.diagram_flagged ? ' flagged' : (ds.math_approved || ds.tamil_approved ? ' approved' : '')));
      b.dataset.eid = r.exam_question_id;
      b.textContent = r.examination_year + ' Q' + r.question_number;
      b.addEventListener('click', function () {
        state.selectedId = r.exam_question_id;
        updateHash();
        renderAll();
      });
      chips.appendChild(b);
    });

    var prevBtn = document.getElementById('btnPrev');
    var nextBtn = document.getElementById('btnNext');
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx < 0 || idx >= list.length - 1;
    prevBtn.onclick = function () {
      if (idx > 0) {
        state.selectedId = list[idx - 1].exam_question_id;
        updateHash();
        renderAll();
      }
    };
    nextBtn.onclick = function () {
      if (idx >= 0 && idx < list.length - 1) {
        state.selectedId = list[idx + 1].exam_question_id;
        updateHash();
        renderAll();
      }
    };

    if (!list.length) {
      document.getElementById('breadcrumbs').textContent = 'No questions match current filter criteria.';
      document.getElementById('studentCard').innerHTML = '<p>No items match the selected filter combination. Reset filters to view all 138 items.</p>';
      document.getElementById('reviewerCard').innerHTML = '';
      document.getElementById('evidenceCard').innerHTML = '';
      return;
    }

    var rec = list[idx];
    var chName = state.lang === 'ta' ? rec.chapter_name_ta : rec.chapter_name_en;
    document.getElementById('breadcrumbs').textContent =
      'Studio › ' + rec.examination_year + ' (' + rec.paper_code + ') › ' + rec.part + ' › Q' + rec.question_number + ' · Ch ' + rec.chapter + ' ' + chName;

    renderStudentCard(rec);
    renderReviewerCard(rec);
    renderEvidenceCard(rec);
  }

  function renderStudentCard(rec) {
    var lang = state.lang;
    var isTa = lang === 'ta';
    var card = document.getElementById('studentCard');

    var pills = [
      '<span class="pill">' + esc(rec.examination_year) + ' · Q' + esc(rec.question_number) + '</span>',
      '<span class="pill">' + esc(rec.marks) + (isTa ? ' மதிப்பெண்' : ' Marks') + '</span>',
      '<span class="pill">' + esc(rec.mapping_classification_v0_6) + '</span>'
    ];
    if (rec.compulsory) pills.push('<span class="pill warn">★ ' + (isTa ? 'கட்டாய வினா' : 'Compulsory') + '</span>');
    if (rec.partial_scope_fix && rec.partial_scope_fix.applied) {
      pills.push('<span class="pill ok">' + (isTa ? 'பகுதித் திருத்தம்: ' : 'Partial Fix: ') + esc(rec.partial_scope_fix.scope_label) + '</span>');
    }
    if (rec.geometry_review && rec.geometry_review.required) {
      pills.push('<span class="pill warn">' + (isTa ? 'வடிவியல் மதிப்பாய்வு' : 'Geometry Review') + '</span>');
    }

    var isWithheld = rec.source_type === 'v0_3_answer_factory';
    var qNoticeHtml = '';
    var qBodyText = '';
    if (isWithheld) {
      var para = rec.practice_question_paraphrase || {};
      qNoticeHtml =
        '<div class="source-notice" data-testid="paraphrase-notice">' +
          '<strong>' + (isTa ? 'அசல் பயிற்சி வினா மாற்று வாசகம் (DGE முழு வினா அல்ல):' : 'Original Practice-Question Paraphrase (NOT Verbatim DGE Wording):') + '</strong> ' +
          (isTa ? 'DGE எழுத்துப்பூர்வ அனுமதி நிலுவையில் உள்ளதால் அசல் தேர்வு வினா வாசகம் வெளியிடப்படவில்லை.' : 'Verbatim DGE examination wording is withheld pending written permission.') +
        '</div>';
      qBodyText = isTa ? (para.ta || rec.concept_ta) : (para.en || rec.analytical_descriptor_en);
    } else {
      qBodyText = isTa ? rec.question_ta : rec.question_en;
    }

    // Diagram rendering
    var diagHtml = '';
    var svg = window.STUDIO_DIAGRAMS && window.STUDIO_DIAGRAMS.render(rec.exam_question_id);
    if (svg) {
      var dtypeBadge = '';
      if (rec.geometry_review && rec.geometry_review.diagram_type_label_en) {
        dtypeBadge = '<div class="diagram-type-badge" data-testid="diagram-type-badge">' +
          esc(isTa ? rec.geometry_review.diagram_type_label_ta : rec.geometry_review.diagram_type_label_en) +
          '</div>';
      }
      diagHtml = '<div class="diagram-box" data-testid="diagram-box">' + dtypeBadge + svg + '</div>';
    } else if (rec.diagram && (rec.diagram.live_figure_src || rec.diagram.live_figure_src_ta)) {
      var rel = (isTa && rec.diagram.live_figure_src_ta) ? rec.diagram.live_figure_src_ta : rec.diagram.live_figure_src;
      diagHtml = '<div class="diagram-box" data-testid="diagram-box"><img style="max-width:100%;height:auto;" src="/site/' + esc(String(rel).replace(/^\.\//, '')) + '" alt="' + esc(rec.exam_question_id) + '"/></div>';
    }

    var quickText = isTa ? rec.quick_solution_ta : rec.quick_solution_en;
    var deeplyText = isTa ? rec.understand_deeply_ta : rec.understand_deeply_en;

    card.innerHTML =
      '<div class="kicker">' + (isTa ? 'மாணவர் பார்வை வடிவம்' : 'Student-Style Solution Presentation') + '</div>' +
      '<div class="pills">' + pills.join('') + '</div>' +
      qNoticeHtml +
      '<p class="question-text" data-testid="question-text">' + esc(qBodyText) + '</p>' +
      '<div id="qMathSlot"></div>' +
      diagHtml +
      '<div class="callout quick" data-testid="quick-solution"><div class="callout-title">' + (isTa ? 'விரைவுத் தீர்வு (Quick Solution)' : 'Quick Solution') + '</div><div>' + esc(quickText) + '</div></div>' +
      '<div class="kicker" style="margin-top:10px;">' + (isTa ? 'படிப்படியான தீர்வு' : 'Step-by-Step Solution') + ' (' + rec.steps.length + ')</div>' +
      '<ol class="steps-list" id="stepsList"></ol>' +
      '<div class="final-answer-box" data-testid="final-answer"><div class="kicker" style="margin-bottom:4px;">' + (isTa ? 'இறுதி விடை' : 'Final Answer') + '</div><div class="math-scroll" tabindex="0" id="ansMath"></div><div class="final-answer-plain" id="ansPlain"></div></div>' +
      '<div class="callout deeply" data-testid="understand-deeply"><div class="callout-title">' + (isTa ? 'ஆழமாகப் புரிந்துகொள்க (Understand Deeply)' : 'Understand Deeply') + '</div><div>' + esc(deeplyText) + '</div></div>';

    if (rec.question_math) {
      var qm = document.createElement('div');
      qm.className = 'math-scroll';
      renderMathInto(qm, rec.question_math, '');
      document.getElementById('qMathSlot').appendChild(qm);
    }

    var listEl = document.getElementById('stepsList');
    rec.steps.forEach(function (st) {
      var li = document.createElement('li');
      li.className = 'step-item';
      var txt = isTa ? st.ta : st.en;
      var mth = isTa ? (st.math_ta || st.math_en) : st.math_en;
      var eq = isTa ? (st.eq_ta || st.eq_en) : st.eq_en;
      li.innerHTML = '<div class="step-num">' + (isTa ? 'படி ' : 'Step ') + esc(st.step_number) + '</div><div class="step-text">' + esc(txt) + '</div>';
      if (mth || eq) {
        var ms = document.createElement('div');
        ms.className = 'math-scroll';
        ms.tabIndex = 0;
        renderMathInto(ms, mth, eq);
        li.appendChild(ms);
      }
      listEl.appendChild(li);
    });

    var ansMath = isTa ? (rec.final_answer_math_ta || rec.final_answer_math_en) : rec.final_answer_math_en;
    var ansPlain = isTa ? (rec.final_answer_ta || rec.final_answer_en) : rec.final_answer_en;
    var ansMathEl = document.getElementById('ansMath');
    if (ansMath) {
      renderMathInto(ansMathEl, ansMath, ansPlain);
    } else {
      ansMathEl.style.display = 'none';
    }
    document.getElementById('ansPlain').textContent = ansPlain;
  }

  function renderReviewerCard(rec) {
    var box = document.getElementById('reviewerCard');
    var ds = getDecisionState(rec);

    var staleHtml = ds.stale
      ? '<div class="stale-alert" data-testid="stale-approval-alert">STALE APPROVAL INVALIDATED: This record\'s SHA-256 fingerprint changed since your prior review (' + esc(ds.stored_fingerprint.slice(0, 12)) + '… → ' + esc(rec.record_fingerprint_sha256.slice(0, 12)) + '…). Re-verify and save a fresh decision.</div>'
      : '';

    box.innerHTML =
      '<div class="kicker">Teacher Review Actions (Separated from Publication Clearance)</div>' +
      staleHtml +
      '<div class="action-grid">' +
        '<button type="button" class="action-btn ' + (ds.math_approved ? 'active-ok' : '') + '" id="actMath" data-testid="act-math">' + (ds.math_approved ? '✓ ' : '○ ') + 'Approve Math Accuracy</button>' +
        '<button type="button" class="action-btn ' + (ds.tamil_approved ? 'active-ok' : '') + '" id="actTamil" data-testid="act-tamil">' + (ds.tamil_approved ? '✓ ' : '○ ') + 'Approve Tamil Wording</button>' +
        '<button type="button" class="action-btn ' + (ds.correction_requested ? 'active-danger' : '') + '" id="actCorrection" data-testid="act-correction">' + (ds.correction_requested ? '⚠ ' : '○ ') + 'Request Correction</button>' +
        '<button type="button" class="action-btn ' + (ds.diagram_flagged ? 'active-warn' : '') + '" id="actDiagram" data-testid="act-diagram">' + (ds.diagram_flagged ? '⚑ ' : '○ ') + 'Flag Diagram Issue</button>' +
      '</div>' +
      '<label for="reviewerComment" style="display:block;font-size:11.5px;font-weight:700;margin-bottom:4px;">Reviewer Comments</label>' +
      '<textarea id="reviewerComment" class="comment-box" data-testid="reviewer-comment" placeholder="Record mathematical, Tamil wording, or diagram feedback…">' + esc(ds.comment) + '</textarea>' +
      '<button type="button" class="btn-sm primary" id="btnSaveReview" data-testid="save-review">Save Review Decision</button>' +
      '<div class="saved-badge" data-testid="saved-meta">' +
        (ds.exists
          ? ('Saved: ' + esc(ds.reviewed_at) + ' · Fingerprint: ' + esc(ds.stored_fingerprint.slice(0, 14)) + '…' + (ds.stale ? ' [INVALIDATED]' : ' [VALID]'))
          : 'No human decision saved yet (default: pending).') +
      '</div>';

    var draft = {
      math_approved: ds.math_approved,
      tamil_approved: ds.tamil_approved,
      correction_requested: ds.correction_requested,
      diagram_flagged: ds.diagram_flagged
    };

    function persistDecision() {
      var comment = document.getElementById('reviewerComment').value.trim();
      var categories = [];
      if (draft.math_approved) categories.push('math_accuracy_approved');
      if (draft.tamil_approved) categories.push('tamil_wording_approved');
      if (draft.correction_requested) categories.push('correction_requested');
      if (draft.diagram_flagged) categories.push('diagram_issue_flagged');
      state.decisions[rec.exam_question_id] = {
        exam_question_id: rec.exam_question_id,
        record_fingerprint_sha256: rec.record_fingerprint_sha256,
        math_approved: draft.math_approved,
        tamil_approved: draft.tamil_approved,
        correction_requested: draft.correction_requested,
        diagram_flagged: draft.diagram_flagged,
        review_categories: categories,
        comment: comment,
        reviewed_at: new Date().toISOString()
      };
      saveDecisions();
      renderAll();
    }

    document.getElementById('actMath').onclick = function () { draft.math_approved = !draft.math_approved; persistDecision(); };
    document.getElementById('actTamil').onclick = function () { draft.tamil_approved = !draft.tamil_approved; persistDecision(); };
    document.getElementById('actCorrection').onclick = function () { draft.correction_requested = !draft.correction_requested; persistDecision(); };
    document.getElementById('actDiagram').onclick = function () { draft.diagram_flagged = !draft.diagram_flagged; persistDecision(); };
    document.getElementById('btnSaveReview').onclick = persistDecision;
  }

  function renderEvidenceCard(rec) {
    var box = document.getElementById('evidenceCard');
    var mv = rec.mathematical_verification;
    var tv = rec.tamil_semantic_verification;
    var pub = rec.publication_permission;

    var mCls = mv.status === 'passed' ? 'ok' : (mv.status === 'needs_human_geometry_review' ? 'warn' : 'block');
    var tCls = tv.audit_status === 'pass' ? 'ok' : (tv.audit_status === 'needs_correction' ? 'block' : 'warn');

    var geomHtml = '';
    if (rec.geometry_review && rec.geometry_review.required) {
      var items = (rec.geometry_review.teacher_review_questions || []).map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('');
      geomHtml =
        '<div class="geom-checklist" data-testid="geometry-checklist">' +
          '<strong>Geometry Teacher Checklist (Human Sign-Off Mandatory)</strong>' +
          '<div><strong>Topic:</strong> ' + esc(rec.geometry_review.theorem_or_construction) + '</div>' +
          '<div><strong>Measurements:</strong> ' + esc(rec.geometry_review.measurements_verified) + '</div>' +
          (items ? '<ul>' + items + '</ul>' : '') +
        '</div>';
    }

    box.innerHTML =
      '<div class="kicker">Verification &amp; Compliance Evidence</div>' +
      '<div class="status-box ' + mCls + '" data-testid="ev-math"><strong>Automated Math (TRACE ExamGuard V0.4)</strong>' + esc(mv.status) + '</div>' +
      '<div class="status-box ' + tCls + '" data-testid="ev-tamil"><strong>Tamil Parity Engine V1.0 (' + esc(tv.dimensions_passed) + ' dims)</strong>' + esc(tv.audit_status) + ' — Automated check is NOT human teacher approval.</div>' +
      '<div class="status-box block" data-testid="ev-pub"><strong>Publication &amp; Copyright Clearance</strong>' + esc(pub.status) + ' (cleared: false)</div>' +
      '<div class="meta-kv">' +
        '<div><strong>Exam ID:</strong> ' + esc(rec.exam_question_id) + ' · <strong>PDF Page:</strong> ' + esc(rec.source_pdf_page) + '</div>' +
        '<div><strong>Mapping (V0.6):</strong> ' + esc(rec.mapping_classification_v0_6) + '</div>' +
        '<div><strong>Triggle IDs:</strong> ' + esc((rec.referenced_triggle_ids || []).join(', ') || 'None') + '</div>' +
        '<div><strong>Worked-Example Provenance:</strong> ' + esc((rec.worked_example_provenance && rec.worked_example_provenance.worked_example_ref) || 'N/A') + '</div>' +
      '</div>' +
      geomHtml +
      '<div class="hash-line" data-testid="record-fp">Record SHA-256: ' + esc(rec.record_fingerprint_sha256) + '</div>' +
      '<div class="hash-line" data-testid="dataset-fp">Dataset SHA-256: ' + esc(state.payload.canonical_payload_sha256) + '</div>';
  }

  function buildExportPayload() {
    var rows = [];
    state.payload.records.forEach(function (rec) {
      var ds = getDecisionState(rec);
      if (ds.exists) {
        rows.push({
          exam_question_id: rec.exam_question_id,
          examination_year: rec.examination_year,
          question_number: rec.question_number,
          record_fingerprint_sha256: rec.record_fingerprint_sha256,
          stored_fingerprint_sha256: ds.stored_fingerprint,
          approval_valid: !ds.stale,
          math_approved: ds.math_approved,
          tamil_approved: ds.tamil_approved,
          correction_requested: ds.correction_requested,
          diagram_flagged: ds.diagram_flagged,
          comment: ds.comment,
          reviewed_at: ds.reviewed_at,
          publication_cleared: false
        });
      }
    });
    return {
      schema_version: '1.0.0',
      studio: 'Samacheer Maths Teacher Review Studio V1.0',
      canonical_payload_sha256: state.payload.canonical_payload_sha256,
      exported_at: new Date().toISOString(),
      total_decisions: rows.length,
      decisions: rows
    };
  }

  function buildExportCsv() {
    var data = buildExportPayload();
    var headers = ['exam_question_id', 'examination_year', 'question_number', 'record_fingerprint_sha256', 'approval_valid', 'math_approved', 'tamil_approved', 'correction_requested', 'diagram_flagged', 'comment', 'reviewed_at', 'publication_cleared'];
    var lines = [headers.join(',')];
    data.decisions.forEach(function (r) {
      lines.push(headers.map(function (h) {
        var val = String(r[h] == null ? '' : r[h]).replace(/"/g, '""');
        return '"' + val + '"';
      }).join(','));
    });
    return lines.join('\n') + '\n';
  }

  function triggerDownload(filename, content, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function init() {
    loadDecisions();

    document.getElementById('btnLangEn').onclick = function () { state.lang = 'en'; document.documentElement.lang = 'en'; updateHash(); renderAll(); };
    document.getElementById('btnLangTa').onclick = function () { state.lang = 'ta'; document.documentElement.lang = 'ta'; updateHash(); renderAll(); };
    document.getElementById('filterYear').onchange = function (e) { state.year = e.target.value; renderAll(); };
    document.getElementById('filterChapter').onchange = function (e) { state.chapter = e.target.value; renderAll(); };
    document.getElementById('filterMarks').onchange = function (e) { state.marks = e.target.value; renderAll(); };
    document.getElementById('filterStatus').onchange = function (e) { state.status = e.target.value; renderAll(); };

    document.querySelectorAll('.qtab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.qtab').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.status = btn.dataset.quick;
        document.getElementById('filterStatus').value = state.status;
        renderAll();
      });
    });

    document.getElementById('btnExportJson').onclick = function () {
      triggerDownload('exam-v06-teacher-reviews.json', JSON.stringify(buildExportPayload(), null, 2), 'application/json');
    };
    document.getElementById('btnExportCsv').onclick = function () {
      triggerDownload('exam-v06-teacher-reviews.csv', buildExportCsv(), 'text/csv;charset=utf-8');
    };

    window.addEventListener('hashchange', applyHash);

    fetch('../canonical-exam-dataset-g10-v0-6.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (payload) {
        state.payload = payload;
        payload.records.forEach(function (r) { state.byId[r.exam_question_id] = r; });
        applyHash();
        window.__STUDIO_API__ = {
          exportJson: buildExportPayload,
          exportCsv: buildExportCsv,
          getDecisions: function () { return state.decisions; },
          simulateFingerprintChange: function (eid, newFp) {
            if (state.byId[eid]) {
              state.byId[eid].record_fingerprint_sha256 = newFp;
              renderAll();
            }
          }
        };
        window.__STUDIO_READY__ = true;
      })
      .catch(function (err) {
        document.getElementById('studentCard').innerHTML = '<div class="stale-alert">Failed to load canonical V0.6 dataset: ' + esc(err.message) + '</div>';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
