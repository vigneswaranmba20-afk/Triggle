// Search only the cards already released on the current route.
(() => {
  'use strict';
  function element(tag, cls, text = '') {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  }
  function glyph(name) {
    const node = element('span', 'jade-icon');
    node.innerHTML = window.TriggleGlyph.icon(name);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }
  function button(cls, label, icon) {
    const node = element('button', cls);
    node.type = 'button';
    node.setAttribute('aria-label', label);
    if (icon) node.append(glyph(icon));
    return node;
  }

  // Carry temporary list controls across an automatic reload in this tab
  // only. Never put search text into URLs or student progress records.
  const snapshots = new WeakMap();
  function rememberGrid() {
    const snapshot = snapshots.get(document.querySelector('.jade-grid'));
    if (!snapshot) return;
    try { history.replaceState({...history.state, jadeList:snapshot()}, ''); } catch {}
  }

  function mount(grid, heading, lang, examples = false) {
    if (!grid.children.length) return;
    const ta = lang === 'ta';
    const entries = Array.from(grid.children, card => {
      const level = card.querySelector('[data-level]')?.dataset.level;
      card.append(glyph('chevron'));
      const label = card.querySelector('.jade-label').textContent.toLowerCase();
      return {card, level, label};
    });
    const size = examples ? 12 : entries.length;
    const countLabel = heading.querySelector('.exercise-count,.hub-example-count');
    const unit = countLabel.textContent.replace(/^\d+\s*/, '');
    heading.classList.add('jade-heading');
    grid.classList.add('jade-grid');
    const tools = element('div', 'jade-tools');
    const search = element('div', 'jade-search');
    const input = element('input', '');
    input.type = 'search';
    const label = examples ? (ta ? 'எடுத்துக்காட்டு தேடு' : 'Search examples')
      : (ta ? 'வினாக்களைத் தேடுக' : 'Search questions');
    input.placeholder = label + '…';
    input.setAttribute('aria-label', label);
    const clear = button('jade-clear', ta ? 'தேடலை அழி' : 'Clear search', 'close');
    clear.onclick = () => { input.value = ''; render(); input.focus(); };
    search.append(glyph('search'), input, clear);
    tools.append(search);

    let selected = '';
    const filters = element('div', 'jade-filters');
    const choices = [];
    const levels = new Set(entries.map(item => item.level).filter(Boolean));
    if (levels.size) {
      const toggle = button('jade-toggle', ta ? 'கடினநிலை வடிகட்டிகள்' : 'Difficulty filters', 'filter');
      filters.id = 'jade-filters';
      toggle.setAttribute('aria-controls', filters.id);
      toggle.setAttribute('aria-expanded', 'true');
      toggle.onclick = () => {
        filters.hidden = !filters.hidden;
        toggle.setAttribute('aria-expanded', String(!filters.hidden));
        if (filters.hidden) { selected = ''; render(); }
      };
      heading.append(toggle);
      const names = ta ? ['அனைத்தும்','எளிது','நடுத்தரம்','கடினம்'] : ['All','Easy','Medium','Hard'];
      ['', 'easy', 'medium', 'hard'].forEach((level, index) => {
        if (level && !levels.has(level)) return;
        const chip = element('button', '');
        chip.type = 'button';
        chip.dataset.filter = level;
        if (level) chip.dataset.level = level;
        chip.onclick = () => { selected = level; render(); };
        filters.append(chip);
        choices.push({chip, level, name:names[index]});
      });
      tools.append(filters);
    }
    const status = element('p', 'jade-status');
    status.setAttribute('role', 'status');
    const pager = element('nav', 'jade-pager');
    pager.setAttribute('aria-label', ta ? 'பக்கங்கள்' : 'Pagination');
    const pageLabel = element('span', '');
    const pages = element('div', 'jade-pages');
    pager.append(pageLabel, pages);
    grid.before(tools);
    grid.after(status, pager);

    let currentPage;
    snapshots.set(grid, () => ({
      url: location.href, query: input.value, filter: selected,
      collapsed: filters.hidden, page: currentPage
    }));
    function render(page = 1) {
      const query = input.value.trim().toLowerCase();
      clear.hidden = !input.value;
      const found = entries.filter(item => item.label.includes(query));
      for (const {chip,level,name} of choices) {
        const n = level ? found.filter(item => item.level === level).length : found.length;
        chip.textContent = name + ' (' + n + ')';
        chip.setAttribute('aria-pressed', String(selected === level));
      }
      const matches = found.filter(item => !selected || item.level === selected);
      const count = Math.max(1, Math.ceil(matches.length / size));
      currentPage = page = Math.min(page, count);
      const start = (page - 1) * size;
      const visible = new Set(matches.slice(start, start + size));
      entries.forEach(item => { item.card.hidden = !visible.has(item); });
      countLabel.textContent = matches.length + ' ' + unit;
      status.textContent = matches.length
        ? countLabel.textContent + ' · ' + (start + 1) + '–' + (start + visible.size)
        : (ta ? 'பொருத்தம் இல்லை' : 'No matches');
      status.classList.toggle('jade-sr', !!matches.length);
      pager.hidden = !examples;
      if (pager.hidden) return;
      pageLabel.textContent = (ta ? 'பக்கம் ' : 'Page ') + page + (ta ? ' / ' : ' of ') + count;
      pages.replaceChildren();
      function add(target, icon, label) {
        const control = button(icon ? 'jade-arrow' : '', label, icon);
        if (!icon) control.textContent = target;
        if (!icon && page === target) control.setAttribute('aria-current', 'page');
        control.disabled = target < 1 || target > count;
        control.onclick = () => {
          render(target);
          grid.querySelector(':scope > :not([hidden])')?.focus({preventScroll:true});
          grid.closest('.lesson-container')?.scrollTo(0,0);
          window.scrollTo(0,0);
        };
        pages.append(control);
      }
      add(page - 1, 'chevron', ta ? 'முந்தைய பக்கம்' : 'Previous page');
      const first = Math.max(1, Math.min(page - 1, count - 3));
      for (let i = first; i <= Math.min(first + 3, count); i++)
        add(i, null, (ta ? 'பக்கம் ' : 'Page ') + i);
      add(page + 1, 'chevron', ta ? 'அடுத்த பக்கம்' : 'Next page');
    }
    input.oninput = () => render();
    const saved = history.state?.jadeList;
    if (saved?.url === location.href) {
      const {jadeList, ...rest} = history.state;
      try { history.replaceState(rest, ''); } catch {}
      input.value = saved.query;
      selected = choices.find(item => item.level === saved.filter)?.level || '';
      filters.hidden = !!saved.collapsed;
      heading.querySelector('.jade-toggle')?.setAttribute('aria-expanded', String(!filters.hidden));
      render(saved.page);
    } else render();
  }
  window.Jade = Object.freeze({mount, glyph, rememberGrid});
})();
