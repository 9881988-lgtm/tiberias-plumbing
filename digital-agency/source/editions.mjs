import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';
import { readFile, writeFile, cp } from 'node:fs/promises';
import { editions,labels } from './edition-copy.mjs';

const icons=createRequire(import.meta.url)('lucide');
const agency=fileURLToPath(new URL('../',import.meta.url));
const icon=name=>'<svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name].map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+' />').join('')+'</svg>';

function carousel(key,lang,base) {
  const t=editions[key], l=labels[lang];
  const button=(action,name,i)=>'<button type="button" class="ed-'+action+'" aria-label="'+l[i]+'" title="'+l[i]+'">'+icon(name)+'</button>';
  return `<div class="ed-reel" data-service="${key}" data-art="${t.art.join(' ')}" aria-label="${l[4]}" role="region">
    <div class="ed-screen" aria-hidden="true"><img alt="" width="820" height="820" src="${base}assets/editions/${t.art[0]}.webp"><canvas></canvas></div>
    <button class="ed-motion" type="button" hidden data-stop="${l[2]}" data-run="${l[3]}" title="${l[2]}" aria-label="${l[2]}">${icon('Pause')}${icon('Play')}</button>
    <div class="ed-controls"><div class="ed-caption" aria-live="polite" aria-atomic="true">
      <output dir="ltr">01 / 03</output><div>${t[lang].map((c,i)=>'<strong'+(i?' hidden':'')+'>'+c+'</strong>').join('')}</div>
    </div>${button('prev','ArrowLeft',0)}${button('next','ArrowRight',1)}</div>
  </div>`;
}

function decorate(html,key,base) {
  // Only replace our marked fragments. Localised offers, downloads and forms are canonical.
  const clean=html.replace(/<!-- ED:start -->[\s\S]*?<!-- ED:end -->/g,'');
  const lang=clean.match(/<html[^>]*\blang="([a-z]{2})/i)[1];
  const marker=s=>'<!-- ED:start -->'+s+'<!-- ED:end -->';
  const dynamic=key==='ai-call-center';
  let extras='';
  if(dynamic)extras='<script id="ed-locales" type="application/json">'+JSON.stringify({labels,captions:editions[key]})+'</script>';
  const resources='<link rel="stylesheet" href="'+base+'inside.css?v=1">'+extras+
    (key==='legal'?'':'<script type="module" src="'+base+'inside.js?v=1"></script>');
  let result=clean.replace('</head>',marker(resources)+'</head>');
  if (editions[key]) {
    const main=result.indexOf('<main');
    const end=result.indexOf('</section>',main);
    if(main<0||end<0)throw Error('Missing hero: '+key);
    result=result.slice(0,end)+marker(carousel(key,lang,base))+result.slice(end);
    if(result.includes('class="product-figure product-wrap"')) {
      const l=labels[lang];
      result=result.replace('</figcaption>',marker('<a class="ed-zoom" href="'+base+'assets/galany-crm-test-interface.png" target="_blank" rel="noopener">'+icon('Expand')+l[6]+'</a>')+'</figcaption>');
      result=result.replace('<figcaption>','<figcaption>'+marker('<strong>'+l[5]+'</strong>'));
    }
  }
  return result;
}
export async function buildEditions(root,only) {
  if(resolve(root)!==resolve(agency)){
    for(const asset of ['inside.css','inside.js','assets/editions','assets/service-art.js','assets/three-LICENSE.txt'])
      await cp(join(agency,asset),join(root,asset),{recursive:true});
  }
  const files=[];
  for(const key of [...Object.keys(editions),'contacts','request','hotel-crm']){
    if(only&&key!==only)continue;
    const folders=key==='ai-call-center'?['']:key.endsWith('cyprus')?['','ru/','he/','el/']:['','ru/','en/','fr/'];
    for(const dir of folders)files.push([key,key+'/'+dir+'index.html']);
  }
  if(!only)for(const file of ['privacy','support'])files.push(['legal','galany-crm/'+file+'.html']);
  for(const [key,path] of files){
    const file=join(root,path);
    const html=await readFile(file,'utf8').catch(e=>{if(e.code!=='ENOENT')throw e;});
    if(!html)continue;
    const result=decorate(html,key,'../'.repeat(path.split('/').length-1));
    if(html!==result)await writeFile(file,result);
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  await buildEditions(agency,process.argv[2]);
