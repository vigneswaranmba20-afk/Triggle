'use strict';
window.G12Review = (() => {
  const base = '/site/g12-preview/';
  const teacher = location.pathname.startsWith(base+'teacher/');
  const registry = window.G12Release;
  const publicIds = new Set([...registry.reviewed, ...registry.ownerReleased]);
  const translate = (en,ta) => document.documentElement.lang==='ta' ? ta : en;
  const channel = 'BroadcastChannel' in window && new BroadcastChannel('grade12-review');
  const home = () => location.replace(base+'#home');
  const auth = (path, body) => fetch(base+'__auth/'+path, {
    method:body?'POST':'GET', cache:'no-store', credentials:'same-origin',
    headers:{'Content-Type':'application/json','X-Requested-With':'samacheer-g12-gate'},
    body:JSON.stringify(body)
  });
  function lockIcon() {
    const node = document.createElement('span');
    node.className = 'g12-locked';
    const label = translate('Locked','பூட்டப்பட்டுள்ளது');
    node.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></svg>';
    node.role='img';
    node.setAttribute('aria-label',label);
    node.title=label;
    return node;
  }
  async function open(destination) {
    if(document.querySelector('#review-dialog'))return;
    const dialog = document.createElement('dialog');
    dialog.id='review-dialog';
    dialog.setAttribute('aria-labelledby','review-heading');
    const t=translate;
    dialog.innerHTML='<form><h2 id="review-heading">'+t('Teacher view','ஆசிரியர் பார்வை')+'</h2>'+
      '<label for="review-key">'+t('Password','கடவுச்சொல்')+'</label><div><input type="password" id="review-key" autocomplete="current-password" enterkeyhint="go" required maxlength="32" autofocus>'+
      '<button type="button" aria-pressed="false">'+t('Show','காட்டு')+'</button></div><p role="alert"></p>'+
      '<footer><button type="button">'+t('Cancel','ரத்து')+'</button><button type="submit">'+t('Unlock','திற')+'</button></footer></form>';
    document.body.append(dialog);
    const [show,cancel,submit]=dialog.querySelectorAll('button');
    const input=dialog.querySelector('input'), error=dialog.querySelector('p');
    const go=()=>location.assign(base+'teacher/'+destination);
    show.onclick=()=>{
      input.type=input.type==='password'?'text':'password';
      show.setAttribute('aria-pressed',String(input.type==='text'));
      show.textContent=input.type==='text'?t('Hide','மறை'):t('Show','காட்டு');
    };
    cancel.onclick=()=>dialog.close();
    dialog.onclose=()=>{dialog.remove();home();};
    dialog.querySelector('form').onsubmit=async e=>{
      e.preventDefault();submit.disabled=true;
      try {
        const response=await auth('unlock',{code:input.value});
        if(response.ok)return go();
        if(response.status===429)error.textContent=t('Too many attempts. Try later.','பின்னர் முயலவும்.');
        else if(response.status===401)error.textContent=t('Incorrect password','தவறான கடவுச்சொல்');
        else throw Error();
      }catch{error.textContent=t('Teacher access unavailable.','ஆசிரியர் அணுகல் கிடைக்கவில்லை.');}
      input.select();submit.disabled=false;
    };
    try{if((await (await auth('status')).json()).authenticated)return go();}catch{}
    dialog.showModal();
  }
  function guard(id) {
    // Review links to published Chapter 2 routes still require Teacher View.
    if(!registry.privateBuild && new URLSearchParams(location.search).get('review')==='321' &&
       (id==='chapter-2' || (id.startsWith('g12-ch2-') && publicIds.has(id)))){
      open('?lang='+document.documentElement.lang+'#'+id);
      return true;
    }
    if(registry.privateBuild || id==='home' || publicIds.has(id))return false;
    if(registry.public.includes(1) && window.ChapterOneLibrary?.accepts(id))return false;
    if(registry.public.includes(2) && window.ChapterTwoLibrary?.accepts(id))return false;
    if(window.GoldLibrary?.accepts(id))return false;
    const route=id.match(/^(?:chapter-|examples-|ex-|practice\/)(\d+)(?:\.\d+)?$/);
    if(route && registry.public.includes(Number(route[1])))return false;
    open(location.search+location.hash);
    return true;
  }
  if(teacher){
    let deadline;
    const hide=()=>{document.documentElement.style.visibility='hidden';};
    async function check(){
      try{
        const status=await (await auth('status')).json();
        if(!status.authenticated)return home();
        clearTimeout(deadline);
        deadline=setTimeout(()=>{hide();home();},status.remaining*1000);
        document.documentElement.style.visibility='';
      }catch{hide();home();}
    }
    if(channel)channel.onmessage=()=>{hide();home();};
    addEventListener('pagehide',hide);
    addEventListener('pageshow',check);
    document.addEventListener('visibilitychange',()=>document.hidden?hide():check());
    document.addEventListener('DOMContentLoaded',()=>{
      const exit=document.createElement('button');
      exit.className='review-exit';
      exit.textContent=translate('Exit Teacher View','ஆசிரியர் பார்வையிலிருந்து வெளியேறு');
      exit.onclick=async()=>{
        try{
          if(!(await auth('logout',{})).ok)throw Error();
          channel?.postMessage('logout');hide();home();
        }catch{exit.textContent=translate('Retry logout','மீண்டும் முயலவும்');}
      };
      document.querySelector('header').after(exit);
    });
  }
  return {teacher, lockIcon, guard, open};
})();
