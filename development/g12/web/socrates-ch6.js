/* Grade 12 SOCRATES renderer. The existing asset names are release entry points. */
const socratesDiagramKinds=new Set([null,'chord','isosceles','semicircle','rhombus','quadrilateral','parallel','centroid','sinesum','solid','normal','normals']);

function socratesFigurePlacement(question,item){
  const {figure,id}=question;
  const hasOverride=Object.hasOwn(item,'diagramPlacement');
  const override=item.diagramPlacement;
  const requireFigure=Object.hasOwn(item,'figureRequired');
  const invalid=reason=>{throw new Error(`${id}: ${reason}`);};
  if(!socratesDiagramKinds.has(item.diagram))invalid('Unknown authored diagram');
  if(figure&&item.diagram)invalid('Duplicate figure sources');
  if(question.requiredFigure&&question.requiredFigure!==figure?.src)invalid('Missing required textbook figure');
  if(requireFigure&&(item.figureRequired!==true||!figure))invalid('Missing required textbook figure or invalid figureRequired');
  if(!figure&&!item.diagram){
    if(hasOverride)invalid('Placement requires a figure');
    return null;
  }
  if(figure&&Object.hasOwn(figure,'placement')&&!['prompt','quick','deep'].includes(figure.placement))invalid('Invalid textbook figure placement');

  const prompt=figure?.placement==='prompt';
  if(!hasOverride)return prompt?{prompt:true}:{exam:1,detailed:'plan'};
  if(!override||Object.getPrototypeOf(override)!==Object.prototype)invalid('Invalid diagramPlacement');
  const keys=Object.keys(override);
  if(keys.length===1&&override.prompt===true)return {prompt:true};
  if(prompt||!keys.length||keys.some(key=>!['examStep','detailedStep'].includes(key)||
    !Number.isInteger(override[key])||override[key]<1||override[key]>item.steps.length))invalid('Invalid diagramPlacement target');
  return {exam:override.examStep??1,detailed:override.detailedStep??'plan'};
}

