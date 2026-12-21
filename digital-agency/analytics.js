(() => {
  'use strict';
  const site = 'https://9881988-lgtm.github.io';
  const root = '/tiberias-plumbing/';
  const directory = root + 'digital-agency/';
  if (location.origin !== site || !location.pathname.startsWith(root)) return;
  const subpath = location.pathname.replace(/\/index\.html$/, '/').slice(root.length);
  const isAgency = location.pathname.startsWith(directory);
  const isMayim = /^$|^(home-services|ac-cleaning|solar-boilers|boilers)\//.test(subpath);
  const service = subpath.startsWith('ac-cleaning/') ? 'ac-cleaning' :
    /^(solar-boilers|boilers)\//.test(subpath) ? 'solar-boilers' : 'home-services';
  if (!isAgency && !isMayim) return;
  const measurementId = isAgency ? 'G-P6VFK6LL54' : 'G-NXNGMW4ZWN';
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;
  if (isAgency ? window.edlAnalytics : window.mvsAnalytics) return;
  const query = new URLSearchParams(location.search);
  const debug = query.get('ga4_debug') === '1' && query.get('utm_source') === 'analytics_qa';

  const key = isAgency ? 'edl-analytics-choice' : 'mvs-analytics-choice';
  const cookiePrefix = isAgency ? 'edl' : 'mvs';
  const cookiePath = isAgency ? directory : root;
  const disableKey = 'ga-disable-' + measurementId;
  const layer = 'edlAnalyticsLayer';
  const stylesheet = new URL('analytics.css?v=1', document.currentScript.src);
  const language = document.documentElement.lang.slice(0, 2);
  const strings = {
    ru: ['Аналитика сайта', 'С вашего согласия Google Analytics измеряет просмотры страниц, скачивания PDF и подтверждённые заявки. Данные из формы не передаются в аналитику.', 'Разрешить аналитику', 'Отклонить', 'Настройки аналитики'],
    he: ['מדידת שימוש באתר', 'בהסכמתכם, Google Analytics מודד צפיות בדפים, הורדות PDF ופניות שאושרו. פרטי הטופס אינם נשלחים לשירות המדידה.', 'אישור מדידה', 'דחייה', 'הגדרות מדידה'],
    en: ['Website analytics', 'With your permission, Google Analytics measures page views, PDF downloads and confirmed enquiries. Your form details are not sent to analytics.', 'Allow analytics', 'Decline', 'Analytics settings'],
    fr: ['Mesure d’audience', 'Avec votre accord, Google Analytics mesure les vues de pages, les téléchargements PDF et les demandes confirmées. Les données du formulaire ne sont pas envoyées à cet outil.', 'Autoriser la mesure', 'Refuser', 'Préférences de mesure'],
    el: ['Στατιστικά ιστοτόπου', 'Με τη συγκατάθεσή σας, το Google Analytics μετρά προβολές σελίδων, λήψεις PDF και επιβεβαιωμένα αιτήματα. Τα στοιχεία της φόρμας δεν αποστέλλονται στο εργαλείο ανάλυσης.', 'Αποδοχή στατιστικών', 'Απόρριψη', 'Ρυθμίσεις στατιστικών'],
  };
  const mayimDescription = {
    ru: 'С вашего согласия Google Analytics измеряет просмотры страниц, скачивания PDF и нажатия на кнопки связи. Содержимое заявок не передаётся.',
    he: 'בהסכמתכם, Google Analytics מודד צפיות בדפים, הורדות PDF ולחיצות על כפתורי יצירת קשר. תוכן הפניות אינו נשלח לשירות המדידה.',
    en: 'With your permission, Google Analytics measures page views, PDF downloads and contact clicks. Enquiry details are not sent.',
    fr: 'Avec votre accord, Google Analytics mesure les vues, les téléchargements PDF et les clics de contact. Le contenu des demandes n’est pas transmis.',
  };
  const [heading, description, allow, decline, preferences] = strings[language] || strings.en;
  const disclosures = {
    ru: ['Google Analytics использует cookies для измерения визитов и их источников. Вы можете изменить свой выбор внизу любой страницы.', 'Как Google обрабатывает данные'],
    he: ['Google Analytics משתמש בקובצי Cookie למדידת ביקורים ומקורות הגעה. אפשר לשנות את הבחירה בתחתית כל דף.', 'איך Google מעבדת נתונים'],
    en: ['Google Analytics uses cookies to measure visits and traffic sources. You can change your choice at the bottom of any page.', 'How Google processes data'],
    fr: ['Google Analytics utilise des cookies pour mesurer les visites et leurs sources. Vous pouvez modifier votre choix en bas de chaque page.', 'Comment Google traite les données'],
    el: ['Το Google Analytics χρησιμοποιεί cookies για να μετρά τις επισκέψεις και τις πηγές τους. Αλλάξτε την επιλογή σας στο κάτω μέρος κάθε σελίδας.', 'Πώς χρησιμοποιεί η Google τα δεδομένα'],
  };
  const [notice, policyLabel] = disclosures[language] || disclosures.en;
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  let configured = false;
  let sentView = false;
  const counted = new Set();
  let panel;
  let settings;
  const locationWithoutQuery = site + location.pathname;
  const shortSlug = value => typeof value === 'string' && /^[a-z][a-z0-9_-]{0,63}$/i.test(value) && !/\d{7}/.test(value);

  const tag = function () { (window[layer] ??= []).push(arguments); };
  function send(name, params = {}) {
    if (!configured || choice !== 'allow') return;
    tag('event', name, {
      ...params, ...(debug ? {debug_mode: true} : {}),
      send_to: measurementId, page_location: locationWithoutQuery, page_referrer: referrer(),
    });
    if (debug) console.info('[GA4 QA]', measurementId, name);
  }
  // The API may confirm the same request again on retry. Keep the receipt local to this page.
  function firstConfirmation(reference, format) {
    if (!configured || choice !== 'allow' || typeof reference !== 'string' ||
        !format.test(reference) || counted.has(reference)) return false;
    counted.add(reference);
    return true;
  }
  function referrer() {
    try {
      const url = new URL(document.referrer);
      return ['https:', 'http:'].includes(url.protocol) ? url.origin + '/' : '';
    } catch { return ''; }
  }

  function enable() {
    window[disableKey] = false;
    if (!configured) {
      configured = true;
      const config = {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        cookie_prefix: cookiePrefix,
        cookie_domain: location.hostname,
        cookie_expires: 60 * 60 * 24 * 90,
        cookie_path: cookiePath,
        page_location: locationWithoutQuery,
        page_referrer: referrer(),
      };
      // Pass only campaign slugs; the raw URL and referral path can contain personal data.
      for (const [utm, field] of [['source','source'],['medium','medium'],['campaign','name'],['content','content']]) {
        const value = query.get('utm_' + utm);
        if (shortSlug(value)) config['campaign_' + field] = value;
      }
      if (debug) config.debug_mode = true;
      // Google Tag Manager can initialise the destination before the ID-specific config.
      // Seed the same settings on this separate data layer before the tag is loaded.
      tag('set', config);
      tag('js', new Date());
      tag('config', measurementId, config);
      // Keep this GA4 stream separate from the existing Google Ads tag and draft events.
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId + '&l=' + layer;
      document.head.append(script);
    }
    if (!sentView) {
      sentView = true;
      send('page_view');
    }
  }

  function update(next) {
    choice = next;
    if (next === 'allow') enable();
    else {
      window[disableKey] = true;
      for (const suffix of ['ga', 'ga_' + measurementId.slice(2)]) {
        const name = cookiePrefix + '_' + suffix;
        const expiry = '=; Max-Age=0; Path=' + cookiePath + '; Secure; SameSite=Lax';
        document.cookie = name + expiry;
        document.cookie = name + expiry + '; Domain=' + location.hostname;
      }
    }
  }

  const make = (tagName, label, className) => {
    const el = document.createElement(tagName);
    if (label) el.textContent = label;
    if (className) el.className = className;
    if (tagName === 'button') el.type = 'button';
    return el;
  };
  function initialise() {
    const style = make('link');
    style.rel = 'stylesheet';
    style.href = stylesheet;
    document.head.append(style);
    const controls = make('div', '', 'edl-analytics-controls');
    settings = make('button', preferences);
    settings.setAttribute('aria-expanded', 'false');
    controls.append(settings);
    document.body.append(controls);
    panel = make('aside', '', 'edl-analytics-panel');
    panel.id = key;
    settings.setAttribute('aria-controls', key);
    panel.setAttribute('aria-label', heading);
    panel.hidden = choice === 'allow' || choice === 'decline';
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    const actions = make('div', '', 'edl-analytics-actions');
    for (const [name, value] of [[decline, 'decline'], [allow, 'allow']]) {
      const button = make('button', name);
      button.onclick = () => {
        try { localStorage.setItem(key, value); } catch {}
        update(value);
        panel.hidden = true;
        settings.setAttribute('aria-expanded', 'false');
        // Do not jump to the footer if the visitor dismissed the initial prompt.
        if (openedFromSettings) settings.focus({preventScroll: true});
        openedFromSettings = false;
      };
      actions.append(button);
    }
    const policy = make('a', policyLabel);
    policy.href = 'https://policies.google.com/technologies/partner-sites';
    policy.rel = 'noopener noreferrer';
    policy.target = '_blank';
    const details = make('p', notice + ' ');
    const detailsLink = make('span');
    detailsLink.append(policy);
    details.append(detailsLink);
    panel.append(make('strong', heading), make('p', isMayim ? mayimDescription[language] || mayimDescription.en : description), actions, details);
    document.body.append(panel);
    let openedFromSettings = false;
    settings.onclick = () => {
      panel.hidden = !panel.hidden;
      openedFromSettings = !panel.hidden;
      settings.setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) actions.firstElementChild.focus();
    };
    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) {
        update(event.newValue);
        panel.hidden = choice === 'allow' || choice === 'decline';
        settings.setAttribute('aria-expanded', String(!panel.hidden));
      }
    });
    update(choice);
  }

  function contactOpened(method, placement) {
    if (!['whatsapp', 'phone', 'ai_phone', 'email'].includes(method)) return;
    const known = ['form','hero','header','sticky','contacts','footer'];
    send('contact_click', {contact_method: method, lead_product: service,
      contact_placement: known.includes(placement) ? placement : 'link'});
  }

  function trackLink(event) {
    const target = event.target;
    const anchor = (target.closest ? target : target.parentElement)?.closest('a[href]');
    if (!anchor || (event.type === 'auxclick' && event.button !== 1)) return;
    const url = new URL(anchor.href);
    if (isAgency && anchor.hasAttribute?.('data-whatsapp') && url.origin === 'https://wa.me') {
      send('contact_click', {contact_method:'whatsapp', lead_product:'ai-call-center'});
    }
    if (isMayim) {
      const placement = anchor.closest?.('.mobile-callbar, .mobile-cta') ? 'sticky' :
        anchor.closest?.('.hero') ? 'hero' : anchor.closest?.('header') ? 'header' :
        anchor.closest?.('#lead') ? 'form' : anchor.closest?.('footer') ? 'footer' : 'contacts';
      if (url.protocol === 'tel:') contactOpened(anchor.hasAttribute?.('data-ai') ? 'ai_phone' : 'phone', placement);
      else if (url.protocol === 'mailto:') contactOpened('email', placement);
      else if (url.origin === 'https://wa.me' || url.origin === 'https://api.whatsapp.com') contactOpened('whatsapp', placement);
    }
    const allowedPdf = isAgency ? url.pathname.startsWith(directory) :
      /^(home-services|ac-cleaning|solar-boilers|assets)\//.test(url.pathname.slice(root.length));
    if (url.origin !== site || !url.pathname.startsWith(root) || !allowedPdf || !/\.pdf$/i.test(url.pathname)) return;
    send('file_download', {
      file_name: url.pathname.split('/').pop(),
      file_extension: 'pdf',
      link_url: site + url.pathname,
    });
  }
  // Capture links before the browser hands off a download or external app.
  document.addEventListener('click', trackLink, true);
  document.addEventListener('auxclick', trackLink, true);

  if (isMayim) window.mvsAnalytics = {
    contactOpened,
    enquiryAccepted(product, receipt) {
      if (service !== product || !['ac-cleaning', 'solar-boilers'].includes(product)
          || !firstConfirmation(receipt, /^MVS-[0-9A-F]{12}$/)) return;
      send('generate_lead', {lead_product: product, lead_intent: 'enquiry'});
      if (!debug) window.gtag?.('event', 'conversion', {
        send_to: 'AW-18222920780/y3s9CPfTsb0cEMzorvFD', transaction_id: receipt,
      });
    },
  };
  if (isAgency) window.edlAnalytics = {
    enquiryAccepted(product, intent, reference) {
      if (!firstConfirmation(reference, /^WEB-[0-9A-F]{8}$/)) return;
      send('generate_lead', {
        lead_product: shortSlug(product) ? product : 'unspecified',
        lead_intent: ['enquiry', 'order', 'question'].includes(intent) ? intent : 'enquiry',
      });
    },
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise, {once: true});
  else initialise();
})();
