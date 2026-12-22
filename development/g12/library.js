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

  const explain=(en,ta)=>el('div',T(en,ta));
  // Public, self-contained versions of the frames, secret, rows, identity
  // and systems scenes. No workshop state or teacher assets are requested.
  function matrix(rows, env='bmatrix') {
    return '\\begin{'+env+'}'+rows.map(row=>row.join('&')).join('\\\\')+'\\end{'+env+'}';
  }

  function diagram(label, draw) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','-90 -65 180 130');
    svg.setAttribute('aria-label',label);
    svg.setAttribute('role','img');
    const paint=(tag,attrs,text='')=>{
      const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for (const [key,val] of Object.entries(attrs)) node.setAttribute(key,val);
      node.textContent=text;
      svg.append(node);
    };
    function line(x1,y1,x2,y2,stroke='#b1bfb9',width=1,dash='none') {
      paint('line',{x1,y1:-y1,x2,y2:-y2,stroke,'stroke-width':width,'stroke-dasharray':dash});
    }
    function dot(x,y) {
      paint('circle',{cx:x,cy:-y,r:4,fill:'#162b26',stroke:'white'});
    }
    function mark(x,y,s) {
      paint('text',{x,y:-y,fill:'#142e24','text-anchor':'middle','font-size':12},s);
    }
    line(-84,0,84,0);
    line(0,-59,0,59);
    draw(line,dot,mark);
    return svg;
  }

  function rotation(k) {
    const cos=[1,0,-1,0][k], sin=[0,1,0,-1][k];
    const note=T('The axes turn anticlockwise. The point stays fixed.',
      'அச்சுகள் எதிர்க்கடிகாரத் திசையில் சுழல்கின்றன. புள்ளி நகராது.');
    const plot=diagram(note,(line,dot,mark)=>{
      line(0,0,42*cos,42*sin,'#00674f',3);
      line(0,0,-42*sin,42*cos,'#824376',3,'5 2');
      mark(54*cos,54*sin-4,'X');
      mark(-54*sin,54*cos-4,'Y');
      dot(36,0);
      mark(36,10,'P');
    });
    return [plot, 'P=(2,0),\\quad W^{-1}=W^T',
      '\\binom{X}{Y}='+matrix([[cos,sin],[-sin,cos]])+'\\binom{2}{0}',
      '(X,Y)=('+2*cos+','+(-2*sin)+')',el('div',note)];
  }

  function coding(k) {
    const word=['HI','GO','HA'][k];
    const [a,b]=Array.from(word,ch=>ch.charCodeAt(0)-64);
    const u=a+b, v=a+2*b;
    return ['P='+matrix([[a,b]])+',\\quad A='+matrix([[1,1],[1,2]]),
      'C=PA='+matrix([[a+'+'+b,a+'+2('+b+')']]),
      'C='+matrix([[u,v]]),
      'A^{-1}='+matrix([[2,-1],[-1,1]]),
      'CA^{-1}='+matrix([[2*u+'-'+v,'-'+u+'+'+v]]),
      '='+matrix([[a,b]])+'\\longrightarrow\\mathrm{'+word+'}',
      explain('The same key works for each pair. Read the numbers as letters again.',
        'ஒவ்வோர் இணைக்கும் ஒரே சாவி. மீண்ட எண்களை எழுத்துகளாகப் படிக்கவும்.')];
  }

  const first=[1,1,3], second=[2,3,8];
  function transform(k) {
    const results=[[second,first],[[2,2,6],second],[first,[0,1,2]]];
    const ops=['R_1\\leftrightarrow R_2','R_1\\to 2R_1','R_2\\to R_2-2R_1'];
    return ['A='+matrix([first,second]),ops[k],
      [explain('Swap whole rows.','முழு நிரைகளையும் இடம் மாற்றுக.'),
       explain('Double every entry in row one.','முதல் நிரையின் ஒவ்வோர் உறுப்பையும் இரட்டிப்பாக்குக.'),
       explain('Subtract twice row one from row two.','இரண்டாம் நிரையிலிருந்து முதல் நிரையின் இருமடங்கைக் கழிக்கவும்.')][k],
      ['R_2='+matrix([first]),'2R_1='+matrix([['2(1)','2(1)','2(3)']]),
       'R_2^{\\prime}='+matrix([['2-2','3-2','8-6']])][k],
      'A\\sim '+matrix(results[k])];
  }

  const pivot=n=>'\\boxed{'+n+'}';
  function echelon(k) {
    const rows=[[pivot(1),1,3],[2,3,8],[1,2,5]];
    if(k>0) rows[1]=[0,pivot(1),2];
    if(k===2) rows[2]=[0,0,0];
    return [matrix([[1,1,3],[2,3,8],[1,2,5]]),
      ['a_{11}=1','R_2\\to R_2-2R_1','R_2\\to R_2-2R_1'][k],
      ...(k===2?['R_3\\to R_3-R_1=(0,1,2)','R_3\\to R_3-R_2']:[]),
      matrix(rows),
      [explain('Box the first pivot. Clear the two entries below it.',
         'முதல் சுழுமுனை பெட்டியில் உள்ளது. அதன் கீழுள்ள இரு உறுப்புகளையும் பூச்சியமாக்குக.'),
       explain('The next pivot is one column to the right. Row three still needs work.',
         'அடுத்த சுழுமுனை வலப்புற நிரலில் உள்ளது. மூன்றாம் நிரையையும் மாற்ற வேண்டும்.'),
       explain('Two pivots form a staircase. The zero row is last.',
         'இரு சுழுமுனைகள் படியாக அமைந்துள்ளன. பூச்சிய நிரை இறுதியில் உள்ளது.')][k]];
  }

  function rank(k) {
    const t=k+2;
    return ['A='+matrix([[1,0,1],[0,1,1],[1,1,t]]),
      'R_3\\to R_3-R_1,\\quad R_3\\to R_3-R_2',
      'R_3^{\\prime}=(0,0,'+t+'-1-1)',
      matrix([[pivot(1),0,1],[0,pivot(1),1],[0,0,k?pivot(k):0]]),
      '|A|='+k+',\\quad\\rho(A)='+(k?3:2),
      k ? explain('The third pivot survives. The order-three determinant is nonzero.',
        'மூன்றாம் சுழுமுனை உள்ளது. மூன்றாம் வரிசை அணிக்கோவை பூச்சியமல்ல.') :
        explain('The last row adds nothing. The top left two-by-two minor is still one.',
        'கடைசி நிரை புதிய தகவல் தரவில்லை. இடது மேல் இரண்டாம் வரிசைச் சிற்றணிக்கோவை ஒன்று.')];
  }

  function elementary(k) {
    const blocks=[[[1,1,1,0],[1,2,0,1]],[[1,1,1,0],[0,1,-1,1]],[[1,0,2,-1],[0,1,-1,1]]];
    const augmented=rows=>'\\left[\\begin{array}{cc|cc}'+rows.map(r=>r.join('&')).join('\\\\')+'\\end{array}\\right]';
    return ['[A\\mid I_2]='+augmented(blocks[0]),
      ...(k?['R_2\\to R_2-R_1',augmented(blocks[1])]:[]),
      ...(k===2?['R_1\\to R_1-R_2',augmented(blocks[2])]:[]),
      ['A='+matrix([[1,1],[1,2]]),'E_1='+matrix([[1,0],[-1,1]]),'A^{-1}='+matrix([[2,-1],[-1,1]])][k],
      [explain('Append the identity. Each row operation must act on both halves.',
          'அலகு அணியை இணைக்கவும். ஒவ்வொரு நிரைச் செயலையும் இரு பகுதிகளிலும் செய்யவும்.'),
       explain('The right half shows the elementary matrix for this operation.',
          'வலப்பகுதியில் இச்செயலின் தொடக்கநிலை அணி உள்ளது.'),
       explain('The left half is now the identity. Read the inverse on the right.',
          'இடப்பகுதி அலகு அணி. வலப்பகுதியே நேர்மாறு அணி.')][k]];
  }

  // Hold the system fixed across methods so the student can compare steps.
  function solve(method,k) {
    const b=[1,-1,3][k], x=(3+b)/2, y=(3-b)/2;
    const A=[[1,1],[1,-1]], B='\\binom{3}{'+b+'}';
    const equations='x+y=3,\\quad x-y='+b;
    const answer='(x,y)=('+x+','+y+')';
    const det='\\Delta=1(-1)-1(1)=-2';
    switch(method) {
      case 'systems':
        return [equations, 'A='+matrix(A)+',\\quad B='+B,
          matrix(A)+'\\binom{x}{y}='+B,
          explain('Read each equation across one row. The constants go on the right.',
            'ஒவ்வொரு சமன்பாட்டிற்கும் ஒரு நிரை. மாறிலிகள் வலப்புறம் வரும்.'),
          explain('Add the two equations to eliminate y.', 'y ஐ நீக்க இரு சமன்பாடுகளையும் கூட்டுக.'),
          '2x=3+('+b+'),\\quad x='+x,
          'y=3-'+x+'='+y,
          x+'+'+y+'=3,\\quad '+x+'-'+y+'='+b];
      case 'inversion':
        return [equations,'|A|=1(-1)-1(1)=-2\\ne0',
          '\\operatorname{adj} A='+matrix([[-1,-1],[-1,1]]),
          'A^{-1}=\\dfrac{1}{2}'+matrix(A),
          'X=A^{-1}B=\\dfrac{1}{2}'+matrix(A)+B,
          'X=\\dfrac{1}{2}\\binom{3+('+b+')}{3-('+b+')}',
          answer,explain('Each row gives one unknown. Multiply on the left.',
            'இடப்புறம் பெருக்குக. ஒவ்வொரு நிரையும் ஒரு மாறியின் மதிப்பைத் தரும்.')];
      case 'cramer': {
        const col=n=>'\\boxed{'+n+'}';
        return [equations,det,
          explain('Replace the first column for x and the second for y.',
            'x காண முதல் நிரலையும் y காண இரண்டாம் நிரலையும் மாற்றுக.'),
          '\\Delta_x='+matrix([[col(3),1],[col(b),-1]],'vmatrix')+'=-3-('+b+')',
          '\\Delta_y='+matrix([[1,col(3)],[1,col(b)]],'vmatrix')+'='+b+'-3',
          'x=\\dfrac{'+(-2*x)+'}{-2},\\quad y=\\dfrac{'+(-2*y)+'}{-2}',answer];
      }
      case 'gaussian':
        return [equations,'R_2\\to R_2-R_1',
          '(x-y)-(x+y)='+b+'-3',
          '-2y='+(b-3)+',\\quad y=\\dfrac{'+(b-3)+'}{-2}='+y,
          explain('Substitute back in the first equation.',
            'முதல் சமன்பாட்டில் மீண்டும் பிரதியிடுக.'),
          'x=3-'+y+'='+x,answer];
    }
  }

  function consistency(k) {
    const note=[T('One intersection gives one solution.','ஒரு வெட்டுப்புள்ளி. ஒரே தீர்வு.'),
      T('Both lines coincide. Every point on the line is a solution.',
        'இரு கோடுகளும் ஒன்றுகின்றன. கோட்டின் ஒவ்வொரு புள்ளியும் தீர்வு.'),
      T('Parallel, distinct lines never meet. There is no solution.',
        'வெவ்வேறு இணைக் கோடுகள் சந்திக்காது. தீர்வு இல்லை.')][k];
    const plot=diagram(note,(line,dot,mark)=>{
      line(-18,54,54,-18,'#00674f',3);
      if (!k) {
        line(-18,-30,66,54,'#824376',2,'5 3');
        dot(24,12);
        mark(48,16,'(2,1)');
      } else {
        const shift=k===2?12:0;
        line(-18+shift,54,54+shift,-18,'#824376',2,'5 3');
      }
      mark(80,-12,'x');
      mark(-9,51,'y');
    });
    return [plot,'x+y=3,\\quad '+['x-y=1','2x+2y=6','2x+2y=8'][k],
      k?'R_2\\to R_2-2R_1':'R_2\\to R_2-R_1',
      ['-2y=-2','0=0','0=2'][k],
      '\\rho(A)='+(k?1:2)+',\\quad\\rho([A\\mid B])='+(k===1?1:2),el('div',note)];
  }

  function homogeneous(k) {
    const t=[0,1,-1][k];
    return ['x+y=0,\\quad 2x+2y=0',
      'A='+matrix([[1,1],[2,2]])+',\\quad |A|=0',
      'R_2\\to R_2-2R_1,\\quad R_2^{\\prime}=(0,0)',
      '\\rho(A)=1<2,\\quad y=t,\\quad x=-t',
      '(x,y)=('+(-t)+','+t+')',
      '('+(-t)+')+('+t+')=0',
      t ? explain('This nonzero pair also solves the second equation, twice the first.',
        'இப்பூச்சியமற்ற இணை இரண்டாம் சமன்பாட்டையும் நிறைவு செய்கிறது. அது முதலாவதன் இருமடங்கு.') :
        explain('This is the trivial solution. Change the free parameter to find another.',
        'இது வெளிப்படைத் தீர்வு. மற்றொரு தீர்வைக் காண கட்டற்ற அளபுருவை மாற்றுக.')];
  }

  function activity(id) {
    const parameter=['1','−1','3'];
    const switchB=T('Change the right side of the second equation.',
      'இரண்டாம் சமன்பாட்டின் வலப்புற மதிப்பை மாற்றுக.');
    const steps=T('Choose a step to see what changes.',
      'மாற்றத்தைக் காண ஒரு படியைத் தேர்ந்தெடுக்கவும்.');
    const stages=T(['Start','Step 1','Step 2'],['தொடக்கம்','படி 1','படி 2']);
    // The last two fields are a prediction and a hidden explanation.
    const topics={
      orthogonal:[rotation,['0°','90°','180°','270°'],
        T('Rotate the axes','அச்சுகளைச் சுழற்றுக'),
        T('Choose a turn about the origin.','ஆதியை மையமாகக் கொண்டு அச்சுகளைச் சுழற்றுக.'),
        T('After a quarter turn, why is the new Y coordinate negative?',
          'கால் சுற்றுக்குப் பின் புதிய Y ஆயத்தொலை ஏன் எதிர்மம்?'),
        T('The positive Y axis now points left. The point lies two units to the right of the origin.',
          'புதிய நேர்ம Y அச்சு இடப்புறம் உள்ளது. புள்ளி ஆதிக்கு வலப்புறம் இரண்டு அலகுகள் தொலைவில் உள்ளது.')],
      coding:[coding,['HI','GO','HA'],T('A message and its return','செய்தியும் மீட்டலும்'),
        T('Choose two letters. Count A as 1 through Z as 26.',
          'இரு எழுத்துகளைத் தேர்ந்தெடுக்கவும். A முதல் Z வரை 1 முதல் 26 என எண்ணுக.'),
        T('Why multiply on the right twice?','இருமுறையும் வலப்புறம் பெருக்குவது ஏன்?'),
        T('The message is a row. The key and its inverse then sit side by side and multiply to the identity.',
          'செய்தி ஒரு நிரை. சாவி அணியும் அதன் நேர்மாறும் அடுத்தடுத்து வருவதால் அவற்றின் பெருக்கல் அலகு அணி.')],
      transformations:[transform,T(['Swap','Scale','Subtract'],['மாற்று','பெருக்கு','கழி']),
        T('Change a row','ஒரு நிரையை மாற்றுக'),
        T('Each operation starts from the same matrix.','ஒவ்வொரு செயலும் ஒரே அணியிலிருந்து தொடங்குகிறது.'),
        T('Why can’t we scale by zero?','பூச்சியத்தால் ஏன் பெருக்கக் கூடாது?'),
        T('It erases the row. No reverse scaling can recover it.',
          'நிரையின் தகவல் அழியும். மீண்டும் பெருக்கி அதை மீட்க இயலாது.')],
      echelon:[echelon,stages,T('Build the staircase','படி வடிவம் அமைக்கவும்'),steps,
        T('Must every pivot be one?','ஒவ்வொரு சுழுமுனையும் ஒன்றாக இருக்க வேண்டுமா?'),
        T('No. Each pivot must be nonzero and to the right of the previous pivot.',
          'இல்லை. ஒவ்வொரு சுழுமுனையும் பூச்சியமற்றதாகவும் முந்தைய சுழுமுனைக்கு வலப்புறமாகவும் இருக்க வேண்டும்.')],
      rank:[rank,['2','3','4'],T('Count the pivots','சுழுமுனைகளை எண்ணுக'),
        T('Change the bottom right entry. Watch the last row.',
          'கீழ் வலது உறுப்பை மாற்றி இறுதி நிரையைக் கவனிக்கவும்.'),
        T('Can three nonzero rows give rank two?','மூன்று பூச்சியமற்ற நிரைகளுக்கு தரம் இரண்டாக இருக்குமா?'),
        T('Yes. At 2 the last row is the sum of the first two. Only two pivots remain.',
          'ஆம். மதிப்பு 2 எனில் கடைசி நிரை முதல் இரு நிரைகளின் கூடுதல். இரு சுழுமுனைகளே எஞ்சும்.')],
      elementary:[elementary,stages,T('Build the inverse','நேர்மாறை அமைக்கவும்'),steps,
        T('What if we change only the left half?','இடப்பகுதியை மட்டும் மாற்றினால் என்ன ஆகும்?'),
        T('The right half would still be the identity. It must record every operation to become the inverse.',
          'வலப்பகுதி அலகு அணியாகவே இருக்கும். நேர்மாறு கிடைக்க ஒவ்வொரு செயலையும் வலப்பகுதியிலும் செய்ய வேண்டும்.')],
      systems:[null,parameter,T('From equations to rows','சமன்பாடுகளிலிருந்து நிரைகள்'),switchB,
        T('Where does a missing variable go?','ஒரு மாறி இல்லையெனில் என்ன செய்வது?'),
        T('Keep its column and write zero there. The order of the unknowns must stay the same.',
          'அதன் நிரலில் பூச்சியம் எழுதுக. மாறிகளின் வரிசை மாறக்கூடாது.')],
      inversion:[null,parameter,T('Multiply by the inverse','நேர்மாறால் பெருக்குக'),switchB,
        T('Why does the inverse stay the same?','நேர்மாறு மாறாமல் இருப்பது ஏன்?'),
        T('Only the constants change. The coefficient matrix is unchanged.',
          'மாறிலிகள் மட்டுமே மாறுகின்றன. கெழு அணி மாறவில்லை.')],
      cramer:[null,parameter,T('Replace a column','நிரலை மாற்றுக'),switchB,
        T('Does a zero numerator stop the method?','தொகுதி பூச்சியமானால் இம்முறையைப் பயன்படுத்த முடியாதா?'),
        T('No. A zero numerator gives zero for that unknown. Only a zero denominator prevents division.',
          'பயன்படுத்தலாம். தொகுதி பூச்சியமெனில் அம்மாறியின் மதிப்பு பூச்சியம். பகுதி பூச்சியமானால் மட்டுமே வகுக்க இயலாது.')],
      gaussian:[null,parameter,T('Eliminate and substitute','நீக்கிப் பிரதியிடுக'),switchB,
        T('Why subtract the first equation?','முதல் சமன்பாட்டைக் கழிப்பது ஏன்?'),
        T('The coefficients of x are equal. Subtraction removes x and leaves just y.',
          'x இன் கெழுக்கள் சமம். கழிக்கும்போது x நீங்கி y மட்டும் எஞ்சும்.')],
      consistency:[consistency,T(['Cross','Overlap','Parallel'],['வெட்டு','ஒன்றுதல்','இணை']),
        T('Compare two lines','இரு கோடுகளை ஒப்பிடுக'),
        T('Choose a second line. Eliminate x and compare the ranks.',
          'இரண்டாம் கோட்டைத் தேர்ந்தெடுத்து x ஐ நீக்கித் தரங்களை ஒப்பிடுக.'),
        T('Do equal ranks guarantee a unique solution?','தரங்கள் சமமெனில் ஒரே தீர்வுதானா?'),
        T('Only if the common rank equals the number of unknowns. Coincident lines give infinitely many solutions.',
          'பொதுத் தரம் மாறிகளின் எண்ணிக்கைக்குச் சமமானால் மட்டுமே. ஒன்றும் கோடுகளுக்கு எண்ணற்ற தீர்வுகள் உண்டு.')],
      homogeneous:[homogeneous,['0','1','−1'],T('Choose a free value','கட்டற்ற மதிப்பைத் தேர்ந்தெடுக்கவும்'),
        T('Choose t. Can both equations hold for a nonzero pair?',
          't ஐத் தேர்ந்தெடுக்கவும். பூச்சியமற்ற இணை இரு சமன்பாடுகளையும் நிறைவு செய்யுமா?'),
        T('Are these the only three solutions?','இந்த மூன்று தீர்வுகள் மட்டும்தானா?'),
        T('No. Every real value of t gives a solution because the second equation repeats the first after doubling.',
          'இல்லை. இரண்டாம் சமன்பாடு முதலாவதன் இருமடங்கு. t இன் ஒவ்வொரு மெய்யெண் மதிப்பிற்கும் ஒரு தீர்வு உண்டு.')]
    };
    if (!Object.hasOwn(topics,id)) return [];
    const [model,labels,title,prompt,question,answer]=topics[id];
    const panel=el('details','','mx-panel');
    const box=el('div','','mx-lab mx-study');
    box.dataset.scene=id;
    const options=el('div','','mx-options');
    const live=el('div','','mx-live');
    live.setAttribute('aria-live','polite');
    live.setAttribute('aria-atomic','true');
    const restart=el('button',T('Reset','மீட்டமை'),'mx-reset');
    restart.type='button';
    box.append(el('div',prompt),options,live,restart);
    panel.append(el('summary',T('Explore · ','ஆராய்க · ')+title),box);
    const check=el('details','','mx-recall');
    check.append(el('summary',T('Predict · ','யோசிக்கவும் · ')+question),el('p',answer));
    const select=choices(options,labels,v=>v,(_,k)=>{
      const parts=model ? model(k) : solve(id,k);
      live.replaceChildren(...parts.map(part=>typeof part==='string'?math(part):part));
    });
    restart.onclick=()=>select(0);
    panel.ontoggle=()=>{
      if (!panel.open) return;
      if (!live.childElementCount) select(0);
      requestAnimationFrame(()=>{if(panel.open) box.scrollIntoView({block:'center',behavior:'instant'});});
    };
    return [panel,check];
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
      if (group === 'formulas' && !prototype && part === entries[i].sections[0]) {
        section.append(...activity(id));
      }
      article.append(section);
      if (prototype && part === entries[i].sections[1]) section.append(recall(id==='adjoint'));
    }
    return [article,adjacent(group,entries,i)];
  }

  function adjacent(group, entries, i, top=false) {
    const nav = el('nav','',top ? 'book-pages ch1-top-nav' : 'book-pages');
    nav.setAttribute('aria-label',top
      ? T('Previous and next','முந்தையது மற்றும் அடுத்து')
      : T('Adjacent entries','அடுத்தடுத்த பகுதிகள்'));
    for (const offset of [-1,1]) {
      const item = entries[i + offset];
      const next = offset === 1;
      const direction = next ? T('Next →','அடுத்து →') : T('← Previous','← முந்தையது');
      if (!item) {
        if (top) {
          const disabled = el('span',direction,'book-page');
          disabled.setAttribute('role','link');
          disabled.setAttribute('aria-disabled','true');
          nav.append(disabled);
        }
        continue;
      }
      const a = link('',url(group,item),'book-page');
      a.rel = next ? 'next' : 'prev';
      if (top) {
        a.textContent = direction;
        a.setAttribute('aria-label',direction+' · '+translate(item));
      } else {
        a.append(el('small',direction),translate(item));
      }
      nav.append(a);
    }
    return nav;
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
    shell.append(top);
    if (item) shell.append(adjacent(group,entries,i,true));
    shell.append(el('h1',heading));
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
