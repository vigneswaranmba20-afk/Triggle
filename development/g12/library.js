'use strict';
window.ChapterOneLibrary = (() => {
  const base = 'library-1/';
  const originalTitle = document.title;
  const positions = new Map();
  const groups = {
    formulas: ['Definitions & Formulas','வரையறைகளும் சூத்திரங்களும்','All topics','அனைத்துத் தலைப்புகள்'],
    theorems: ['Theorems','தேற்றங்கள்','All theorems','அனைத்துத் தேற்றங்கள்']
  };
  const translate = item => item[lang];
  const label = group => T(...groups[group]);
  const url = (group, item) => base + group + (item ? '/' + item.id : '');
  const title = (group, item) => group === 'theorems'
    ? T('Theorem ','தேற்றம் ') + item.id + ' · ' + translate(item) : translate(item);

  function tiles(paths) {
    for (const group of Object.keys(groups)) {
      const icon = group === 'formulas' ? BOOK_ICON : TriggleGlyph.icon('papers');
      const tile = hubTile(url(group), icon, label(group), '');
      tile.querySelector('small').remove();
      tile.classList.add('book-tile', 'book-' + group);
      paths.append(tile);
    }
  }

  function block(item) {
    if (item.tex) {
      const node = math(item.tex);
      if (item.primary) node.classList.add('book-key');
      return node;
    }
    const node = el('p');
    translate(item).split(/@(\d+)/).forEach((part, i) => {
      node.append(i % 2 ? math(item.slots[Number(part)], false) : part);
    });
    return node;
  }

  function index(group, entries) {
    const list = el('nav','','book-list');
    list.setAttribute('aria-label',label(group));
    entries.forEach((item, i) => {
      const row = link('',url(group,item),'book-row');
      const number = group === 'theorems' ? item.id : String(i+1).padStart(2,'0');
      const arrow = Jade.glyph('chevron');
      arrow.setAttribute('aria-hidden','true');
      row.append(el('span',number,'book-number'), el('span',translate(item)),arrow);
      row.addEventListener('click', () => positions.set(group, window.scrollY));
      list.append(row);
    });
    return list;
  }

  function reader(group, entries, i) {
    const article = el('article','','book-paper');
    for (const part of entries[i].sections) {
      const section = el('section');
      section.append(el('h2',translate(part)), ...part.blocks.map(block));
      article.append(section);
    }
    const nav = el('nav','','book-pages');
    nav.setAttribute('aria-label',T('Adjacent entries','அடுத்தடுத்த பகுதிகள்'));
    for (const offset of [-1,1]) {
      const item = entries[i + offset];
      if (!item) continue;
      const next = offset === 1;
      const a = link('',url(group,item),'book-page');
      a.rel = next ? 'next' : 'prev';
      a.append(el('small',next ? T('Next →','அடுத்து →') : T('← Previous','← முந்தையது')),translate(item));
      nav.append(a);
    }
    return [article,nav];
  }

  function render(route) {
    const [,group,id] = route.split('/');
    const entries = ChapterOneBook[group];
    const i = entries.findIndex(item => item.id === id);
    const item = entries[i];
    const heading = item ? title(group,item) : label(group);
    const shell = el('div','','book-shell');
    const top = el('div','','book-top');
    const back = item ? T(...groups[group].slice(2)) : T('Chapter 1','அத்தியாயம் 1');
    top.append(link('← '+back, item ? url(group) : 'chapter-1','book-back'));
    if (item) top.append(el('span',(i+1)+' / '+entries.length,'book-number'));
    shell.append(top,el('h1',heading));
    shell.append(...(item ? reader(group,entries,i) : [index(group,entries)]));
    root.append(shell);
    document.title = heading + ' · ' + T('Chapter 1','அத்தியாயம் 1') + ' · Samacheer Maths';
    if (!item && positions.has(group)) requestAnimationFrame(() => {
      if (shell.isConnected) window.scrollTo(0,positions.get(group));
    });
  }

  function accepts(route) {
    return /^library-1\/(?:formulas|theorems)(?:\/[^/]*)?$/.test(route);
  }
  function leave() {
    if (root.querySelector('.book-shell')) document.title = originalTitle;
  }
  return {tiles, accepts, render, leave};
})();
