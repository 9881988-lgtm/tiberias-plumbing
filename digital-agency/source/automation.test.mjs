import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {copy,films} from './automation-copy.mjs';

const base=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,base),'utf8');
for(const [lang,t] of Object.entries(copy)){
  const sub=lang==='he'?'':lang+'/';
  const path='ai-automation/'+sub;
  const html=read(path+'index.html');
  test('Automation page and entry points · '+lang,()=>{
    for(const parent of ['','ai-workflows/','hotel-crm/'])
      assert.ok(read(parent+sub+'index.html').includes(path+'"'),parent);
    for(const map of ['sitemap.xml','../sitemap.xml'])
      assert.equal(read(map).split('/digital-agency/'+path+'</loc>').length,2);
    assert.ok(html.includes('dir="'+(lang==='he'?'rtl':'ltr')+'"'));
    assert.ok(html.includes(t.title));
    assert.equal((html.match(/data-edl-analytics/g)||[]).length,1);
    assert.ok(!html.match(/צפורי|Cipori|Tzipori|Цепори|<iframe/i));
    assert.ok(html.includes('request/'+sub+'?product=hotel-consulting&amp;intent=order'));
    assert.ok(html.includes('request/'+sub+'?product=ai-workflows&amp;intent=order'));
    for(const [,link] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      const url=new URL(link,new URL(path,base));
      if(url.protocol!=='file:')continue;
      if(link.startsWith('#'))assert.ok(html.includes('id="'+link.slice(1)+'"'));
      if(url.pathname.endsWith('/'))url.pathname+='index.html';
      assert.ok(statSync(url).size>0,link);
    }
  });
  test('Public YouTube channel in the footer and organization metadata · '+lang,()=>{
    const channel='https://www.youtube.com/@EdelsteinDigitalLab';
    for(const page of [read(sub+'index.html'),html]){
      const link=page.match(/<footer[^>]*>[\s\S]*?<a [^>]*data-youtube-channel[^>]*>/)?.[0];
      assert.ok(link?.includes('href="'+channel+'"'));
      const graph=JSON.parse(page.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1])['@graph'];
      const org=graph.find(node=>node['@id']?.endsWith('#organization'));
      assert.ok(org.sameAs.includes(channel));
    }
  });
  test('Presentation languages and chapter links · '+lang,()=>{
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1])['@graph'];
    const videos=graph.find(n=>n['@type']==='Service').subjectOf;
    assert.equal(videos.length,3);
    for(const [code,f] of Object.entries(films)){
      const v=videos.find(v=>v.inLanguage===code);
      assert.equal(v.url,'https://youtu.be/'+f.id);
      assert.ok(html.includes('data-video="'+f.id+'"'));
      assert.equal(f.times.length,t.labels.length);
      assert.ok(f.times.every((s,i)=>s<f.duration&&(!i||s>f.times[i-1])));
    }
    const film=films[lang]||films.en;
    assert.equal((html.match(/data-chapter=/g)||[]).length,film.times.length);
    for(const s of film.times)assert.ok(html.includes('https://youtu.be/'+film.id+'?t='+s+'"'));
  });
}
