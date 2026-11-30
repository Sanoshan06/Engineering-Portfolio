const filters=document.querySelectorAll('.filter');const cards=document.querySelectorAll('.project');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const chosen=button.dataset.filter;cards.forEach(card=>{card.hidden=chosen!=='all'&&!card.dataset.categories.split(' ').includes(chosen)});}));document.querySelectorAll('video').forEach(video=>{video.addEventListener('error',()=>{const fallback=video.closest('.media').querySelector('.video-fallback');if(fallback)fallback.hidden=false;});});
// Keep a persistent full-screen control visible even when the browser hides native video controls.
document.querySelectorAll('.fullscreen-button').forEach(button=>{
  const video=button.closest('.media').querySelector('video');
  button.addEventListener('click',async()=>{
    try{
      if (video.webkitEnterFullscreen && !video.requestFullscreen) {
        video.webkitEnterFullscreen();
      } else if (video.requestFullscreen) {
        await video.requestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else {
        button.closest('.media').classList.toggle('expanded-video');
      }
      if(video.paused){try{await video.play()}catch(e){/* User can start playback with native controls. */}}
    } catch (e) {
      // A video can be unavailable or fullscreen can be blocked; keep its source accessible.
      const fallback=button.closest('.media').querySelector('.video-fallback');
      if(fallback)fallback.hidden=false;
    }
  });
});
