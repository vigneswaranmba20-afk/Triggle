/* PROJECT EXAMPREP V3.2 — Chapter-local marks-wise bilingual Exam Questions.
   Dynamically built from verified EXACT occurrences in TriggleEchoIndex and
   canonical Grade 12 Chapter 1 records + Exam Mode step-wise marking. */
(() => {
  'use strict';

  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const DOC_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h4"/></svg>';
  const DOWN_CHEV = '<svg class="examprep-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function hasCompleteBilingualSolution(q) {
    const soc = window.SocratesGrade12?.[q.id];
    const hasSocrates = Boolean(soc && Array.isArray(soc.steps) && soc.steps.length && q.answer);
    const hasFallback = Boolean(Array.isArray(q.quick) && q.quick.length && q.answer);
    const hasBilingualPrompt = Boolean(
      Array.isArray(q.prompt) && q.prompt.length &&
      q.prompt.some(b => (b.en && b.en.trim()) || (b.math && b.math.length)) &&
      q.prompt.some(b => (b.ta && b.ta.trim()) || (b.math && b.math.length))
    );
    return hasBilingualPrompt && (hasSocrates || hasFallback);
  }

  function extractVerifiedOccurrences(itemId, grade, lang) {
    const index = window.TriggleEchoIndex;
    const raw = index?.byItem?.[itemId];
    if (!Array.isArray(raw) || !raw.length) return [];
    const byKey = new Map();
    for (const row of raw) {
      const [, slug, kind, number, , marks, bookPart] = row;
      if (kind !== 'EXACT') continue;
      const session = index.sessions?.[`${grade}/${slug}`];
      const calendar = /^(\d{4})-([a-z]{3})(?:-|$)/.exec(slug || '');
      const monthIndex = calendar ? MONTHS.indexOf(calendar[2]) : -1;
      if (!session || monthIndex < 0 || typeof number !== 'string' || !number.trim() ||
          !Number.isInteger(marks) || marks < 1) continue;
      const [sitting, en, ta, type] = session;
      if (type !== 'regular' && type !== 'supplementary') continue;
      const cleanNumber = number.trim();
      const key = `${sitting}/${cleanNumber}/${marks}`;
      const previous = byKey.get(key);
      const wholeItem = !bookPart || previous?.wholeItem;
      const bookParts = wholeItem ? [] : [...new Set([...(previous?.bookParts || []), bookPart])];
      byKey.set(key, {
        sitting,
        date: lang === 'ta' ? ta : en,
        type,
        number: cleanNumber,
        marks,
        month: Number(calendar[1]) * 12 + monthIndex,
        wholeItem,
        bookParts,
      });
    }
    return [...byKey.values()].sort((a, b) => b.month - a.month || a.number.localeCompare(b.number, 'en'));
  }

  function buildCatalog(questions, chapter, lang) {
    if (chapter !== 1 || !Array.isArray(questions) || !window.TriggleEchoIndex) {
      return { categories: [], uniqueQuestionCount: 0, totalOccurrences: 0 };
    }
    const groups = new Map();
    const uniqueIds = new Set();
    let totalOccurrences = 0;

    for (const q of questions) {
      if ((q.chapter || Number(String(q.exercise || '').split('.')[0])) !== chapter) continue;
      if (!hasCompleteBilingualSolution(q)) continue;
      const occurrences = extractVerifiedOccurrences(q.id, 12, lang);
      if (!occurrences.length) continue;
      const byMarks = new Map();
      for (const occ of occurrences) {
        if (!byMarks.has(occ.marks)) byMarks.set(occ.marks, []);
        byMarks.get(occ.marks).push(occ);
        totalOccurrences += 1;
      }
      uniqueIds.add(q.id);
      for (const [marks, occList] of byMarks.entries()) {
        if (!groups.has(marks)) groups.set(marks, []);
        groups.get(marks).push({ question: q, occurrences: occList });
      }
    }

    const categories = [...groups.entries()]
      .filter(([, entries]) => entries.length > 0)
      .sort((a, b) => a[0] - b[0])
      .map(([marks, entries]) => ({ marks, entries }));

    return {
      categories,
      uniqueQuestionCount: uniqueIds.size,
      totalOccurrences,
    };
  }

  function formatMarks(marks, lang) {
    if (lang === 'ta') return `${marks} ${marks === 1 ? 'மதிப்பெண்' : 'மதிப்பெண்கள்'}`;
    return `${marks} ${marks === 1 ? 'Mark' : 'Marks'}`;
  }

  function formatQuestionCount(count, lang) {
    if (lang === 'ta') return `${count} ${count === 1 ? 'வினா' : 'வினாக்கள்'}`;
    return `${count} ${count === 1 ? 'question' : 'questions'}`;
  }

  function renderPlainOccurrenceMeta(occurrences, lang) {
    const ta = lang === 'ta';
    const group = document.createElement('div');
    group.className = 'exam-metadata';
    for (const { date, type, number, marks, bookParts } of occurrences) {
      const examType = type === 'regular' ? (ta ? 'பொதுத் தேர்வு' : 'Public Exam')
        : type === 'supplementary' ? (ta ? 'துணைத் தேர்வு' : 'Supplementary') : '';
      if (!date || !examType || !number || !Number.isInteger(marks) || marks < 1) continue;
      const qLabel = (ta ? 'வி. ' : 'Q') + number;
      const fields = [date, examType, qLabel, formatMarks(marks, lang)];
      if (bookParts?.length) {
        const partLabel = bookParts.length === 1
          ? (ta ? 'பாடநூல் பகுதி' : 'Textbook part')
          : (ta ? 'பாடநூல் பகுதிகள்' : 'Textbook parts');
        fields.push(partLabel + ' ' + bookParts.map(p => `(${p})`).join(', '));
      }
      const line = document.createElement('div');
      line.textContent = fields.join(' · ');
      group.append(line);
    }
    return group.childElementCount ? group : null;
  }

  function renderCanonicalExamSolution(container, q, categoryMarks, ctx) {
    const { el, T, lang, math, paragraph, answerSection, releaseAsset, queueFormulaLayout } = ctx;
    const soc = window.SocratesGrade12?.[q.id];
    const hasHold = Boolean(q.assessmentHold?.includes(lang));
    const markStepLabel = count => count + ' ' + T(count === 1 ? 'mark' : 'marks', count === 1 ? 'மதிப்பெண்' : 'மதிப்பெண்கள்');

    if (soc && !hasHold && Array.isArray(soc.steps) && soc.steps.length) {
      const canonicalTotal = soc.steps.reduce((sum, step) => sum + step.m, 0);
      const heading = el('div', '', 'vp-exam-heading');
      heading.append(el('h2', T('Exam-ready solution', 'தேர்வுக்கான தீர்வு')));
      const totalPrefix = soc.key || soc.historical ? '' : T('Suggested: ', 'பரிந்துரை: ');
      const totalBadge = el('span', totalPrefix + markStepLabel(canonicalTotal), 'vp-total');
      totalBadge.dataset.canonicalTotal = String(canonicalTotal);
      heading.append(totalBadge);
      container.append(heading);

      soc.steps.forEach((step, index) => {
        const block = el('section', '', 'vp-stage');
        block.dataset.solutionStep = String(index + 1);
        const head = el('div', '', 'vp-stage-heading');
        const stepTitle = el('h3', `${index + 1}. `);
        const label = step[lang] || step.en || '';
        for (const [partIndex, piece] of label.split(/«([^»]+)»/).entries()) {
          stepTitle.append(partIndex % 2 ? math(piece, false) : piece);
        }
        const mark = el('span', markStepLabel(step.m), 'vp-mark');
        mark.dataset.marks = String(step.m);
        head.append(stepTitle, mark);
        block.append(head);
        for (const tex of step.math || []) {
          block.append(math(tex));
        }
        container.append(block);
      });

      container.append(answerSection(q.answer));

      const note = el('aside', '', 'vp-key-note');
      if (canonicalTotal !== categoryMarks) {
        const isSubpart = /-q\d+-[a-z0-9-]+$/.test(q.id);
        note.append(el('p', isSubpart
          ? T(
              `Appeared as part of a ${categoryMarks}-mark exam question. Step marks shown above reflect the canonical suggested breakdown for this subpart (${markStepLabel(canonicalTotal)}), not an official marking key.`,
              `இந்த உட்பிரிவு ${categoryMarks} மதிப்பெண் தேர்வு வினாவின் ஒரு பகுதியாகக் கேட்கப்பட்டது. மேலுள்ள படிநிலை மதிப்பெண்கள் இந்த உட்பிரிவுக்கான பரிந்துரைக்கப்பட்ட வழிகாட்டி (${markStepLabel(canonicalTotal)}); அதிகாரப்பூர்வ மதிப்பீட்டு வழிகாட்டி அல்ல.`
            )
          : T(
              `Appeared as a ${categoryMarks}-mark exam question. Step marks shown above reflect the canonical suggested breakdown (${markStepLabel(canonicalTotal)}), not an official marking key.`,
              `இந்த வினா பொதுத் தேர்வில் ${categoryMarks} மதிப்பெண் வினாவாகக் கேட்கப்பட்டது. மேலுள்ள படிநிலை மதிப்பெண்கள் பரிந்துரைக்கப்பட்ட கற்றல் வழிகாட்டி (${markStepLabel(canonicalTotal)}); அதிகாரப்பூர்வ மதிப்பீட்டு வழிகாட்டி அல்ல.`
            )));
      } else if (soc.key) {
        note.append(el('p', T(
          'Published marking scheme reference. Equivalent rigorous solutions may receive full credit.',
          'வெளியிடப்பட்ட மதிப்பீட்டு வழிகாட்டி குறிப்பு. சமமான சரியான முறைகளுக்கும் முழு மதிப்பெண் வழங்கலாம்.'
        )));
      } else {
        note.append(el('p', T(
          'Suggested step-wise mark allocation for exam study, not an official marking key.',
          'தேர்வுப் பயிற்சிக்கான பரிந்துரைக்கப்பட்ட படிநிலை மதிப்பெண் ஒதுக்கீடு; அதிகாரப்பூர்வ மதிப்பீட்டு வழிகாட்டி அல்ல.'
        )));
      }
      container.append(note);
    } else {
      // Canonical fallback (e.g., assessmentHold items without Socrates overlay).
      const heading = el('div', '', 'vp-exam-heading');
      heading.append(el('h2', T('Exam-ready solution', 'தேர்வுக்கான தீர்வு')));
      container.append(heading);
      if (hasHold) {
        container.append(el('p', T(
          'This wording affects the answer. See the solution for the complete mathematical explanation.',
          'வினாவின் சொற்றொடர் விடையைப் பாதிக்கிறது. முழுமையான கணித விளக்கத்தைக் கீழுள்ள தீர்வில் காண்க.'
        ), 'assessment-hold'));
      }
      const quickWrap = el('section', '', 'vp-stage');
      for (const block of q.quick || []) {
        quickWrap.append(paragraph(block));
      }
      container.append(quickWrap, answerSection(q.answer));
    }

    if (q.figure && q.figure.placement !== 'prompt') {
      const fig = el('figure', '', 'question-figure');
      const img = el('img');
      img.src = releaseAsset(q.figure.src);
      img.alt = q.figure.alt[lang];
      const cap = el('figcaption');
      cap.append(paragraph(q.figure.caption));
      fig.append(img, cap);
      container.append(fig);
    }

    queueFormulaLayout();
  }

  function renderLanding(catalog, ctx) {
    const { root, el, T, lang, breadcrumb } = ctx;
    root.append(breadcrumb([
      { label: T('Class 12', 'வகுப்பு 12'), hash: 'home' },
      { label: T('Chapter 1', 'அத்தியாயம் 1'), hash: 'chapter-1' },
    ]));

    const header = el('header', '', 'examprep-header');
    header.append(
      el('h1', T('Exam Questions', 'தேர்வு வினாக்கள்')),
      el('p', T('Applications of Matrices and Determinants', 'அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்'), 'examprep-sub')
    );
    root.append(header);

    if (!catalog.categories.length) {
      root.append(el('p', T(
        'No verified public examination questions are currently available for this chapter.',
        'இந்த அத்தியாயத்திற்குச் சரிபார்க்கப்பட்ட பொதுத் தேர்வு வினாக்கள் தற்போது இல்லை.'
      ), 'examprep-empty'));
      return;
    }

    const grid = el('nav', '', 'examprep-marks-grid');
    grid.setAttribute('aria-label', T('Exam question mark categories', 'தேர்வு வினா மதிப்பெண் பிரிவுகள்'));

    for (const cat of catalog.categories) {
      const tile = el('a', '', 'examprep-mark-tile');
      tile.href = `#exam-questions-1/marks-${cat.marks}`;
      tile.dataset.marksCategory = String(cat.marks);
      const icon = el('span', '', 'examprep-tile-icon');
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = DOC_ICON;
      const bottom = el('span', '', 'examprep-tile-bottom');
      bottom.append(el('span', formatQuestionCount(cat.entries.length, lang)), window.Jade.glyph('chevron'));
      tile.append(icon, el('strong', formatMarks(cat.marks, lang)), bottom);
      grid.append(tile);
    }

    root.append(grid);
  }

  function renderCategory(catalog, marks, ctx) {
    const { root, el, T, lang, breadcrumb, paragraph, releaseAsset } = ctx;
    const category = catalog.categories.find(c => c.marks === marks);
    if (!category) {
      renderLanding(catalog, ctx);
      return;
    }

    root.append(breadcrumb([
      { label: T('Class 12', 'வகுப்பு 12'), hash: 'home' },
      { label: T('Chapter 1', 'அத்தியாயம் 1'), hash: 'chapter-1' },
      { label: T('Exam Questions', 'தேர்வு வினாக்கள்'), hash: 'exam-questions-1' },
    ]));

    const back = el('a', '', 'examprep-back');
    back.href = '#exam-questions-1';
    back.append(window.Jade.glyph('previous'), el('span', T('All mark categories', 'அனைத்து மதிப்பெண் பிரிவுகள்')));
    root.append(back);

    const header = el('header', '', 'examprep-header');
    header.append(
      el('h1', formatMarks(marks, lang)),
      el('p', `${T('Exam Questions', 'தேர்வு வினாக்கள்')} · ${formatQuestionCount(category.entries.length, lang)}`, 'examprep-sub')
    );
    root.append(header);

    const list = el('div', '', 'examprep-list');
    list.dataset.marksCategory = String(marks);

    category.entries.forEach(({ question: q, occurrences }, index) => {
      const numStr = String(index + 1).padStart(2, '0');
      const card = el('article', '', 'examprep-card');
      card.id = `examprep-q-${q.id}`;
      card.dataset.examQuestionId = q.id;

      const body = el('div', '', 'examprep-body');
      const meta = el('div', '', 'examprep-meta');
      meta.append(
        el('span', T(`Question ${numStr}`, `வினா ${numStr}`), 'examprep-num'),
        el('span', formatMarks(marks, lang))
      );
      body.append(meta);

      const occNode = renderPlainOccurrenceMeta(occurrences, lang);
      if (occNode) body.append(occNode);

      const promptWrap = el('div', '', 'examprep-prompt');
      for (const block of q.prompt) {
        promptWrap.append(paragraph(block, { displayIntegrals: true }));
      }
      if (q.figure && q.figure.placement === 'prompt') {
        const fig = el('figure', '', 'question-figure');
        const img = el('img');
        img.src = releaseAsset(q.figure.src);
        img.alt = q.figure.alt[lang];
        const cap = el('figcaption');
        cap.append(paragraph(q.figure.caption));
        fig.append(img, cap);
        promptWrap.append(fig);
      }
      body.append(promptWrap);

      if (Array.isArray(q.options) && q.options.length) {
        const optList = el('ol', '', 'examprep-options');
        optList.setAttribute('aria-label', T('Answer choices', 'விடைத் தெரிவுகள்'));
        q.options.forEach((opt, optIdx) => {
          const li = el('li');
          li.append(el('span', `(${optIdx + 1})`, 'examprep-opt-code'));
          const optBody = el('div', '', 'examprep-opt-body');
          optBody.append(paragraph(opt));
          li.append(optBody);
          optList.append(li);
        });
        body.append(optList);
      }

      const details = el('details', '', 'examprep-disclosure');
      const summary = el('summary', '', 'examprep-summary');
      const labels = el('span');
      labels.append(
        el('span', T('View solution', 'விடையைக் காண்க'), 'examprep-open-label'),
        el('span', T('Close solution', 'விடையை மூடுக'), 'examprep-close-label')
      );
      summary.append(labels);
      summary.insertAdjacentHTML('beforeend', DOWN_CHEV);

      const answerWrap = el('div', '', 'examprep-answer');
      let rendered = false;
      const populate = () => {
        if (rendered) return;
        rendered = true;
        renderCanonicalExamSolution(answerWrap, q, marks, ctx);
        const closeBtn = el('button', T('Close solution', 'விடையை மூடுக'), 'examprep-hide-bottom');
        closeBtn.type = 'button';
        closeBtn.onclick = () => {
          details.open = false;
          summary.focus({ preventScroll: true });
          summary.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        };
        answerWrap.append(closeBtn);
      };
      details.addEventListener('toggle', () => {
        if (details.open) populate();
      });

      details.append(summary, answerWrap);
      card.append(body, details);
      list.append(card);
    });

    root.append(list);
    ctx.queueFormulaLayout();
  }

  function render(routeId, ctx) {
    if (routeId !== 'exam-questions-1' && !/^exam-questions-1\/marks-\d+$/.test(routeId)) {
      return false;
    }
    const catalog = buildCatalog(ctx.questions, 1, ctx.lang);
    const match = routeId.match(/^exam-questions-1\/marks-(\d+)$/);
    if (match) {
      renderCategory(catalog, Number(match[1]), ctx);
    } else {
      renderLanding(catalog, ctx);
    }
    return true;
  }

  function summary(questions, chapter, lang) {
    return buildCatalog(questions, chapter, lang);
  }

  function captureState(root) {
    const route = root.dataset.route || '';
    if (!/^exam-questions-1\/marks-\d+$/.test(route)) return null;
    const headerHeight = document.querySelector('body > header')?.offsetHeight || 64;
    const cards = [...root.querySelectorAll('.examprep-card[data-exam-question-id]')];
    const anchor = cards.find(c => c.getBoundingClientRect().bottom > headerHeight + 8) || null;
    const expandedIds = [...root.querySelectorAll('.examprep-card details[open]')]
      .map(d => d.closest('[data-exam-question-id]')?.dataset.examQuestionId)
      .filter(Boolean);
    return {
      route,
      expandedIds,
      anchorId: anchor?.dataset.examQuestionId || null,
      anchorTop: anchor ? anchor.getBoundingClientRect().top : null,
    };
  }

  function restoreState(root, state) {
    if (!state || root.dataset.route !== state.route) return;
    for (const id of state.expandedIds) {
      const details = root.querySelector(
        `.examprep-card[data-exam-question-id="${CSS.escape(id)}"] > details`
      );
      if (details && !details.open) {
        details.open = true;
        details.dispatchEvent(new Event('toggle'));
      }
    }
    if (state.anchorId && state.anchorTop !== null) {
      const next = root.querySelector(
        `.examprep-card[data-exam-question-id="${CSS.escape(state.anchorId)}"]`
      );
      if (next) {
        window.scrollBy(0, next.getBoundingClientRect().top - state.anchorTop);
      }
    }
  }

  window.G12ExamQuestions = Object.freeze({ summary, render, captureState, restoreState });
})();
