const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const reel=document.querySelector('.ed-reel');
function enableGallery(){
  const screen=reel.querySelector('.ed-screen');
  const canvas=screen.querySelector('canvas');
  const fallback=screen.querySelector('img');
  const models=reel.dataset.art.split(' ');
  const labels=[...reel.querySelectorAll('.ed-caption strong')];
  const back=reel.querySelector('.ed-prev'),next=reel.querySelector('.ed-next');
  const motion=reel.querySelector('.ed-motion');
  const languages=document.getElementById('ed-locales');
  let index=0,art,paused=reduced.matches;
  const dir=()=>document.dir==='rtl'?-1:1;
  function pause(value){
    paused=value;
    art?.pause(paused);
    motion.dataset.paused=String(paused);
    motion.title=paused?motion.dataset.run:motion.dataset.stop;
    motion.setAttribute('aria-label',motion.title);
  }
  function show(step){
    labels[index].hidden=true;
    index=(index+step+models.length)%models.length;
    labels[index].hidden=false;
    reel.querySelector('output').value='0'+(index+1)+' / 0'+models.length;
    fallback.src=new URL(models[index]+'.webp',fallback.src).href;
    art?.show(models[index]);
    if(!paused&&!reduced.matches){
      screen.getAnimations().forEach(a=>a.cancel());
      screen.animate([
        {transform:'perspective(880px) rotateY('+(-step*dir()*32)+'deg) translateX('+(step*dir()*12)+'%) scale(.84)',opacity:.3},
        {transform:'none',opacity:1}
      ],{duration:510,easing:'cubic-bezier(.18,.78,.2,1)'});
      labels[index].animate([{opacity:.2,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:330});
    }
  }
  if(languages){
    const data=JSON.parse(languages.textContent);
    function update(){
      const lang=document.documentElement.lang;
      const l=data.labels[lang];
      if(!l)return;
      labels.forEach((label,i)=>label.textContent=data.captions[lang][i]);
      [back,next].forEach((b,i)=>{b.title=l[i];b.setAttribute('aria-label',l[i]);});
      motion.dataset.stop=l[2];motion.dataset.run=l[3];pause(paused);
      reel.setAttribute('aria-label',l[4]);
    }
    new MutationObserver(update).observe(document.documentElement,{attributeFilter:['lang']});
    update();
  }
  back.onclick=()=>show(-1);
  next.onclick=()=>show(1);
  motion.onclick=()=>pause(!paused);
  reduced.addEventListener('change',()=>pause(reduced.matches));
  reel.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();show((e.key==='ArrowLeft'?-1:1)*dir());
  });
  let origin;
  reel.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null;},{passive:true});
  reel.addEventListener('touchend',e=>{
    if(!origin)return;
    const finger=e.changedTouches[0],dx=origin.clientX-finger.clientX;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(origin.clientY-finger.clientY)*1.8)show(Math.sign(dx)*dir());
    origin=null;
  },{passive:true});
  if(!navigator.connection?.saveData && 'ResizeObserver' in window && 'IntersectionObserver' in window){
    import('./assets/service-art.js?v=1').then(({mount})=>{
      art=mount(canvas,models[index],reduced);
      pause(reduced.matches);
      motion.hidden=false;
      canvas.addEventListener('webglcontextlost',()=>{motion.hidden=true;});
      canvas.addEventListener('webglcontextrestored',()=>{motion.hidden=false;});
    }).catch(()=>screen.classList.remove('rendered'));
  }
}
if(reel)enableGallery();
if(!reduced.matches && 'IntersectionObserver' in window){
  const appear=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){
      appear.unobserve(target);
      if(!reduced.matches&&reel?.querySelector('.ed-motion')?.dataset.paused!=='true')
        target.animate([{transform:'translateY(18px)',opacity:.35},{transform:'none',opacity:1}],{duration:530,easing:'ease-out'});
    }
  },{rootMargin:'0px 0px 5% 0px'});
  document.querySelectorAll('.product-section h2,.capability-list article,.onboarding li,.hotel-grid article,.module-link,.wf-cases article,.product-figure,.poster-steps li,.secretary-services article,.contact-guide,.sales-stack article').forEach(el=>appear.observe(el));
}
