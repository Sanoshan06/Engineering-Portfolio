const filters=document.querySelectorAll('.filter');const cards=document.querySelectorAll('.project');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const chosen=button.dataset.filter;cards.forEach(card=>{card.hidden=chosen!=='all'&&!card.dataset.categories.split(' ').includes(chosen)});}));document.querySelectorAll('video').forEach(video=>{video.addEventListener('error',()=>{const fallback=video.closest('.media').querySelector('.video-fallback');if(fallback)fallback.hidden=false;});});

// Controls are outside the video element, so they remain visible even if native controls auto-hide.
document.querySelectorAll('.video-toolbar').forEach(toolbar=>{
  const video=toolbar.previousElementSibling.querySelector('video');
  const play=toolbar.querySelector('.video-toggle');
  const time=toolbar.querySelector('.video-time');
  const seek=toolbar.querySelector('.video-seek');
  const expand=toolbar.querySelector('.video-expand');
  const clock=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
  const update=()=>{
    const duration=Number.isFinite(video.duration)?video.duration:0;
    time.textContent=clock(video.currentTime)+' / '+clock(duration);
    seek.value=duration?String(Math.round(video.currentTime/duration*1000)):'0';
    play.innerHTML=video.paused?'▶ <span>Play</span>':'❚❚ <span>Pause</span>';
    play.setAttribute('aria-label',video.paused?'Play video':'Pause video');
  };
  play.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  seek.addEventListener('input',()=>{if(Number.isFinite(video.duration)&&video.duration>0)video.currentTime=Number(seek.value)/1000*video.duration});
  expand.addEventListener('click',()=>{
    if(video.requestFullscreen)video.requestFullscreen().catch(()=>{});
    else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
  });
  ['loadedmetadata','timeupdate','durationchange','play','pause','ended'].forEach(event=>video.addEventListener(event,update));
  update();
});