function socratesAuthoredDiagram(kind,id){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('role','img');
  const ink='#3D4546',gold='#936324',jade='#166353',wine='#792D40';
  const node=(tag,attrs={},value='')=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(value)n.textContent=value;svg.append(n);return n;};
  const line=(a,b,color=ink,dash=false,width=1.8)=>node('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:color,'stroke-width':width,...(dash?{'stroke-dasharray':'5 4'}:{})});
  const poly=(ps,color=ink,fill='none')=>node('polygon',{points:ps.map(p=>p.join(',')).join(' '),stroke:color,'stroke-width':1.7,fill});
  const text=(p,s,color=ink)=>node('text',{x:p[0],y:p[1],fill:color,'font-size':15,'font-weight':650,'text-anchor':'middle'},s);
  const point=(p,name,offset=[0,-10])=>{node('circle',{cx:p[0],cy:p[1],r:2.7,fill:ink});if(name)text([p[0]+offset[0],p[1]+offset[1]],name);};
  const vector=(a,b,c=gold)=>{line(a,b,c,false,2.6);const d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/d,(b[1]-a[1])/d];poly([b,[b[0]-10*u[0]+4*u[1],b[1]-10*u[1]-4*u[0]],[b[0]-10*u[0]-4*u[1],b[1]-10*u[1]+4*u[0]]],c,c);};
  const right=(p)=>node('path',{d:`M ${p[0]-9} ${p[1]} v -9 h 9`,stroke:jade,'stroke-width':1.5,fill:'none'});
  let capEn='',capTa='';
  if(kind==='chord'){
    const O=[160,100],A=[88,154],B=[232,154],M=[160,154];
    node('circle',{cx:160,cy:100,r:90,stroke:ink,fill:'none','stroke-width':1.6});
    vector(O,A,gold);vector(O,B,gold);line(A,B,ink);line(O,M,jade,true,2.2);right(M);
    point(O,'O',[0,-11]);point(A,'A',[-13,15]);point(B,'B',[13,15]);point(M,'M',[0,19]);
    capEn='Equal radii OA and OB; M is the midpoint of the non-diameter chord AB.';
    capTa='OA, OB சம ஆரங்கள்; M விட்டமல்லாத நாண் AB-ன் நடுப்புள்ளி.';
  }else if(kind==='isosceles'){
    const A=[160,30],B=[55,172],C=[265,172],M=[160,172];poly([A,B,C]);vector(A,B,gold);vector(A,C,gold);line(A,M,jade,true,2.1);right(M);
    point(A,'A',[0,-10]);point(B,'B',[-12,17]);point(C,'C',[12,17]);point(M,'M',[0,20]);line([99,94],[110,103],ink);line([210,103],[221,94],ink);
    capEn='AB = AC; M is the midpoint of BC.';capTa='AB = AC; M என்பது BC-ன் நடுப்புள்ளி.';
  }else if(kind==='semicircle'){
    const A=[65,137],B=[255,137],O=[160,137],P=[160,42];node('path',{d:'M 65 137 A 95 95 0 0 1 255 137',stroke:ink,fill:'none','stroke-width':1.8});line(A,B);line(O,P,jade,true);vector(P,A,gold);vector(P,B,gold);
    node('path',{d:'M 151 51 L 160 60 L 169 51',stroke:jade,fill:'none','stroke-width':1.5});point(A,'A',[-11,20]);point(B,'B',[11,20]);point(O,'O',[0,20]);point(P,'P',[0,-11]);
    capEn='AB is a diameter and P lies on the semicircle.';capTa='AB விட்டம்; P அரைவட்டத்தில் உள்ளது.';
  }else if(kind==='rhombus'){
    const A=[40,110],B=[160,35],C=[280,110],D=[160,185],M=[160,110];poly([A,B,C,D]);vector(A,B,gold);vector(A,D,gold);line(A,C,jade);line(B,D,wine);right(M);
    for(const [p,n,o] of [[A,'A',[-13,0]],[B,'B',[0,-11]],[C,'C',[13,0]],[D,'D',[0,20]],[M,'M',[13,18]]])point(p,n,o);
    capEn='The diagonals AC and BD meet at the common midpoint M.';capTa='மூலைவிட்டங்கள் AC, BD பொது நடுப்புள்ளி M-இல் சந்திக்கின்றன.';
  }else if(kind==='quadrilateral'){
    const A=[40,171],B=[95,39],C=[247,55],D=[280,176];poly([A,B,C],gold,'#EFE4CE');poly([A,C,D],jade,'#E4F0E9');line(A,C,gold,false,2.4);line(B,D,wine,false,2.4);
    for(const [p,n,o] of [[A,'A',[-12,16]],[B,'B',[0,-11]],[C,'C',[9,-12]],[D,'D',[10,18]]])point(p,n,o);
    capEn='AC divides the illustrated convex quadrilateral into two triangles. BD is the other diagonal.';capTa='AC காட்டப்பட்ட குவிவான நாற்கரத்தை இரு முக்கோணங்களாகப் பிரிக்கிறது. BD மற்ற மூலைவிட்டம்.';
  }else if(kind==='parallel'){
    const O=[40,166],B=[190,166],V=[82,55],W=[140,55],D=[232,55],E=[290,55];line([25,55],[305,55],ink,true);line([25,166],[305,166],ink,true);poly([O,B,D,V],gold,'#F5ECDC');poly([O,B,E,W],jade,'none');vector(O,B,ink);vector(O,V,gold);vector(O,W,jade);
    point(O,'O',[-9,18]);point(B,'B',[0,18]);point(V,'V',[0,-12]);point(W,'W',[0,-12]);text([114,184],'u');text([51,107],'v',gold);text([103,116],'w',jade);
    capEn='Both parallelograms have the same base and the same perpendicular height.';capTa='இரு இணைகரங்களுக்கும் ஒரே அடிப்பக்கமும் ஒரே செங்குத்து உயரமும் உள்ளன.';
  }else if(kind==='centroid'){
    const A=[40,175],B=[280,175],C=[145,35],G=[155,128.333];poly([A,B,G],gold,'#F2E8D6');poly([B,C,G],jade,'#E5F1E9');poly([C,A,G],wine,'#F4E8E8');point(A,'A',[-11,19]);point(B,'B',[11,19]);point(C,'C',[0,-12]);point(G,'G',[0,-11]);capEn='G is the centroid; the three shaded triangles fill ABC.';capTa='G நடுக்கோட்டு மையம்; மூன்று நிறமிட்ட முக்கோணங்களும் ABC-யை நிரப்புகின்றன.';
  }else if(kind==='sinesum'){
    const O=[78,110],u=[180,110-102*Math.tan(Math.PI/4)],v=[218,110+140*Math.tan(Math.PI/6)];
    // Use equal-length projected rays: one at 45°, the other at -30°.
    const a=[78+115*Math.cos(Math.PI/4),110-115*Math.sin(Math.PI/4)],b=[78+115*Math.cos(Math.PI/6),110+115*Math.sin(Math.PI/6)];
    line([25,110],[300,110]);line([78,205],[78,12]);vector(O,a,gold);vector(O,b,jade);
    node('path',{d:'M 113 110 A 35 35 0 0 0 102.75 85.25',fill:'none',stroke:gold,'stroke-width':1.5});node('path',{d:'M 113 110 A 35 35 0 0 1 108.31 127.5',fill:'none',stroke:jade,'stroke-width':1.5});
    node('path',{d:'M 155.94 155 A 90 90 0 0 0 141.64 46.36',fill:'none',stroke:wine,'stroke-width':1.5});
    text([119,88],'α',gold);text([132,130],'β',jade);text([207,93],'α + β',wine);point(O,'O',[-13,17]);point(a,'u',[10,-10]);point(b,'v',[10,17]);text([305,105],'x');text([65,15],'y');
    capEn='Unit vectors at angles α and −β. The directed turn from v to u is α + β.';capTa='α, −β கோணங்களில் அலகு வெக்டர்கள். v-இலிருந்து u-விற்கான திசையுள்ள சுழற்சி α + β.';
  }else if(kind==='solid'){
    const altitude=id==='g12-ch6-ex6.2-q5';
    const O=[45,174],B=[180,174],C=[95,125],BC=[230,125],A=[79,78],AB=[214,78],AC=[129,29],ABC=[264,29];poly([O,B,BC,C],jade,'#E4F0E9');poly([A,AB,ABC,AC],ink,'#F3EFE7');for(const [p,q] of [[O,A],[B,AB],[C,AC],[BC,ABC]])line(p,q,ink,true);vector(O,A,gold);vector(O,B,jade);vector(O,C,wine);text([56,120],'a',gold);text([112,193],'b',jade);text(altitude?[106,145]:[59,143],'c',wine);point(O,'O',[-10,18]);capEn='Schematic parallelepiped: a, b and c meet at O. The shaded face is the base spanned by b and c.';capTa='இணைகரத் திண்ம வரைபடம்: a,b,c ஆகியவை O-வில் சந்திக்கின்றன. நிறமிட்ட முகம் b,c உருவாக்கும் அடிப்பரப்பு.';
    if(altitude){
      const H=[79,174];
      line(A,H,wine,true,2);
      node('path',{d:'M 79 165 h 9 v 9',fill:'none',stroke:wine});
      text([92,101],'h',wine);
      point(H,'H',[0,21]);
      capEn='Schematic projection. The altitude h is perpendicular to the base spanned by b and c.';
      capTa='விளக்கப்படம். உயரம் h என்பது b, c அமைக்கும் அடித்தளத்திற்குச் செங்குத்து.';
    }
  }else if(kind==='normal'&&id==='g12-ch6-ex6.2-q10'){
    const O=[64,159];
    vector(O,[240,159],gold);
    vector(O,[64+156*Math.cos(Math.PI/6),81],jade);
    node('path',{d:'M 115 159 A 51 51 0 0 0 108.167 133.5',fill:'none',stroke:wine,'stroke-width':1.7});
    text([256,164],'a',gold);
    text([212,76],'b',jade);
    text([148,144],'30°',wine);
    text([154,37],'⊙ c   /   ⊗ c',wine);
    point(O,'O',[-10,18]);
    capEn='The angle is 30°. The unit normal c can face out of or into the page.';
    capTa='கோணம் 30°. அலகுச் செங்குத்து வெக்டர் c தாளிலிருந்து வெளியே அல்லது உள்ளே நோக்கலாம்.';
  }else if(kind==='normal'||kind==='normals'){
    poly([[38,155],[222,155],[282,93],[98,93]],ink,'#E4F0E9');
    const O=[155,132];vector(O,[240,128],gold);vector(O,[205,101],wine);vector(O,[155,30],jade);
    point(O,'O',[-12,17]);text([251,134],'a',gold);text([217,96],'b',wine);
    if(kind==='normals'){vector(O,[97,146],gold);vector(O,[112,102],wine);vector(O,[155,194],jade);text([83,152],'c',gold);text([103,97],'d',wine);text([175,34],'n',jade);text([182,194],'−n',jade);capEn='Both inner cross products lie on the same normal line; they are parallel, antiparallel or zero.';capTa='இரு உள் வெக்டர் பெருக்கல்களும் ஒரே செங்குத்துக் கோட்டில் அமையும்; இணை, எதிர் இணை அல்லது பூச்சியம்.';}else{text([172,32],'c',jade);capEn='The unit normal c is perpendicular to the plane spanned by a and b. Schematic, not to scale.';capTa='அலகு செங்குத்து வெக்டர் c, a,b அமைக்கும் தளத்திற்குச் செங்குத்து. அளவுகோலுக்கான படம் அல்ல.';}
  }else return null;
  const caption=T(capEn,capTa);
  svg.setAttribute('aria-label',caption);
  return [svg,el('figcaption',caption)];
}

