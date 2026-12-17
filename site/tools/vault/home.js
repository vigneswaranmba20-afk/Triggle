'use strict';
try { localStorage.removeItem('triggle-exam-g12-progress-v1'); } catch { /* Storage unavailable. */ }
(() => {
  let lang = new URLSearchParams(location.search).get('lang');
  try { lang ||= localStorage.getItem('triggle-language'); } catch {}
  function show(value) {
    const ta = value === 'ta';
    const language = ta ? 'ta' : 'en';
    document.documentElement.lang = language;
    document.title = ta ? 'சமச்சீர் கணிதம்' : 'Samacheer Maths';
    document.getElementById('discoveryView').replaceChildren(
      document.getElementById('home-' + language).content.cloneNode(true));
    for (const button of document.querySelectorAll('.lang-switch button')) {
      button.classList.toggle('active', button.lang === language);
      button.setAttribute('aria-pressed', String(button.lang === language));
      button.onclick = () => show(button.lang);
    }
    try { localStorage.setItem('triggle-language', language); } catch {}
    history.replaceState(null, '', location.pathname + '?lang=' + language);
  }
  show(lang);
})();
