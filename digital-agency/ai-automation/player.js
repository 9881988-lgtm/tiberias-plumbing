(() => {
  const block = document.querySelector('.premiere');
  const cover = block.querySelector('[data-play]');
  const screen = block.querySelector('.screen');
  const tracks = [...block.querySelectorAll('[data-video]')];
  const cues = [...block.querySelectorAll('[data-chapter]')];
  const external = block.querySelector('[data-external]');
  let current = tracks.find(el => el.hasAttribute('aria-current'));
  let chapter = 0;

  function play(index) {
    chapter = index;
    const seconds = Number(current.dataset.times.split(',')[index]);
    const frame = document.createElement('iframe');
    const url = new URL('https://www.youtube-nocookie.com/embed/' + current.dataset.video);
    url.search = new URLSearchParams({autoplay:'1', playsinline:'1', rel:'0', start:String(seconds), hl:document.documentElement.lang});
    frame.title = 'Golani CRM · ' + current.textContent + ' · ' + cues[index].querySelector('span').textContent;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = url.href;
    screen.replaceChildren(frame);
    cues.forEach((el,k) => el.classList.toggle('chosen', k===index));
    const bounds = screen.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) screen.scrollIntoView({block:'center'});
    frame.focus({preventScroll:true});
  }
  function enhance(el, fn) {
    el.addEventListener('click', e => {
      if(e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      fn();
    });
  }
  enhance(cover, () => play(0));
  cues.forEach((el,i) => enhance(el, () => play(i)));
  tracks.forEach(track => enhance(track, () => {
    if(current===track) return;
    current.removeAttribute('aria-current');
    current = track;
    current.setAttribute('aria-current','true');
    cover.href = external.href = track.href;
    cover.querySelector('time').textContent = track.dataset.duration;
    const times = current.dataset.times.split(',').map(Number);
    cues.forEach((cue,i) => {
      const t=times[i];
      cue.href = track.href + '?t=' + t;
      cue.querySelector('time').textContent = Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
    });
    if(screen.querySelector('iframe')) play(chapter);
  }));
})();