function renderSocratesFigure(q,item,exam=false){
  const figure=el('figure','','vp-figure socrates-figure '+(q.figure?'question-figure':'sc6-figure'));
  figure.dataset.figureSource=q.figure?'textbook':'authored';
  let visual,caption;
  if(q.figure){
    visual=el('img');
    visual.src=releaseAsset(q.figure.src);
    visual.alt=q.figure.alt[lang];
    caption=el('figcaption');
    caption.append(paragraph(exam && q.figure.examCaption || q.figure.caption));
  }else{
    [visual,caption]=socratesAuthoredDiagram(item.diagram,q.id);
  }
  appendEnlargeableFigure(figure,visual,caption,q.id);
  return figure;
}
// The reader and the MCQ practice disclosure share the same authored expansion.
function appendStepWorking(block,step,notes){
  let cursor=0;
  for(const note of notes){
    const at=note.at ?? 0;
    while(cursor<at)block.append(math(step.math[cursor++]));
    block.append(paragraph(note));
    cursor+=note.replaceCount ?? 0;
  }
  for(const tex of step.math.slice(cursor))block.append(math(tex));
}

function hasRasipuramDetail(q){
  return /^g12-ch[3-6]-(?:ex|example-)/.test(q.id);
}

function appendPracticeWorking(panel,q){
  const item=window.SocratesGrade12[q.id];
  panel.append(paragraph({en:item.planEn,ta:item.planTa}));
  (q.sharedWorking?q.examSteps:item.steps).forEach((step,i)=>{
    const block=el('div','','guru-stage');
    const expanded={...step,...q.detailedSteps?.[i+1]};
    block.append(paragraph({...expanded,math:[]}));
    appendStepWorking(block,expanded,q.derivations?.[i+1]||[]);
    panel.append(block);
  });
  panel.append(answerSection(q.answer),el('h3',T('Why this works','இம்முறை ஏன் பொருந்தும்?')),
    ...q.deep.map(paragraph),paragraph({en:item.checkEn,ta:item.checkTa}));
  formatWorking(panel);
}

