import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const code = readFileSync(new URL('../digital-agency/analytics.js', import.meta.url), 'utf8');
const root = 'https://9881988-lgtm.github.io/tiberias-plumbing/';
const agencyId = 'G-P6VFK6LL54';
const mayimId = 'G-NXNGMW4ZWN';

function visit(path, choices = {}) {
  function el(tag) {
    return { tag, children: [], append(...children) { this.children.push(...children); },
      setAttribute() {}, focus() {} };
  }
  const handlers = {};
  const values = new Map(Object.entries(choices));
  const location = new URL(path, root);
  const document = {
    head: el('head'), body: el('body'), documentElement: {lang: 'en'},
    currentScript: {src: root + 'digital-agency/analytics.js?v=3'}, readyState: 'complete',
    createElement: el, addEventListener(type, handler) { handlers[type] = handler; },
    referrer: 'https://www.google.com/search?q=private-query',
  };
  const window = {addEventListener() {}};
  const localStorage = {getItem: key => values.get(key), setItem: (key, val) => values.set(key, val)};
  runInNewContext(code, {location, URL, URLSearchParams, document, localStorage, window, console});
  return {
    window, document, values,
    allow() {
      const panel = document.body.children.find(e => e.tag === 'aside');
      panel.children.find(e => e.className === 'edl-analytics-actions').children.at(-1).onclick();
    },
    follow(href, type = 'click', button = 0, ai = false) {
      const link = {href: new URL(href, root).href, hasAttribute: name => ai && name === 'data-ai'};
      handlers[type]({type, button, target: {parentElement: {closest: () => link}}});
    },
    events() {
      return Array.from(window.edlAnalyticsLayer || [], row => Array.from(row)).filter(r => r[0] === 'event');
    },
  };
}

test('Agency opt-in: one page view, hosted PDF, and only an accepted-enquiry signal', () => {
  const v = visit('digital-agency/request/en/?ga4_debug=1&utm_source=analytics_qa&phone=secret');
  assert.equal(v.events().length, 0);
  v.window.edlAnalytics.enquiryAccepted('galany-crm', 'enquiry', 'WEB-1234ABCD');
  v.allow();
  v.follow('digital-agency/hotel-consulting/hotel-consulting-en.pdf?name=secret', 'auxclick', 1);
  v.window.edlAnalytics.enquiryAccepted('galany-crm', 'enquiry', 'WEB-1234ABCD');
  assert.deepEqual(v.events().map(r => r[1]), ['page_view', 'file_download', 'generate_lead']);
  for (const [, , fields] of v.events()) {
    assert.equal(fields.send_to, agencyId);
    assert.equal(fields.debug_mode, true);
    assert.equal(fields.page_referrer, 'https://www.google.com/');
    assert.equal(JSON.stringify(fields).includes('secret'), false);
  }
  assert.equal(v.values.get('edl-analytics-choice'), 'allow');
});

test('Mayim: independent consent, GA4 destination, and contact clicks without payload or lead', () => {
  for (const path of ['', 'index.html', 'home-services/', 'ac-cleaning/', 'solar-boilers/',
    'home-services/solar-panel-cleaning/ru/', 'home-services/ventilation-maintenance/en/']) {
    const v = visit(path, {'edl-analytics-choice':'allow'});
    assert.equal(v.events().length, 0);
    assert.equal(v.window.edlAnalytics, undefined);
    v.allow();
    v.follow('https://wa.me/972533613100?text=secret');
    v.window.mvsAnalytics.contactOpened('email', 'form');
    v.follow('tel:+972533613100');
    v.follow('tel:+972555071400','click',0,true);
    assert.deepEqual(v.events().map(r => r[1]), ['page_view', ...Array(4).fill('contact_click')]);
    assert.deepEqual(v.events().slice(1).map(r => r[2].contact_method), ['whatsapp','email','phone','ai_phone']);
    for (const [, , fields] of v.events()) {
      assert.equal(fields.send_to, mayimId);
      assert.equal(fields.debug_mode, undefined);
      assert.equal(JSON.stringify(fields).includes('secret'), false);
      assert.equal(JSON.stringify(fields).includes('97255'), false);
    }
    assert.equal(v.values.get('mvs-analytics-choice'), 'allow');
  }
});

test('Other sites and declined analytics do not load the tag', () => {
  for (const path of ['nocloud-ai/', 'structo-robotics/apps.html', 'https://example.com/tiberias-plumbing/']) {
    const v = visit(path, {'mvs-analytics-choice':'allow', 'edl-analytics-choice':'allow'});
    assert.equal(v.document.head.children.length, 0);
    assert.equal(v.events().length, 0);
  }
  const v = visit('ac-cleaning/', {'mvs-analytics-choice':'decline'});
  v.follow('https://wa.me/972533613100');
  assert.equal(v.document.head.children.some(e => e.tag === 'script'), false);
  assert.equal(v.events().length, 0);
});

test('Mayim counts only accepted service enquiries in its own property', () => {
  const v = visit('ac-cleaning/');
  const ref = 'MVS-ABCDEF012345';
  const ads = [];
  v.window.gtag = (...args) => ads.push(args);
  v.window.mvsAnalytics.enquiryAccepted('ac-cleaning', ref);
  v.allow();
  v.window.mvsAnalytics.enquiryAccepted('private-input', ref);
  v.window.mvsAnalytics.enquiryAccepted('solar-boilers', ref);
  v.window.mvsAnalytics.enquiryAccepted('ac-cleaning');
  assert.equal(ads.length, 0);
  v.window.mvsAnalytics.enquiryAccepted('ac-cleaning', ref);
  v.window.mvsAnalytics.enquiryAccepted('ac-cleaning', ref);
  assert.equal(ads.length, 1);
  assert.equal(ads[0][1], 'conversion');
  assert.equal(ads[0][2].transaction_id, ref);
  assert.deepEqual(v.events().map(r => r[1]), ['page_view', 'generate_lead']);
  assert.equal(v.events()[1][2].lead_product, 'ac-cleaning');
  assert.equal(v.events()[1][2].send_to, mayimId);
});
