(() => {
  const form = document.querySelector('[data-mayim-form]');
  if (!form) return;
  const endpoint = form.dataset.endpoint;
  const status = form.querySelector('[role="status"]');
  const fallback = document.querySelector('[data-consultant-fallback]');
  const button = form.querySelector('[type="submit"]');
  const letters = {
    he: {
      title: 'ייעוץ אונליין', intro: 'השאירו טלפון או כתובת אימייל ונחזור אליכם. שליחת הבקשה אינה קובעת מועד ביקור.',
      name: 'שם (לא חובה)', city: 'יישוב (לא חובה)', phone: 'טלפון', email: 'אימייל',
      details: 'במה נוכל לעזור? (לא חובה)', consent: 'אני מסכים/ה ש-Mayim VeShemesh תחזור אליי בקשר לבקשה זו.',
      send: 'שליחת בקשה', sending: 'שולחים…', missing: 'נא להשאיר טלפון תקין או כתובת אימייל.',
      failed: 'לא קיבלנו אישור שליחה. נסו שוב או התקשרו למספר בעמוד.', sent: 'הבקשה נשלחה. מספר פנייה:',
      offline: 'הטופס עדיין לא פעיל. אפשר לשלוח לנו אימייל או להתקשר.', write: 'כתבו לנו באימייל',
    },
    ru: {
      title: 'Онлайн-консультант', intro: 'Оставьте телефон или электронную почту, и мы свяжемся с вами. Заявка не бронирует выезд.',
      name: 'Имя (необязательно)', city: 'Город (необязательно)', phone: 'Телефон', email: 'Электронная почта',
      details: 'Чем помочь? (необязательно)', consent: 'Согласен, чтобы Mayim VeShemesh связалась со мной по этой заявке.',
      send: 'Отправить заявку', sending: 'Отправляем…', missing: 'Укажите действующий телефон или электронную почту.',
      failed: 'Не получили подтверждение отправки. Повторите попытку или позвоните по номеру на странице.', sent: 'Заявка отправлена. Номер:',
      offline: 'Онлайн-форма пока недоступна. Напишите нам на почту или позвоните.', write: 'Написать на почту',
    },
    en: {
      title: 'Online consultant', intro: 'Leave a phone number or email and we’ll get back to you. Sending a request does not book a visit.',
      name: 'Name (optional)', city: 'City (optional)', phone: 'Phone', email: 'Email',
      details: 'How can we help? (optional)', consent: 'I agree that Mayim VeShemesh may contact me about this request.',
      send: 'Send request', sending: 'Sending…', missing: 'Enter a valid phone number or email address.',
      failed: 'We couldn’t confirm your request. Try again or call the number on this page.', sent: 'Request sent. Reference:',
      offline: 'The online form is not available yet. You can email or call us.', write: 'Email us',
    },
    fr: {
      title: 'Conseiller en ligne', intro: 'Laissez un numéro de téléphone ou un e-mail pour être recontacté. La demande ne réserve pas de visite.',
      name: 'Nom (facultatif)', city: 'Ville (facultatif)', phone: 'Téléphone', email: 'E-mail',
      details: 'Comment pouvons-nous vous aider ? (facultatif)', consent: 'J’accepte que Mayim VeShemesh me contacte au sujet de cette demande.',
      send: 'Envoyer la demande', sending: 'Envoi…', missing: 'Indiquez un numéro de téléphone valide ou une adresse e-mail.',
      failed: 'Nous n’avons pas reçu de confirmation. Réessayez ou appelez le numéro indiqué sur cette page.', sent: 'Demande envoyée. Référence :',
      offline: 'Le formulaire en ligne n’est pas encore disponible. Écrivez-nous ou appelez-nous.', write: 'Écrivez-nous',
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
    button.textContent = copy[state === 'sending' ? 'sending' : 'send'];
    status.dataset.state = state;
    status.textContent = state === 'sent' ? `${copy.sent} ${reference}` : copy[state] || '';
  };
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
  if (!endpoint) return;
  form.hidden = false;
  fallback.hidden = true;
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
      if (!response.ok || result.accepted !== true || !/^MVS-[0-9A-F]{12}$/.test(result.ref)) throw new Error('Unconfirmed request');
      state = 'sent'; reference = result.ref; lastPayload = ''; form.reset();
      try { window.mvsAnalytics?.enquiryAccepted(payload.service, 'enquiry'); } catch {}
    } catch { state = 'failed'; }
    finally { button.disabled = false; render(); }
  });
})();
