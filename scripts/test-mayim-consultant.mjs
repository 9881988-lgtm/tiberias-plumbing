import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');
const frontend = read('home-services/consultant.js');
const backend = read('home-services/consultant-mail/Code.gs');
const id = 'abcdef01-2345-6789-abcd-1234567890ab';
const request = {site:'mayim-consultant-v1', service:'solar-boilers', language:'ru', consent:true, id, email:'test@example.org'};

test('Both services offer exactly the CRM phone, separately from the agency brief', () => {
  for (const service of ['ac-cleaning','solar-boilers','home-services']) {
    const source = read(service+'/index.html');
    const phones = [...source.matchAll(/(?:tel:|"telephone":\s*")([+\d-]+)/g)].map(m=>m[1].replace(/-/g, ''));
    assert.ok(phones.length);
    assert.deepEqual([...new Set(phones)], ['+972555071400']);
    assert.doesNotMatch(source + read(service+'/script.js'), /wa\.me|972533613100|53-361-31/i);
  }
  for (const loc of ['', 'ru/', 'en/', 'fr/']) {
    const agency = read(`digital-agency/${loc}index.html`);
    const work = agency.match(/<section class="section work"[\s\S]*?<\/section>/)[0];
    assert.equal((work.match(/home-services\//g)||[]).length, 1);
    assert.doesNotMatch(agency.replace(work, ''), /home-services|solar-boilers|ac-cleaning/);
    assert.doesNotMatch(read(`digital-agency/request/${loc}index.html`), /ac-cleaning|solar-boilers/);
  }
});

test('Mail goes to a fixed inbox; invalid, duplicate and failed requests cannot claim extra delivery', () => {
  const sent = [], store = new Map();
  let fail = false;
  const ctx = {
    ContentService: { MimeType: {JSON: 'JSON'}, createTextOutput: s => ({setMimeType: () => JSON.parse(s)}) },
    CacheService: {getScriptCache: () => ({get: k => store.get(k), put: (k,v) => store.set(k,v)})},
    Utilities: {computeDigest: (_, str) => createHash('sha256').update(str).digest(),
      base64EncodeWebSafe: b => b.toString('base64url'), DigestAlgorithm: {SHA_256: 'sha256'}},
    LockService: {getScriptLock: () => ({tryLock: () => true, releaseLock() {}})},
    MailApp: {getRemainingDailyQuota: () => 1, sendEmail(m) { if (fail) throw Error('mail offline'); sent.push(m); }},
  };
  runInNewContext(backend, ctx);
  const post = data => ctx.doPost({postData:{contents:JSON.stringify(data)}});
  assert.equal(post({...request, consent:false}).accepted, false);
  assert.equal(post({...request, website:'bot'}).accepted, false);
  assert.equal(post({...request, phone:'12'}).accepted, false);
  assert.equal(post({...request, email:''}).accepted, false);
  assert.equal(post({...request, service:'__proto__'}).accepted, false);
  assert.deepEqual(post({...request, to:'other@example.org'}), {accepted:true, ref:'MVS-ABCDEF012345'});
  assert.equal(post(request).accepted, true);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'tib778877@gmail.com');
  fail = true;
  assert.equal(post({...request, email:'new@example.org'}).accepted, false);
  assert.equal(sent.length, 1);
});

test('Consultation waits for the server receipt and accepts either one contact field', async () => {
  let values = {consent:'on',email:'test@example.org'}, response = {accepted:false}, handler;
  const reports = [], payloads = [], fallback = {}, status = {dataset:{}}, button = {disabled:true};
  const form = {
    hidden:true, dataset:{endpoint:'https://example.org/site',mayimForm:'ac-cleaning'},
    elements:{phone:{focus(){}}}, addEventListener(_, f) {handler=f;}, reset() {},
    querySelector: s => s.includes('status') ? status : button,
  };
  const document = {
    documentElement:{lang:'ru'}, querySelector: s => s.includes('fallback') ? fallback : form,
    querySelectorAll: () => [],
  };
  runInNewContext(frontend, {document, window:{mvsAnalytics:{enquiryAccepted: p=>reports.push(p)}},
    crypto:{randomUUID:()=>id}, AbortSignal, MutationObserver:class {observe(){}},
    FormData: class {get(k) {return values[k]||'';} has(k) {return k in values;}},
    fetch: async (_, config) => {payloads.push(JSON.parse(config.body)); return {ok:true, json:async()=>response};},
  });
  assert.equal(form.hidden, false);
  assert.equal(fallback.hidden, true);
  await handler({preventDefault(){}});
  assert.equal(status.dataset.state, 'failed');
  assert.deepEqual(reports, []);
  values = {consent:'on',phone:'050 234 5678'};
  response = {accepted:true, ref:'MVS-ABCDEF012345'};
  await handler({preventDefault(){}});
  assert.equal(status.dataset.state, 'sent');
  assert.match(status.textContent, /MVS-ABCDEF012345/);
  assert.equal(payloads[0].email, 'test@example.org');
  assert.equal(payloads[1].phone, '050 234 5678');
  assert.deepEqual(reports, ['ac-cleaning']);
});
