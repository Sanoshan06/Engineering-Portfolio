// Project category filtering.
const filters=document.querySelectorAll('.filter');
const cards=document.querySelectorAll('.project');
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  const category=button.dataset.filter;
  cards.forEach(card=>{card.hidden=category!=='all'&&!card.dataset.categories.split(' ').includes(category)});
}));

// Reveal the original source link when video media cannot be loaded.
document.querySelectorAll('.media video').forEach(video=>{
  const fallback=video.closest('.media').querySelector('.video-fallback');
  if(!fallback)return;
  const showFallback=()=>{fallback.hidden=false;};
  video.addEventListener('error',showFallback);
  const source=video.querySelector('source');
  if(source)source.addEventListener('error',showFallback);
});
