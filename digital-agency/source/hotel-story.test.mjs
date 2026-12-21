import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {story,cuts,scenes} from './hotel-story.mjs';

const file = path => new URL('../'+path, import.meta.url);
const read = path => readFileSync(file(path),'utf8');

for (const [lang,t] of Object.entries(story)){
  const locale=lang==='he'?'':lang+'/';
  const slug='hotel-crm/'+locale;
  test('Hotel CRM: seven parts, working local links and captions: '+lang,()=>{
    const html=read(slug+'index.html');
    assert.equal(t.chapters.length,cuts.length-1);
    assert.equal((html.match(/data-note=/g)||[]).length,7);
    assert.equal((html.match(/data-edl-analytics/g)||[]).length,1);
    assert.ok(html.includes('https://youtu.be/4gpCUpiyufE'));
    assert.ok(html.includes('request/'+locale+'?product=galany-crm&amp;intent=order'));
    assert.equal(read('sitemap.xml').split(slug+'</loc>').length,2);
    if(t.cues)assert.equal(t.cues.length,scenes.length);
    for(const source of ['galany-crm','hotel-consulting','hotel-secretary']){
      assert.ok(read(source+'/'+locale+'index.html').includes('data-hotel-story href="'+(locale?'../../':'../')+slug+'"'));
    }
    for(let n=1;n<=7;n++){
      assert.match(read('hotel-crm/media/'+n+'-'+lang+'.vtt'),/^WEBVTT\n\n.*--> /);
      for(const ext of ['jpg','mp4'])assert.ok(statSync(file('hotel-crm/media/'+n+'.'+ext)).size>1000);
    }
    for(const [,href] of html.matchAll(/(?:href|src|poster)="([^"#]+)"/g)){
      const target=new URL(href,file(slug+'index.html'));
      if(target.protocol!=='file:')continue;
      if(target.pathname.endsWith('/'))target.pathname+='index.html';
      assert.ok(statSync(target).size>0,href);
    }
  });
}
