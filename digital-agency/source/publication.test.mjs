import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { innovation, innovationPath, innovationUrls } from './innovation.mjs';

const agency = fileURLToPath(new URL('../', import.meta.url));
const site = join(agency, '..');
const read = path => readFileSync(path, 'utf8');
// Only explicitly approved public PDFs are allowed. Keep the exception exact.
const approvedPDFs = new Set([
  ...['Hotel_Secretary_A4_RU.pdf','Hotel_Secretary_A4_HE.pdf','Small_Business_Secretary_A4_RU.pdf','Small_Business_Secretary_A4_HE.pdf'].map(name=>join(agency,'secretary-catalog',name)),
  ...['hotel-consulting-he.pdf','hotel-consulting-ru.pdf','hotel-consulting-en.pdf'].map(name=>join(agency,'hotel-consulting',name)),
  ...['dental-secretary','auto-secretary'].flatMap(slug=>['he','ru'].map(lang=>join(agency,slug,`${slug}-${lang}.pdf`))),
  ...['en','he','ru','el'].map(lang=>join(agency,'hotel-consulting','cyprus',`hotel-consulting-cyprus-${lang}.pdf`))
]);
const amount = /\u20aa|\$\d|\b(?:ILS|NIS)\s*\d|\d\s*(?:ILS|NIS)\b|"(?:priceSpecification|priceCurrency|priceRange|lowPrice|highPrice|price)"\s*:/i;

function* files(dir) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else yield path;
  }
}

