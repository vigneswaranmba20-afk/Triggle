// Both readers pass only the cards already available on this route.
(() => {
  'use strict';
  const element = (tag, cls, text = '') => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  };
  function glyph(name) {
    const node = element('span', 'jade-icon');
    node.innerHTML = window.TriggleGlyph.icon(name);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }

  function mount(grid, lang, examples = false) {
    const ta = lang === 'ta';
    const cards = Array.from(grid.children);
    if (!cards.length) return;
    grid.classList.add('jade-grid');
    const levels = new Map();
    const entries = cards.map(card => {
      const badge = card.querySelector('[data-level]');
      const level = badge?.dataset.level;
      if (level) levels.set(level, badge.textContent);
      card.append(glyph('chevron'));
      const label = card.querySelector('.jade-label').textContent.toLocaleLowerCase();
      return { card, level, label };
    });

    const tools = element('div', 'jade-tools');
    const search = element('label', 'jade-search');
    const input = element('input', '');
    input.type = 'search';
    const searchLabel = examples ? (ta ? 'எடுத்துக்காட்டு தேடு' : 'Search examples')
      : (ta ? 'வினா தேடு' : 'Search questions');
    input.placeholder = ta ? 'தேடு' : 'Search';
    input.setAttribute('aria-label', searchLabel);
    search.append(glyph('search'), input);
    tools.append(search);
    const filter = element('select', '');
    if (levels.size > 1) {
      const field = element('label', 'jade-filter');
      filter.setAttribute('aria-label', ta ? 'கடினநிலை' : 'Difficulty');
      filter.add(new Option(ta ? 'அனைத்தும்' : 'All levels', ''));
      for (const level of ['easy', 'medium', 'hard']) {
        if (levels.has(level)) filter.add(new Option(levels.get(level), level));
      }
      field.append(glyph('filter'), filter, glyph('down'));
      tools.append(field);
    }
    const status = element('p', 'jade-status');
    status.setAttribute('role', 'status');
    const pages = element('nav', 'jade-pages');
    pages.setAttribute('aria-label', ta ? 'பக்கங்கள்' : 'Pagination');
    grid.before(tools);
    grid.after(status, pages);

    const size = examples ? 10 : cards.length;
    function render(page = 1) {
      const query = input.value.trim().toLocaleLowerCase();
      const matches = entries.filter(item => (!filter.value || filter.value === item.level)
        && item.label.includes(query));
      const count = Math.ceil(matches.length / size);
      const start = (page - 1) * size;
      const visible = new Set(matches.slice(start, start + size));
      entries.forEach(item => { item.card.hidden = !visible.has(item); });
      status.textContent = matches.length
        ? (ta ? 'மொத்தம் ' + matches.length : matches.length + ' results') + ' · ' + (start + 1) + '–' + (start + visible.size)
        : (ta ? 'பொருத்தம் இல்லை' : 'No matches');
      status.classList.toggle('jade-sr', !!matches.length);
      pages.replaceChildren();
      pages.hidden = count < 2;
      if (pages.hidden) return;
      function add(target, icon, label) {
        const button = element('button', '', icon ? '' : String(target));
        button.type = 'button';
        if (icon) button.append(glyph(icon));
        button.setAttribute('aria-label', label);
        if (!icon && page === target) button.setAttribute('aria-current', 'page');
        button.disabled = target < 1 || target > count;
        button.onclick = () => {
          render(target);
          const first = grid.querySelector(':scope > :not([hidden])');
          first.focus({preventScroll:true});
          tools.scrollIntoView({block:'start'});
        };
        pages.append(button);
      }
      add(page - 1, 'previous', ta ? 'முந்தைய பக்கம்' : 'Previous page');
      const first = Math.max(1, Math.min(page - 1, count - 3));
      for (let i = first; i <= Math.min(first + 3, count); i++)
        add(i, null, (ta ? 'பக்கம் ' : 'Page ') + i);
      add(page + 1, 'next', ta ? 'அடுத்த பக்கம்' : 'Next page');
    }
    input.oninput = filter.onchange = () => render();
    render();
  }
  window.Jade = Object.freeze({mount, glyph});
})();
