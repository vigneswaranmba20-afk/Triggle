'use strict';
(async()=>{
  const sheet=document.querySelector('#sheet'), toggle=document.querySelector('#language');
  const url=new URL(location.href);
  const grade=Number(url.searchParams.get('grade')), chapter=Number(url.searchParams.get('chapter'));
  const senior=grade===12;
  if(senior && chapter && window.G12Review && !G12Review.teacher && !G12Release.public.includes(chapter)){
    document.documentElement.lang=url.searchParams.get('lang')==='ta'?'ta':'en';
    return G12Review.open('revision/'+location.search+location.hash);
  }
  const zenPilot=grade===9&&chapter===1;
  if(zenPilot)document.body.classList.add('g9-ch1-revision-zen');
  let lang=url.searchParams.get('lang')==='ta'?'ta':'en';
  const t=(en,ta)=>lang==='ta'?ta:en;
  const key='g'+grade+(chapter?'-ch'+chapter:'');
  function el(tag,text,cls){
    const node=document.createElement(tag);
    if(text)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  }
  function link(text,href){
    const a=el('a',text);a.href=href;return a;
  }
  function button(text,action){
    const b=el('button',text);b.type='button';b.onclick=action;return b;
  }
  function revision(n){
    return './index.html?grade='+grade+'&lang='+lang+(n?'&chapter='+n:'');
  }
  function lesson(route){
    return '../'+(senior?'?lang='+lang+route:route+'&lang='+lang);
  }
  function math(latex,displayMode=true){
    const node=el(displayMode?'div':'span','',displayMode?'math':'');
    katex.render(latex,node,{displayMode,trust:false,strict:'ignore',throwOnError:true});
    return node;
  }
  // Application givens may span several equations. Use the same display
  // renderer as the rule list rather than putting an entire array inline.
  function example(text,cls){
    const box=el('div','',cls);
    text.split(/[«»]/).forEach((s,i)=>{
      if(s.trim())box.append(i%2?math(s):el('p',s));
    });
    return box;
  }
  function paragraph(text,cls){
    const p=el('p','',cls);
    text.split(/[«»]/).forEach((s,i)=>p.append(i%2?math(s,false):s));
    return p;
  }
  const paths={
    bookmark:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
    brain:'M12 6a3.5 3.5 0 0 0-7 0v1a4 4 0 0 0-1.5 6 4 4 0 0 0 2 5 3.4 3.4 0 0 0 6.5 0Zm0 0a3.5 3.5 0 0 1 7 0v1a4 4 0 0 1 1.5 6 4 4 0 0 1-2 5 3.4 3.4 0 0 1-6.5 0M5 7q3 0 3 3m11-3q-3 0-3 3M6 18q0-3 2-3m10 3q0-3-2-3',
    reset:'M4 5v5h5M4 10a8 8 0 1 1 1 7',
    question:'M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14m0 3h.01M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
    close:'M5 5l14 14M19 5 5 19',down:'m6 9 6 6 6-6',
    hidden:'M3 3l18 18M9 5a12 12 0 0 1 12 7l-2 3M5 8l-2 4q5 9 14 6M9 10a3.5 3.5 0 0 0 5 5'
  };
  function icon(name){
    const span=el('span','','glyph');
    span.innerHTML=TriggleGlyph.icon(name)||'<svg data-mark="'+name+'" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
    return span;
  }
  function emblem(n){
    const node=el('span','','tile');
    node.innerHTML=TriggleGlyph.chapter('g'+grade+'-ch'+n);
    return node;
  }
  function action(label,fn,mark,cls=''){
    const b=button('',fn);b.className=cls;
    if(mark)b.append(icon(mark));
    if(label)b.append(el('span',label));
    return b;
  }
  function storage(name){try{return window[name]}catch{return null}}
  const pad=n=>String(n).padStart(2,'0');
  const fit=()=>TriggleMathFlow.fit(sheet);
  const notice=el('p','','privacy');
  notice.setAttribute('role','status');
  const content=el('div','','content');
  const savedButton=button('',()=>show(false,!filter));
  const modeBar=el('div','','modes');
  let data,book,deck,memory=false,filter=false,revealed=false;
  const topics=new Map(),targets=new Map();
  function sync(){
    if(!book)return;
    const count=book.lists().saved.length;
    savedButton.replaceChildren(icon('bookmark'),String(count));
    savedButton.setAttribute('aria-pressed',String(filter));
    savedButton.setAttribute('aria-label',t('Saved formulas','சேமித்த சூத்திரங்கள்')+' ('+count+')');
    for(const b of content.querySelectorAll('[data-save]'))b.setAttribute('aria-pressed',String(book.saved(b.dataset.save)));
    notice.textContent=book.temporary?t('Storage unavailable. Changes last only on this page.','சேமிக்க இயலவில்லை. மாற்றங்கள் இப்பக்கத்தில் மட்டுமே இருக்கும்.'):
      t('Your progress and bookmarks stay in this browser.','உங்கள் முன்னேற்றமும் சேமித்த குறிப்புகளும் இந்த உலாவியில் மட்டுமே இருக்கும்.');
  }
  function bookmark(item){
    const b=action('',()=>{
      book.bookmark(item.id,!book.saved(item.id));
      if(filter){draw();savedButton.focus({preventScroll:true})}
      else sync();
    },'bookmark','bookmark');
    b.setAttribute('aria-label',t('Save topic','தலைப்பைச் சேமி')+' · '+item.title[lang]);
    b.dataset.save=item.id;
    return b;
  }
  function body(item){
    const box=el('div','','material');
    const rules=lang==='ta'&&item.rulesTa?item.rulesTa:item.rules;
    for(const [i,rule] of rules.entries()){
      const block=math(rule);block.id=item.entries[i];box.append(block);
    }
    const intro=paragraph(item.intro[lang]);
    if(!rules.length)intro.id=item.entries[0];
    box.append(intro);
    if(item.conditions)box.append(paragraph(item.conditions[lang],'condition'));
    for(const idea of item.ideas||[]){
      const line=paragraph(idea.text[lang],'idea');line.id=item.id+'-'+idea.id;
      line.prepend(el('strong',idea.title[lang]+' · '));box.append(line);
      if(idea.tex)box.append(math(idea.tex));
    }
    return box;
  }
  function concept(item){
    const a=link(t('Read concept','கருத்தைப் படிக்க'),lesson(item.route));
    a.append(icon('next'));return a;
  }
  function quickCard(item,i){
    const card=el('article','','paper');card.id=item.id;
    const head=el('div','','row');
    const label=item.type==='formula'?t('FORMULA','சூத்திரம்'):t('TOPIC','தலைப்பு');
    const heading=el('div');
    heading.append(el('small',label+' '+pad(i+1)),el('h2',item.title[lang]));
    head.append(heading,bookmark(item));
    if(zenPilot){card.append(head,body(item));return card;}
    const foot=el('div','','actions');
    if(item.application){
      const note=el('details'),title=el('summary',t('Watch out','கவனிக்க'));
      title.prepend(icon('hint'));
      note.append(title);
      note.ontoggle=()=>{
        if(note.open){
          note.replaceChildren(title,example(item.application.stem[lang]),example(item.application.feedback[lang]));
          fit();
        }else note.replaceChildren(title);
      };
      foot.append(note);
    }
    if(senior)foot.append(concept(item));
    else foot.append(action(t('Recall','நினைவுகூர்'),()=>choose(item.id,true),'brain'),concept(item));
    card.append(head,body(item),foot);
    return card;
  }
  function quickView(){
    const list=book.lists();
    if(filter){
      const top=el('div','','row shelf');
      top.append(el('h2',t('Saved formulas','சேமித்த சூத்திரங்கள்')),
        action(list.saved.length?t('View all','அனைத்தும்'):t('Browse formulas','சூத்திரங்களைக் காண்க'),()=>show(false)));
      content.append(top);
      if(!list.saved.length)content.append(el('p',t('Use the bookmark on a topic to save it here.','தலைப்பில் உள்ள குறியைக் கொண்டு இங்கே சேமிக்கலாம்.')));
      else if(!senior&&!zenPilot)content.append(action(t('Recall saved topics','சேமித்த தலைப்புகளை நினைவுகூர்'),()=>replaceDeck(list.saved),'brain'));
    }
    data.topics.forEach((item,i)=>{if(!filter||book.saved(item.id))content.append(quickCard(item,i))});
  }
  function progress(){
    const list=book.lists();
    const total=list.all.length,reviewed=list.all.filter(id=>book.get(id)).length;
    const weak=list.weak.length,got=reviewed-weak;
    const box=el('section','','progress'),top=el('div','','row');
    top.append(el('h2',t('Chapter progress','அத்தியாய முன்னேற்றம்')),
      action(t('Reset','மீட்டமை'),reset,'reset','quiet reset'));
    const counts=el('div','','counts');
    for(const [label,value] of [[t('Reviewed','மதிப்பிட்டவை'),reviewed+'/'+total],[t('Remembered','நினைவில் உள்ளவை'),got],[t('Revisit','மீள்பார்க்க'),weak]]){
      const n=el('span',label+' ');n.append(el('b',String(value)));counts.append(n);
    }
    const track=el('div','','track');
    for(const n of [got,weak]){
      const part=el('span');part.style.width=100*n/total+'%';track.append(part);
    }
    box.append(top,counts,track);return box;
  }
  function start(ids){
    deck={ids:[...new Set(ids)],index:0,marks:{},done:false,epoch:book.epoch()};
    book.persist(deck);show(true);
  }
  function replaceDeck(ids){
    if(deck&&!deck.done)confirmAction(t('Start a new session? Your chapter ratings will stay saved.','புதிய அமர்வைத் தொடங்கவா? அத்தியாய மதிப்பீடுகள் சேமிக்கப்பட்டிருக்கும்.'),()=>start(ids));
    else start(ids);
  }
  function setup(){
    const box=el('section','','panel setup'),list=book.lists();
    box.append(el('h2',t('Choose a session','அமர்வைத் தேர்ந்தெடுக்கவும்')));
    const options=[['all',t('All topics','அனைத்துத் தலைப்புகள்')],['due',t('Due for review','இப்போது மீள்பார்க்க')],['weak',t('Weak topics','பயிற்சி தேவை')],['saved',t('Saved topics','சேமித்த தலைப்புகள்')]];
    if(list.all.length>5)options.push(['five',t('Quick 5','விரைவு 5')]);
    if(list.all.length>10)options.push(['ten',t('Quick 10','விரைவு 10')]);
    for(const [key,label] of options){
      const ids=list[key],b=action(label,()=>start(ids),null,key==='all'?'primary':'');
      b.append(el('b',String(ids.length)));b.disabled=!ids.length;b.dataset.deck=key;box.append(b);
    }
    box.append(el('p',t('Only groups with topics are available.','தலைப்புகள் உள்ள குழுக்களை மட்டும் தேர்ந்தெடுக்கலாம்.')));
    if(list.all.length>5)box.append(el('p',t('Quick sessions prioritise due and weak topics, then new topics.','விரைவு அமர்வில் மீள்பார்க்க வேண்டிய தலைப்புகளுக்கும் பிறகு புதிய தலைப்புகளுக்கும் முன்னுரிமை.')));
    return box;
  }
  function finish(){
    deck.done=true;book.persist(deck);draw(true);
  }
  function move(index){
    if(index>=deck.ids.length)return finish();
    deck.index=index;delete deck.focus;
    book.persist(deck);draw(true);
  }
  function labels(){
    return [t('Forgot','மறந்தேன்'),t('Unsure','ஐயம்'),t('Got it','நினைவில் உள்ளது')];
  }
  function focusCard(){
    const item=topics.get(deck.ids[deck.index]);
    const card=el('article','','panel focus');card.id=item.id;
    const band=el('div','','band');
    const row=el('div','','row');
    row.append(el('small',t('ACTIVE RECALL','நினைவுப் பயிற்சி')),el('span',pad(deck.index+1)+' / '+pad(deck.ids.length)));
    // Some canonical titles contain a complete identity. Retain the
    // descriptive part only until reveal, including for assistive names.
    const title=item.title[lang];
    const shortTitles={
      'g10-ch3-poly-lcm-law':t('LCM of polynomials','பல்லுறுப்புக் கோவைகளின் மீ.சி.ம.'),
      'g10-ch5-general-form':t('General form of a line','நேர்க்கோட்டின் பொது வடிவம்'),
      'g10-ch6-identity-sec-cosec':t('Trigonometric identities','முக்கோணவியல் முற்றொருமைகள்')
    };
    const safeTitle=shortTitles[item.id]||title;
    band.append(row,el('h2',safeTitle));
    const prompt=el('div','','row prompt');
    const cue=window.revisionCues[item.id];
    const specific=targets.get(deck.focus);
    const question=cue?paragraph(t(...cue)):example(item.application.stem[lang]);
    if(specific?.item===item&&specific.idea){
      question.replaceChildren(el('strong',specific.idea.title[lang]),' · ',
        t('Explain this idea and how it relates to the topic.','இந்தக் கருத்தையும் தலைப்புடன் அதற்குள்ள தொடர்பையும் விளக்குக.'));
    }
    const save=bookmark(item);
    save.setAttribute('aria-label',t('Save topic','தலைப்பைச் சேமி')+' · '+safeTitle);
    prompt.append(question,save);
    const answer=el('div','','answer');answer.id='answer-'+item.id;
    const hint=el('p',t('Try to recall it first.','முதலில் நினைவுகூர முயல்க.'),'hint');
    hint.prepend(icon('hidden'));
    const reveal=action(t('Reveal answer','விடையைக் காட்டு'),()=>{
      if(revealed)return;
      revealed=true;
      reveal.setAttribute('aria-expanded','true');
      reveal.disabled=true;
      hint.remove();
      if(safeTitle!==title)answer.append(el('h3',title));
      if(specific?.idea)answer.append(el('h3',specific.idea.title[lang]));
      if(item.application){
        if(specific?.idea)answer.append(example(item.application.stem[lang]));
        answer.append(example(item.application.solution[lang],'solution'),example(item.application.feedback[lang]));
      }
      answer.append(body(item),concept(item));
      const rate=el('div','','recall');
      const rating=deck.marks[item.id];
      labels().forEach((text,i)=>{
        const value=RevisionNotebook.ratings[i];
        const b=action(text,()=>{
          if(!revealed||!b.isConnected)return;
          if(book.rate(deck,value))move(deck.index+1);
          else{deck=book.restore();draw(true)}
        },['reset','question','check'][i],value);
        b.setAttribute('aria-pressed',String(rating===value));rate.append(b);
      });
      answer.append(el('h3',t('How well did you recall it?','எவ்வளவு நினைவில் இருந்தது?')),rate);
      fit();focusOn(specific?.idea?document.getElementById(deck.focus):answer);
    },'insight','primary reveal');
    reveal.setAttribute('aria-expanded','false');reveal.setAttribute('aria-controls',answer.id);
    const controls=el('div','','actions controls');
    const previous=action(t('Previous','முந்தையது'),()=>move(deck.index-1),'previous');
    previous.disabled=deck.index===0;
    controls.append(previous,action(t('Skip','தவிர்'),()=>move(deck.index+1)),action(t('End session','முடி'),finish,null,'end'));
    card.append(band,prompt,hint,reveal,answer,controls);
    return card;
  }
  function summary(){
    const box=el('section','','panel summary');
    const values=Object.values(deck.marks),list=book.lists();
    box.append(el('h2',t('This session','இந்த அமர்வு')));
    if(!values.length)box.append(el('p',t('No topics assessed in this session.','இந்த அமர்வில் எந்தத் தலைப்பும் மதிப்பிடப்படவில்லை.')));
    const counts=[values.length,...RevisionNotebook.ratings.map(r=>values.filter(v=>v===r).length),deck.ids.length-values.length];
    [t('Reviewed','மதிப்பிட்டவை'),...labels(),t('Not reviewed','மதிப்பிடாதவை')].forEach((label,i)=>{
      const line=el('div',label,'row');line.append(el('b',String(counts[i])));box.append(line);
    });
    if(list.weak.length)box.append(action(t('Revise weak topics','மீண்டும் பயில்க')+' ('+list.weak.length+')',()=>start(list.weak),null,'primary weak'));
    else box.append(el('p',t('No topics marked Forgot or Unsure.','மறந்தேன் அல்லது ஐயம் எனக் குறித்த தலைப்புகள் இல்லை.')));
    box.append(action(t('Practise all topics','அனைத்தையும் பயில்க'),()=>start(list.all)),
      action(t('Choose a session','அமர்வைத் தேர்ந்தெடுக்கவும்'),()=>{deck=null;draw(true)}));
    return box;
  }
  function focusOn(node){
    if(!node)return;
    if(!node.matches('button,a,input'))node.tabIndex=-1;
    node.focus({preventScroll:true});
    const rect=node.getBoundingClientRect();
    if(rect.top<0||rect.bottom>innerHeight||targets.has(node.id))node.scrollIntoView({block:'start'});
  }
  function draw(focus=false){
    revealed=false;
    [...modeBar.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(Boolean(i)===memory)));
    content.replaceChildren();
    if(memory)content.append(progress(),!deck?setup():deck.done?summary():focusCard());
    else quickView();
    sync();fit();
    if(focus)focusOn(content.querySelector('.panel h2')||content.querySelector('h2'));
  }
  function show(next,saved=false){
    memory=senior||zenPilot?false:next;filter=saved;
    book.modeChange(memory);
    history.replaceState({memory,filter},'',location.pathname+location.search);
    draw();focusOn(senior||zenPilot?savedButton:modeBar.children[Number(memory)]);
  }
  function reset(){
    confirmAction(t('Clear this chapter’s recall progress and session? Bookmarks will stay saved.','இந்த அத்தியாயத்தின் நினைவுப் பயிற்சியையும் முன்னேற்றத்தையும் அழிக்கவா? சேமித்த குறிப்புகள் நீங்காது.'),()=>{
      book.reset();deck=null;draw(true);
    });
  }
  function dialog(title){
    const d=el('dialog'),heading=el('h2',title);heading.id='modalTitle';
    d.setAttribute('aria-labelledby',heading.id);
    const row=el('div','','row');
    const close=action('',()=>d.close(),'close','quiet');
    close.setAttribute('aria-label',t('Close','மூடு'));
    row.append(heading,close);d.append(row);
    document.body.append(d);
    d.onclose=()=>d.remove();
    d.onclick=e=>{if(e.target===d&&e.clientY<d.getBoundingClientRect().top)d.close()};
    return d;
  }
  function confirmAction(title,fn){
    if(!window.HTMLDialogElement?.prototype.showModal){if(confirm(title))fn();return}
    const d=dialog(title),cancel=button(t('Cancel','ரத்து'),()=>d.close());
    cancel.autofocus=true;
    d.append(cancel,button(t('Continue','தொடர்க'),()=>{d.close();fn()}));
    d.showModal();
  }
  function choose(id,recall=false){
    const target=targets.get(id);
    if(!target)return;
    const item=target.item;
    if(!recall&&!memory){
      if(filter&&!book.saved(item.id)){filter=false;draw()}
      history.pushState({memory:false,filter},'','#'+id);
      focusOn(document.getElementById(id));return;
    }
    function select(){
      deck.index=deck.ids.indexOf(item.id);deck.focus=id;
      book.persist(deck);show(true);focusOn(content.querySelector('article'));
    }
    if(deck&&!deck.done&&deck.ids.includes(item.id))select();
    else{
      const single=()=>{deck={ids:[item.id],index:0,marks:{},done:false,epoch:book.epoch()};select()};
      if(deck&&!deck.done)confirmAction(t('Outside this session. Start a one-topic session instead? Your ratings will be kept.','இது அமர்வில் இல்லை. இந்தத் தலைப்பை மட்டும் பயிலவா? மதிப்பீடுகள் சேமிக்கப்பட்டிருக்கும்.'),single);
      else single();
    }
  }
  const normal=s=>s.normalize('NFC').toLowerCase().replace(/\s+/gu,' ').trim();
  function finder(){
    const title=t('Find a topic','தலைப்பைத் தேடுக');
    if(!window.HTMLDialogElement?.prototype.showModal){
      const select=el('select');select.setAttribute('aria-label',title);
      select.add(new Option(title,''));
      for(const [id,{idea,item}] of targets)if(idea||id===item.id)select.add(new Option((idea?'↳ ':'')+(idea||item).title[lang],id));
      select.onchange=()=>{choose(select.value);select.value=''};return select;
    }
    const trigger=action(title,()=>{
      const d=dialog(title);d.className='finder';
      const input=el('input');input.type='search';input.autofocus=true;
      input.placeholder=t('Search in English or Tamil','தமிழில் அல்லது ஆங்கிலத்தில் தேடுக');
      input.setAttribute('aria-label',input.placeholder);
      const list=el('div','','results');
      function row(id,text,cls,status){
        const b=action(text,()=>{d.close();choose(id)},null,cls);
        b.dataset.target=id;
        if(status)b.append(el('span',status,'status'));
        list.append(b);
      }
      function search(){
        const q=normal(input.value);
        const match=x=>[x.title.en,x.title.ta,x.section||''].some(s=>normal(s).includes(q));
        list.replaceChildren();list.scrollTop=0;
        data.topics.forEach((item,i)=>{
          const main=match(item);
          const ideas=(item.ideas||[]).filter(idea=>main||match(idea));
          if(!main&&!ideas.length)return;
          const r=book.get(item.id);
          row(item.id,pad(i+1)+'  '+item.title[lang],'topic',!r?t('Not reviewed','மதிப்பிடவில்லை'):r.confidence==='got'?t('Remembered','நினைவில் உள்ளது'):t('Needs review','மீள்பார்க்க'));
          for(const idea of ideas)row(item.id+'-'+idea.id,idea.title[lang],'branch');
        });
        if(!list.children.length){
          const message=el('p',t('No matching topics.','பொருந்தும் தலைப்புகள் இல்லை.'));
          message.setAttribute('role','status');
          list.append(message,button(t('Clear search','தேடலை அழி'),()=>{input.value='';search();input.focus()}));
        }
      }
      const viewport=window.visualViewport;
      function size(){
        d.style.setProperty('--available',(viewport?.height||innerHeight)+'px');
        d.style.bottom=Math.max(0,innerHeight-(viewport?.height||innerHeight)-(viewport?.offsetTop||0))+'px';
      }
      viewport?.addEventListener('resize',size);
      d.addEventListener('close',()=>viewport?.removeEventListener('resize',size));
      input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();d.close()}};
      input.oninput=search;
      d.append(input,list);search();size();d.showModal();
    },'search','find');
    trigger.append(icon('down'));trigger.setAttribute('aria-haspopup','dialog');return trigger;
  }
  function render(){
    document.documentElement.lang=lang;
    toggle.lang=t('ta','en');
    const home=document.querySelector('#home');
    home.href=(window.G12Review?.teacher?'../../../':senior?'../../':'../')+'?lang='+lang;
    home.setAttribute('aria-label',t('Home','முகப்பு'));
    document.querySelector('.brand').href=home.href;
    if(zenPilot)document.querySelector('.brand').setAttribute('aria-label',t('Home','முகப்பு'));
    toggle.previousElementSibling.textContent=t('EN','தமிழ்');
    toggle.textContent=t('தமிழ்','EN');
    document.querySelector('.pilot-revision-crumb')?.remove();
    const nav=el('nav'),name=t('Formulas & Revision','சூத்திரங்களும் மீள்பார்வையும்');
    nav.append(link(t('Class '+grade,grade+' ஆம் வகுப்பு'),lesson(senior?'#home':'?class='+grade)));
    if(chapter)nav.append(link(t('Chapter '+chapter,'அத்தியாயம் '+chapter),lesson(senior?'#chapter-'+chapter:'?class='+grade+'&chapter='+key)),link(t('Revision','மீள்பார்வை'),revision()));
    nav.setAttribute('aria-label',t('Breadcrumb','வழித்தடம்'));
    if(zenPilot){nav.className='pilot-revision-crumb';nav.lastElementChild?.remove();document.querySelector('.bar').insertBefore(nav,document.querySelector('.lang-switch'));}
    const title=chapter?data.title[lang]:name;
    document.title=title+' · Samacheer Maths';
    const heading=el('div','','heading'),names=el('div');
    names.append(el('h1',title));
    if(chapter){heading.append(emblem(chapter));names.append(el('span',name))}
    heading.append(names);if(zenPilot)sheet.replaceChildren(heading);else sheet.replaceChildren(nav,heading);
    if(!chapter){
      const list=el('div','','directory');
      for(const entry of data){
        const a=link('',revision(entry.chapter));
        a.append(emblem(entry.chapter),el('span',entry.chapter+'.  '+entry.title[lang]),icon('next'));
        if(senior&&window.G12Review&&!G12Release.public.includes(entry.chapter))a.prepend(G12Review.badge(false,true));
        list.append(a);
      }
      sheet.append(list);return;
    }
    modeBar.replaceChildren(action(t('Quick Revision','விரைவு மீள்பார்வை'),()=>show(false),'concept'),
      action(t('Memory Test','நினைவுச் சோதனை'),()=>show(true),'brain'));
    const toolbar=el('div','','toolbar');
    savedButton.className='saved';toolbar.append(finder(),savedButton);
    if(senior||zenPilot){memory=false;sheet.append(toolbar,content,notice);}else sheet.append(modeBar,toolbar,content,notice);draw();
  }
  try{
    if(!(senior?location.pathname.includes('/g12-preview/'):[9,10].includes(grade))||
      !Number.isInteger(chapter)||chapter<0||chapter>12)throw Error('route');
    const res=await fetch('./'+key+'.json');
    if(!res.ok)throw Error('sheet');
    data=await res.json();
    if(chapter){
      if(data.grade!==grade||data.chapter!==chapter||!data.topics.length)throw Error('pack');
      for(const item of data.topics){
        if(topics.has(item.id)||!item.id||!item.route||!item.title.en||!item.title.ta||
          (!senior&&!item.application&&!window.revisionCues[item.id]))throw Error('topic '+item.id);
        topics.set(item.id,item);targets.set(item.id,{item});
        for(const id of item.entries)targets.set(id,{item});
        for(const idea of item.ideas||[])targets.set(item.id+'-'+idea.id,{item,idea});
      }
      book=RevisionNotebook.open(key,data.topics,storage('localStorage'),storage('sessionStorage'));
      deck=book.restore();
      memory=!senior&&!zenPilot&&!location.hash&&book.mode&&!!deck;
    }
    toggle.onclick=()=>{
      const anchor=[...sheet.querySelectorAll('article')].find(a=>a.getBoundingClientRect().bottom>0);
      lang=t('ta','en');
      const current=new URL(location.href);current.searchParams.set('lang',lang);history.replaceState(history.state,'',current);
      render();
      if(anchor&&scrollY>200)document.getElementById(anchor.id)?.scrollIntoView();
    };
    function jump(){
      const id=location.hash.slice(1);
      if(targets.has(id))focusOn(document.getElementById(id));
    }
    addEventListener('popstate',event=>{
      if(!book)return;
      lang=new URL(location.href).searchParams.get('lang')==='ta'?'ta':'en';
      memory=!senior&&!zenPilot&&!location.hash&&!!event.state?.memory;
      filter=!!event.state?.filter;
      render();jump();
    });
    render();await document.fonts.ready;fit();jump();
    if(zenPilot){const header=document.querySelector('header');let y=window.scrollY;window.addEventListener('scroll',()=>{const next=window.scrollY;if(next<12||next<y-4)header.classList.remove('pilot-bar-hidden');else if(next>56&&next>y+6&&!header.contains(document.activeElement))header.classList.add('pilot-bar-hidden');if(Math.abs(next-y)>4||next<12)y=next;},{passive:true});header.addEventListener('focusin',()=>header.classList.remove('pilot-bar-hidden'));}
    addEventListener('resize',fit);
    let measure;
    new ResizeObserver(()=>{
      const size=sheet.clientWidth+'-'+getComputedStyle(sheet).fontSize;
      if(size!==measure){measure=size;fit()}
    }).observe(sheet);
    function refresh(){
      if(!book||document.hidden)return;
      if(deck&&deck.epoch!==book.epoch()){deck=book.restore();draw();return}
      sync();
      if(memory){
        content.querySelector('.progress').replaceWith(progress());
        if(!deck)content.querySelector('.setup').replaceWith(setup());
        if(deck?.done)content.querySelector('.summary').replaceWith(summary());
      }
    }
    addEventListener('focus',refresh);
    document.addEventListener('visibilitychange',refresh);
    addEventListener('storage',event=>{
      if(event.key?.startsWith(book?.prefix)){
        if(filter)draw();else refresh();
      }
    });
  }catch(error){
    console.error(error);sheet.replaceChildren(link(t('Unable to load. Retry','ஏற்ற இயலவில்லை. மீண்டும் முயல்க'),location.href));
  }
})();
