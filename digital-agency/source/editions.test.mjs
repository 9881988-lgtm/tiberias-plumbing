import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { editions,labels } from './edition-copy.mjs';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
function resources(html,path){
  const base=new URL(path,root);
  for(const asset of ['inside.css','inside.js']){
    const links=[...html.matchAll(/(?:href|src)="([^"]+?inside\.(?:js|css))\?v=\d+"/g)].filter(m=>m[1].endsWith(asset));
    assert.equal(links.length,1,path);
    assert.equal(new URL(links[0][1],base).href,new URL(asset,root).href);
  }
}
for(const [service,copy] of Object.entries(editions)){
  test('Inner page: '+service,()=>{
    assert.equal(new Set(copy.art).size,3);
    for(const model of copy.art){
      const file=new URL('assets/editions/'+model+'.webp',root);
      assert.ok(statSync(file).size>1000);
      assert.equal(readFileSync(file).toString('ascii',8,12),'WEBP');
    }
    const cyprus=service.endsWith('/cyprus');
    for(const lang of (cyprus?['en','ru','el','he']:['he','ru','en','fr'])){
      const dynamic=service==='ai-call-center';
      const sub=dynamic||lang===(cyprus?'en':'he')?'':lang+'/';
      const path=service+'/'+sub+'index.html';
      const html=read(path);
      resources(html,path);
      assert.equal(html.split('class="ed-reel"').length,2,path);
      assert.ok(html.includes('data-art="'+copy.art.join(' ')+'"'));
      assert.equal(new Set(copy[lang]).size,3);
      for(const text of [...copy[lang],...labels[lang].slice(0,5)])assert.ok(html.includes(text),path+' / '+text);
      if(!dynamic)assert.ok(html.includes('<html lang="'+lang+'"'));
      for(const action of ['prev','next','motion'])assert.ok(html.includes('class="ed-'+action+'"'));
      if(service==='galany-crm'){
        assert.ok(html.includes('data-hotel-story'));
        for(const id of ['desktop-downloads','contact','crm-pricing'])assert.ok(html.includes('id="'+id+'"'));
      }
    }
  });
}
test('Contacts, requests and cinema retain their own interaction model',()=>{
  for(const service of ['contacts','request','hotel-crm'])for(const dir of ['','ru/','en/','fr/']){
    const path=service+'/'+dir+'index.html';
    const html=read(path);
    resources(html,path);
    assert.ok(!html.includes('class="ed-reel"'));
    assert.ok(html.includes({request:'id="enquiry"',contacts:'id="advisor"','hotel-crm':'<video '}[service]));
  }
});