function renderSocratesQuestion(q,prompt,parts=[]){
  const item=window.SocratesGrade12?.[q.id];
  if(!item)return false;
  const placement=socratesFigurePlacement(q,item);
  const scoped=chapterOne(q), complex=chapterOf(q)===2, cases=caseGroup(q);
  const rankMethod=scoped&&q.echelonMethod;
  function groupedAnswer(children){
    const answer=answerSection(q.answer);
    answer.querySelector('.step').remove();
    for(const child of children){
      const row=el('div');
      row.dataset.part=child.id;
      row.append(el('strong','('+child.key.split('-')[1]+')'),answerSection(child.answer).querySelector('.step'));
      answer.append(row);
    }
    return answer;
  }
  const linkedDetail=complex&&detailParent(q)?linkedParts(q):null;
  const examPrompt=linkedDetail?[...prompt.childNodes]:null;
  const answer=parts.length?groupedAnswer(parts):answerSection(q.answer);
  if(cases.length&&!root.dataset.caseMode)vectorProofMode='detailed';
  function presentCases(exam){
    const list=questions.filter(x=>x.exercise===q.exercise&&(exam||listedQuestion(x)));
    const current=exam?q:cases[0];
    root.querySelector('.question-heading h1').textContent=T('Question ','வினா ')+partLabel(exam?q.key:q.key.split('-')[0]);
    root.querySelector('.question-position').textContent=(list.indexOf(current)+1)+' / '+list.length;
    prompt.replaceChildren(paragraph(q.prompt[0]));
    const parts=el('div','','case-links');
    for(const child of cases){
      const part=child.key.split('-')[1];
      const text=child.prompt[1][lang];
      const a=link(exam?'('+part+')':child===cases[0]?text:text.slice(text.indexOf('('+part+')')),child.id);
      if(child===q)a.setAttribute('aria-current','location');
      a.onclick=()=>{
        if(rankMethod&&method===1&&!exam&&child!==q)root.dataset.rankCase=child.id;
        if(child===q&&!exam)panel.querySelector('[data-case="'+part+'"]')?.scrollIntoView({block:'center'});
      };
      parts.append(a);
    }
    if(exam)prompt.append(paragraph(q.prompt[1]));
    prompt.append(parts);
  }
  function appendCases(entries){
    panel.append(el('p',T('There are three unknowns (n = 3).','மாறிகளின் எண்ணிக்கை மூன்று (n = 3).')));
    entries.forEach((entry,i)=>{
      const part=['i','ii','iii'][i];
      const section=el('section','','vp-stage guru-stage');
      section.dataset.case=part;
      section.id='case-'+part;
      const heading=el('h3','('+part+') ');
      heading.append(math(entry.math[0],false));
      section.append(heading,...entry.math.slice(1).map(tex=>math(tex)),paragraph({...entry,math:[]}));
      panel.append(section);
      if(cases[i]===q){
        section.setAttribute('aria-current','location');
        if(i)requestAnimationFrame(()=>section.scrollIntoView({block:'center'}));
      }
    });
  }
  const wrap=el('div','','vp-pilot sc6-pilot'),toggle=el('div','','vp-toggle'),panel=el('section','','card quick vp-panel');
  toggle.setAttribute('role','group');toggle.setAttribute('aria-label',T('Solution mode','தீர்வு முறை'));panel.id='vp-solution';
  const markLabel=count=>count+' '+T(count===1?'mark':'marks',count===1?'மதிப்பெண்':'மதிப்பெண்கள்');
  const controls=['exam','detailed'].map(mode=>{const b=el('button',mode==='exam'?T('Exam Mode','தேர்வு முறை'):T('Detailed Mode','விரிவான முறை'));b.type='button';b.dataset.mode=mode;b.setAttribute('aria-controls',panel.id);b.onclick=()=>{if(cases.length)root.dataset.caseMode=mode;vectorProofMode=mode;show();};toggle.append(b);return b;});
  if(placement?.prompt)prompt.append(renderSocratesFigure(q,item));
  const para=(en,ta)=>paragraph({en,ta,math:[]});
  function stage(q,item,panel,name,step,number,exam,withFigure){
    const block=el('section','','vp-stage');const head=el('div','','vp-stage-heading');const title=el('h3',number+'. ');
    if(usesPlatinumReader(chapterOf(q))){
      const badge=el('span','','platinum-number');
      badge.append(title.firstChild);
      title.append(badge);
    }
    for(const [index,part] of name.split(/«([^»]+)»/).entries()){
      title.append(index%2 ? math(part,false) : part);
    }
    head.append(title);
    if(exam){const mark=el('span',markLabel(step.m),'vp-mark');mark.dataset.marks=String(step.m);head.append(mark);}
    block.dataset.solutionStep=String(number);
    block.append(head);
    if(withFigure)block.append(renderSocratesFigure(q,item,exam));
    // An insertion belongs at a particular transition in the short solution.
    // Only Detailed Mode can replace compact equations with expanded working.
    const notes=exam ? [] : (q.derivations?.[number] || []);
    if(notes.length)block.classList.add('guru-stage');
    appendStepWorking(block,step,notes);
    panel.append(block);
  }
  // Preserve the selected method between the two links to the same working.
  let method=rankMethod&&q.caseParent&&root.dataset.rankCase===q.id?1:0;
  delete root.dataset.rankCase;
  function pairReductions(){
    for(const op of panel.querySelectorAll('[data-solution-step] .formula')){
      const result=op.nextElementSibling;
      const tex=op.querySelector('annotation')?.textContent||'';
      if(!/^(?:\\begin\{aligned\})?R_/.test(tex)||!result?.matches('.formula')||
         !result.querySelector('annotation')?.textContent.includes('\\begin{array}'))continue;
      const pair=el('div','','ch1-reduction');
      op.before(pair);
      pair.append(op,result);
    }
  }
  function methodTabs(count=2){
    const tabs=el('div','','guru-tabs');
    tabs.setAttribute('role','tablist');
    tabs.setAttribute('aria-label',T('Solution method','தீர்க்கும் முறை'));
    Array.from({length:count},(_,i)=>i).forEach(i=>{
      const tab=el('button',T('Method ','முறை ')+(i+1));
      tab.type='button';
      tab.id='method-'+i;
      tab.setAttribute('role','tab');
      tab.setAttribute('aria-selected',String(i===method));
      tab.setAttribute('aria-controls',panel.id);
      tab.tabIndex=i===method?0:-1;
      const select=index=>{
        method=index;
        show();
        document.getElementById('method-'+index).focus({preventScroll:true});
      };
      tab.onclick=()=>select(i);
      tab.onkeydown=e=>{
        const target={Home:0,End:count-1,ArrowRight:(i+1)%count,ArrowLeft:(i+count-1)%count}[e.key];
        if(Number.isInteger(target)){e.preventDefault();select(target);}
      };
      tabs.append(tab);
    });
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby','method-'+method);
    panel.tabIndex=0;
    panel.before(tabs);
  }
  function show(){
    controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===vectorProofMode)));
    panel.replaceChildren();panel.dataset.mode=vectorProofMode;
    const exam=vectorProofMode==='exam';
    if(linkedDetail){
      parts=exam?[]:linkedDetail;
      prompt.replaceChildren();
      if(exam)prompt.append(...examPrompt);
      else complexPrompt(prompt,parts);
    }
    showTextbookPrompt(prompt,q,!exam);
    wrap.querySelector('.guru-tabs')?.remove();
    if(scoped){
      if(cases.length)presentCases(exam);
      // Grouped questions change their navigation and count with the mode.
      for(const nav of root.querySelectorAll('nav.nav')){
        const next=questionNav(q,nav.classList.contains('nav-top'),!exam);
        const position=nav.querySelector('.question-position');
        if(position)next.insertBefore(position,next.querySelector('.next'));
        nav.replaceWith(next);
      }
    }
    if(scoped||complex||hasRasipuramDetail(q)){
      if(exam)wrap.after(answer);else answer.remove();
    }
    for(const attr of ['role','aria-labelledby','tabindex'])panel.removeAttribute(attr);
    if(parts.length){
      if(!exam && parts[0].detailCommon?.length){
        const common=el('section','','vp-stage guru-stage detail-common');
        common.dataset.solutionStage='common';
        if(parts[0].detailCommonTitle){
          const title=el('h3');
          for(const [index,piece] of (parts[0].detailCommonTitle[lang]||parts[0].detailCommonTitle.en).split(/«([^»]+)»/).entries()){
            title.append(index%2 ? math(piece,false) : piece);
          }
          common.append(title);
        }
        common.append(...parts[0].detailCommon.map(paragraph));
        panel.append(common);
      }
      for(const child of parts){
        const section=el('section','','complex-part');
        section.id='part-'+child.id;
        section.tabIndex=-1;
        panel.append(section);
        showSolution(child,window.SocratesGrade12[child.id],section,exam);
      }
    }else showSolution(q,item,panel,exam);
    if(!exam)formatWorking(panel);
    queueFormulaLayout();
  }
  function showSolution(q,item,panel,exam){
    if(!exam && q.guruMethods){
      // Keep direct multiplication, substitution and direct elimination available.
      const legacy=q.exercise==='3.1' && /^(2-|3-|9$)/.test(q.key);
      const count=q.guruMethods.length+Number(legacy);
      if(count>1)methodTabs(count);
      if(q.guruMethods[method])return equationMethod(panel,q,q.guruMethods[method],item,placement?.detailed);
    }
    if(q.alternativeMethod){
      methodTabs();
      if(method===1)q={...q,...q.alternativeMethod,detailPlan:null};
    }
    const gold=exam && hasRasipuramDetail(q) && Array.isArray(q.examSteps);
    const zen=exam && q.id.startsWith('g12-ch2-') && Array.isArray(q.examSteps);
    const steps=zen||gold||q.sharedWorking ? q.examSteps : item.steps;
    panel.classList.toggle('ch2-revision', Boolean(zen));
    panel.classList.toggle('gold-exam',gold);
    const total=steps.reduce((sum,s)=>sum+s.m,0);
    panel.dataset.total=String(total);
    const echelon=!exam&&method===1&&rankMethod;
    const walk=echelon?echelon.steps:!exam&&q.walkthroughs?.[method];
    if(!exam&&(rankMethod||q.walkthroughs?.length===2))methodTabs();
    // Volume by determinant needs no generic solid. The altitude proof needs its foot.
    const studyFigure=q.figure?.detailOnly || (item.diagram==='solid' && q.id!=='g12-ch6-ex6.2-q5');
    const slot=gold && studyFigure ? null : placement?.[vectorProofMode];
    const heading=el('div','','vp-exam-heading');heading.append(el('h2',exam?T('Exam-ready solution','தேர்வுக்கான தீர்வு'):T('Understand the solution','தீர்வைப் புரிந்துகொள்க')));
    if(parts.length)heading.firstChild.prepend('('+q.key.split('-')[1]+') ');
    const reported=!gold && (item.key||item.historical);
    if(exam)heading.append(el('span',T((reported?'':'Suggested: ')+total+(total===1?' mark':' marks'),(reported?'':'பரிந்துரை: ')+total+(total===1?' மதிப்பெண்':' மதிப்பெண்கள்')),'vp-total'));
    panel.append(heading);
    if(!exam){
      if(q.detailCorrection)panel.append(textbookCorrection(q.detailCorrection));
      const plan=el('section','','vp-stage');
      plan.dataset.solutionStage='plan';
      plan.append(el('h3',T('Understand and plan','புரிந்து திட்டமிடுக')),echelon?paragraph(echelon.plan):method===1&&q.alternativePlan?para(q.alternativePlan.en,q.alternativePlan.ta):(scoped||complex||q.sharedWorking)&&q.detailPlan?paragraph(q.detailPlan):para(item.planEn,item.planTa));
      if(slot==='plan')plan.append(renderSocratesFigure(q,item));
      panel.append(plan);
      const carry=el('h3',T('Work through the solution','தீர்வைச் செயல்படுத்துக'));carry.className='sc6-work-heading';panel.append(carry);
    }
    if(walk){
      walk.forEach((step,i)=>{
        const section=el('section','','vp-stage guru-stage');
        section.dataset.solutionStep=String(i+1);
        section.append(paragraph(step));
        if(complex&&slot===i+1)section.append(renderSocratesFigure(q,item));
        panel.append(section);
      });
      if(q.detailSupplement){
        const more=el('details','','vp-stage');
        more.append(el('summary',q.detailSupplement[lang]));
        if(q.supplementDerivation){
          more.append(...q.derivations[q.supplementDerivation].map(paragraph));
        }else{
          steps.forEach((step,i)=>stage(q,item,more,step[lang],step,i+1,false,false));
        }
        panel.lastElementChild.append(more);
      }
    }else steps.forEach((s,i)=>{
      if(!exam&&scoped&&q.rankCases&&i>=(q.caseParent?.includes('ex1.6-')?2:1))return;
      const step=exam ? s : {...s,...q.detailedSteps?.[i+1]};
      stage(q,item,panel,step[lang]||step.en,step,i+1,exam,slot===i+1);
    });
    if(!exam){
      if(scoped){
        if(echelon||/^g12-ch1-(?:example-1\.(?:35|36|37|39)|ex1\.7-q3)$/.test(q.id))pairReductions();
        if(q.rankCases)appendCases(echelon?.cases||q.rankCases);
        if(cases.length){
          const math=cases.flatMap(child=>child.answer.math.map(tex=>'('+child.key.split('-')[1]+')\\quad '+tex));
          panel.append(answerSection({en:'',ta:'',math}));
        }else panel.append(q.detailAnswer?answerSection(q.detailAnswer):answer);
      }else if(q.detailCorrection){
        const {working,answer:result}=q.detailCorrection;
        panel.append(...working.map(paragraph),answerSection(result));
      }else if(complex||hasRasipuramDetail(q)){
        panel.append(parts.length?groupedAnswer([q]):answer);
      }
      const guided=complex&&walk&&q.detailWhy;
      if(!walk||scoped||guided){
        const reason=el('section','','vp-stage');
        const why=echelon?[echelon.why]:(guided||scoped||hasRasipuramDetail(q))&&q.detailWhy?[q.detailWhy]:walk?q.deep.slice(0,1):q.deep;
        reason.append(el('h3',q.sharedWorking||guided?T('How it works','இது எவ்வாறு செயல்படுகிறது?'):T('Why this works','இம்முறை ஏன் பொருந்தும்?')),...why.map(paragraph));
        panel.append(reason);
      }
      const check=el('section','','vp-stage');
      check.append(el('h3',T('Look back and verify','மீண்டும் பார்த்துச் சரிபார்க்க')),
                   echelon?paragraph(echelon.check):(scoped||complex)&&q.detailCheck?paragraph(q.detailCheck):para(item.checkEn,item.checkTa));
      panel.append(check);
    }else if(!parts.length||q===parts.at(-1)){
      const note=el('aside','','vp-key-note');
      if((zen||gold) && q.examProfiles){
        note.append(el('p',T('Reported examination references; the displayed step marks are suggested practice allocations.','குறிப்பிடப்பட்ட தேர்வுத் தகவல்கள்; காட்டப்படும் படிநிலை மதிப்பெண்கள் பரிந்துரைக்கப்பட்ட பயிற்சி ஒதுக்கீடுகள்.')));
        const months={'mar':['March','மார்ச்'],'jul':['July','ஜூலை']};
        for(const [slug,number,page,split] of q.examProfiles){
          const [year,month,kind]=slug.split('-');
          const session=window.TriggleEchoIndex?.sessions?.['12/'+slug];
          const labelEn=session?.[1]||((months[month]?.[0]||month)+' '+year+(kind==='supp'?' supplementary':''));
          const labelTa=session?.[2]||((months[month]?.[1]||month)+' '+year+(kind==='supp'?' துணைத்தேர்வு':''));
          note.append(el('p',T(labelEn+' · Q'+number+' · p. '+page,labelTa+' · வினா '+number+' · ப. '+page)+' · '+split));
        }
        if(q.examProfiles.some(profile=>profile[3].includes('*')))note.append(el('p',T('* The comparison reports possible partial credit for a correct formula.','* சரியான வாய்பாட்டிற்குப் பகுதி மதிப்பெண் கிடைக்கலாம் என ஒப்பீடு குறிப்பிடுகிறது.')));
      }else if(gold){
        note.append(el('p',T('Marks are a suggested study guide.','மதிப்பெண்கள் பரிந்துரைக்கப்பட்ட கற்றல் வழிகாட்டி மட்டுமே.')));
        if(item.key){
          const source=el('a',T('Reference key · March 2024 · Q33','ஒப்பீட்டு விடைக்குறிப்பு · மார்ச் 2024 · வினா 33'));
          source.href=item.key.url;
          source.target='_blank';
          source.rel='noopener noreferrer';
          note.append(source);
        }
      }else if(item.key){
        note.append(el('p',T('Published March 2024 marking scheme · Q33 · page 4. Equivalent rigorous solutions may receive full credit.','வெளியிடப்பட்ட மார்ச் 2024 மதிப்பீட்டு வழிகாட்டி · வினா 33 · பக்கம் 4. சமமான சரியான முறைகளுக்கும் முழு மதிப்பெண் வழங்கலாம்.')));
        const a=el('a',T('View published marking key','வெளியிடப்பட்ட விடைக்குறிப்பு'));a.href=item.key.url;a.target='_blank';a.rel='noopener noreferrer';note.append(a);
      }else if(item.historical){
        note.append(el('p',T(item.historical.session+' · '+item.historical.question+' · '+markLabel(total)+' in the exam. Step allocation is a suggested study guide, not a verified official key.','முந்தைய தேர்வில் '+markLabel(total)+'. மேலுள்ள படிநிலை ஒதுக்கீடு பரிந்துரைக்கப்பட்ட கற்றல் வழிகாட்டி; சரிபார்க்கப்பட்ட அதிகாரப்பூர்வ விடைக்குறிப்பு அல்ல.')));
      }else{
        note.append(el('p',T('Suggested practice marks and step allocation, not an official marking scheme or prediction.','பரிந்துரைக்கப்பட்ட பயிற்சி மதிப்பெண்களும் படிநிலை ஒதுக்கீடும்; அதிகாரப்பூர்வ மதிப்பீட்டு வழிகாட்டியோ கணிப்போ அல்ல.')));
      }
      if(/-q\d+-[a-z0-9-]+$/.test(q.id))note.append(el('p',T('Practice allocation for this subpart only; the combined printed question may have different total marks.','இந்த உட்பிரிவுக்கான பயிற்சி ஒதுக்கீடு மட்டும்; முழு அச்சு வினாவிற்கு வேறு மொத்த மதிப்பெண்கள் இருக்கலாம்.')));
      panel.append(note);
    }
  }
  wrap.append(toggle,panel);root.append(wrap,answer);show();return true;
}

if(typeof module==='object')module.exports={socratesFigurePlacement};
