/* Offline, escaped mathematics typesetting for Triggle. Explicit structured TeX
 * uses local KaTeX; native MathML and compact fractions retain legacy compatibility.
 */
(() => {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);
  const exponents = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ᵏ':'k'};
  const xml = ' xmlns="http://www.w3.org/1998/Math/MathML" class="triggle-math"';
  const number = value => /^\d+(?:\.\d+)?$/.test(value);
  const symbol = value => '<' + (number(value) ? 'mn' : 'mi') + '>' + esc(value) + '</' + (number(value) ? 'mn' : 'mi') + '>';
  const signed = value => {
    const str = String(value);
    return /^[-−]/.test(str) ? '<mrow><mo>−</mo>'+symbol(str.slice(1))+'</mrow>' : symbol(str);
  };
  const typeset = (source, body) => '<math' + xml + ' aria-label="' + esc(source) + '">' + body + '</math>';
  // Keep radicands inside MathML, including products and common powers.
  function simpleMath(value) {
    const parts = String(value).match(/\d+(?:\.\d+)?|[a-zA-Z\u0370-\u03FF]+|[⁰¹²³⁴⁵⁶⁷⁸⁹ᵏ]|[^\s]/gu) || [];
    const basePart = /^(?:\d+(?:\.\d+)?|[a-zA-Z\u0370-\u03FF]+)$/;
    let body = '';
    for(let i=0;i<parts.length;i++) {
      const part=parts[i], next=parts[i+1];
      if(/[⁰¹²³⁴⁵⁶⁷⁸⁹ᵏ]/u.test(next||'') && next.length===1 && (basePart.test(part)||part===')'||part===']')) {
        const baseNode=basePart.test(part)?symbol(part):'<mo>'+esc(part)+'</mo>';
        body+='<msup>'+baseNode+symbol(exponents[next])+'</msup>';i++;continue;
      }
      body += basePart.test(part) ? symbol(part) : '<mo>'+esc(part)+'</mo>';
    }
    return '<mrow>'+body+'</mrow>';
  }
  // Explicit structured TeX only: never guess LaTeX from prose or variable names.
  // A readable authored fallback is required; trust is disabled even for our data.
  const latexCache=new Map();
  function renderLatex(value, {displayMode=false, fallback='Mathematical expression unavailable'}={}) {
    const label=String(fallback);
    try {
      if(typeof value!=='string'||value.length>12000||!window.katex)throw Error('Unavailable renderer');
      const key=(displayMode?'display:':'inline:')+value;
      let html=latexCache.get(key);
      if(html===undefined){
        html=window.katex.renderToString(value, {
          displayMode, output:'htmlAndMathml', throwOnError:true, trust:false,
          strict:'error', maxExpand:200, maxSize:20, macros:{}
        });
        // KaTeX represents denied trust commands as red source text without throwing.
        if(html.includes('mathcolor="#cc0000"'))throw Error('Unsupported command');
        // Common expressions recur in the prompt, steps and adjacent questions.
        // Bound both the number and size of cached expressions on small devices.
        if(html.length<=8192){
          if(latexCache.size===128)latexCache.delete(latexCache.keys().next().value);
          latexCache.set(key,html);
        }
      }
      return '<span class="triggle-tex'+(displayMode?' triggle-tex-display':'')+'" data-math-fallback="'+esc(label)+'">'+html+'</span>';
    } catch {
      return '<span class="math-fallback" data-math-error="true">'+esc(label)+'</span>';
    }
  }
  function render(value,options={}) {
    if(Array.isArray(value))return value.map(item=>render(item,options)).join('');
    if(value?.questionOption)return '<span class="g9-question-option">'+render(value.questionOption,options)+'</span>';
    if(value && typeof value==='object')return renderLatex(value.latex,{displayMode:value.display===true,fallback:value.fallback});
    const tokens=[];
    const stash=html=>{tokens.push(html);return '\uE000N'+(tokens.length-1)+'\uE001';};
    let s=esc(value);
    // Authored matrices retain row/column structure offline through native MathML.
    // Commas separate columns and semicolons separate rows; | remains the
    // established scalar-fraction delimiter.
    s=s.replace(/\[\[([^\[\]|]+)\]\]/g,(whole,body)=>{
      const rows=body.split(';').map(row=>row.split(',').map(cell=>cell.trim()));
      if(rows.some(row=>row.length!==rows[0].length))return whole;
      const cell=value=>{
        const fraction=value.match(/^([−-]?\d+)\/(\d+)$/);
        return fraction?'<mfrac>'+signed(fraction[1])+symbol(fraction[2])+'</mfrac>':simpleMath(value);
      };
      return stash(typeset(whole,'<mrow><mo stretchy="true">[</mo><mtable>'+rows.map(row=>
        '<mtr>'+row.map(value=>'<mtd>'+cell(value)+'</mtd>').join('')+'</mtr>').join('')+
        '</mtable><mo stretchy="true">]</mo></mrow>'));
    });
    // A parenthesized fraction raised to a power: include the parentheses.
    s=s.replace(/\(\s*\[\[([^\]|]+)\|([^\]]+)\]\]\s*\)([⁰¹²³⁴⁵⁶⁷⁸⁹]|\^[a-zA-Z0-9−-]+)/g,
      (_full,n,d,p)=>stash('<span class="math-group-power" role="math"><span class="math-group">'+
      '<span class="math-bracket">(</span><span class="frac"><span>'+render(n,options)+'</span><span>'+render(d,options)+
      '</span></span><span class="math-bracket">)</span></span><sup>'+esc(exponents[p]||p.slice(1))+'</sup></span>'));
    // Legacy authored [[numerator|denominator]] markup: stacked fraction.
    s=s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,(_full,n,d)=>stash(
      '<span class="frac"><span>'+render(n)+'</span><span>'+render(d)+'</span></span>'));
    // A baseline coefficient must be distinct from a root's *raised* index.
    // Render 5√3 as one MathML expression with both symbols sharing a
    // baseline and a real thin space between them (also for a√b, −2∛5).
    // Parse radicals before math-group-power so √((α + β)² − 4αβ) captures the
    // full radicand instead of stashing (α + β)² inside aria-label.
    s=s.replace(/(^|[^a-zA-Z0-9⁰¹²³⁴⁵⁶⁷⁸⁹ᵏⁿ])([−-]?(?:\d+(?:\.\d+)?|[a-zA-Z]))\s*([²³⁴⁵⁶⁷⁸⁹ⁿ]?√|∛|∜)(\((?:[^()\n]|\([^()\n]*\)){1,120}\)|[a-zA-Z]+|\d+(?:\.\d+)?)/gu,
      (whole,prefix,coefficient,root,raw)=>{
        const index=root==='∛'?'3':root==='∜'?'4':root.length>1?(exponents[root[0]]||'n'):null;
        const radicand=simpleMath(raw[0]==='('?raw.slice(1,-1):raw);
        const radical=index?'<mroot>'+radicand+symbol(index)+'</mroot>':'<msqrt>'+radicand+'</msqrt>';
        const formula=whole.slice(prefix.length);
        return prefix+stash(typeset(formula,'<mrow>'+signed(coefficient)+
          '<mspace width="0.18em"/>'+radical+'</mrow>'));
      });
    // Indexed roots: ³√2, ⁵√3, ⁿ√a; and standalone Unicode ∛, ∜.
    s=s.replace(/([²³⁴⁵⁶⁷⁸⁹ⁿ])√(\((?:[^()\n]|\([^()\n]*\)){1,120}\)|[a-zA-Z]+|\d+(?:\.\d+)?)/gu,
      (whole,index,raw)=>stash(typeset(whole,'<mroot>'+simpleMath(raw[0]==='('?raw.slice(1,-1):raw)+symbol(exponents[index]||'n')+'</mroot>')));
    s=s.replace(/([∛∜])(\((?:[^()\n]|\([^()\n]*\)){1,120}\)|[a-zA-Z]+|\d+(?:\.\d+)?)/gu,
      (whole,root,raw)=>stash(typeset(whole,'<mroot>'+simpleMath(raw[0]==='('?raw.slice(1,-1):raw)+symbol(root==='∛'?'3':'4')+'</mroot>')));
    s=s.replace(/√(\((?:[^()\n]|\([^()\n]*\)){1,120}\)|[a-zA-Z]+|\d+(?:\.\d+)?)/gu,
      (whole,raw)=>stash(typeset(whole,'<msqrt>'+simpleMath(raw[0]==='('?raw.slice(1,-1):raw)+'</msqrt>')));
    // Keep group powers attached, even when the group contains a radical.
    s=s.replace(/(\[[^\[\]\n]{1,100}\]|\([^()\n]{1,100}\)|\{[^{}\n]{1,100}\})([⁰¹²³⁴⁵⁶⁷⁸⁹]|\^[a-zA-Z0-9−-]+)/g,
      (_full,group,p)=>stash('<span class="math-group-power" role="math"><span class="math-group">'+
        '<span class="math-bracket">'+group[0]+'</span><span class="math-group-inner">'+render(group.slice(1,-1),options)+
        '</span><span class="math-bracket">'+group[group.length-1]+'</span></span><sup>'+esc(exponents[p]||p.slice(1))+'</sup></span>'));
    // Chapter 2 opt-in: render '4k²' as ONE MathML row. Separate DOM text
    // '4' and a stand-alone MathML 'k²' acquire different vertical baselines.
    // Do not force the entire algebraic equality onto one unbroken line.
    if(options?.alignCoefficientPowers===true) {
      s=s.replace(/(\d+(?:\.\d+)?)([A-Za-z])((?:⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹ᵏⁿ]+)|(?:\^[−-]?[A-Za-z0-9]+))/gu,
        (whole,coefficient,variable,raw)=>{
          const exponent=raw[0]==='^'?raw.slice(1):
            [...raw].map(ch=>ch==='⁻'?'−':ch==='ⁿ'?'n':exponents[ch]||ch).join('');
          return stash(typeset(whole,'<mrow>'+symbol(coefficient)+
            '<msup>'+symbol(variable)+signed(exponent)+'</msup></mrow>'));
        });
    }
    // x^(m/n), 64^(−2/3), etc: a genuine stacked exponent fraction.
    s=s.replace(/([a-zA-Z]|\d+(?:\.\d+)?)\^\(([−-]?[a-zA-Z0-9]+)\s*\/\s*([a-zA-Z0-9]+)\)/g,
      (whole,base,n,d)=>stash(typeset(whole,'<msup>'+symbol(base)+'<mfrac>'+signed(n)+symbol(d)+'</mfrac></msup>')));
    // x^(−k) or 10^−6, and simple letter powers (avoid raw caret notation).
    s=s.replace(/([a-zA-Z]|\d+(?:\.\d+)?)\^\(([−-]?[a-zA-Z0-9]+)\)/g,
      (whole,base,p)=>stash(typeset(whole,'<msup>'+symbol(base)+signed(p)+'</msup>')));
    s=s.replace(/([a-zA-Z]|\d+(?:\.\d+)?)\^([−-]?[a-zA-Z0-9]+)/g,
      (whole,base,p)=>stash(typeset(whole,'<msup>'+symbol(base)+signed(p)+'</msup>')));
    // Pair a base and its superscript into one semantic MathML expression.
    // Standalone <sup> nodes become separate flex items in maths buttons and
    // may appear as baseline text (e.g. "x 2 = 25" instead of x² = 25).
    // Support integers, letters, trig names, multi-digit powers and negatives.
    s=s.replace(/([A-Za-z]+|\d+(?:\.\d+)?)(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹ᵏⁿ]+)/gu,
      (whole,base,raw)=>{
        const exponent=[...raw].map(ch=>ch==='⁻'?'−':ch==='ⁿ'?'n':exponents[ch]).join('');
        const power=exponent.startsWith('−')?
          '<mrow><mo>−</mo>'+symbol(exponent.slice(1))+'</mrow>':
          symbol(exponent);
        return stash(typeset(whole,'<msup>'+symbol(base)+power+'</msup>'));
      });
    // Retain standalone raised symbols when there is no identifiable base.
    s=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ᵏⁿ]/gu,c=>'<sup>'+(c==='ⁿ'?'n':exponents[c])+'</sup>');
    for(let i=tokens.length-1;i>=0;i--) s=s.replace('\uE000N'+i+'\uE001',tokens[i]);
    return s;
  }
  // Re-typeset only overflowing displays, from their own authored TeX.
  // Keep the original MathML tree (including its full source annotation).
  function reflowGrade9(el) {
    if(el.dataset.reflow || !el.closest('body.g9-math-first #lessonCard, .g9-test')) return;
    const source=el.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
    const layer=el.querySelector('.katex-html');
    if(!source || !layer || /\\begin\{(?!(?:aligned|gathered)\})/.test(source))return;
    const aligned=source.match(/^\s*\\begin\{(?:aligned|gathered)\}([\s\S]+)\\end\{(?:aligned|gathered)\}\s*$/);
    const lines=aligned ? aligned[1].split(/\\\\(?:\[[^\]]*\])?/).flatMap(row=>{
      const cells=row.split('&'), pairs=[];
      for(let i=0;i<cells.length;i+=2)pairs.push(cells.slice(i,i+2).join(' '));
      return pairs;
    }) : [source];
    const result=document.createDocumentFragment();
    // An authored space after a comma or semicolon separates results.
    // Do not split inside a fraction, radical or text group.
    const results=lines.flatMap(line=>{
      if(!/[,;]\s*\\q?quad\b/.test(line))return [line];
      const chunks=[];
      let start=0, depth=0;
      for(let i=0;i<line.length;i++){
        if(line[i-1]!=='\\')depth+=line[i]==='{'?1:line[i]==='}'?-1:0;
        if(depth || !/[,;]/.test(line[i]))continue;
        const gap=line.slice(i+1).match(/^\s*\\q?quad\b\s*/);
        if(!gap)continue;
        chunks.push(line.slice(start,i+1));
        start=i+1+gap[0].length;
      }
      return chunks.concat(line.slice(start));
    });
    for(let line of results) {
      if(!line.trim())continue;
      // The surrounding final-answer card supplies the frame. Delimiter
      // sizing can be dropped for lists without altering the delimiters.
      if(/^\\boxed\{[^]*\}$/.test(line)&&!line.slice(1).includes('\\boxed'))line=line.slice(7,-1);
      const rule=/^\s*\\hline/.test(line);
      line=line.replace(/^\s*\\hline/,'')
        .replace(/(\d{6})(?=\d{6,})/g,'$1\\allowbreak ')
        .replace(/\\(?:left|right)\./g,'')
        .replace(/\),(?=\()/g,'),\\allowbreak ')
        .replace(/\)(?=\(|\\tan|\\left\()/g,')\\allowbreak ')
        .replace(/,(?=\d+(?:,|\\\}))/g,',\\allowbreak ')
        .replace('21+30+22+16+24+28+18+17','\\substack{21+30+22+16\\\\{}+24+28+18+17}')
        .replace(/\\dfrac(?=\{\\cos .*\\operatorname\{cosec\})/g,'\\tfrac')
        .replace(/\\(left|right)(?=\\[{}]|\(|\))/g,'')
        .replace(/([,;])(?=\s|\\|[A-Za-z])/g,'$1\\allowbreak ')
        .replace(/\\text\{([^{}]*)\}/g,(_,s)=>'\\text{'+s.replace(/\\allowbreak /g,'').replace(/ +/g,' }\\allowbreak \\text{')+'}');
      const row=document.createElement('span');
      row.className=rule?'math-line ruled':'math-line';
      try {
        row.innerHTML=window.katex.renderToString(line,{output:'html',displayMode:el.classList.contains('triggle-tex-display'),
          trust:false,throwOnError:true,strict:'error',maxExpand:200,maxSize:20});
      } catch {return;}
      const html=row.querySelector('.katex-html');
      if(!html)return;
      row.replaceChildren(...html.childNodes);
      result.append(row);
    }
    if(!result.childElementCount)return;
    layer.replaceChildren(result);
    el.dataset.reflow='true';
  }
  function prepare(root=document) {
    const tamil=(root.closest?.('[lang]')?.lang||document.documentElement.lang)==='ta';
    const label=tamil?'உருட்டிப் பார்க்கக்கூடிய கணிதக் கோவை':'Scrollable mathematical expression';
    const tableLabel=tamil?'உருட்டிப் பார்க்கக்கூடிய அட்டவணை':'Scrollable table';
    const measurements=Array.from(root.querySelectorAll('.triggle-tex, .triggle-table-wrap'),
      el=>[el,el.scrollWidth>el.clientWidth+1]);
    for(const [el,wide] of measurements)if(wide)reflowGrade9(el);
    for(const [el,wasWide] of measurements){
      const wide=wasWide && (!el.dataset.reflow || el.scrollWidth>el.clientWidth+1);
      if(wide){
        const scrollLabel=el.classList.contains('triggle-table-wrap')?tableLabel:label;
        if(el.tabIndex!==0)el.tabIndex=0;
        if(el.getAttribute('role')!=='group')el.setAttribute('role','group');
        if(el.getAttribute('aria-label')!==scrollLabel)el.setAttribute('aria-label',scrollLabel);
      }else if(el.hasAttribute('tabindex')){
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
      }
    }
  }
  // Opt-in annotations for existing SVG labels. Keep the original diagram's
  // coordinates and geometry; only exact, authored label matches use KaTeX.
  function prepareSvg(root,annotations={}) {
    root.querySelectorAll('svg text').forEach(label=>{
      const source=label.textContent;
      const formula=Object.prototype.hasOwnProperty.call(annotations,source)?annotations[source]:null;
      if(!formula||label.hasAttribute('transform')||label.id)return;
      const box=label.getBBox(),style=getComputedStyle(label);
      const foreign=document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
      const width=Math.max(40,box.width+24),height=Math.max(42,box.height+18);
      foreign.setAttribute('x',box.x+box.width/2-width/2);
      foreign.setAttribute('y',box.y+box.height/2-height/2);
      foreign.setAttribute('width',width);foreign.setAttribute('height',height);
      const content=document.createElement('div');
      content.setAttribute('xmlns','http://www.w3.org/1999/xhtml');
      Object.assign(content.style,{display:'flex',alignItems:'center',justifyContent:'center',height:'100%',fontSize:style.fontSize,color:style.fill});
      content.innerHTML=render(formula);
      foreign.append(content);label.replaceWith(foreign);
    });
    prepare(root);
  }
  window.TriggleNotation=Object.freeze({render,renderLatex,prepare,prepareSvg});
})();
