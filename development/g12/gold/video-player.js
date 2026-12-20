  function eurekaVideo(asset) {
    const details = el('details', '', 'glee-eureka-video');
    const summary = el('summary');
    const play = el('span', '▶', 'glee-eureka-play');
    play.setAttribute('aria-hidden','true');
    const text = el('span', '', 'glee-eureka-title');
    text.append(el('strong',asset.title),el('small','Silent Mathematics · '+asset.duration));
    summary.append(play,text);
    const video = el('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.setAttribute('aria-label',asset.title+' — silent mathematics animation in English');
    const error = el('p','Video unavailable. Please try reopening the lesson.','glee-eureka-error');
    error.hidden = true;
    video.addEventListener('error',()=>{error.hidden=false;});
    details.append(summary,video,error);
    details.addEventListener('toggle',()=>{
      if (details.open && !video.hasAttribute('src')) video.src = asset.src;
      if (!details.open) video.pause();
    });
    return details;
  }

