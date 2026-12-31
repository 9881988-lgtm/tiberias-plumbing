import { copy as automation } from './automation-copy.mjs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { story, cuts, scenes } from './hotel-story.mjs';

const pad = n=>String(n).padStart(2,'0');
const stamp = f=>new Date(Math.round(f*1000/24)).toISOString().slice(11,23);
const path = lang=>lang==='he'?'':lang+'/';
const yt='https://youtu.be/4gpCUpiyufE';
const locales = Object.keys(story);
export function highlights(lang,rel,icon,e) {
  const t=story[lang], p=t.projects;
  const slides=[
    ['hotel-crm','hotel-consulting/hotel-reception.jpg',p[6],'Galany Hotel',t.intro,t.watch+' · 4:40'],
    ['call-center-software','ai-call-center/assets/call-center-retail.webp',p[0],p[1],p[2],p[8]],
    ['street-posters-tiberias','assets/tiberias-posters.jpg',p[3],p[4],p[5],p[8]]
  ];
  return `<section class="lab-reel" aria-label="${e(t.labels[11])}">
    ${slides.map(([slug,image,kicker,title,body,cta],i)=>`<article class="lab-slide"${i?' hidden':''}>
      <img width="1400" height="860" loading="lazy" src="${rel+image}" alt="">
      <div class="wrap"><p class="eyebrow">${e(kicker)}</p><h2><bdi>${e(title)}</bdi></h2><p>${e(body)}</p>
      <a class="btn btn-light" href="${rel+slug}/${path(lang)}">${icon(i?'ArrowUpRight':'Play')}${e(cta)}</a></div></article>`).join('')}
    <div class="lab-controls wrap"><output dir="ltr">01 / 03</output>
    <button type="button" aria-label="${e(t.labels[1])}" title="${e(t.labels[1])}">${icon('ArrowLeft')}</button>
    <button type="button" aria-label="${e(t.labels[2])}" title="${e(t.labels[2])}">${icon('ArrowRight')}</button></div>
  </section>`;
}
export async function buildFilm(target,root,icon,e) {
 const dir=join(target,'hotel-crm');
 await mkdir(join(dir,'media'),{recursive:true});
 const url=lang=>root+'hotel-crm/'+path(lang);
 const alternates=[...locales,'x-default'].map(code=>`<link rel="alternate" hreflang="${code==='he'?'he-IL':code}" href="${url(code==='x-default'?'he':code)}">`).join('\n');
 for(const [lang,t] of Object.entries(story)){
   const sub=path(lang), rel=sub?'../../':'../', media=sub?'../media/':'media/', l=t.labels;
   const container=join(dir,sub);
   await mkdir(container,{recursive:true});
   if(t.cues)for(let i=0;i<7;i++){
     const rows=scenes.map((f,j)=>{
       if(f<cuts[i]||f>=cuts[i+1])return '';
       return stamp(f-cuts[i])+' --> '+stamp((scenes[j+1]||cuts[7])-cuts[i])+'\n'+t.cues[j]+'\n\n';
     }).join('');
     await writeFile(join(dir,'media',i+1+'-'+lang+'.vtt'),'WEBVTT\n\n'+rows.trimEnd()+'\n');
   }
   const request=rel+'request/'+sub+'?product=galany-crm&amp;intent=order';
   const schema={'@context':'https://schema.org','@type':'Service',name:t.title,url:url(lang),description:t.intro,
     provider:{'@type':'Organization',name:'Eydelstein Digital Lab',url:root},subjectOf:{'@type':'VideoObject',name:'Galany Hotel',description:t.intro,inLanguage:'he',url:yt,embedUrl:'https://www.youtube.com/embed/4gpCUpiyufE',duration:'PT4M40S',thumbnailUrl:root+'hotel-crm/media/1.jpg',hasPart:t.chapters.map(([name],i)=>({'@type':'Clip',name,startOffset:Math.round(cuts[i]/24),endOffset:Math.round(cuts[i+1]/24),url:url(lang)+'#chapter-'+(i+1)}))}};
   const html=`<!doctype html>
<html lang="${lang}" dir="${lang==='he'?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.title)} | Galany Hotel · Eydelstein Digital Lab</title>
<meta name="description" content="${e(t.intro)}"><meta name="theme-color" content="#101513">
<link rel="canonical" href="${url(lang)}">
${alternates}
<meta property="og:type" content="website"><meta property="og:title" content="${e(t.title)} · Galany Hotel"><meta property="og:url" content="${url(lang)}"><meta property="og:description" content="${e(t.intro)}"><meta property="og:image" content="${root}hotel-crm/media/1.jpg">
<link rel="icon" href="${rel}assets/edelstein-lab-digital-mark.svg">
<link rel="stylesheet" href="${rel}styles.css"><link rel="stylesheet" href="${rel}hotel-crm/film.css?v=1">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
<script defer src="${rel}hotel-crm/film.js?v=1"></script>
</head><body>
<header><div class="film-width"><a class="wordmark" href="${rel+sub}" aria-label="Eydelstein Digital Lab"><img width="36" height="36" alt="" src="${rel}assets/edelstein-lab-digital-mark.svg"><span>Eydelstein<small>Digital Lab</small></span></a>
<nav aria-label="Language">${['he','ru','en','fr'].map(code=>`<a hreflang="${code}" lang="${code}" href="${rel}hotel-crm/${path(code)}"${code===lang?' aria-current="page"':''}>${code==='he'?'עברית':code.toUpperCase()}</a>`).join('')}</nav>
<a class="btn btn-light top-cta" href="${request}">${e(t.pilot)}${icon('ArrowUpRight')}</a></div></header>
<main class="film-width"><div class="film-heading"><div><p class="eyebrow" dir="ltr">Galany Hotel &nbsp; / &nbsp; 04:40</p><h1>${e(t.title)}</h1></div><p>${e(t.intro)}</p></div>
<div class="cinema">
<div class="stage">
<div class="screen">
<video controls muted playsinline preload="metadata" width="1280" height="720" poster="${media}1.jpg" src="${media}1.mp4" aria-label="${e(t.chapters[0][0])}">
<track default kind="subtitles" src="${media}1-${lang}.vtt" srclang="${lang}" label="${e(l[10])}">
</video>
<button type="button" class="play-film" hidden>${icon('Play')}<span>${e(l[4])}</span></button>
</div>
<div class="caption" hidden></div>
<div class="transport">
  <button type="button" class="sound" data-on="${e(l[6])}" data-off="${e(l[7])}">${icon('VolumeX')}${icon('Volume2')}<span>${e(l[6])}</span></button>
  <button type="button" class="back" aria-label="${e(l[1])}" title="${e(l[1])}">${icon('ArrowLeft')}</button>
  <button type="button" class="forward" data-next="${e(l[2])}" data-replay="${e(l[3])}"><span>${e(l[2])}</span>${icon('ArrowRight')}</button>
</div>
<div class="chapter-info" aria-live="polite"><h2>${e(t.chapters[0][0])}</h2><p>${e(t.chapters[0][1])}</p></div>
</div>
<aside aria-label="${e(l[0])}"><div class="chapter-label"><h2>${e(l[0])}</h2><span>${e(l[8])}</span></div>
<ol>${t.chapters.map(([name,desc],i)=>`<li><a href="#chapter-${i+1}" data-note="${e(desc)}"${i?'':' aria-current="step"'}><span>${pad(i+1)}</span><strong>${e(name)}</strong><time dir="ltr">${stamp(cuts[i]).slice(3,8)}</time></a></li>`).join('\n')}</ol>
<a class="youtube" href="${yt}" target="_blank" rel="noopener">${icon('Play')}${e(t.full)}${icon('ArrowUpRight')}</a>
<noscript>${t.chapters.map(([name],i)=>`<a href="${media}${i+1}.mp4">${e(name)}</a>`).join('<br>')}</noscript></aside></div>
<section class="pilot"><p>${e(t.note)}</p><a class="btn btn-light" href="${request}">${e(t.pilot)}${icon('ArrowUpRight')}</a></section>
<footer><a href="${rel}ai-automation/${sub}">${e(automation[lang].hotel)}</a><a href="${rel}galany-crm/${sub}">Galany CRM</a><a href="${rel+sub}#services">${e(t.projects[7])}</a><a href="tel:+972555071400" dir="ltr">+972 55 507 1400</a></footer>
</main></body></html>`;
   await writeFile(join(container,'index.html'),html);
   for(const slug of ['hotel-secretary','galany-crm','hotel-consulting']){
     const file=join(target,slug,sub,'index.html');
     const old=await readFile(file,'utf8').catch(err=>{if(err.code!=='ENOENT')throw err;});
     if(!old||old.includes('data-hotel-story'))continue;
     const link=`<a class="text-link" data-hotel-story href="${rel}hotel-crm/${sub}">${icon('CirclePlay')}${e(t.demo)} · 4:40</a>`;
     const next=old.replace(/(<div class="product-actions">[\s\S]*?)(<\/div>)/,(_,links,end)=>links+link+end);
     if(old===next)throw Error('Missing entry point: '+file);
     await writeFile(file,next);
   }
 }
 const map=join(target,'sitemap.xml');
 const xml=await readFile(map,'utf8').catch(err=>{if(err.code!=='ENOENT')throw err;});
 if(xml&&!xml.includes(root+'hotel-crm/')){
   const links=alternates.replaceAll('<link ','    <xhtml:link ').replaceAll('>',' />');
   const entries=locales.map(lang=>'  <url>\n    <loc>'+url(lang)+'</loc>\n'+links+'\n  </url>').join('\n');
   await writeFile(map,xml.replace('</urlset>',entries+'\n</urlset>'));
 }
}