// Keep the no-prices rule for other pages. Offers, grant thresholds and the
// fictional hotel booking have distinct, explicitly reviewed amounts.
const approvedShekels = {
  'digital-agency/index.html': [10,149,590],
  'digital-agency/secretary-pricing.mjs': [149,590],
  'digital-agency/auto-secretary/index.html': [149,590],
  'digital-agency/dental-secretary/index.html': [149,590],
  'digital-agency/small-business-secretary/index.html': [149,590],
  'digital-agency/pearl-valley/index.html': [70],
  'digital-agency/street-posters-tiberias/index.html': [10,20,30,1000,2000,3000],
  'digital-agency/hotel-crm/index.html': [100,500,900,1500],
  'digital-agency/innovation-applications/index.html': [200000,500000],
  'solar-boilers/index.html': [4500],
  'solar-boilers/script.js': [4500],
};
function checkPrices(path, source) {
  const route = path.replace(/\/(?:he|ru|fr|en|el)\/index\.html$/, '/index.html');
  const cyprus = route === 'digital-agency/hotel-consulting/cyprus/index.html';
  const currency = /[₪€]\s*\d+(?:[.,\s]\d{3})*(?:[.,]\d{1,2})?|\d+(?:[.,\s]\d{3})*(?:[.,]\d{1,2})?\s*[₪€]/g;
  let remaining = source.replace(/[\u200e\u200f]/g,'').replace(currency, value => {
    assert.doesNotMatch(value, /[.,]\d{1,2}(?!\d)/,path);
    const allowed = value.includes('€') ? cyprus ? [5500] : [] : approvedShekels[route] || [];
    assert.ok(allowed.includes(Number(value.replace(/\D/g,''))), path + ': ' + value);
    return '';
  });
  if (route === 'digital-agency/street-posters-tiberias/index.html') {
    const schema = JSON.parse(remaining.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    const spec = schema.offers.priceSpecification;
    assert.equal(spec.priceCurrency, 'ILS');
    assert.equal(spec.minPrice, 10);
    assert.equal(spec.maxPrice, 30);
    assert.equal(spec.valueAddedTaxIncluded, false);
    remaining = remaining.replace('"priceSpecification":'+JSON.stringify(spec), '');
  }
  // Contact knowledge-base arrays are prompts, not structured offer prices.
  if (route === 'digital-agency/contacts/index.html') remaining=remaining.replace(/"price":(?=\[)/g,'');
  assert.doesNotMatch(remaining, amount, path);
  assert.doesNotMatch(remaining, /€|\bEUR\s*\d|\d\s*EUR\b/i, path);
}
test('public agency and home-service pages only show approved amounts in their own sections', () => {
  const publicFiles = [
    ...Array.from(files(agency)).filter(path=>!path.includes('/source/')),
    join(site,'index.html'), join(site,'script.js'),
    ...['ac-cleaning','solar-boilers','home-services'].flatMap(dir=>
      ['index.html','script.js'].map(file=>join(site,dir,file)))
  ];
  for (const f of publicFiles.filter(f=>/\.(?:html|js|mjs|json)$/.test(f))) {
    checkPrices(relative(site,f),read(f));
    if (f.endsWith('.html')) assert.doesNotMatch(read(f), />undefined<|id="cost-total"|class="package-price"/, f);
  }
});

test('unapproved prices, wrong currencies and changed amounts still fail validation',()=>{
  for(const [path,value] of [
    ['digital-agency/galany-crm/index.html','₪149'],
    ['digital-agency/auto-secretary/ru/index.html','590 €'],
    ['digital-agency/pearl-valley/en/index.html','₪700'],
    ['digital-agency/contacts/index.html','{"price":199}'],
    ['digital-agency/analytics.js','"$12"'],
  ]) assert.throws(()=>checkPrices(path,value),assert.AssertionError);
});

test('only approved public PDFs are present', () => {
  const publicFiles = Array.from(files(agency)).filter(path=>!path.includes('/source/'));
  for (const f of publicFiles) assert.ok(approvedPDFs.has(f) || !/\.pdf$|\/catalog\.json$/.test(f), f);
  for (const f of approvedPDFs) assert.ok(existsSync(f), f);
});

test('app pages and catalog data do not publish purchase amounts', () => {
  for (const f of ['receiptil/index.html','structo-robotics/apps.html','scripts/apps-catalog-template.html','nocloud-ai/index.html','offline-budget/index.html']) {
    const content = read(join(site,f));
    assert.doesNotMatch(content, amount, f);
    assert.match(content,/https:\/\/apps\.apple\.com\//, f);
  }
  for (const f of ['nocloud-ai/script.js','offline-budget/support.html','portfolio-apps/index.html','portfolio-apps/apps.js','neravia-ai-v2/article.html','neravia-ai-v2/support.html','tavora-ai-translator/support.html','teymia-habit/index.html','teymia-habit/support.html','structo-robotics/hub.js','structo-robotics/published-apps-data.js']) {
    assert.doesNotMatch(read(join(site,f)), amount, f);
  }
});

test('each agency language links to its own innovation service and the official program', () => {
  for (const [lang,t] of Object.entries(innovation)) {
    const path = innovationPath(lang);
    const page = read(join(agency,path,'index.html'));
    const home = read(join(agency,lang==='he'?'':lang,'index.html'));
    assert.ok(home.includes(path));
    assert.match(home,/value="innovation"/);
    assert.ok(page.includes(t.title));
    assert.match(page,/https:\/\/innovationisrael\.org\.il\//);
    assert.match(page,/tel:\+972555071400/);
    assert.match(page,/https:\/\/wa\.me\/972533613100/);
    assert.ok(existsSync(join(agency,path,'index.html')));
    for (const url of innovationUrls) assert.ok(page.includes(url));
  }
  for(const path of [join(site,'sitemap.xml'),join(agency,'sitemap.xml')]) {
    for(const url of innovationUrls) assert.ok(read(path).includes(url));
  }
});

test('Russian and Hebrew innovation pages expose localized search content in static HTML', () => {
  const expected = {
    ru: [/Подготовка заявки в «Тнуфа»/, /Гранты для стартапов в Израиле/, /подача заявки в акселератор/],
    he: [/הכנת בקשה למסלול תנופה/, /מענקים לסטארטאפים בישראל/, /מועמדות לאקסלרטור/]
  };
  const portfolio = read(join(site,'structo-robotics/innovations.html'));
  for (const [lang, queries] of Object.entries(expected)) {
    const path = innovationPath(lang);
    const t = innovation[lang];
    const page = read(join(agency,path,'index.html'));
    const url = innovationUrls.find(url=>url.endsWith('/digital-agency/'+path));
    const htmlLang = lang === 'he' ? 'he-IL' : lang;
    assert.ok(page.includes(`<link rel="canonical" href="${url}">`));
    assert.ok(page.includes(`<link rel="alternate" hreflang="${htmlLang}" href="${url}">`));
    assert.ok(page.includes(`<meta name="description" content="${t.summary}">`));
    assert.doesNotMatch(page, /noindex/i);
    assert.match(page.match(/<title>([^<]+)<\/title>/)[1], queries[0]);
    assert.match(page.match(/<h1>([^<]+)<\/h1>/)[1], queries[0]);
    assert.match(page, queries[1]);
    assert.match(page, queries[2]);
    assert.ok(portfolio.includes(`href="../digital-agency/${path}" hreflang="${htmlLang}"`));
    assert.ok(read(join(site,'sitemap.xml')).includes(`<loc>${url}</loc><lastmod>${t.lastModified}</lastmod>`));
    // The agency map omits optional lastmod; verify the actual localized entry.
    const entry = read(join(agency,'sitemap.xml')).match(/<url>[\s\S]*?<\/url>/g)
      .find(block => block.includes(`<loc>${url}</loc>`));
    assert.ok(entry && entry.includes(`hreflang="${htmlLang}" href="${url}"`));
  }
});
