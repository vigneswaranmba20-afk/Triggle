(() => {
  'use strict';
  const packs=new Map();
  let sequence=0,current;
  const el=(tag,cls,text)=>{
    const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;
  };
  function formula(tex){
    const block=el('div','study-equation');
    window.katex.render(tex,block,{displayMode:true,throwOnError:true,strict:'ignore',trust:false});
    block.tabIndex=0;
    return block;
  }
  function prose(text){
    const p=el('p');
    text.split(/[«»]/).forEach((s,i)=>{
      if(i%2){
        const math=el('span');
        const display=s.length>20;
        if(display){math.className='study-equation';math.style.display='block';math.tabIndex=0}
        window.katex.render(s,math,{displayMode:display,trust:false,strict:'ignore'});p.append(math);
      }else p.append(s);
    });
    return p;
  }
  const attempts=new Map();
  function application(panel,topic,lang,t){
    const id=topic.id;
    const choices=window.InfinityContent?.items.filter(item=>item.concept===id)||[];
    const item=topic.application||choices.at(-1);
    if(!item)return;
    const section=el('section','study-experiment study-apply');
    const saved=attempts.get(id)||{};
    attempts.set(id,saved);
    section.append(el('h3','',t('Try a new situation','புதிய சூழலில் முயல்க')),prose(item.stem[lang]));
    const feedback=el('div','study-observation');
    // Leave the host lesson's status region responsible for its own check.
    feedback.setAttribute('aria-live','polite');
    feedback.setAttribute('aria-atomic','true');
    if(!panel.querySelector('[role=status]'))feedback.setAttribute('role','status');
    const form=el('form','study-actions');
    function evaluate(value){
      const option=item.options?.find(o=>o.id===value);
      const correct=option?value===item.correct:value===item.answer;
      const message=correct?item.solution:option?.feedback||(value===item.trap?item.feedback:item.hint||item.clue||topic.conditions||topic.intro);
      feedback.replaceChildren(el('strong','',correct?t('Correct','சரி'):t('Check your reasoning','காரணத்தைச் சரிபார்க்கவும்')),prose(message[lang]));
      if(id==='types'&&value===0)feedback.replaceChildren(prose(t('The digit 5 is present, so the set cannot be empty.','5 என்ற இலக்கம் உள்ளது. எனவே கணம் வெற்றுக் கணமாகாது.')));
      saved.value=value;
      if(option)for(const b of form.children)b.setAttribute('aria-pressed',String(b.value===value));
    }
    if(item.options){
      for(const option of item.options){
        const b=el('button');
        b.type='button';b.value=option.id;
        b.append(formula(option.math));b.querySelector('.study-equation').removeAttribute('tabindex');
        b.onclick=()=>evaluate(option.id);form.append(b);
      }
    }else{
      const input=el('input');
      input.type='number';input.step='any';input.required=true;
      input.setAttribute('aria-label',t('Your answer','உங்கள் விடை'));
      input.value=saved.raw??'';
      input.oninput=()=>{saved.raw=input.value;delete saved.value;feedback.replaceChildren()};
      const check=el('button','',t('Check','சரிபார்'));
      form.append(input,check);
      form.onsubmit=e=>{e.preventDefault();if(Number.isFinite(input.valueAsNumber))evaluate(input.valueAsNumber)};
    }
    if(saved.value!==undefined)evaluate(saved.value);
    section.append(form,feedback);
    const steps=[
      [t('Application hint','பயன்பாட்டுக் குறிப்பு'),item.hint||topic.conditions||topic.intro],
      [t('A closer look','மேலும் ஒரு குறிப்பு'),item.clue||topic.conditions||topic.intro],
      [t('Worked explanation','விளக்கத்துடன் தீர்வு'),item.solution]
    ];
    // Keep the lesson's own expandable proof separate from application help.
    for(const [i,[label,copy]] of steps.entries()){
      const toggle=el('button','study-help',label),body=prose(copy[lang]);
      body.id='study-help-'+id+'-'+i;
      toggle.type='button';
      toggle.setAttribute('aria-controls',body.id);
      const display=open=>{
        body.hidden=!open;
        toggle.setAttribute('aria-expanded',String(open));
      };
      display(false);
      toggle.onclick=()=>display(body.hidden);
      section.append(toggle,body);
    }
    const bottom=panel.querySelector('.concept-nav-bottom');
    if(bottom)bottom.before(section);else panel.append(section);
  }
  function lesson(panel,header,key,index,ta){
    const token=++sequence;
    current=null;
    if(!/^g(?:9|10|12)-ch\d+$/.test(key)||index<0)return;
    const t=(en,tamil)=>ta?tamil:en,lang=t('en','ta');
    const tools=el('section','study-tools');
    header.after(tools);
    if(!packs.has(key))packs.set(key,fetch('./revision/'+key+'.json').then(r=>{
      if(!r.ok)throw Error(r.status);return r.json();
    }));
    packs.get(key).then(({grade,chapter,topics})=>{
      if(!tools.isConnected||sequence!==token)return;
      const topic=topics[index];
      if(!topic)return;
      const id=topic.id;
      const native=panel.querySelector('.study-legacy-scene,.g9a-lab,.statistics-studio,.probability-lesson,.sp2-demo,.lab,.fusion-ch4-explorer,[data-study-scene],.athena');
      const custom=id==='types'||grade===12&&[2,3].includes(chapter);
      const lead=el('div','study-lead');
      lead.id='idea-'+id;
      // Special Series already starts with the same rule and a live example.
      const showSummary=grade!==12&&id!=='g10-ch2-special'&&!panel.querySelector('.g10ch4-studio');
      if(showSummary){
        lead.append(prose(topic.intro[lang]));
        const first=(ta&&topic.rulesTa||topic.rules)[0];
        if(first&&window.katex)lead.append(formula(first));
      }
      if(topic.conditions)lead.append(prose(topic.conditions[lang]));
      // Keep the first example and its controls together. Further results use
      // the existing lesson markup and deep links below the worked example.
      const further=el('div','study-lead');
      for(const target of [lead,further]){
        const ideas=topic.ideas?.filter(item=>!!item.supplement===(target===further));
        if(!ideas?.length)continue;
        const nav=el('nav','study-actions');
        for(const item of ideas){
          const a=el('a','',item.title[lang]);a.href='#idea-'+item.id;
          if(grade===12){
            const deep=new URL(location.href);deep.searchParams.set('idea',item.id);a.href=deep.href;
          }
          a.onclick=e=>{
            e.preventDefault();const url=new URL(location.href);
            if(grade===12)url.searchParams.set('idea',item.id);else url.hash=a.hash;
            history.pushState(history.state,'',url);document.getElementById('idea-'+item.id)?.scrollIntoView();
          };
          nav.append(a,document.createTextNode(' · '));
        }
        target.append(nav);
        for(const item of ideas){
          const section=el('section');section.id='idea-'+item.id;
          section.append(el('strong','',item.title[lang]),prose(item.text[lang]));
          if(item.tex)section.append(formula(item.tex));
          if(item.explore){
            const go=el('button','',t('Explore ','ஆராய்க · ')+item.title[lang]);
            go.onclick=()=>change(true,true,item.id);section.append(go);
          }
          target.append(section);
        }
      }
      const link=el('a','',t('Formulas & Revision →','சூத்திரங்களும் மீள்பார்வையும் →'));
      link.href='./revision/index.html?grade='+grade+'&chapter='+chapter+'&lang='+lang+'#'+id;
      if(further.childElementCount){
        const next=panel.querySelector('.concept-nav-bottom');
        if(next)next.before(further);else panel.append(further);
      }
      application(panel,topic,lang,t);
      const bottom=panel.querySelector('.concept-nav-bottom');
      if(bottom)bottom.before(link);else panel.append(link);
      link.className='revision-entry';
      // These studios open with the definition. Keep each summary beside its
      // worked result so controls and the first representation stay together.
      const result=panel.querySelector('[data-stats-result],.probability-result');
      if(result)result.after(lead);
      else if(native&&(id==='g9-ch3-what-is-polynomial'||id==='g10-ch2-special'))native.after(lead);
      else if(lead.childElementCount)tools.append(lead);
      if(!native&&!custom)return;
      tools.dataset.topic=id;
      const tabs=el('div','study-tabs'),lab=el('section','study-experiment');
      tabs.setAttribute('role','tablist');
      tabs.setAttribute('aria-label',topic.title[lang]);
      const buttons=[t('Concepts','கருத்துகள்'),t('Explore','ஆராய்க')].map((label,i)=>{
        const b=el('button','',label);b.type='button';b.setAttribute('role','tab');
        b.onclick=()=>change(!!i,true);
        b.onkeydown=e=>{
          if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
            e.preventDefault();change(e.key==='End'||(e.key!=='Home'&&!i),true);
          }
        };
        tabs.append(b);return b;
      });
      tools.prepend(tabs);
      lab.hidden=true;tools.after(lab);
      const back=el('button','study-return',t('← Return to explanation','← விளக்கத்திற்குத் திரும்புக'));
      back.onclick=()=>change(false,true);
      const slot=el('div','study-model');
      lab.append(slot,back);
      let active=false,origin,marker,hidden=[],model,selection;
      const page=location.pathname+location.hash.split('#idea-')[0]+key+index;
      const requested=()=>new URL(location.href).searchParams.get('explore');
      const matches=x=>x===id||topic.ideas?.some(i=>i.explore&&i.id===x);
      function change(explore,push,part){
        const target=part||selection||id;
        if(push&&active!==explore){
          const u=new URL(location.href);
          if(explore)u.searchParams.set('explore',target);else u.searchParams.delete('explore');
          history.pushState({...history.state,study:page},'',u);
        }
        buttons.forEach((b,i)=>{b.tabIndex=i===+explore?0:-1;b.setAttribute('aria-selected',String(i===+explore))});
        if(active===explore)return;
        active=explore;
        if(explore){
          selection=target;
          const scrolls=[document.scrollingElement,...document.querySelectorAll('.workspace,.lesson-container')];
          origin=scrolls.map(n=>[n,n.scrollTop]);
          hidden=[...panel.children].filter(n=>![header,tools,lab].includes(n)&&!n.matches('.concept-nav-bottom'));
          hidden.forEach(n=>n.classList.add('study-away'));
          lead.hidden=true;lab.hidden=false;
          if(custom){
            if(!model)model=import(new URL('./revision/explore.mjs',document.baseURI).href).catch(()=>null);
            model.then(mod=>{
              if(!mod){slot.textContent=t('The lab could not load.','ஆய்வகத்தை ஏற்ற இயலவில்லை.');return}
              if(active&&lab.isConnected)mod.mount(slot,{id,chapter,index,part:selection,t,el,formula,lang});
            });
          }else{
            marker=document.createComment('lesson scene');
            native.before(marker);native.classList.remove('study-away');
            slot.append(native);
          }
          tabs.scrollIntoView({block:'start'});
        }else{
          marker?.replaceWith(native);
          hidden.forEach(n=>n.classList.remove('study-away'));
          lead.hidden=false;lab.hidden=true;
          for(const [node,y] of origin||[])node.scrollTop=y;
        }
        buttons[+active].focus({preventScroll:true});
      }
      current={tools,restore(){
        const x=requested();
        // The main reader retains its hidden chapter while a linked exercise
        // is on screen. Only intercept history inside the visible lesson.
        if(!tools.isConnected||!tools.getClientRects().length||panel.closest('[data-view="index"]'))return false;
        const url=new URL(location.href);
        if(grade===12?topic.route!==url.hash:!topic.route.split('?')[1].split('&').every(kv=>{
          const [k,v]=kv.split('=');return url.searchParams.get(k)===v;
        }))return false;
        change(!!matches(x),false,x);
        if(!matches(x)){
          const idea=grade===12?url.searchParams.get('idea'):url.hash.startsWith('#idea-')&&url.hash.slice(6);
          if(idea)document.getElementById('idea-'+idea)?.scrollIntoView();
        }
        return true;
      }};
      current.restore();
    }).catch(error=>{packs.delete(key);console.warn('Study extension unavailable',error)});
  }
  window.TriggleStudy={lesson,restore:()=>current?.restore()};
})();
