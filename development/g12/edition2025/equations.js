// Loaded only with the protected 2025 review records.
function equationNotes(ids){
  const source=questions.find(q=>q.rules);
  const section=el('section','','equation-notes');
  if(!source)return section;
  for(const note of [...source.rules,...source.supplements]){
    if(ids&&!ids.includes(note.id))continue;
    const details=el('details');
    details.dataset.note=note.id;
    details.append(el('summary',note.id==='structure'?T('Testing +1 and −1','+1, −1 சோதனைகள்'):(note.title||note)[lang]));
    details.ontoggle=()=>{
      if(!details.open)return;
      if(details.children.length===1){
        const blocks=note.steps||[...note.main,...(note.detail||[])];
        for(const item of blocks)details.append(item.tex?math(item.tex):paragraph(item));
        formatWorking(details);
      }
      queueFormulaLayout();
    };
    section.append(details);
  }
  return section;
}

function divisionTable([rootValue,coefficients,products,bottom]){
  const table=el('table','','synthetic');
  table.append(el('caption',T('Synthetic division at ','தொகுமுறை வகுத்தல் · ')+rootValue));
  const headings=[T('Coefficients','கெழுக்கள்'),T('Products','பெருக்கல்கள்'),T('Quotient and remainder','ஈவும் மீதியும்')];
  [coefficients,['',...products],bottom].forEach((row,i)=>{
    const tr=table.insertRow();
    const th=el('th',i?'':String(rootValue).replace('-','−'));
    th.scope='row';
    th.setAttribute('aria-label',headings[i]);
    tr.append(th);
    for(const value of row)tr.insertCell().textContent=String(value).replace('-','−');
  });
  const label=el('p',T('Bottom row · Quotient coefficients, then remainder 0.',
    'கடைசி வரி · ஈவின் கெழுக்கள், இறுதியில் மீதி 0.'));
  return [table,label];
}

function modelFigure(name,id){
  const box=name==='boxes', x=name==='standing'?'x':'12 − y', y=name==='standing'?'12 − x':'y';
  const text=box?T('Cube of side x and cuboid with edges x + 1, x + 2 and x + 3.',
    'பக்கம் x உள்ள கனச்சதுரம். கனச் செவ்வகத்தின் விளிம்புகள் x + 1, x + 2, x + 3.'):
    T('Original tree 12 m. Standing height '+x+' m. Cut length '+y+' m.',
      'முழு மரம் 12 மீ. நிற்கும் உயரம் '+x+' மீ. முறிந்த நீளம் '+y+' மீ.');
  const figure=el('figure','','question-figure guru-model socrates-figure');
  figure.dataset.figureSource='authored';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 330 154');
  svg.setAttribute('role','img');
  function draw(tag,attrs,value){
    const node=document.createElementNS(svg.namespaceURI,tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    if(value)node.textContent=value;
    svg.append(node);
  }
  const path=(d,fill='none',stroke='#164c52',width=1.8)=>draw('path',{d,fill,stroke,'stroke-width':width,'stroke-linejoin':'round'});
  const label=(x,y,t,angle=0)=>draw('text',{x,y,'text-anchor':'middle','font-size':16,fill:'#153949',transform:'rotate('+angle+' '+x+' '+y+')'},t);
  if(box){
    path('M24 58H92V126H24Z M171 58H277V126H171Z','#e1f3f0');
    path('M24 58L51 31H119L92 58Z M171 58L208 21H314L277 58Z','#fff1cc');
    path('M92 58L119 31V99L92 126Z M277 58L314 21V89L277 126Z','#a4d8ce');
    label(58,145,'x');label(12,96,'x');label(28,36,'x');
    label(224,145,'x + 1');label(155,92,'x + 2',-90);label(180,29,'x + 3',-45);
  }else{
    path('M14 136H212');
    path('M74 136V17 M178 136V86 M229 30L306 92','none','#865328',10);
    path('M74 50L47 27 M74 38L95 14 M247 45L247 17 M255 51L222 54','none','#24775d',5);
    path('M25 17H37 M31 17V136 M25 136H37 M93 86H105 M99 86V136 M93 136H105');
    label(23,76,'12 m',-90);label(139,116,x+' m');label(277,39,y+' m',39);
  }
  const caption=el('figcaption',text+T(' Sketch, not to scale.',' அளவுப்படி வரையவில்லை.'));
  svg.setAttribute('aria-label',caption.textContent);
  appendEnlargeableFigure(figure,svg,caption,id);
  return figure;
}

function equationMethod(panel,q,review){
  const stage=(title,block)=>{
    const section=el('section','','vp-stage guru-stage');
    if(title)section.append(el('h3',title));
    if(block.division)section.append(...divisionTable(block.division));
    section.append(paragraph(block));
    panel.append(section);
    return section;
  };
  const plan=stage(T('Understand and plan','புரிந்து திட்டமிடுக'),review.plan);
  plan.dataset.solutionStage='plan';
  if(review.figure)plan.append(modelFigure(review.figure,q.id));
  const ids=({4:['vieta','multiplicity'],6:['structure','multiplicity','rational','vieta'],9:['radicals'],10:['number']})[q.key]||['vieta'];
  if(q.key!=='1')plan.append(equationNotes(ids));
  review.steps.forEach((step,i)=>stage('',step).dataset.solutionStep=i+1);
  panel.append(answerSection(review.answer||q.answer));
  stage(T('How it works','இது எவ்வாறு செயல்படுகிறது?'),review.why);
}
