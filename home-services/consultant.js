(() => {
  const form = document.querySelector('[data-mayim-form]');
  if (!form) return;
  const endpoint = form.dataset.endpoint;
  const status = form.querySelector('[role="status"]');
  const button = form.querySelector('[type="submit"]');
  const letters = {
    he: {
      title: 'בקשה להצעת מחיר', intro: 'כתבו לנו בוואטסאפ באיזה יישוב מדובר וצרפו תמונה אם יש. אפשר גם להתקשר או לפנות במייל.',
      ai: 'יועץ AI בטלפון', shortAi: 'יועץ AI', call: 'התקשרו אלינו',
      ac: 'שלום, אשמח לקבל הצעת מחיר לניקוי מזגנים.', solar: 'שלום, אשמח לקבל הצעת מחיר להתקנת דוד שמש.',
      formIntro: 'השאירו טלפון או כתובת אימייל ונחזור אליכם. שליחת הבקשה אינה קובעת מועד ביקור.',
      name: 'שם (לא חובה)', city: 'יישוב (לא חובה)', phone: 'טלפון', email: 'אימייל',
      details: 'במה נוכל לעזור? (לא חובה)', consent: 'אני מסכים/ה ש-Mayim VeShemesh תחזור אליי בקשר לבקשה זו.',
      send: 'שליחת בקשה', sending: 'שולחים…', missing: 'נא להשאיר טלפון תקין או כתובת אימייל.',
      failed: 'לא קיבלנו אישור שליחה. נסו שוב או התקשרו למספר בעמוד.', sent: 'הבקשה נשלחה. מספר פנייה:',
      write: 'כתבו לנו באימייל',
    },
    ru: {
      title: 'Получить расчёт', intro: 'Напишите в WhatsApp, в каком вы городе, и по возможности приложите фото. Можно также позвонить или написать на почту.',
      ai: 'AI-консультант', shortAi: 'Звонок AI', call: 'Позвонить',
      ac: 'Здравствуйте! Хочу узнать стоимость мойки кондиционеров.', solar: 'Здравствуйте! Хочу узнать стоимость установки солнечного бойлера.',
      formIntro: 'Оставьте телефон или электронную почту, и мы свяжемся с вами. Заявка не бронирует выезд.',
      name: 'Имя (необязательно)', city: 'Город (необязательно)', phone: 'Телефон', email: 'Электронная почта',
      details: 'Чем помочь? (необязательно)', consent: 'Согласен, чтобы Mayim VeShemesh связалась со мной по этой заявке.',
      send: 'Отправить заявку', sending: 'Отправляем…', missing: 'Укажите действующий телефон или электронную почту.',
      failed: 'Не получили подтверждение отправки. Повторите попытку или позвоните по номеру на странице.', sent: 'Заявка отправлена. Номер:',
      write: 'Написать на почту',
    },
    en: {
      title: 'Request a quote', intro: 'Send us your town and a photo if available on WhatsApp. You can also call or email.',
      ai: 'AI phone assistant', shortAi: 'Call AI', call: 'Call us',
      ac: 'Hi! I’d like a quote for AC cleaning.', solar: 'Hi! I’d like a quote for solar water heater installation.',
      formIntro: 'Leave a phone number or email and we’ll get back to you. Sending a request does not book a visit.',
      name: 'Name (optional)', city: 'City (optional)', phone: 'Phone', email: 'Email',
      details: 'How can we help? (optional)', consent: 'I agree that Mayim VeShemesh may contact me about this request.',
      send: 'Send request', sending: 'Sending…', missing: 'Enter a valid phone number or email address.',
      failed: 'We couldn’t confirm your request. Try again or call the number on this page.', sent: 'Request sent. Reference:',
      write: 'Email us',
    },
    fr: {
      title: 'Demander un devis', intro: 'Indiquez votre ville sur WhatsApp et joignez une photo si possible. Vous pouvez aussi nous appeler ou nous écrire par e-mail.',
      ai: 'Conseiller IA', shortAi: 'Appel IA', call: 'Appelez-nous',
      ac: 'Bonjour, je souhaite un devis pour le nettoyage de climatiseurs.', solar: 'Bonjour, je souhaite un devis pour l’installation d’un chauffe-eau solaire.',
      formIntro: 'Laissez un numéro de téléphone ou un e-mail pour être recontacté. La demande ne réserve pas de visite.',
      name: 'Nom (facultatif)', city: 'Ville (facultatif)', phone: 'Téléphone', email: 'E-mail',
      details: 'Comment pouvons-nous vous aider ? (facultatif)', consent: 'J’accepte que Mayim VeShemesh me contacte au sujet de cette demande.',
      send: 'Envoyer la demande', sending: 'Envoi…', missing: 'Indiquez un numéro de téléphone valide ou une adresse e-mail.',
      failed: 'Nous n’avons pas reçu de confirmation. Réessayez ou appelez le numéro indiqué sur cette page.', sent: 'Demande envoyée. Référence :',
      write: 'Écrivez-nous',
    },
  };
  let state = '';
  let reference = '';
  let lastPayload = '';
  let id;
  const dictionary = () => letters[document.documentElement.lang] || letters.he;
  const render = () => {
    const copy = dictionary();
    document.querySelectorAll('[data-consultant]').forEach((item) => {
      item.textContent = copy[item.dataset.consultant];
    });
    const message = form.dataset.mayimForm === 'ac-cleaning' ? copy.ac : copy.solar;
    document.querySelectorAll('[data-wa]').forEach(link => {
      link.href = 'https://wa.me/972533613100?text=' + encodeURIComponent(message);
    });
    document.querySelector('.header-phone')?.setAttribute('aria-label', copy.call + ' 053-361-3100');
    document.querySelectorAll('[data-ai]').forEach(link => {
      link.setAttribute('aria-label', copy.ai + ' 055-507-1400');
    });
    button.textContent = copy[state === 'sending' ? 'sending' : 'send'];
    status.dataset.state = state;
    status.textContent = state === 'sent' ? `${copy.sent} ${reference}` : copy[state] || '';
  };
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
  if (!endpoint) return;
  form.hidden = false;
  form.closest('#lead').classList.add('has-mail-form');
  button.disabled = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const data = new FormData(form);
    const fields = Object.fromEntries(['name', 'city', 'phone', 'email', 'details', 'website'].map((key) => [key, data.get(key).trim()]));
    const validPhone = /^\+?[\d() .-]+$/.test(fields.phone) && /^\d{7,15}$/.test(fields.phone.replace(/\D/g, ''));
    if ((!fields.phone && !fields.email) || (fields.phone && !validPhone)) {
      state = 'missing'; render(); form.elements.phone.focus(); return;
    }
    const payload = {
      ...fields, site: 'mayim-consultant-v1', service: form.dataset.mayimForm,
      language: document.documentElement.lang, consent: data.has('consent'),
    };
    const key = JSON.stringify(payload);
    if (key !== lastPayload) { id = crypto.randomUUID(); lastPayload = key; }
    button.disabled = true; state = 'sending'; render();
    try {
      const response = await fetch(endpoint, {
        method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ ...payload, id }), signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || result.accepted !== true || !/^MVS-[0-9A-F]{12}$/.test(result.ref) || result.ref !== 'MVS-' + id.replace(/-/g, '').slice(0, 12).toUpperCase()) throw new Error('Unconfirmed request');
      state = 'sent'; reference = result.ref; lastPayload = ''; form.reset();
      try { window.mvsAnalytics?.enquiryAccepted(payload.service, result.ref); } catch {}
    } catch { state = 'failed'; }
    finally { button.disabled = false; render(); }
  });
})();
