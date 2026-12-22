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

  // Student versions of matrix-concepts.js cofactor() and undo(). The full
  // workshop and its saved progress stay in the authenticated review tree.
  const tex = String.raw;
  function choices(parent, values, label, change) {
    const buttons = values.map((v,i) => {
      const b = el('button', String(v));
      b.type = 'button';
      b.setAttribute('aria-label', label(v,i));
      b.onclick = () => select(i);
      parent.append(b);
      return b;
    });
    function select(index) {
      buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(i === index)));
      change(values[index], index, buttons);
    }
    return select;
  }

  function adjointLab(box, live) {
    const A = [[2,1,0],[1,3,2],[0,1,1]];
    const minorMatrix = (i,j) => A.filter((_,r)=>r!==i).map(row=>row.filter((_,c)=>c!==j));
    const determinant = ([[a,b],[c,d]]) => a*d-b*c;
    const cofactor = (i,j) => (-1)**(i+j)*determinant(minorMatrix(i,j));
    const pair = el('div','','mx-pair');
    const source = el('div','','mx-grid mx-source');
    const target = el('div','','mx-grid mx-target');
    const destination = el('div');
    const origin = el('div');
    origin.append(math('A',false),source);
    destination.append(math(tex`\operatorname{adj} A`,false),target);
    pair.append(origin,destination);
    const hint = el('div');
    box.append(el('div',T('Tap an entry. Ignore its row and column.',
      'ஓர் உறுப்பைத் தொடுக. அதன் நிரையையும் நிரலையும் நீக்குக.')),pair,hint,live);
    const cells = A.flat().map((_,k) => {
      const cell = el('span',String(cofactor(k%3,Math.floor(k/3))).replace('-','−'));
      target.append(cell);
      return cell;
    });
    const select = choices(source,A.flat(),(v,k)=>{
      const r=Math.floor(k/3)+1, c=k%3+1;
      return T(`Row ${r}, column ${c}, value ${v}`,`நிரை ${r}, நிரல் ${c}, மதிப்பு ${v}`);
    },(_,k,buttons)=>{
      const i=Math.floor(k/3), j=k%3, r=i+1, c=j+1;
      buttons.forEach((b,n)=>b.classList.toggle('mx-cut', n!==k && (Math.floor(n/3)===i || n%3===j)));
      cells.forEach((s,n)=>s.classList.toggle('mx-hit', n===3*j+i));
      const sub=minorMatrix(i,j), [[a,b],[u,d]]=sub;
      const minor=determinant(sub), value=cofactor(i,j);
      const subscript=`${r}${c}`;
      hint.textContent=T(`Minor → signed cofactor → swap row ${r} and column ${c}.`,
        `சிற்றணிக்கோவை → இணைக்காரணி → நிரை ${r}, நிரல் ${c} இடமாற்றம்.`);
      live.replaceChildren(
        math(tex`M_{${subscript}}=\begin{vmatrix}${a}&${b}\\${u}&${d}\end{vmatrix}`),
        math(tex`=${a}\times${d}-${b}\times${u}=${minor}`),
        math(tex`A_{${subscript}}=(-1)^{${r}+${c}}(${minor})=${value}`),
        math(tex`(\operatorname{adj} A)_{${c}${r}}=A_{${subscript}}=${value}`));
    });
    select(5);
    return () => select(5);
  }

  function inverseLab(box,live) {
    const controls=el('div','','mx-options');
    const stage=el('div','','mx-plane');
    const undo=el('button');
    undo.type='button';
    let t=1, restored=false;
    box.append(el('div',T('Pick a height. Can you recover the dashed unit square?',
      'உயரத்தைத் தேர்ந்தெடுக்கவும். கோடிட்ட அலகுச் சதுரத்தை மீட்க முடியுமா?')),controls,stage,live,undo);
    function draw() {
      // A maps the column (x,y) to (2x+y,ty). The origin is fixed.
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg');
      svg.setAttribute('viewBox','0 0 226 122');
      svg.setAttribute('role','img');
      const message=restored ? T('The inverse restores the unit square.','நேர்மாறு அலகுச் சதுரத்தை மீட்கிறது.') :
        t ? T('A square becomes a parallelogram.','சதுரம் ஓர் இணைகரமாக மாறுகிறது.') :
        T('The square collapses to a line segment.','சதுரம் ஒரு கோட்டுண்டாகச் சுருங்குகிறது.');
      svg.setAttribute('aria-label',message);
      function shape(tag,attrs) {
        const node=document.createElementNS(ns,tag);
        for (const [key,val] of Object.entries(attrs)) node.setAttribute(key,val);
        svg.append(node);
      }
      const point=(x,y)=>[34+x*48,109-y*48].join(',');
      const square=[[0,0],[1,0],[1,1],[0,1]];
      for(let i=0;i<=3;i++) shape('line',{x1:34+48*i,x2:34+48*i,y1:5,y2:115,stroke:'#d5e1d9'});
      for(let i=0;i<=2;i++) shape('line',{x1:26,x2:193,y1:109-48*i,y2:109-48*i,stroke:'#d5e1d9'});
      shape('polygon',{points:square.map(([x,y])=>restored?point(x,y):point(2*x+y,t*y)).join(' '),
        stroke:'#00674f','stroke-width':3,fill:'#9cdcc4','fill-opacity':0.65});
      shape('polygon',{points:square.map(([x,y])=>point(x,y)).join(' '),
        stroke:'#6b446e','stroke-width':2,'stroke-dasharray':'5 4',fill:'none'});
      stage.replaceChildren(svg);
      const result = [math(tex`A=\begin{bmatrix}2&1\\0&${t}\end{bmatrix},\quad |A|=2(${t})-0=${2*t}`)];
      if (t) {
        result.push(math(tex`A^{-1}=\dfrac{1}{${2*t}}\begin{bmatrix}${t}&-1\\0&2\end{bmatrix}`),
          restored ? math(tex`A^{-1}A=AA^{-1}=I_2`) : el('div',message));
      } else {
        result.push(math(tex`A\binom{1}{0}=A\binom{0}{2}=\binom{2}{0}`),
          el('div',T('Two inputs give one output. No inverse can recover both.',
            'இரு உள்ளீடுகளுக்கும் ஒரே வெளியீடு. அவற்றைத் தனித்தனியே மீட்க நேர்மாறு இல்லை.')));
      }
      live.replaceChildren(...result);
      undo.disabled=!t;
      undo.textContent=!t ? T('No inverse','நேர்மாறு இல்லை') : restored ? T('Apply again','மீண்டும் செயல்படுத்துக') : T('Undo with the inverse','நேர்மாறால் மீட்க');
    }
    undo.onclick=()=>{restored=!restored;draw();};
    const select=choices(controls,[0,1,2],v=>T('Height ','உயரம் ')+v,v=>{t=v;restored=false;draw();});
    select(1);
    return ()=>select(1);
  }

  function explore(id) {
    const adj=id==='adjoint';
    const panel=el('details','','mx-panel');
    const box=el('div','','mx-lab');
    box.dataset.scene=id;
    const live=el('div','','mx-live');
    live.setAttribute('aria-live','polite');
    live.setAttribute('aria-atomic','true');
    panel.append(el('summary',adj ? T('Explore · Follow a cofactor','ஆராய்க · இணைக்காரணி') :
      T('Explore · Can we undo it?','ஆராய்க · மீட்க முடியுமா?')),box);
    let reset;
    panel.ontoggle=()=>{
      if (!panel.open) return;
      if (!reset) {
        reset=(adj?adjointLab:inverseLab)(box,live);
        const restart=el('button',T('Reset','மீட்டமை'),'mx-reset');
        restart.type='button';
        restart.onclick=reset;
        box.append(restart);
      }
      requestAnimationFrame(()=>{if(panel.open) box.scrollIntoView({block:'center',behavior:'instant'});});
    };
    return panel;
  }

  function recall(adj) {
    const check=el('details','','mx-recall');
    check.append(el('summary',adj ?
      T('Predict · Which cofactors stay in place after transposing?',
        'யோசிக்கவும் · நிரை–நிரல் மாற்றத்தில் எந்த இணைக்காரணிகள் இடம் மாறாது?') :
      T('Predict · Can a negative determinant allow an inverse?',
        'யோசிக்கவும் · அணிக்கோவை எதிர்மமாக இருந்தால் நேர்மாறு இருக்குமா?')));
    if (adj) {
      check.append(el('p',T('The diagonal ones. Their row and column numbers are equal, so swapping them changes nothing.',
        'முதன்மை மூலைவிட்டத்தில் உள்ளவை. அவற்றின் நிரை எண்ணும் நிரல் எண்ணும் சமம். எனவே இடம் மாறாது.')),
        math(tex`(\operatorname{adj} A)_{ii}=A_{ii}`));
    } else {
      check.append(el('p',T('Yes. Only zero prevents division. Swapping the two coordinates twice returns the original pair.',
        'ஆம். பூச்சியத்தால் மட்டுமே வகுக்க முடியாது. ஆயத்தொலைகளை இருமுறை இடம் மாற்றினால் தொடக்க இணை கிடைக்கும்.')),
        math(tex`A=\begin{bmatrix}0&1\\1&0\end{bmatrix},\quad |A|=-1`),
        math(tex`A^2=I_2\implies A^{-1}=A`));
    }
    return check;
  }

  function reader(group, entries, i) {
    const article = el('article','','book-paper');
    const id = entries[i].id;
    const prototype = group === 'formulas' && (id === 'adjoint' || id === 'inverse');
    for (const part of entries[i].sections) {
      const section = el('section');
      section.append(el('h2',translate(part)), ...part.blocks.map(block));
      if (prototype && part === entries[i].sections[0]) {
        section.append(el('p',id==='adjoint' ?
          T('Order means the number of rows in a square matrix. Transposing turns each row into a column. Find the signed minors first, then transpose.',
            'சதுர அணியின் நிரைகளின் எண்ணிக்கையே அதன் வரிசை. முதலில் சிற்றணிக்கோவைகளுக்குரிய குறிகளை இடுக. பின்னர் ஒவ்வொரு நிரையையும் நிரலாக மாற்றுக.') :
          T('The identity matrix has ones on its main diagonal and zeros elsewhere. It leaves every input unchanged. An inverse undoes the whole transformation.',
            'அலகு அணியின் முதன்மை மூலைவிட்ட உறுப்புகள் ஒன்று. மற்றவை பூச்சியம். அது உள்ளீட்டை மாற்றாது. நேர்மாறு அணி முந்தைய மாற்றத்தை நீக்குகிறது.')),
          explore(id));
      }
      article.append(section);
      if (prototype && part === entries[i].sections[1]) section.append(recall(id==='adjoint'));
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
