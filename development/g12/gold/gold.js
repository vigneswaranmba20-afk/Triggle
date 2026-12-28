'use strict';
window.GoldLibrary = (() => {
  const groups = {
    definitions: ['Definitions','வரையறைகள்','All definitions','அனைத்து வரையறைகள்'],
    formulas: ['Formulas','சூத்திரங்கள்','All formulas','அனைத்துச் சூத்திரங்கள்'],
    theorems: ['Theorems','தேற்றங்கள்','All theorems','அனைத்துத் தேற்றங்கள்']
  };
  const modes = new Map(), scroll = new Map();
  const title = group => T(...groups[group]);
  const entries = (n, group) => GoldBooks[n].filter(item => Object.hasOwn(item.groups, group));
  const exercises = n => questions.filter(q => chapterOf(q) === n && q.kind !== 'textbook-example');
  function accepts(route) {
    const match = /^library-([3-6])\/(definitions|formulas|theorems|exercises)(?:\/([a-z0-9-]+))?$/.exec(route);
    if (!match) return false;
    const [, n, group, slug] = match;
    return G12Release.public.includes(+n) && (!slug || entries(n,group).some(i => i.id === slug));
  }
  function tiles(n, paths, examples, practice) {
    paths.classList.add('gold-tiles');
    const base = 'library-' + n + '/';
    const icons = [BOOK_ICON, TriggleGlyph.icon('sigma'), TriggleGlyph.icon('papers')];
    Object.keys(groups).forEach((group,i) => {
      const tile = hubTile(base+group, icons[i], title(group), String(entries(n,group).length));
      tile.classList.add('glee-tile', 'glee-'+group);
      paths.append(tile);
    });
    paths.append(
      hubTile('examples-'+n, TriggleGlyph.icon('explain'), T('Worked Examples','எடுத்துக்காட்டுகள்'), String(examples)),
      hubTile(base+'exercises', TriggleGlyph.icon('exercises'), T('Exercises','பயிற்சிகள்'),
        String(new Set(exercises(n).map(q=>q.exercise)).size)),
      hubTile('practice/'+n, CHECKLIST_ICON, T('MCQ Practice','பலவுள் தெரிவுப் பயிற்சி'), String(practice))
    );
    for (const tile of paths.children) tile.classList.add('book-tile');
  }
  function classification(n,group,item) {
    const num = item.groups[group];
    if (!num) return group === 'theorems' ? T('Proved property','நிரூபிக்கப்பட்ட பண்பு') : '';
    if (group === 'definitions') return T('Definition ','வரையறை ')+n+'.'+num;
    if (n === 4) return T('Property ','பண்பு ')+['','I','II','III','IV','V','VI','VII','VIII','IX','X'][num];
    return T('Theorem ','தேற்றம் ')+n+'.'+num;
  }
  function blocks(parent, list, primary=false) {
    for (const row of list) {
      if (row.tex) {
        const node = math(row.tex);
        if (primary) node.classList.add('book-key');
        parent.append(node);
        primary = false;
      } else parent.append(el('p',row[lang]));
    }
  }
  function calmPage(route) {
    return route.startsWith('library-4/') || ReferenceStudy.conicRoutes.has(route) ||
      ReferenceStudy.circleRoutes.has(route) || ReferenceStudy.focalRoutes.has(route) ||
      ReferenceStudy.contactRoutes.has(route) || ReferenceStudy.vectorRoutes.has(route);
  }
  function proof(route,item) {
    const calm = route.startsWith('library-3/') || calmPage(route);
    const advanced = calm && item.id === 'complete';
    const section = calm ? ChapterTwoLibrary.disclosure(route+'/proof', advanced
      ? T('Optional advanced proof · beyond the syllabus','விருப்ப உயர் நிலை நிரூபணம் · பாடத்திட்டத்திற்கு அப்பால்')
      : T('Why it works','ஏன் இது சரி?'), 'glee-proof-section') : el('section','','glee-proof-section');
    const head = el('div','','glee-proof-head');
    const controls = el('div','','glee-mode-switch');
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label',T('Proof mode','நிரூபண முறை'));
    head.append(el('h2',T('Proof','நிரூபணம்')),controls);
    section.append(head);
    function change(mode) {
      modes.set(route,mode);
      for (const b of controls.children) b.setAttribute('aria-pressed',String(b.dataset.proofMode === mode));
      for (const p of section.querySelectorAll('[data-proof-panel]')) p.hidden = p.dataset.proofPanel !== mode;
      queueFormulaLayout();
    }
    for (const mode of ['exam','detailed']) {
      const exam = mode === 'exam';
      const label = calm
        ? (exam ? T('Short proof','சுருக்கமான நிரூபணம்') : T('Guided steps','படிப்படியான விளக்கம்'))
        : (exam ? T('Exam Mode','தேர்வு முறை') : T('Detailed Mode','விரிவான முறை'));
      const button = el('button',label,'glee-mode-btn');
      button.type = 'button';
      button.dataset.proofMode = mode;
      button.onclick = () => change(mode);
      controls.append(button);
      const panel = el('div','', 'glee-proof-panel');
      panel.dataset.proofPanel = mode;
      if (exam) blocks(panel,item.exam);
      else {
        panel.classList.add('glee-guru-panel');
        const plan = el('div','','glee-guru-part');
        plan.append(el('h3',T('Approach','அணுகுமுறை')));
        blocks(plan,item.exam);
        const working = el('div','','glee-guru-part');
        working.append(el('h3',T('Reasoning','காரண விளக்கம்')));
        blocks(working,item.detail);
        formatWorking(working);
        panel.append(plan,working);
      }
      section.append(panel);
    }
    change(modes.get(route) || 'exam');
    return section;
  }
  function paper(n,group,item,route) {
    const article = el('article','','book-paper glee-paper glee-paper-'+group);
    const tag = classification(n,group,item);
    const theorem = group === 'theorems';
    const calm = n === 3 || calmPage(route);
    if (!calm && tag) {
      const meta = el('div','','glee-meta');
      meta.append(el('span',tag,'glee-badge glee-badge-'+(theorem?'theorem':group)));
      article.append(meta);
    }
    const section = el('section');
    if (calm) section.className = 'calm-core';
    section.append(el('h2',calm && item.id === 'complete' ? T('Textbook statement','பாடநூல் கூற்று') : theorem ? T('Statement','கூற்று') :
      group === 'formulas' ? T('Formula','சூத்திரம்') : T('Definition','வரையறை')));
    if (calm && item.id === 'complete') {
      blocks(section,item.main.slice(0,1));
      section.append(el('h2',T('Consequence of repeated division','தொடர் வகுத்தலின் விளைவு')));
      blocks(section,item.main.slice(1),true);
    } else blocks(section,item.main,true);
    const video = window.GoldVideo?.(route,lang);
    if (video) {
      if (theorem) section.append(video);
      else section.querySelector('.book-key').after(video);
    }
    if (item.diagram) section.append(goldFigure(item.diagram));
    if (item.why) {
      const why = el('details','','glee-why');
      const body = el('div','','glee-why-body');
      blocks(body,item.why);
      why.append(el('summary',T('Why this works','இது ஏன் பொருந்துகிறது?')),body);
      why.ontoggle = queueFormulaLayout;
      section.append(why);
    }
    article.append(section);
    if (!calm && theorem) article.append(proof(route,item));
    const use = el('section','','glee-helps');
    use.append(el('h2',T('Application','பயன்பாடு')));
    blocks(use,item.apply);
    const links = el('div','','glee-links');
    links.append(link(T('Example ','எடுத்துக்காட்டு ')+item.example.split('-').at(-1),item.example,'glee-link-pill'));
    links.append(link(T('Exercise ','பயிற்சி ')+item.exercise,'ex-'+item.exercise,'glee-link-pill'));
    for (const g of Object.keys(item.groups)) {
      if (g !== group) links.append(link(title(g),'library-'+n+'/'+g+'/'+item.id,'glee-link-pill'));
    }
    if (calm) {
      use.className = 'calm-example';
      const apply = ChapterTwoLibrary.disclosure(route+'/apply',T('Apply in Chapter '+n,'அத்தியாயம் '+n+'-இல் பயன்படுத்துக'),'glee-helps');
      apply.append(links);
      article.append(use, ...ReferenceStudy.panels(route));
      if (theorem) article.append(proof(route,item));
      article.append(apply);
    } else article.append(use);
    if (!calm) use.append(links);
    article.append(el('p',T('Mathematics XII · Vol. I · 2025 · p. ','கணிதவியல் XII · தொகுதி I · 2025 · ப. ')+item.pages[lang],'glee-ref'));
    return article;
  }
  function render(route) {
    const [base,group,slug] = route.split('/');
    const n = Number(base.slice(-1)), index = base+'/'+group;
    const chapter = T('Chapter ','அத்தியாயம் ')+n;
    const shell = el('section','','book-shell glee-shell glee-group-'+group);
    root.append(shell);
    if (group === 'exercises') {
      const heading = T('Exercises','பயிற்சிகள்');
      document.title = heading+' · '+chapter+' · Samacheer Maths';
      const g = grid(), items = exercises(n);
      g.classList.add('chapter-grid');
      g.setAttribute('aria-label',chapter+' · '+heading);
      for (const ex of new Set(items.map(q=>q.exercise))) g.append(exerciseTile(ex,items.filter(q=>q.exercise===ex).length));
      shell.append(link('← '+chapter,'chapter-'+n,'book-back'),el('h1',heading),g);
      return;
    }
    const list = entries(n,group), position = list.findIndex(i => i.id === slug), item = list[position];
    const heading = item ? item.title[lang] : title(group);
    document.title = heading+' · '+chapter+' · Samacheer Maths';
    const top = el('div','','book-top');
    top.append(link('← '+(item ? T(...groups[group].slice(2)) : chapter),item ? index : 'chapter-'+n,'book-back'));
    if (item) top.append(el('span',(position+1)+' / '+list.length,'book-number'));
    if ((n === 3 || calmPage(route)) && item) {
      shell.classList.add('calm-reference');
      const head = el('header','','calm-heading');
      head.append(el('p',classification(n,group,item) || title(group),'calm-kicker'),el('h1',heading));
      const nav = compact => ChapterTwoLibrary.adjacent(group,list,position,compact,n);
      shell.append(top,nav(true),head,paper(n,group,item,route),
        el('p',chapter+T(' reference library · Pending teacher review.',
          ' குறிப்பு நூலகம் · ஆசிரியர் மதிப்பாய்வு நிலுவையில் உள்ளது.'),'glee-review-note'),nav(false));
      return;
    }
    shell.append(top,el('h1',heading),el('p',chapter+T(' reference library · Pending teacher review.',
      ' குறிப்பு நூலகம் · ஆசிரியர் மதிப்பாய்வு நிலுவையில் உள்ளது.'),'glee-review-note'));
    const nav = el('nav','',item ? 'book-pages' : 'book-list');
    nav.setAttribute('aria-label',item ? T('Adjacent entries','அடுத்தடுத்த பகுதிகள்') : heading);
    if (item) {
      shell.append(paper(n,group,item,route));
      for (const offset of [-1,1]) {
        const other = list[position+offset];
        if (!other) continue;
        const a = link('',index+'/'+other.id,'book-page');
        a.rel = offset===1 ? 'next' : 'prev';
        a.append(el('small',offset===1 ? T('Next →','அடுத்து →') : T('← Previous','← முந்தையது')),other.title[lang]);
        nav.append(a);
      }
    } else {
      list.forEach((entry,i) => {
        const row = link('',index+'/'+entry.id,'book-row glee-row');
        const body = el('span','','glee-row-body');
        body.append(el('span',entry.title[lang],'glee-row-title'));
        const tag = classification(n,group,entry);
        if (tag) body.append(el('small',tag,'glee-row-meta'));
        const arrow = Jade.glyph('chevron');
        arrow.setAttribute('aria-hidden','true');
        row.append(el('span',String(i+1).padStart(2,'0'),'book-number'),body,arrow);
        row.onclick = () => scroll.set(index,window.scrollY);
        nav.append(row);
      });
      if (scroll.has(index)) requestAnimationFrame(()=>{ if(shell.isConnected) window.scrollTo(0,scroll.get(index)); });
    }
    shell.append(nav);
  }
  return {accepts,render,tiles};
})();
