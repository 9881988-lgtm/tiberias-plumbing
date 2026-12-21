const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const object=document.querySelector('.lab-object canvas');
const motion=document.querySelector('[data-motion]');
const reel=document.querySelector('.lab-reel');
const slides=[...reel.querySelectorAll('.lab-slide')];
const [prev,next]=reel.querySelectorAll('button');
let index=0;
function change(step) {
  slides[index].hidden=true;
  index=(index+step+slides.length)%slides.length;
  slides[index].hidden=false;
  reel.querySelector('output').value=String(index+1).padStart(2,'0')+' / 0'+slides.length;
  if(!reduced.matches) slides[index].animate([
    {transform:'perspective(1100px) rotateY('+(-step*6)+'deg) translateX('+(step*4)+'%)',opacity:.35},
    {transform:'perspective(1100px) rotateY(0) translateX(0)',opacity:1}
  ], {duration:540,easing:'cubic-bezier(.2,.65,.2,1)'});
}
prev.onclick=()=>change(-1);
next.onclick=()=>change(1);
const forward=document.dir==='rtl'?-1:1;
reel.addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    if(slides[index].contains(document.activeElement)) next.focus({preventScroll:true});
    change((e.key==='ArrowRight'?1:-1)*forward);
  }
});
let touch;
reel.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;},{passive:true});
reel.addEventListener('touchend',e=>{
  if(!touch)return;
  const end=e.changedTouches[0],dx=touch.clientX-end.clientX;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-touch.clientY)*2)change(Math.sign(dx)*forward);
  touch=null;
},{passive:true});

if (!reduced.matches && 'IntersectionObserver' in window) {
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      reveal.unobserve(entry.target);
      if(!reduced.matches) entry.target.animate([{transform:'translateY(22px)',opacity:.3},{transform:'none',opacity:1}],{duration:550,easing:'ease-out'});
    }
  },{rootMargin:'0px 0px 4% 0px'});
  document.querySelectorAll('.section-head,.project,.directory-heading,.service-row,.step,.route-offer,.contact-layout').forEach(el=>reveal.observe(el));
}
if (object && !navigator.connection?.saveData) {
  import('./assets/lab-scene.js?v=1').then(({start})=>start(object,reduced)).catch(()=>{
    motion.hidden=true;
    object.parentElement.classList.remove('ready');
  });
}
