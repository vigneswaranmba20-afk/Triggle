/* Grade 10 adapter for source-reviewed SOCRATES overlays. */
(() => {
  'use strict';

  const node = (tag, text = '', className = '') => {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  };

  let mode = 'exam';

  function recordFor(grade, item) {
    if (grade !== 10 || !/^c10-[1-8]-/.test(item.id)) return null;
    return window['TriggleG10SocratesChapter' + item.chapter]?.[item.id] || null;
  }

  function formatExplanation(text) {
    // Preserve prose and unit ratios. An explicit numeric fraction uses the
    // existing inline fraction syntax, and the renderer escapes the copy.
    const notation = text.replace(/(^|[^\p{L}\d./])([−-]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)(?![\p{L}\d/])/gu,
      (_, before, numerator, denominator) => `${before}[[${numerator}|${denominator}]]`);
    return window.TriggleNotation.render(notation);
  }

  function mount({ record, region, list, lang, steps, buildStep, appendAnswer, onModeChange, visual, mountVisual }) {
    const ta = lang === 'ta';
    const t = (en, tamil) => ta ? tamil : en;
    const marks = count => count + ' ' + t(count === 1 ? 'mark' : 'marks', count === 1 ? 'மதிப்பெண்' : 'மதிப்பெண்கள்');
    const total = record.stages.reduce((sum, stage) => sum + stage.marks, 0);
    const toolbar = node('div', '', 'vp-toggle');
    toolbar.setAttribute('role', 'group');
    toolbar.setAttribute('aria-label', t('Solution mode', 'தீர்வு முறை'));
    const panel = node('div', '', 'vp-exam-heading');
    const heading = node('h2');
    const badge = node('span', (record.historicalMarks ? '' : t('Suggested: ', 'பரிந்துரை: ')) + marks(total), 'vp-total');
    panel.append(heading, badge);
    const controls = [
      ['exam', t('Exam Mode', 'தேர்வு முறை')],
      ['detailed', t('Detailed Mode', 'விரிவான முறை')]
    ].map(([value, label]) => {
      const button = node('button', label);
      button.type = 'button';
      button.dataset.mode = value;
      button.setAttribute('aria-controls', list.id);
      button.addEventListener('click', () => {
        mode = value;
        render();
        onModeChange();
      });
      toolbar.append(button);
      return button;
    });
    const chrome = node('div', '', 'g10-socrates-chrome');
    chrome.append(toolbar, panel);
    region.prepend(chrome);
    region.classList.add('g10-socrates');

    function explanation(title, copy, key) {
      const item = node('li', '', 'vp-stage');
      item.dataset.solutionStage = key;
      const paragraph = node('p');
      paragraph.innerHTML = formatExplanation(copy[lang]);
      item.append(node('h3', title), paragraph);
      return item;
    }

    function render() {
      const exam = mode === 'exam';
      const placement = visual?.[mode];
      let visualStage;
      controls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
      heading.textContent = exam ? t('Exam-ready solution', 'தேர்வுக்கான தீர்வு') : t('Understand the solution', 'தீர்வைப் புரிந்துகொள்க');
      badge.hidden = !exam;
      list.dataset.mode = mode;
      list.dataset.total = String(total);

      const rows = document.createDocumentFragment();
      if (!exam) {
        const understand = explanation(t('Understand', 'புரிந்துகொள்க'), record.understand, 'understand');
        rows.append(
          understand,
          explanation(t('Plan', 'திட்டமிடுக'), record.plan, 'plan')
        );
        if (placement === 'understand') visualStage = understand;
      }
      record.stages.forEach((stage, stageIndex) => {
        const section = node('li', '', 'vp-stage');
        section.dataset.solutionStep = String(stageIndex + 1);
        const head = node('div', '', 'vp-stage-heading');
        const working = node('ol', '', 'g10-socrates-working');
        stage.indexes.forEach(index => {
          const row = buildStep(steps[index], index, record.working?.[index]);
          row.dataset.sourceStep = String(index);
          if (!head.childElementCount) {
            const reason = row.querySelector('.step-reason');
            const title = node('h3', (stageIndex + 1) + '. ');
            if (stage.title) title.append(stage.title[lang]);
            else {
              title.append(...Array.from(reason.childNodes, child => child.cloneNode(true)));
              if (reason.lang) title.lang = reason.lang;
              reason.hidden = true;
            }
            head.append(title);
          }
          working.append(row);
        });
        if (exam) {
          const mark = node('span', marks(stage.marks), 'vp-mark');
          mark.dataset.marks = String(stage.marks);
          head.append(mark);
        }
        section.append(head, working);
        if (placement === stageIndex + 1) visualStage = section;
        rows.append(section);
      });
      if (!exam) rows.append(explanation(t('Look back and verify', 'மீண்டும் பார்த்துச் சரிபார்க்க'), record.verify, 'verify'));
      appendAnswer(rows);
      if (exam) rows.append(node('li', record.historicalMarks
        ? t('The total comes from a verified exam appearance. The stage allocation is suggested.', 'மொத்த மதிப்பெண் சரிபார்க்கப்பட்ட தேர்வு வினாவிலிருந்து பெறப்பட்டது. படிநிலை ஒதுக்கீடு பரிந்துரைக்கப்பட்டது.')
        : t('Suggested practice marks and stage allocation.', 'பரிந்துரைக்கப்பட்ட பயிற்சி மதிப்பெண்களும் படிநிலை ஒதுக்கீடும்.'), 'vp-key-note'));
      list.replaceChildren(rows);
      if (visualStage) mountVisual(visualStage);
    }

    render();
  }

  function clear(region, list) {
    region.querySelector('.g10-socrates-chrome')?.remove();
    region.classList.remove('g10-socrates');
    delete list.dataset.mode;
    delete list.dataset.total;
  }

  window.TriggleG10Socrates = { recordFor, mount, clear };
})();
