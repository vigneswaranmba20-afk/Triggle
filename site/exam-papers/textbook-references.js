// The website adapter embeds only the independently verified full matches.
(() => {
  'use strict';
  const references = /* VERIFIED_EXAM_REFERENCES */ {};
  window.addEventListener('triggle:lessonchange', ({ detail: { item, lang, grade } }) => {
    document.getElementById('textbookExamReference')?.remove();
    const match = Number(grade) === 10 && item && references[item.id];
    if (!match) return;
    const query = new URLSearchParams({ lang, paper: match.paper, question: match.id });
    const reference = document.createElement('a');
    reference.id = 'textbookExamReference';
    reference.className = 'difficulty-indicator';
    reference.href = './exam-papers/?' + query;
    reference.textContent = lang === 'ta'
      ? `${match.session.ta} தேர்வில் கேட்கப்பட்டது · ${match.marks} மதிப்பெண்`
      : `Asked in ${match.session.en} · ${match.marks} ${match.marks === 1 ? 'mark' : 'marks'}`;
    document.querySelector('.ver-question-meta')?.append(reference);
  });
})();
