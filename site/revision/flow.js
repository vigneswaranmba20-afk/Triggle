(()=>{
'use strict';
// Reflow only the aria-hidden visual layer. The original MathML tree and TeX
// annotation remain the sole accessible expression, including in recall mode.
const originals=new WeakMap();
const selector='.study-equation, #sheet .math, .fusion-concept-brief .formula, .concept-rule .formula, .infinity-panel .formula, .lab-output .formula, .lab-cipher-card .formula';
function lines(source){
  // Only a complete, unnested alignment can lose its alignment tabs. Matrices,
  // cases and arrays have meaningful columns and must stay intact.
  // Keep each case paired with its condition, stacking long Tamil labels.
  if(source.includes('\\begin{cases}')&&source.startsWith('\\Delta=')){
    const start=source.indexOf('\\begin{cases}');
    return [source.slice(0,start),source.slice(start).replace(/\\text\{([^{}]+)\}/g,(text,label)=>{
      const words=label.trim().split(/\s+/);
      return words.length<3?text:'\\begin{gathered}\\text{'+words.shift()+'}\\\\\\text{'+words.join(' ')+'}\\end{gathered}';
    })];
  }
  // A list of independent function examples is clearest in two pairs.
  if(source.startsWith('y=mx+c,')&&source.split(',').length===4){
    const items=source.split(',');
    return [items.slice(0,2).join(',')+',',items.slice(2).join(',')];
  }
  const match=source.trim().match(/^\\begin\{aligned\}([\s\S]*)\\end\{aligned\}$/);
  if(!match)return [source];
  const matrices=[];
  const body=match[1].replace(/\\begin\{([bpv]?matrix)\}[\s\S]*?\\end\{\1\}/g,math=>'@'+(matrices.push(math)-1)+'@');
  if(/\\begin|\\end|(?<!\\)\\&/.test(body))return [source];
  return body.split(/\\\\/).flatMap(row=>{
    const cells=row.split('&'),pairs=[];
    for(let i=0;i<cells.length;i+=2)pairs.push(cells.slice(i,i+2).join(' '));
    return pairs;
  }).filter(s=>s.trim()).map(s=>s.replace(/@(\d+)@/g,(_,i)=>matrices[i]));
}

function flow(block){
  const html=block.querySelector('.katex-display > .katex > .katex-html');
  if(!html||!block.clientWidth)return;
  const signature=block.clientWidth+'-'+getComputedStyle(html).fontSize+'-'+document.fonts.status;
  if(html.dataset.flow===signature)return;
  if(html.dataset.flow){
    const original=originals.get(html);
    if(original)html.replaceChildren(...original);
    delete html.dataset.flow;
  }
  const tex=block.querySelector('annotation')?.textContent;
  if(!tex||!html.querySelector(':scope > .base'))return;
  const style=getComputedStyle(block);
  const width=block.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  const bases=[...html.querySelectorAll(':scope > .base')];
  if(bases.reduce((s,n)=>s+n.getBoundingClientRect().width,0)<=width+.1&&html.scrollWidth<=html.clientWidth+1)return;
  const fragment=document.createDocumentFragment();
  for(const line of lines(tex)){
    const tmp=document.createElement('span');
    try{katex.render(line,tmp,{displayMode:true,output:'html',trust:false,strict:'ignore',throwOnError:true})}
    catch{return}
    const row=document.createElement('span');
    row.className='math-line';
    for(const gap of tmp.querySelectorAll('.arraycolsep'))gap.style.width='.22em';
    const parts=[...tmp.querySelectorAll('.katex-html > .base')];
    if(!parts.length)return;
    let depth=0;
    for(const part of parts){
      // Prefer a relation on the continuation line. Leave KaTeX's own breaks
      // available inside each side, without tokenizing fractions or scripts.
      for(const atom of [...part.children]){
        if(atom.matches('.strut')){
          if(parseFloat(atom.style.height)>1.4)row.append(atom);
          continue;
        }
        if(atom.matches('.mspace')&&parseFloat(atom.style.marginRight)>=1){
          row.append(document.createElement('wbr'));atom.style.marginRight='.45em';
        }
        if(atom.querySelector('.mtable')&&row.childElementCount)row.append(document.createElement('wbr'));
        if(atom.matches('.mopen'))depth++;
        if(atom.matches('.mclose'))depth--;
        if(!depth&&atom.matches('.mrel')&&row.childElementCount){
          const boundary=document.createElement('wbr');
          if(!row.querySelector('.relation-break')&&!tex.startsWith('y=mx+c,')&&['=','⟹','⟺'].includes(atom.textContent)){
            const br=document.createElement('br');br.className='relation-break';row.append(br);
          }
          row.append(boundary);
        }else if(atom.matches('.mbin,.mspace[style*="margin-right:1em"],.mspace[style*="margin-right:2em"]')){
          row.append(document.createElement('wbr'));
        }
        if(atom.matches('.text')){
          for(const word of atom.querySelectorAll('.mord'))if(!word.children.length)word.textContent=word.textContent.replaceAll('\u00a0',' ');
          row.append(document.createElement('wbr'));
        }
        row.append(atom);
        if(atom.matches('.text,.mclose')||atom.matches('.mpunct')&&(!depth||!line.includes('\\in'))||atom.querySelector('.mtable'))row.append(document.createElement('wbr'));
      }
    }
    fragment.append(row);
  }
  originals.set(html,[...html.childNodes]);
  html.replaceChildren(fragment);
  html.dataset.flow=signature;
}
function fit(root){
  const blocks=[...root.querySelectorAll(selector)].filter(n=>n.clientWidth);
  for(const block of blocks)flow(block);
  for(const block of blocks){
    if(block.closest('button'))continue;
    const wide=block.scrollWidth>block.clientWidth+1;
    block.classList.toggle('wide-math',wide);
    if(wide){
      block.tabIndex=0;block.setAttribute('role','region');
      block.setAttribute('aria-label',document.documentElement.lang==='ta'?'நகர்த்திப் படிக்கக்கூடிய சமன்பாடு':'Scrollable equation');
    }else if(block.getAttribute('role')==='region'){
      for(const attr of ['role','aria-label'])block.removeAttribute(attr);
      if(!block.matches('.study-equation'))block.removeAttribute('tabindex');
    }
  }
}
window.TriggleMathFlow={fit};
})();
