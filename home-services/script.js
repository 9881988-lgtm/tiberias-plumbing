(function () {

  const translations = {
    he: {
      brandTitle: "מים ושמש",
      brandSubtitle: "שירותי בית בטבריה",
      navServices: "שירותים",
      navLead: "הזמנה",
      navFaq: "שאלות",
      languageButton: "Русский",
      heroEyebrow: "טבריה וצפון ישראל",
      heroTitle: "דודי שמש, ניקוי מזגנים ועבודות קטנות",
      heroLead: "התקנת דודי שמש, ניקוי וחיטוי מזגנים ועבודות אינסטלציה בטבריה ובצפון.",
      bookButton: "לקבלת הצעת מחיר",
      badgeArea: "טבריה",
      badgeFast: "הגעה לפי זמינות",
      badgeLang: "עברית / Русский",
      servicesEyebrow: "מה אפשר להזמין",
      servicesTitle: "שירותי בית שמתאימים בדיוק לחיפושים שלכם בגוגל",
      servicesLead: "בחרו את השירות הדרוש, ונחזור אליכם עם זמינות ומחיר לפי פרטי העבודה.",
      solarPill: "הצעת מחיר לפי פרטי העבודה",
      solarTitle: "התקנת דוד שמש קומפלט",
      solarText: "מכירה והתקנה של דוד שמש, החלפה, קולטים, חיבורי מים ובדיקת מערכת. פתרון מסודר לבית פרטי, דירה או יחידת אירוח.",
      acPill: "הצעת מחיר לפי פרטי העבודה",
      acTitle: "ניקוי ושטיפת מזגנים",
      acText: "ניקוי אקספרס עם חיטוי או ניקוי מלא עם פירוק ושטיפה. סוג הטיפול נקבע לפי מצב המזגן.",
      repairPill: "עבודות קטנות",
      repairTitle: "תיקונים קטנים בבית",
      ventService: "ניקוי ותחזוקת מערכות אוורור",
      pvService: "שטיפת פאנלים לתחנות כוח סולאריות",
      ventSummary: "ניקוי תעלות, רשתות ופתחי אוויר. אפשר לתאם ביקור בודד או תחזוקה תקופתית.",
      pvSummary: "שטיפת פאנלים בשדות סולאריים ועל גגות מסחריים. הצעה לפי הספק, גישה ותדירות.",
      repairText: "תלייה, הרכבה, תיקונים, החלפות קטנות, סידור בעיות נקודתיות ועבודות תחזוקה לבית ולעסק קטן.",
      leadEyebrow: "בקשה מהירה",
      leadTitle: "ישירות לעמוד השירות",
      leadText: "בחרו שירות כדי לפתוח את העמוד המתאים, או התקשרו אלינו.",
      check1: "טבריה וצפון ישראל",
      check2: "מענה בעברית וברוסית",
      check3: "דודי שמש, מזגנים ותיקונים קטנים במקום אחד",
      optionSolar: "התקנת דוד שמש",
      optionAc: "ניקוי / שטיפת מזגן",
      termsEyebrow: "מתאים לחיפושים",
      termsTitle: "אם חיפשתם אחד מהשירותים האלה, הגעתם למקום הנכון",
      faqEyebrow: "שאלות",
      faqTitle: "מה כדאי לדעת לפני שמזמינים",
      faq1Q: "באיזה אזור השירות?",
      faq1A: "בטבריה ובצפון ישראל, בהתאם לסוג העבודה ולזמינות ביישוב שלכם.",
      faq2Q: "אפשר להזמין כמה עבודות יחד?",
      faq2A: "כן. למשל ניקוי מזגן ותיקון קטן באותה הגעה, או בדיקת דוד שמש יחד עם עבודה קטנה בבית.",
      faq3Q: "איך נקבע המחיר?",
      faq3A: "הצעת המחיר נקבעת לפי סוג העבודה, הגישה, החומרים ומספר היחידות.",
      callService: "התקשרו אלינו",
      aiLabel: "יועץ AI בטלפון",
    },
    ru: {
      brandTitle: "Майм ве-Шемеш",
      brandSubtitle: "Услуги на дому в Тверии",
      navServices: "Услуги",
      navLead: "Заявка",
      navFaq: "Вопросы",
      languageButton: "עברית",
      heroEyebrow: "Тверия и север Израиля",
      heroTitle: "Солнечные бойлеры, мойка кондиционеров и мелкий ремонт",
      heroLead: "Установка солнечных бойлеров, мойка и обеззараживание кондиционеров и сантехнические работы в Тверии и на севере.",
      bookButton: "Получить цену",
      badgeArea: "Тверия",
      badgeFast: "Выезд по доступности",
      badgeLang: "Русский / עברית",
      servicesEyebrow: "Что можно заказать",
      servicesTitle: "Услуги, которые обычно ищут в Google",
      servicesLead: "Выберите услугу, и мы уточним стоимость и доступные даты по деталям заявки.",
      solarPill: "Расчёт по деталям работы",
      solarTitle: "Установка солнечного бойлера",
      solarText: "Продажа и установка солнечного бойлера, замена, коллекторы, водяные подключения и проверка системы. Для дома, квартиры или гостевой единицы.",
      acPill: "Расчёт по деталям работы",
      acTitle: "Мойка и чистка кондиционеров",
      acText: "Экспресс-мойка с обеззараживанием или полная мойка с разборкой. Выбираем способ по состоянию кондиционера.",
      repairPill: "Мелкие работы",
      repairTitle: "Мелкий ремонт дома",
      ventService: "Чистка и обслуживание вентиляции",
      pvService: "Мойка панелей солнечных электростанций",
      ventSummary: "Чистка воздуховодов и решёток. Разовый выезд или обслуживание по графику.",
      pvSummary: "Мойка наземных станций и коммерческих крыш. Смета с учётом мощности, доступа и числа выездов.",
      repairText: "Навеска, сборка, небольшие замены, локальные исправления и простые работы по обслуживанию дома или малого бизнеса.",
      leadEyebrow: "Быстрая заявка",
      leadTitle: "Перейдите на страницу нужной услуги",
      leadText: "Выберите услугу ниже или позвоните нам.",
      check1: "Тверия и север Израиля",
      check2: "Отвечаем на русском и иврите",
      check3: "Бойлеры, кондиционеры и мелкий ремонт в одном месте",
      optionSolar: "Установка солнечного бойлера",
      optionAc: "Мойка / чистка кондиционера",
      termsEyebrow: "Подходит под поиски",
      termsTitle: "Если вы искали одну из этих услуг, вы попали по адресу",
      faqEyebrow: "Вопросы",
      faqTitle: "Что стоит знать перед заказом",
      faq1Q: "В каком районе работаете?",
      faq1A: "Работаем в Тверии и на севере Израиля. Возможность выезда уточняем по адресу и виду работ.",
      faq2Q: "Можно заказать несколько работ вместе?",
      faq2A: "Да. Например, чистку кондиционера и мелкий ремонт за один выезд, или проверку солнечного бойлера вместе с небольшой работой дома.",
      faq3Q: "Как определяется цена?",
      faq3A: "Предложение зависит от вида работы, доступа, материалов и количества единиц.",
      callService: "Позвонить",
      aiLabel: "AI-консультант",
    }
  };

  const getInitialLanguage = () => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("lang");
    if (requested === "ru" || requested === "he") return requested;
    return document.documentElement.lang && document.documentElement.lang.startsWith("ru") ? "ru" : "he";
  };

  let currentLanguage = getInitialLanguage();
  const initialServiceLanguage = new URLSearchParams(window.location.search).get("lang");

  const track = (action, label) => {
    if (typeof window.gtag === "function") {
      window.gtag("event", action, {
        event_category: "lead",
        event_label: label || currentLanguage
      });
    }
  };

  const applyLanguage = (language) => {
    currentLanguage = language;
    const dictionary = translations[language];
    const message = language === 'ru' ? 'Здравствуйте! Хочу получить расчёт стоимости услуг Mayim VeShemesh.' : 'שלום, אשמח לקבל הצעת מחיר לשירותי מים ושמש.';
    document.querySelectorAll('[data-wa]').forEach(link => {
      link.href = 'https://wa.me/972533613100?text=' + encodeURIComponent(message);
    });
    document.querySelectorAll("[data-local-service]").forEach(link => {
      link.href = link.dataset.localService + (language === "ru" ? "ru/" : "");
    });
    document.querySelectorAll('[data-mayim-service]').forEach(link => {
      const serviceLanguage = language === 'ru' ? 'ru' : (['en','fr'].includes(initialServiceLanguage) ? initialServiceLanguage : '');
      const url = new URL(link.dataset.mayimService, window.location.href);
      const source = new URLSearchParams(window.location.search);
      for (const [key, val] of source) if (key.startsWith('utm_')) url.searchParams.set(key, val);
      if (serviceLanguage) url.searchParams.set('lang', serviceLanguage);
      if (link.dataset.anchor) url.hash = link.dataset.anchor;
      link.href = url.href;
    });
    document.documentElement.lang = language === "ru" ? "ru-IL" : "he";
    document.documentElement.dir = language === "ru" ? "ltr" : "rtl";

    document.querySelectorAll("[data-key]").forEach((node) => {
      const key = node.getAttribute("data-key");
      if (dictionary[key]) node.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-placeholder-key]").forEach((node) => {
      const key = node.getAttribute("data-placeholder-key");
      if (dictionary[key]) node.setAttribute("placeholder", dictionary[key]);
    });

    const toggle = document.querySelector("[data-language-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-label", language === "ru" ? "לעבור לעברית" : "Переключить на русский");
    }

    const params = new URLSearchParams(window.location.search);
    if (language === "ru") {
      params.set("lang", "ru");
    } else {
      params.delete("lang");
    }
    const nextUrl = `${window.location.pathname}${params.toString() ? `?${params}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", nextUrl);
  };

  document.querySelector("[data-language-toggle]")?.addEventListener("click", () => {
    applyLanguage(currentLanguage === "ru" ? "he" : "ru");
    track("language_toggle", currentLanguage);
  });


  document.querySelectorAll("[data-track]").forEach((node) => {
    node.addEventListener("click", () => {
      track("click_contact", node.getAttribute("data-track"));
    });
  });

  applyLanguage(currentLanguage);
})();
