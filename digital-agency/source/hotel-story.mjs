// Frame boundaries in the public 24 fps master. Each chapter follows a hotel workflow.
export const cuts = [0,1040,2042,2937,3880,4903,5676,6714];
export const scenes = [0,352,729,1040,1384,1709,2042,2280,2554,2937,3273,3598,3880,4240,4582,4903,5291,5676,5894,6190];
export const story = {
  ru:{
    title:'Интеграция CRM для отеля', demo:'CRM для отелей', watch:'Смотреть презентацию', pilot:'Обсудить пилот в отеле', full:'Весь ролик на YouTube',
    intro:'Проследите путь гостей номера 207 от рекламы до заселения. Что видит администратор, кто проверяет готовность номера и сколько остаётся отелю?',
    note:'Демонстрация на условных данных. Подключение каналов, телефонии и учётных систем проверяем отдельно с каждым отелем.',
    labels:['Главы','Назад','Дальше','Сначала','Воспроизвести','Пауза','Включить звук','Выключить звук','Видео на иврите','На весь экран','Краткие субтитры','Обзор','Далее','Ошибка загрузки. Повторить','Без анимации','Включить анимацию'],
    projects:['Звонки и продажи','AI-колл-центр','От первого вопроса до задачи для менеджера в CRM.','Рекламная кампания','Реклама в Тверии','Дизайн, печать и размещение с фотоотчётом.','Отели','Все услуги','Смотреть проект','На сайт Mayim VeShemesh'],
    chapters:[
      ['От рекламы до брони','Гости видят ролик о Тверии и бронируют две ночи. Источник обращения остаётся в карточке вместе с датами.'],
      ['Цены и доступность','Когда продан последний номер, важно закрыть именно эти ночи в подключённых каналах. Границы изменения цены задаёт отель.'],
      ['До приезда гостей','Инструкции по заезду приходят заранее. Ночью на вопросы может ответить Байла или передать разговор сотруднику.'],
      ['Готов ли номер 207?','На балансе ноль, но кондиционер требует проверки. Техник закрывает заявку, и только после подтверждения администратор оформляет заезд.'],
      ['Экономика брони','Из 1 500 ₪ вычитаем 100 ₪ на рекламу и 500 ₪ прямых расходов. Оставшиеся 900 ₪ покрывают постоянные расходы и прибыль. Это не чистая прибыль.'],
      ['Договоры и обращения','Условия отмены, переписка и сроки ответа собраны вместе. Проект ответа на претензию проверяет специалист.'],
      ['Пилот в вашем отеле','Начинаем с одной категории номеров и одного канала рядом с действующей системой. Сравниваем прямые брони, трудозатраты и экономику заездов.']
    ],
    cues:[
      'Ролик о Тверии принёс бронь на 1 500 ₪. Сколько останется отелю?',
      'Семьям и организаторам конференций показываем разные материалы.',
      'На странице отеля можно выбрать даты или заказать звонок. CRM запоминает источник.',
      'Сравниваем прямые брони и продажи через площадки после комиссий.',
      'Сверяем предложения на те же даты. Цены меняются в пределах, заданных отелем.',
      'Менеджер каналов обновляет доступность на забронированные ночи.',
      'До приезда гость получает маршрут, время и инструкции по заселению.',
      'К шаббату отель может подготовить расписание и в печатном виде.',
      'Байла отвечает на вопросы и при необходимости подключает сотрудника.',
      'Номер 207 передают на уборку. Из-за неисправности нужен техник.',
      'Администратор открывает бронь: двое гостей, с 16 по 18 декабря.',
      'Оплачено 1 500 ₪. После проверки готовности номера подтверждаем заезд.',
      'После рекламы и прямых расходов остаётся 900 ₪ на постоянные расходы и прибыль.',
      'В ежедневном отчёте сравниваем загрузку, тарифы, доход и расходы.',
      'Отслеживаем отмены и прогноз загрузки. Отчётность проверяет бухгалтер.',
      'В договоре на конференцию сверяем сроки оплаты и условия отмены.',
      'AI собирает переписку и готовит черновик для проверки юристом.',
      'Пример из Хельсинки: гость получает код доступа на телефон.',
      'Пример из Сеула: самостоятельное заселение и связь с сотрудником.',
      'Пилот запускаем рядом с действующей системой. Сравниваем брони, время команды и прибыль.'
    ]
  },
  en:{
    title:'Hotel CRM integration', demo:'Hotel CRM', watch:'Watch the film', pilot:'Discuss a hotel pilot', full:'Full film on YouTube',
    intro:'Follow the guests in room 207 from their first click to check-in. See what reception knows, who clears the room and what the hotel earns.',
    note:'Illustrative data. We check booking channels, telephony and accounting integrations with each hotel before deployment.',
    labels:['Chapters','Back','Next','Replay','Play','Pause','Unmute','Mute','Hebrew audio','Full screen','Summary captions','Overview','Next','Could not load. Retry','Pause motion','Resume motion'],
    projects:['Calls and sales','AI call centre','From the first question to a follow-up task in your CRM.','Local campaign','Outdoor ads in Tiberias','Design, printing and placement with photo reports.','Hospitality','All services','View project','Visit the Mayim VeShemesh site'],
    chapters:[
      ['From ad to booking','Two guests see a video of Tiberias and book two nights. The CRM keeps the original channel alongside the stay dates.'],
      ['Rates and availability','When the last room sells, connected channels close only the booked nights. The hotel sets the rate limits.'],
      ['Before arrival','Guests receive directions and check-in details. Beila can answer late-night questions or involve a member of staff.'],
      ['Is room 207 ready?','The balance is zero, but the AC needs work. Maintenance clears the fault before reception confirms check-in.'],
      ['What the stay contributes','From ₪1,500, subtract ₪100 for marketing and ₪500 in direct costs. The remaining ₪900 covers overhead and profit. It is not net profit.'],
      ['Contracts and complaints','Keep cancellation terms, correspondence and deadlines together. A specialist checks the draft reply before it goes out.'],
      ['Your hotel pilot','Start with one room type and one channel alongside the existing system. Compare direct bookings, staff time and contribution per stay.']
    ],
    cues:[
      'A video about Tiberias leads to a ₪1,500 booking. How much is left?',
      'Families and conference planners see different content.',
      'Guests book or request a call on the hotel website. The CRM records the source.',
      'Compare direct stays with channel sales after commission.',
      'Compare matching dates and terms. The hotel sets price limits.',
      'The channel manager updates inventory only for the booked nights.',
      'Guests receive directions, arrival time and check-in details.',
      'A printed schedule is also available for Shabbat.',
      'Beila answers questions and can hand the conversation to a staff member.',
      'Housekeeping gets room 207. An AC issue sends a task to maintenance.',
      'Reception opens the reservation for two guests, 16–18 December.',
      '₪1,500 paid. Once the room is cleared, reception confirms check-in.',
      '₪900 remains after marketing and direct costs, before overhead.',
      'A daily report compares occupancy, rates, revenue and costs.',
      'Track cancellations and forecast occupancy. An accountant checks filings.',
      'Check the payment schedule and cancellation terms for a conference.',
      'AI gathers correspondence and prepares a draft for a lawyer to review.',
      'Helsinki example: a guest receives a door code on their phone.',
      'Seoul example: self-service check-in with staff available by phone.',
      'Run a pilot in parallel. Compare bookings, time saved and profit.'
    ]
  },
  he:{
    title:'הטמעת CRM במלון', demo:'CRM למלונות', watch:'לצפייה בהדגמה', pilot:'נדבר על פיילוט במלון שלכם', full:'הסרטון המלא ביוטיוב',
    intro:'עקבו אחרי ההזמנה של חדר 207 מהסרטון הראשון ועד הצ׳ק־אין. מה רואים בקבלה, מי מאשר שהחדר מוכן וכמה נשאר למלון?',
    note:'הנתונים להמחשה בלבד. חיבור ערוצי ההזמנות, הטלפוניה והנהלת החשבונות נבדק בנפרד עם כל מלון.',
    labels:['פרקים','הקודם','הבא','מההתחלה','הפעלה','השהיה','הפעלת קול','השתקה','קריינות בעברית','מסך מלא','כתוביות','סקירה','הבא','הטעינה נכשלה. נסו שוב','עצירת התנועה','הפעלת התנועה'],
    projects:['שיחות ומכירות','מוקד טלפוני חכם','מהשאלה הראשונה ועד למשימת המשך במערכת ניהול הלקוחות.','פרסום מקומי','פרסום חוצות בטבריה','עיצוב, הדפסה והצבה עם תיעוד מצולם.','מלונאות','לכל השירותים','לפרויקט','לאתר Mayim VeShemesh'],
    chapters:[
      ['מהפרסום להזמנה','זוג רואה סרטון על טבריה ומזמין שני לילות. מקור הפנייה נשמר בכרטיס ההזמנה לצד תאריכי האירוח.'],
      ['תמחור וזמינות','כשהחדר האחרון נמכר, המכירה בערוצים המחוברים נסגרת רק ללילות שהוזמנו. המלון קובע את גבולות המחיר.'],
      ['לפני ההגעה','האורחים מקבלים הנחיות מראש. ביילה יכולה לענות גם בלילה ולהעביר את הפנייה לאיש צוות בעת הצורך.'],
      ['חדר 207 כבר מוכן?','היתרה אפס, אבל המזגן דורש בדיקה. רק אחרי שהתחזוקה מטפלת בתקלה והחדר מאושר, הקבלה משלימה את הצ׳ק־אין.'],
      ['כמה נשאר מההזמנה?','מתוך 1,500 ₪ מפחיתים 100 ₪ לשיווק ו־500 ₪ עלויות אירוח ישירות. 900 ₪ נשארים לכיסוי הוצאות קבועות ולרווח. זה לא רווח נקי.'],
      ['חוזים ופניות','תנאי הביטול, התכתובות ומועדי התגובה נמצאים במקום אחד. איש מקצוע בודק את טיוטת המענה לפני השליחה.'],
      ['פיילוט במלון שלכם','מתחילים בסוג חדר אחד ובערוץ אחד במקביל למערכת הקיימת. משווים הזמנות ישירות, שעות עבודה ותרומה מכל הזמנה.']
    ]
  },
  fr:{
    title:'Intégration CRM pour hôtels', demo:'CRM hôtelier', watch:'Voir la démo', pilot:'Discuter du pilote', full:'Film complet sur YouTube',
    intro:'Suivez les clients de la chambre 207 du premier clic à leur arrivée. Que sait la réception, qui valide la chambre et que reste-t-il à l’hôtel ?',
    note:'Données fictives. Nous vérifions avec chaque hôtel les connexions aux canaux de vente, à la téléphonie et à la comptabilité.',
    labels:['Chapitres','Retour','Suite','Revoir','Lire','Pause','Activer le son','Couper le son','Audio en hébreu','Plein écran','Sous-titres résumés','Aperçu','Suite','Échec du chargement. Réessayer','Arrêter l’animation','Reprendre l’animation'],
    projects:['Appels et ventes','Centre d’appels IA','De la première question à la relance dans votre CRM.','Campagne locale','Affichage à Tibériade','Conception, impression et pose avec suivi photo.','Hôtellerie','Tous les services','Voir le projet','Site de Mayim VeShemesh'],
    chapters:[
      ['Du film à la réservation','Un couple découvre Tibériade en vidéo et réserve deux nuits. Le CRM associe le canal d’origine au séjour.'],
      ['Tarifs et disponibilités','La dernière chambre vendue, seules les nuits réservées sont fermées sur les canaux connectés. L’hôtel fixe les limites tarifaires.'],
      ['Avant l’arrivée','Les clients reçoivent les consignes à l’avance. Beila peut répondre la nuit ou passer le relais à l’équipe.'],
      ['La chambre 207 est prête ?','Le solde est nul, mais la climatisation est en panne. Après intervention et validation, la réception confirme l’arrivée.'],
      ['Marge du séjour','Sur 1 500 ₪, on retire 100 ₪ de publicité et 500 ₪ de frais directs. Il reste 900 ₪ pour les charges fixes et le bénéfice. Ce n’est pas le bénéfice net.'],
      ['Contrats et réclamations','Les clauses, les échanges et les échéances sont regroupés. Un spécialiste vérifie la réponse avant son envoi.'],
      ['Un pilote dans votre hôtel','Commençons par une catégorie de chambre et un canal, en parallèle du système actuel. Comparons réservations directes, temps de travail et marge.']
    ],
    cues:[
      'Une vidéo sur Tibériade génère une réservation de 1 500 ₪. Que reste-t-il ?',
      'Le contenu diffère pour les familles et les organisateurs de congrès.',
      'Réservation ou demande de rappel sur le site : le CRM retient la source.',
      'Comparons les ventes directes et les autres canaux après commission.',
      'Les prix sont comparés à conditions égales. L’hôtel fixe les limites.',
      'Le gestionnaire actualise les disponibilités pour les nuits réservées.',
      'Les clients reçoivent itinéraire, horaire et consignes d’arrivée.',
      'Un programme imprimé est aussi prévu pour le chabbat.',
      'Beila répond aux questions ou passe le relais à un membre de l’équipe.',
      'Le ménage est prévu chambre 207. La panne est signalée à la maintenance.',
      'La réception ouvre la fiche de deux clients, du 16 au 18 décembre.',
      '1 500 ₪ réglés. La réception confirme l’arrivée une fois la chambre prête.',
      'Après publicité et frais directs, il reste 900 ₪ avant charges fixes.',
      'Le rapport quotidien compare occupation, prix, revenus et coûts.',
      'Suivi des annulations et prévisions. Le comptable valide les déclarations.',
      'Vérification des échéances et conditions d’annulation du congrès.',
      'L’IA réunit les échanges et prépare une réponse à valider par un juriste.',
      'À Helsinki, le client reçoit un code sur son téléphone.',
      'À Séoul, des bornes en libre-service et une équipe joignable par téléphone.',
      'Le pilote fonctionne en parallèle. Comparons réservations, temps et bénéfices.'
    ]
  }
};
