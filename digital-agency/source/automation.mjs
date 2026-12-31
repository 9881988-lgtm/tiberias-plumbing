import { mkdir,readFile,writeFile,copyFile } from 'node:fs/promises';
import { join,resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { copy,films } from './automation-copy.mjs';

export const youtubeHandle = '@EdelsteinDigitalLab';
export const youtubeChannel = 'https://www.youtube.com/' + youtubeHandle;
const brand='Eydelstein Digital Lab';
const names={he:'עברית',ru:'Русский',en:'English',fr:'Français'};
const locales=Object.keys(names);
const route=l=>l==='he'?'':l+'/';
const hreflang=l=>l==='he'?'he-IL':l;
const duration=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const poster=l=>'Golani_Hotels_'+l.toUpperCase()+'.jpg';

export function automationEntry(lang,base,icon,e){
  const t=copy[lang];
  return `<section class="edl-watch" aria-label="${e(t.title)}"><a class="wrap" href="${base}ai-automation/${route(lang)}">
    <span class="watch-mark">${icon('Play')}</span><span><strong>${e(t.title)}</strong><small>${e(t.movie)}</small></span>
    <span class="watch-cta">${e(t.watch)} ${icon('ArrowUpRight','icon-direction')}</span></a></section>`;
}

export async function buildAutomation(target,site,icon,e){
  const page=lang=>site+'ai-automation/'+route(lang);
  const folder=join(target,'ai-automation');
  const original=fileURLToPath(new URL('../ai-automation/',import.meta.url));
  await mkdir(folder,{recursive:true});
  if(resolve(folder)!==resolve(original)){
    for(const asset of ['player.js','automation.css','entry.css','galilee.png',...Object.keys(films).map(poster)])
      await copyFile(join(original,asset),join(folder,asset));
  }
  for (const [lang,t] of Object.entries(copy)){
    const sub=route(lang), base=sub?'../../':'../', home=base+sub, dest=join(folder,sub);
    const assets=base+'ai-automation/', url=page(lang), primary=lang==='fr'?'en':lang, film=films[primary];
    const marker=base+'assets/edelstein-lab-digital-mark.svg';
    const direct='https://youtu.be/'+film.id;
    const request=slug=>base+'request/'+sub+'?product='+slug+'&amp;intent=order';
    const org={'@type':'Organization','@id':site+'#organization',name:brand,url:site,sameAs:[youtubeChannel],telephone:'+972-55-507-1400',email:'9881988@gmail.com',logo:site+'assets/edelstein-lab-digital-mark.svg'};
    const schema={'@context':'https://schema.org','@graph':[org,{'@type':'Service',name:t.title,url,description:t.desc,provider:{'@id':org['@id']},subjectOf:Object.entries(films).map(([code,f])=>({
      '@type':'VideoObject',name:copy[code].movie+' | Golani CRM',inLanguage:code,description:copy[code].desc,
      url:'https://youtu.be/'+f.id,embedUrl:'https://www.youtube-nocookie.com/embed/'+f.id,
      thumbnailUrl:site+'ai-automation/'+poster(code),duration:'PT'+f.duration+'S',uploadDate:'2026-12-31'
    }))}]};
    const arrow=icon('ArrowUpRight','flow-arrow');
    const btn=(href,text,ico='ArrowUpRight')=>`<a class="action" href="${href}">${e(text)} ${icon(ico,ico==='ArrowUpRight'?'flow-arrow':'')}</a>`;
    const out=(href,label,attrs='')=>`<a ${attrs} href="${href}" target="_blank" rel="noopener">${e(label)} ${icon('ExternalLink')}</a>`;
    const html=`<!doctype html>
<html lang="${lang}" dir="${lang==='he'?'rtl':'ltr'}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(t.title)} | ${brand}</title>
<meta name="description" content="${e(t.desc)}"><meta name="theme-color" content="#0a3532">
<link rel="canonical" href="${url}">
${[...locales,'x-default'].map(code=>`<link rel="alternate" hreflang="${hreflang(code)}" href="${page(code==='x-default'?'he':code)}">`).join('\n')}
<meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:site_name" content="${brand}">
<meta property="og:title" content="${e(t.title)}"><meta property="og:description" content="${e(t.desc)}">
<meta property="og:image" content="${site}ai-automation/${poster(primary)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${marker}" type="image/svg+xml">
<link rel="stylesheet" href="${base}styles.css"><link rel="stylesheet" href="${assets}automation.css?v=1">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<script defer src="${assets}player.js?v=1"></script>
</head>
<body class="automation">
<a href="#main" class="skip">${e(t.skip)}</a>
<header class="mast"><div class="rail">
  <a class="brand" dir="ltr" href="${home}" aria-label="${brand}"><img src="${marker}" alt="" width="40" height="40"><span>Eydelstein<small>Digital Lab</small></span></a>
  <nav class="jump">${['business','hotels','demo'].map((id,i)=>`<a href="#${id}">${e(t.nav[i])}</a>`).join('')}</nav>
  <nav aria-label="${e(t.language)}" class="langs" dir="ltr">${locales.map(l=>`<a href="${assets+route(l)}" lang="${l}" hreflang="${hreflang(l)}" ${lang===l?'aria-current="page"':''} aria-label="${names[l]}">${l==='he'?'עברית':l.toUpperCase()}</a>`).join('')}</nav>
</div></header>
<main id="main">
  <section class="premiere" aria-labelledby="title"><div class="rail">
    <div class="feature">
      <div class="intro"><div class="kicker">${icon('AudioLines')}<bdi>${e(t.tag)}</bdi></div>
        <h1 id="title">${e(t.headline[0])} <span>${e(t.headline[1])}</span></h1>
        <p>${e(t.intro)}</p>
        <div class="links">${btn('#demo',t.talk)}<a href="tel:+972555071400">${icon('Phone')}${e(t.call)}</a></div>
      </div>
      <div class="cinema" id="film">
        <div class="screen">
          <a href="${direct}" target="_blank" rel="noopener" class="cover" aria-label="${e(t.watch)}" data-play>
            <div class="cover-top"><span dir="ltr">Golani CRM</span><time dir="ltr">${duration(film.duration)}</time></div>
            <strong>${e(t.movie)}</strong><img src="${assets}galilee.png" alt="" width="3061" height="845">
            <span class="play">${icon('Play')}</span>
          </a>
        </div>
        <div class="selector"><div role="group" aria-label="${e(t.film)}">${Object.entries(films).map(([code,f])=>`<a lang="${code}" hreflang="${code}" href="https://youtu.be/${f.id}" data-video="${f.id}" data-times="${f.times.join(',')}" data-duration="${duration(f.duration)}" ${code===primary?'aria-current="true"':''}>${f.name}</a>`).join('')}</div>${out(direct,t.external,'data-external')}</div>
      </div>
    </div>
    <div class="chapters"><h2>${e(t.chapters)}</h2><ol>${t.labels.map((text,i)=>`<li><a data-chapter="${i}" href="${direct}?t=${film.times[i]}" target="_blank" rel="noopener"><time dir="ltr">${duration(film.times[i])}</time><span>${e(text)}</span></a></li>`).join('')}</ol></div>
    <p class="disclosure">${e(t.demo)}</p>
  </div></section>
  <section class="hotel rail block" id="hotels"><div class="case">
    <div class="kicker">${icon('BedDouble')}${e(t.hotel)}</div><h2>${e(t.example)}</h2><p>${e(t.lead)}</p>
    <div class="record"><div class="record-head"><b dir="ltr">Golani CRM</b><span>${e(t.proof)}</span></div>
      <h3>${e(t.room)}</h3><div class="task">${icon('Check')}<div><strong>${e(t.task)}</strong><small>${e(t.ready)}</small></div><time dir="ltr">14:10</time></div>
      <dl>${[[t.report,'40 / 50'],[t.occupancy,'80%'],[t.revpar,'₪720']].map(([title,value])=>`<div><dt>${e(title)}</dt><dd dir="ltr">${value}</dd></div>`).join('')}</dl>
    </div>
  </div><div class="steps"><ol>${t.hotelSteps.map(([a,b],i)=>`<li><span dir="ltr">0${i+1}</span><div><h3>${e(a)}</h3><p>${e(b)}</p></div></li>`).join('')}</ol>
    <div class="links">${btn(request('hotel-consulting'),t.hotelCta)}<a href="${base}hotel-crm/${sub}">${e(t.tour)} ${arrow}</a></div>
  </div></section>
  <section class="biz" id="business"><div class="rail block">
    <div class="kicker">${icon('Workflow')}${e(t.business)}</div><h2>${e(t.beyond)}</h2>
    <div class="uses">${t.uses.map(([a,b,c],i)=>`<article>${icon(['MessagesSquare','Headset','Files'][i])}<h3>${e(a)}</h3><p>${e(b)}</p><a href="${base}${['ai-sales-agent','call-center-software','ai-workflows'][i]}/${sub}">${e(c)} ${arrow}</a></article>`).join('')}</div>
  </div></section>
  <section class="closing" id="demo"><div class="rail block"><div><div class="kicker">${icon('PhoneCall')} Eydelstein Digital Lab</div><h2>${e(t.pilot)}</h2>
    <div class="links">${btn(request('ai-workflows'),t.order)}<a href="${base}contacts/${sub}?product=hotel-consulting#advisor">${e(t.advisor)} ${arrow}</a></div></div>
    <div><p>${e(t.pilotBody)}</p><small>${e(t.note)}</small></div>
  </div></section>
</main>
<footer class="rail"><nav class="versions" aria-label="${e(t.versions)}"><strong>${e(t.versions)}</strong>${Object.entries(films).map(([l,f])=>out('https://youtu.be/'+f.id,f.name,'lang="'+l+'"')).join('')}${out(youtubeChannel,youtubeHandle,'dir="ltr" data-youtube-channel')}</nav>
<div class="foot"><a href="${home}" dir="ltr">Eydelstein Digital Lab</a><a href="${base}hotel-consulting/${sub}">${e(t.hotelInfo)}</a><a href="tel:+972555071400" dir="ltr">+972 55 507 1400</a><a href="mailto:9881988@gmail.com">9881988@gmail.com</a></div></footer>
</body></html>`;
    await mkdir(dest,{recursive:true});
    await writeFile(join(dest,'index.html'),html+'\n');
  }
  const map=join(target,'sitemap.xml');
  let xml=await readFile(map,'utf8').catch(err=>{if(err.code!=='ENOENT') throw err;});
  if(xml){
    const missing=locales.filter(l=>!xml.includes('<loc>'+page(l)+'</loc>'));
    if(missing.length)await writeFile(map,xml.replace('</urlset>',missing.map(l=>'  <url><loc>'+page(l)+'</loc></url>\n').join('')+'</urlset>'));
  }
}
