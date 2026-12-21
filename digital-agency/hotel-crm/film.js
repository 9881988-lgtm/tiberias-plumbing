(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const video = document.querySelector('video');
  const media = new URL('.', video.src);
  const language = document.documentElement.lang;
  const chapters = [...document.querySelectorAll('ol a')];
  const back = document.querySelector('.back');
  const next = document.querySelector('.forward');
  const sound = document.querySelector('.sound');
  const play = document.querySelector('.play-film');
  const stage = document.querySelector('.stage');
  const caption = document.querySelector('.caption');
  const mobile = matchMedia('(max-width: 700px)');
  const track = video.querySelector('track');
  function updateCaption(){
    const outside = mobile.matches && !document.fullscreenElement && !video.webkitDisplayingFullscreen;
    caption.hidden = !outside || track.track.mode === 'disabled';
    if(!caption.hidden)caption.textContent=Array.from(track.track.activeCues||[],c=>c.text).join(' ');
  }
  function captionMode(){
    track.track.mode=mobile.matches && !document.fullscreenElement && !video.webkitDisplayingFullscreen?'hidden':'showing';
    updateCaption();
  }
  mobile.addEventListener('change',captionMode);
  document.addEventListener('fullscreenchange',captionMode);
  video.addEventListener('webkitbeginfullscreen',captionMode);
  video.addEventListener('webkitendfullscreen',captionMode);
  track.track.addEventListener('cuechange',updateCaption);
  captionMode();
  const title = document.querySelector('.chapter-info h2');
  const note = document.querySelector('.chapter-info p');
  let current = -1;
  let generation = 0;
  const index = () => Math.max(0,chapters.findIndex(a => a.hash === location.hash));
  function volume(){
    sound.querySelector('span').textContent = video.muted ? sound.dataset.on : sound.dataset.off;
    sound.classList.toggle('audible',!video.muted);
  }
  async function start(){
    const thisLoad=generation;
    try { await video.play(); }
    catch { if (generation === thisLoad && video.paused) play.hidden=false; }
  }
  function select(i,autoplay) {
    if(i===current) return;
    if(current>=0 && !reduced.matches && !document.fullscreenElement){
      const side=(i>current?1:-1)*(document.dir==='rtl'?-1:1);
      stage.querySelector('.screen').animate?.([
        {transform:'rotateY('+(-4*side)+'deg) scale(.985)',opacity:.72},
        {transform:'none',opacity:1}
      ],{duration:380,easing:'ease-out'});
    }
    current=i;
    generation++;
    const a=chapters[i];
    chapters.forEach(b=>b===a?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
    title.textContent=a.querySelector('strong').textContent;
    note.textContent=a.dataset.note;
    back.disabled=i===0;
    next.querySelector('span').textContent=i===chapters.length-1?next.dataset.replay:next.dataset.next;
    const source=new URL((i+1)+'.mp4',media).href;
    video.setAttribute('aria-label',title.textContent);
    if (video.src!==source) {
      const mode=track.track.mode;
      caption.textContent='';
      video.poster=new URL((i+1)+'.jpg',media).href;
      track.src=new URL((i+1)+'-'+language+'.vtt',media).href;
      video.src=source;
      video.load();
      track.track.mode=mode;
      updateCaption();
    }
    for (const link of document.querySelectorAll('nav a')){
      link.hash=a.hash;
      link.search=location.search;
    }
    play.hidden=autoplay;
    if(autoplay) start();
  }
  function go(i,auto=false) {
    const hash=chapters[i].hash;
    if(location.hash!==hash)history[auto?'replaceState':'pushState'](null,'',hash);
    if(current===i){video.currentTime=0;start();}
    else select(i,true);
    if(!auto && (stage.getBoundingClientRect().top<0 || stage.getBoundingClientRect().top>innerHeight*.4))
      stage.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
  }
  chapters.forEach((link,i)=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();go(i);
  }));
  next.onclick=()=>go((current+1)%chapters.length);
  back.onclick=()=>go(Math.max(0,current-1));
  play.onclick=()=>{if(video.error)video.load();start();};
  sound.onclick=()=>{video.muted=!video.muted;if(!video.muted && video.volume===0)video.volume=1;if(video.paused)start();};
  video.addEventListener('volumechange',volume);
  video.addEventListener('playing',()=>{play.hidden=true;});
  video.addEventListener('error',()=>{play.hidden=false;});
  video.addEventListener('ended',()=>{
    if(current+1<chapters.length&&!reduced.matches&&!document.hidden)go(current+1,true);
    else play.hidden=false;
  });
  window.addEventListener('hashchange',()=>select(index(),!reduced.matches));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
  volume();
  select(index(),!reduced.matches&&!navigator.connection?.saveData);
})();
