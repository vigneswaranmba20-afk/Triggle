(() => {
  'use strict';

  let entries;
  let current;
  window.addEventListener('triggle:lessonchange', async ({ detail }) => {
    current = detail;
    document.getElementById('textbookExamReference')?.remove();
    const { item, lang, grade } = detail;
    if (Number(grade) !== 10 || !item || !/^c10-(1-1-6|2-ex2-10)-q\d+$/.test(item.id)) return;
    if (lang === 'ta' && item.id.startsWith('c10-2-ex2-10-')) return;

    entries ??= fetch('./exam-papers/intelligence.json')
      .then(response => {
        if (!response.ok) throw new Error('Exam references unavailable');
        return response.json();
      })
      .then(index => index.questions.filter(q => q.relationship?.kind === 'exact'))
      .catch(() => { entries = undefined; return []; });
    const match = (await entries).find(q => q.relationship.id === item.id);
    if (!match || current !== detail) return;
    const query = new URLSearchParams({ lang, paper: `${match.year}-mar`, question: match.id });
    const reference = document.createElement('a');
    reference.id = 'textbookExamReference';
    reference.className = 'difficulty-indicator';
    reference.href = './exam-papers/?' + query;
    reference.textContent = lang === 'ta'
      ? `மார்ச் ${match.year} தேர்வில் கேட்கப்பட்டது · ${match.marks} மதிப்பெண்`
      : `Asked in March ${match.year} · ${match.marks} mark`;
    document.querySelector('.ver-question-meta')?.append(reference);
  });
})();
