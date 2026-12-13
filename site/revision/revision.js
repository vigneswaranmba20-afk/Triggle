'use strict';
(async()=>{
  const sheet=document.querySelector('#sheet'), toggle=document.querySelector('#language');
  const url=new URL(location.href);
  const grade=Number(url.searchParams.get('grade')), chapter=Number(url.searchParams.get('chapter'));
  const senior=grade===12;
  let lang=url.searchParams.get('lang')==='ta'?'ta':'en';
  const t=(en,ta)=>lang==='ta'?ta:en;
  const key='g'+grade+(chapter?'-ch'+chapter:'');
  const storageKey='revision-v1:'+key;
  let state={};
  try{state=JSON.parse(sessionStorage.getItem(storageKey))||{}}catch{}
  function save(){try{sessionStorage.setItem(storageKey,JSON.stringify(state))}catch{}}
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
  function paragraph(text,cls){
    const p=el('p','',cls);
    text.split(/[«»]/).forEach((s,i)=>p.append(i%2?math(s,false):s));
    return p;
  }
  function topic(item,memory){
    const card=el('article');card.id=item.id;card.tabIndex=-1;
    const h=el('h2',item.title[lang]);card.append(h);
    const body=el('div');
    const rules=lang==='ta'&&item.rulesTa?item.rulesTa:item.rules;
    for(const [i,rule] of rules.entries()){
      const block=math(rule);block.id=item.entries[i];body.append(block);
    }
    const intro=paragraph(item.intro[lang]);
    if(!rules.length)intro.id=item.entries[0];
    body.append(intro);
    if(item.conditions)body.append(paragraph(item.conditions[lang],'condition'));
    if(item.ideas)for(const idea of item.ideas){
      const line=paragraph(idea.text[lang]);line.id=item.id+'-'+idea.id;line.tabIndex=-1;
      line.prepend(el('strong',idea.title[lang]+' · '));body.append(line);
      if(idea.tex)body.append(math(idea.tex));
    }
    if(memory){
      const reveal=button('',()=>{
        if(state[item.id])delete state[item.id];else state[item.id]='open';
        save();sync();
      });
      body.id='answer-'+item.id;
      reveal.setAttribute('aria-controls',body.id);
      const recall=el('div','','recall');
      function sync(){
        body.hidden=!state[item.id];
        reveal.setAttribute('aria-expanded',String(!body.hidden));
        reveal.textContent=body.hidden?t('Reveal','விடையைக் காட்டு'):t('Hide','மறை');
        for(const b of recall.children)b.setAttribute('aria-pressed',String(b.value===state[item.id]));
        allowScroll();
      }
      for(const [v,text] of [['again',t('Review again','மீண்டும் படிக்க')],['recall',t('I recalled it','நினைவில் இருந்தது')]]){
        const b=button(text,()=>{state[item.id]=v;save();sync()});b.value=v;recall.append(b);
      }
      body.append(recall);
      card.append(el('p',t('Recall the rule and when it applies.','விதியையும் அது பொருந்தும் நிபந்தனைகளையும் நினைவுகூர்க.')),reveal);
      sync();
    }
    body.append(link(t('Read concept →','கருத்தைப் படிக்க →'),lesson(item.route)));
    card.append(body);
    return card;
  }
  const {fit}=window.TriggleMathFlow;
  const allowScroll=()=>fit(sheet);
  try{
    if(!(senior?location.pathname.includes('/g12-preview/'):[9,10].includes(grade))||
      !Number.isInteger(chapter)||chapter<0||chapter>12)throw Error('route');
    const res=await fetch('./'+key+'.json');
    if(!res.ok)throw Error('sheet');
    const data=await res.json();
    let memory=false;
    function render(){
      document.documentElement.lang=lang;
      toggle.lang=t('ta','en');
      const home=document.querySelector('#home');
      home.href=(senior?'../../':'../')+'?lang='+lang;
      home.setAttribute('aria-label',t('Home','முகப்பு'));
      document.querySelector('.brand').href=home.href;
      toggle.previousElementSibling.textContent=t('EN','தமிழ்');
      toggle.textContent=t('தமிழ்','EN');
      const nav=el('nav'), name=t('Formulas & Revision','சூத்திரங்களும் மீள்பார்வையும்');
      nav.append(link(t('Class '+grade,grade+' ஆம் வகுப்பு'),lesson(senior?'#home':'?class='+grade)));
      if(chapter)nav.append(link(t('Chapter '+chapter,'அத்தியாயம் '+chapter),lesson(senior?'#chapter-'+chapter:'?class='+grade+'&chapter='+key)),link(name,revision()));
      nav.setAttribute('aria-label',t('Breadcrumb','வழித்தடம்'));
      const title=chapter?data.title[lang]:name;
      document.title=title+' · Samacheer Maths';
      sheet.replaceChildren(nav,el('h1',title));
      if(!chapter){
        const list=el('div','','directory');
        for(const entry of data)list.append(link(entry.chapter+'.  '+entry.title[lang],revision(entry.chapter)));
        sheet.append(list);return;
      }
      const modes=el('div','','modes'),cards=el('div');
      function mode(next){
        memory=next;
        quick.setAttribute('aria-pressed',String(!memory));test.setAttribute('aria-pressed',String(memory));
        reset.hidden=!memory;
        cards.replaceChildren(...data.topics.map(item=>topic(item,memory)));
        allowScroll();
      }
      const quick=button(t('Quick Revision','விரைவு மீள்பார்வை'),()=>mode(false));
      const test=button(t('Memory Test','நினைவுச் சோதனை'),()=>mode(true));
      const reset=button(t('Reset','மீட்டமை'),()=>{state={};save();mode(true)});
      modes.append(quick,test,reset);
      const select=el('select'),jump=t('Find a topic','தலைப்பைத் தேர்ந்தெடுக்க');
      select.setAttribute('aria-label',jump);
      select.add(new Option(jump,''));
      for(const item of data.topics){
        select.add(new Option(item.title[lang],item.id));
        for(const idea of item.ideas||[])select.add(new Option('↳ '+idea.title[lang],item.id+'-'+idea.id));
      }
      select.onchange=()=>{
        if(!select.value)return;
        let target=document.getElementById(select.value);
        if(memory)target=target.closest('article');
        location.hash=target.id;target.focus();select.value='';
      };
      sheet.append(modes,select,cards);
      mode(memory);
    }
    toggle.onclick=()=>{
      const anchor=[...sheet.querySelectorAll('article')].find(a=>a.getBoundingClientRect().bottom>0);
      lang=t('ta','en');
      const current=new URL(location.href);current.searchParams.set('lang',lang);history.replaceState(null,'',current);
      render();
      if(anchor&&scrollY>200)document.getElementById(anchor.id)?.scrollIntoView();
    };
    render();await document.fonts.ready;allowScroll();
    addEventListener('resize',allowScroll);
    let measure;
    new ResizeObserver(()=>{
      const key=sheet.clientWidth+'-'+getComputedStyle(sheet).fontSize;
      if(key!==measure){measure=key;allowScroll()}
    }).observe(sheet);
    if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }catch(error){
    console.error(error);sheet.replaceChildren(link(t('Unable to load. Retry','ஏற்ற இயலவில்லை. மீண்டும் முயல்க'),location.href));
  }
})();
