/* Student reader for source-reviewed SOCRATES overlays. */
(() => {
  'use strict';

  const node = (tag, text = '', className = '') => {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  };

  const modes = new Map();

  function recordFor(grade, item) {
    if (grade === 9) return window['TriggleG9SocratesChapter' + item.chapter]?.[item.id] || null;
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

  function mount({ intro, grade = 10, zenPilot=false, itemId, record, region, list, lang, steps, buildStep, appendAnswer, onModeChange, visual, mountVisual }) {
    const ta = lang === 'ta';
    const t = (en, tamil) => ta ? tamil : en;
    const marks = count => count + ' ' + t(count === 1 ? 'mark' : 'marks', count === 1 ? 'மதிப்பெண்' : 'மதிப்பெண்கள்');
    const total = record.stages.reduce((sum, stage) => sum + (stage.marks || 0), 0);
    const simplePilot=zenPilot&&(itemId==='c9-1-example-1-1'||total<=2);
    const toolbar = node('div', '', 'vp-toggle');
    toolbar.setAttribute('role', 'group');
    toolbar.setAttribute('aria-label', t('Solution mode', 'தீர்வு முறை'));
    const panel = node('div', '', 'vp-exam-heading');
    const heading = node('h2');
    const badgeLabel = grade === 9
      ? t('Suggested practice marks', 'பரிந்துரைக்கப்பட்ட பயிற்சி மதிப்பெண்கள்') + ' · ' + total
      : (record.historicalMarks ? '' : t('Suggested: ', 'பரிந்துரை: ')) + marks(total);
    const badge = grade===9 ? node('details','','vp-total') : node('span', badgeLabel, 'vp-total');
    if(grade===9) {
      badge.append(node('summary',badgeLabel),node('p',t(
        'VER labs practice guidance only. These marks are not official or earned. Accept equivalent methods. Credit valid work after an arithmetic slip once, provided the remaining reasoning is still valid and equally demanding. Give result credit only for a correct conclusion.',
        'VER labs பயிற்சி மதிப்பீடு. இது அதிகாரப்பூர்வ மதிப்பீட்டுத் திட்டம் அல்ல. இவை பெற்ற மதிப்பெண்கள் அல்ல. சமமான சரியான முறைகளை ஏற்கவும். ஒரு கணக்குப் பிழைக்காக மீண்டும் மதிப்பெண் குறைக்க வேண்டாம். பிந்தைய படிகள் சரியாகவும் அதே சிரமத்துடனும் இருந்தால் அவற்றுக்கு மதிப்பளிக்கவும். சரியான முடிவுக்கு மட்டுமே விடைக்கான மதிப்பெண் வழங்கவும்.')));
    }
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
        modes.set(grade, value);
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

    function sourceRow(index, exam) {
      const row=buildStep(steps[index],index,record.working?.[index]);
      if(zenPilot&&exam&&itemId==='c9-1-example-1-1'){
        const reason=row.querySelector('.step-reason');
        if(index===0){reason.textContent=t('∈ means belongs to; ∉ means does not belong to.','∈ என்பது உறுப்பு; ∉ என்பது உறுப்பு அல்ல.');row.querySelector('.step-equation').hidden=true;}
        else reason.hidden=true;
      }
      if(zenPilot&&exam&&itemId==='g9-ch1-ex1.1-q1-i'){
        const reason=row.querySelector('.step-reason');
        if(index===0)reason.textContent=t('Prime numbers have exactly two positive divisors.','பகா எண்களுக்கு இரண்டு மிகை வகுத்திகள் மட்டுமே உண்டு.');
        if(index===1)reason.textContent=t('Membership up to 100 is unambiguous.','100 வரை உறுப்புநிலையைத் தெளிவாகத் தீர்மானிக்கலாம்.');
        if(index===2)row.hidden=true; // the final answer already states the conclusion
      }
      const derivation=!exam && record.derivations?.[index];
      if(derivation){
        const equation=row.querySelector('.step-equation');
        if(derivation[lang])equation.before(node('p',derivation[lang]));
        const calculations=node('div','','structured-equation');
        calculations.innerHTML=window.TriggleNotation.render(derivation.math);
        equation.before(calculations);
      }
      return row;
    }

    function detail(title, key, rows) {
      const indexes = record.details?.[key];
      const copy = record[key];
      if (!indexes?.length && !copy) return null;
      const section = copy ? explanation(title, copy, key) : node('li', '', 'vp-stage');
      section.dataset.solutionStage = key;
      if (!copy) section.append(node('h3', title));
      if (indexes?.length) {
        const working = node('ol', '', 'g10-socrates-working');
        for (const index of indexes) {
          const row = sourceRow(index, false);
          row.dataset.sourceStep = String(index);
          working.append(row);
        }
        section.append(working);
      }
      rows.append(section);
      return section;
    }

    function render() {
      const mode = modes.get(grade) || 'exam';
      const exam = mode === 'exam';
      const placement = visual?.[mode];
      let visualStage;
      controls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
      heading.textContent = exam ? (zenPilot?t('Solution','தீர்வு'):t('Exam-ready solution', 'தேர்வுக்கான தீர்வு')) : t('Understand the solution', 'தீர்வைப் புரிந்துகொள்க');
      badge.hidden = (!exam && grade!==9) || !total;
      list.dataset.mode = mode;
      if (total) list.dataset.total = String(total);

      const rows = document.createDocumentFragment();
      if (intro) rows.append(intro.cloneNode(true));
      if (!exam) {
        const understand = detail(t('Understand', 'புரிந்துகொள்க'), 'understand', rows);
        const plan = detail(t('Plan', 'திட்டமிடுக'), 'plan', rows);
        if (placement === 'understand') visualStage = understand;
        if (placement === 'plan') visualStage = plan;
      }
      record.stages.forEach((stage, stageIndex) => {
        const indexes = exam ? stage.indexes : stage.indexes.filter(index => !record.details?.plan?.includes(index));
        if (!indexes.length) return;
        const section = node('li', '', 'vp-stage');
        section.dataset.solutionStep = String(stageIndex + 1);
        const head = node('div', '', 'vp-stage-heading');
        const working = node('ol', '', 'g10-socrates-working');
        indexes.forEach(index => {
          const row = sourceRow(index, exam);
          row.dataset.sourceStep = String(index);
          if (!head.childElementCount && !(zenPilot&&exam)) {
            const reason = row.querySelector('.step-reason');
            const title = node('h3', (stageIndex + 1) + '. ');
            if (record.unmarked) {
              // The legacy reason can contain structured math. Keep it once
              // inside its source row for notation, narration and hints.
              title.className = 'unmarked-heading';
              reason.before(title);
              title.append(reason);
            } else if (stage.title) title.append(stage.title[lang]);
            else {
              title.append(...Array.from(reason.childNodes, child => child.cloneNode(true)));
              if (reason.lang) title.lang = reason.lang;
              reason.hidden = true;
            }
            if (!record.unmarked) head.append(title);
          }
          working.append(row);
        });
        if (exam && stage.marks && !simplePilot) {
          const mark = node('span', marks(stage.marks), 'vp-mark');
          mark.dataset.marks = String(stage.marks);
          head.append(mark);
        }
        if (head.childElementCount) section.append(head);
        if(exam && grade===9 && stage.parts && !simplePilot) {
          const labels={mode:'முகடு',mean:'சராசரி',median:'இடைநிலை'};
          section.append(node('div',stage.parts.map(p=>
            '('+(ta ? labels[p.id] || p.id.replace('fig-','படம் ') : p.id)+') '+marks(p.marks)
          ).join(' · '),'part-marks'));
        }
        section.append(working);
        if (placement === stageIndex + 1) visualStage = section;
        rows.append(section);
      });
      if (!exam) detail(t('Look back and verify', 'மீண்டும் பார்த்துச் சரிபார்க்க'), 'verify', rows);
      appendAnswer(rows);
      if(zenPilot&&exam&&itemId==='c9-1-example-1-1'){
        const answer=rows.querySelector('.final-answer-value');
        const worked=Array.from(rows.querySelectorAll('.vp-stage [data-source-step]')).filter(row=>['1','2'].includes(row.dataset.sourceStep));
        if(answer&&worked.length===2){
          answer.replaceChildren(...worked.map(row=>row.querySelector('.step-equation').cloneNode(true)));
          for(const row of worked)row.hidden=true;
          for(const section of rows.querySelectorAll('.vp-stage')){
            const source=Array.from(section.querySelectorAll('[data-source-step]'));
            if(source.length&&source.every(row=>row.hidden))section.hidden=true;
          }
        }
      }
      if (exam && total && grade === 10) rows.append(node('li', record.historicalMarks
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
