import type {
  BlogPostDetail,
  HybridReview,
  LegalDocumentData,
  SiteSettingsData,
} from "@/types/cms";
import type { Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";

export const FALLBACK_SITE_SETTINGS: SiteSettingsData = {
  youtubeVideoId: siteConfig.defaultYoutubeId,
  phoneDisplay: siteConfig.contacts.phoneDisplay,
  phoneHref: siteConfig.contacts.phoneHref,
  email: siteConfig.contacts.email,
  portfolioMetrics: [
    {
      id: "calls",
      prefix: { uk: "прослухано більше", ru: "прослушано более", en: "listened to over" },
      value: 10000,
      suffix: { uk: "дзвінків", ru: "звонков", en: "calls" },
      icon: "/portfolio/i5.svg",
    },
    {
      id: "audits",
      prefix: { uk: "проведено більше", ru: "проведено более", en: "conducted over" },
      value: 7000,
      suffix: { uk: "аудитів", ru: "аудитов", en: "audits" },
      icon: "/portfolio/i6.svg",
    },
    {
      id: "negotiations",
      prefix: { uk: "понад", ru: "более", en: "over" },
      value: 5000,
      suffix: { uk: "годин переговорів", ru: "часов переговоров", en: "negotiation hours" },
      icon: "/portfolio/i1.svg",
    },
    {
      id: "trained",
      prefix: { uk: "понад", ru: "более", en: "over" },
      value: 1000,
      suffix: { uk: "людей навчено", ru: "обученных специалистов", en: "people trained" },
      icon: "/portfolio/i2.svg",
    },
    {
      id: "trainings",
      prefix: { uk: "більше", ru: "более", en: "over" },
      value: 600,
      suffix: { uk: "годин тренінгів", ru: "часов тренингов", en: "training hours" },
      icon: "/portfolio/i3.svg",
    },
    {
      id: "scripts",
      prefix: { uk: "створено більше", ru: "создано более", en: "created over" },
      value: 400,
      suffix: { uk: "скриптів", ru: "скриптов", en: "scripts" },
      icon: "/portfolio/i4.svg",
    },
  ],
  pricingPlans: [
    {
      id: "standard",
      name: "Standard",
      isPopular: false,
      oldPrice: 300,
      price: 250,
      currency: "$",
      description: {
        uk: "Лінійний формат створення скрипта в MS Office (Word | Excel) або інших зручних інструментах",
        ru: "Линейный формат создания скрипта в MS Office (Word | Excel) или других удобных инструментах",
        en: "Linear sales script format built in MS Office (Word | Excel) or accessible team tools",
      },
      includedCount: 5,
      features: {
        uk: [
          "Заповнення брифа та технічного завдання",
          "Прослуховування й діагностика дзвінків/переписок менеджерів",
          "Створення професійного скрипта продажів",
          "Розширений блок роботи із запереченнями з варіантами відповідей",
          "Тестування скрипта на практиці",
          "Необмежене внесення правок у період тестування",
          "Рекомендації щодо впровадження та використання скрипта",
          "Вивантаження скрипта у ментальні карти (MindMap)",
          "Кастомний чек-лист оцінки якості дзвінків через ШІ",
          "Навчання команди роботі зі скриптом (відеоформат)",
          "Особисте тестування скрипта на практиці розробником",
          "Постпродажний супровід",
          "Впровадження ШІ мовної аналітики та транскрибації дзвінків для росту KPI",
        ],
        ru: [
          "Заполнение брифа и технического задания",
          "Прослушивание и диагностика звонков/переписок менеджеров",
          "Создание профессионального скрипта продаж",
          "Расширенный блок работы с возражениями и вариантами ответов",
          "Тестирование скрипта на практике",
          "Неограниченное внесение правок в период тестирования",
          "Рекомендации по внедрению и использованию скрипта",
          "Выгрузка скрипта в ментальные карты (MindMap)",
          "Кастомный чек-лист оценки качества звонков через ИИ",
          "Обучение команды работе со скриптом (видеоформат)",
          "Личное тестирование скрипта на практике разработчиком",
          "Постпродажное сопровождение",
          "Внедрение ИИ речевой аналитики и транскрибации звонков для роста KPI",
        ],
        en: [
          "Project brief and technical requirements",
          "Audit and diagnostics of managers' calls and chats",
          "Professional custom sales script development",
          "Extended objection-handling playbook with multiple answer paths",
          "Practical live testing of the script",
          "Unlimited revisions during the testing phase",
          "Implementation and usage guidelines",
          "Exporting the script into interactive MindMap format",
          "Custom AI call quality evaluation checklist",
          "Team onboarding and script training (video format)",
          "Hands-on live script testing by the lead scriptologist",
          "Post-launch support and optimization",
          "AI speech analytics & call transcription rollout to boost KPIs",
        ],
      },
    },
    {
      id: "premium",
      name: "Premium",
      isPopular: true,
      oldPrice: 380,
      price: 300,
      currency: "$",
      description: {
        uk: "Блочний інтерактивний формат створення скрипта в сервісах ментальних карт (MindMap)",
        ru: "Блочный интерактивный формат создания скрипта в сервисах ментальных карт (MindMap)",
        en: "Modular interactive sales script architecture built in MindMap services",
      },
      includedCount: 9,
      features: {
        uk: [
          "Заповнення брифа та технічного завдання",
          "Прослуховування й діагностика дзвінків/переписок менеджерів",
          "Створення професійного скрипта продажів",
          "Розширений блок роботи із запереченнями з варіантами відповідей",
          "Тестування скрипта на практиці",
          "Необмежене внесення правок у період тестування",
          "Рекомендації щодо впровадження та використання скрипта",
          "Вивантаження скрипта у ментальні карти (MindMap)",
          "Кастомний чек-лист оцінки якості дзвінків через ШІ",
          "Навчання команди роботі зі скриптом (відеоформат)",
          "Особисте тестування скрипта на практиці розробником",
          "Постпродажний супровід",
          "Впровадження ШІ мовної аналітики та транскрибації дзвінків для росту KPI",
        ],
        ru: [
          "Заполнение брифа и технического задания",
          "Прослушивание и диагностика звонков/переписок менеджеров",
          "Создание профессионального скрипта продаж",
          "Расширенный блок работы с возражениями и вариантами ответов",
          "Тестирование скрипта на практике",
          "Неограниченное внесение правок в период тестирования",
          "Рекомендации по внедрению и использованию скрипта",
          "Выгрузка скрипта в ментальные карты (MindMap)",
          "Кастомный чек-лист оценки качества звонков через ИИ",
          "Обучение команды работе со скриптом (видеоформат)",
          "Личное тестирование скрипта на практике разработчиком",
          "Постпродажное сопровождение",
          "Внедрение ИИ речевой аналитики и транскрибации звонков для роста KPI",
        ],
        en: [
          "Project brief and technical requirements",
          "Audit and diagnostics of managers' calls and chats",
          "Professional custom sales script development",
          "Extended objection-handling playbook with multiple answer paths",
          "Practical live testing of the script",
          "Unlimited revisions during the testing phase",
          "Implementation and usage guidelines",
          "Exporting the script into interactive MindMap format",
          "Custom AI call quality evaluation checklist",
          "Team onboarding and script training (video format)",
          "Hands-on live script testing by the lead scriptologist",
          "Post-launch support and optimization",
          "AI speech analytics & call transcription rollout to boost KPIs",
        ],
      },
    },
    {
      id: "vip",
      name: "VIP",
      isPopular: false,
      oldPrice: 550,
      price: 450,
      currency: "$",
      description: {
        uk: "Інтегрований формат на базі ШІ-платформи з інтеграцією в будь-яку CRM + 14 днів безкоштовного демо + бонус за річну підписку",
        ru: "Интегрированный формат на базе ИИ-платформы с интеграцией в любую CRM + 14 дней бесплатного демо + бонус за годовую подписку",
        en: "Integrated AI-platform sales script connected to any CRM + 14-day FREE demo + annual subscription bonus",
      },
      includedCount: 13,
      features: {
        uk: [
          "Заповнення брифа та технічного завдання",
          "Прослуховування й діагностика дзвінків/переписок менеджерів",
          "Створення професійного скрипта продажів",
          "Розширений блок роботи із запереченнями з варіантами відповідей",
          "Тестування скрипта на практиці",
          "Необмежене внесення правок у період тестування",
          "Рекомендації щодо впровадження та використання скрипта",
          "Вивантаження скрипта у ментальні карти (MindMap)",
          "Кастомний чек-лист оцінки якості дзвінків через ШІ",
          "Навчання команди роботі зі скриптом (відеоформат)",
          "Особисте тестування скрипта на практиці розробником",
          "Постпродажний супровід",
          "Впровадження ШІ мовної аналітики та транскрибації дзвінків для росту KPI",
        ],
        ru: [
          "Заполнение брифа и технического задания",
          "Прослушивание и диагностика звонков/переписок менеджеров",
          "Создание профессионального скрипта продаж",
          "Расширенный блок работы с возражениями и вариантами ответов",
          "Тестирование скрипта на практике",
          "Неограниченное внесение правок в период тестирования",
          "Рекомендации по внедрению и использованию скрипта",
          "Выгрузка скрипта в ментальные карты (MindMap)",
          "Кастомный чек-лист оценки качества звонков через ИИ",
          "Обучение команды работе со скриптом (видеоформат)",
          "Личное тестирование скрипта на практике разработчиком",
          "Постпродажное сопровождение",
          "Внедрение ИИ речевой аналитики и транскрибации звонков для роста KPI",
        ],
        en: [
          "Project brief and technical requirements",
          "Audit and diagnostics of managers' calls and chats",
          "Professional custom sales script development",
          "Extended objection-handling playbook with multiple answer paths",
          "Practical live testing of the script",
          "Unlimited revisions during the testing phase",
          "Implementation and usage guidelines",
          "Exporting the script into interactive MindMap format",
          "Custom AI call quality evaluation checklist",
          "Team onboarding and script training (video format)",
          "Hands-on live script testing by the lead scriptologist",
          "Post-launch support and optimization",
          "AI speech analytics & call transcription rollout to boost KPIs",
        ],
      },
    },
  ],
  servicePrices: {
    aiChatbotStandard: "600$",
    aiChatbotProfi: "800$",
    trainingConsultationHour: "60$",
    trainingOnline4h: "240$",
    trainingOffline4h: "300$",
    trainingOnline8h: "480$",
    trainingOffline8h: "600$",
    demoLinks: {
      aiChatbotDemo: "",
      trainingTopics: "",
      aiSmartScripts: "",
      aiTranscription: "",
      aiTrainer: "",
      aiDeepAnalysis: "",
    },
  },
};

export const FALLBACK_REVIEWS: HybridReview[] = [
  {
    id: "rev-sense-bank",
    format: "hybrid",
    authorName: "Sense Bank (Alfa-Bank)",
    company: "Sense Bank",
    serviceTag: "Скрипти продажів та аудит",
    rating: 5,
    resultBadge: {
      uk: "+24% конверсія дзвінків",
      ru: "+24% конверсия звонков",
      en: "+24% call conversion",
    },
    text: {
      uk: "Системна діагностика розмов і впровадження мовленнєвих модулів дозволили команді швидше проходити типові заперечення та підвищити стабільність виконання KPI.",
      ru: "Системная диагностика разговоров и внедрение речевых модулей помогли команде увереннее отрабатывать возражения и стабилизировать выполнение KPI.",
      en: "Systematic call diagnostics and tailored speech modules helped the team overcome objections consistently and hit monthly KPI targets.",
    },
    images: [
      {
        id: "img-sense-1",
        url: "/reviews/item5.jpg",
        alt: "Відгук Sense Bank (Alfa-Bank)",
        caption: { uk: "Sense Bank (Alfa-Bank)", ru: "Sense Bank (Alfa-Bank)", en: "Sense Bank (Alfa-Bank)" },
        isHidden: false,
      },
      {
        id: "img-sense-2",
        url: "/reviews/item7.jpg",
        alt: "Лист подяки Sense Bank",
        caption: { uk: "Лист подяки", ru: "Благодарственное письмо", en: "Letter of appreciation" },
        isHidden: false,
      },
    ],
    isVisible: true,
    showOnHome: true,
    status: "approved",
    createdAt: "2025-10-12T10:00:00.000Z",
  },
  {
    id: "rev-gsv",
    format: "gallery",
    authorName: "Компанія GSV",
    company: "GSV",
    serviceTag: "Smart-скрипти",
    rating: 5,
    images: [
      {
        id: "img-gsv-1",
        url: "/reviews/item1.webp",
        alt: "Відгук компанії GSV",
        caption: { uk: "Компанія GSV", ru: "Компания GSV", en: "GSV Company" },
        isHidden: false,
      },
    ],
    isVisible: true,
    showOnHome: true,
    status: "approved",
    createdAt: "2025-09-20T10:00:00.000Z",
  },
  {
    id: "rev-text-ai-client",
    format: "text",
    authorName: "Олександр К.",
    company: "B2B-дистрибуція",
    role: "Керівник відділу продажів",
    serviceTag: "ШІ Мовна аналітика + Скрипти",
    rating: 5,
    resultBadge: {
      uk: "Окупність за 3 тижні",
      ru: "Окупаемость за 3 недели",
      en: "ROI in 3 weeks",
    },
    text: {
      uk: "Після запуску AI-транскрибації дзвінків і оновлених скриптів ми вперше побачили реальну картину по кожному менеджеру. Час адаптації новачків скоротився вдвічі, а конверсія з ліда в оплату зросла на 19%.",
      ru: "После запуска ИИ-транскрибации звонков и обновлённых скриптов мы впервые увидели реальную картину по каждому менеджеру. Адаптация новичков ускорилась в 2 раза, а конверсия из лида в оплату выросла на 19%.",
      en: "After rolling out AI call transcription and revamped sales scripts, we finally gained full visibility across every rep. Onboarding time dropped in half and lead-to-close conversion grew by 19%.",
    },
    images: [],
    isVisible: true,
    showOnHome: true,
    status: "approved",
    createdAt: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "rev-ua-brains",
    format: "gallery",
    authorName: "UA-BRAINS (Sales Boot Camp)",
    company: "UA-BRAINS",
    serviceTag: "Тренінги та навчання",
    rating: 5,
    images: [
      {
        id: "img-uabrains-1",
        url: "/reviews/item2.jpg",
        alt: "Відгук UA-BRAINS Sales Boot Camp",
        caption: { uk: "UA-BRAINS (Sales Boot Camp)", ru: "UA-BRAINS (Sales Boot Camp)", en: "UA-BRAINS (Sales Boot Camp)" },
        isHidden: false,
      },
    ],
    isVisible: true,
    showOnHome: false,
    status: "approved",
    createdAt: "2025-08-14T10:00:00.000Z",
  },
  {
    id: "rev-green-trading",
    format: "gallery",
    authorName: "Грін Трейдинг Агро",
    company: "Green Trading Agro",
    serviceTag: "Відділ продажів під ключ",
    rating: 5,
    images: [
      {
        id: "img-gta-1",
        url: "/reviews/item3.webp",
        alt: "Відгук компанії Грін Трейдинг Агро",
        caption: { uk: "Компанія «Грін Трейдинг Агро»", ru: "Компания «Грин Трейдинг Агро»", en: "Green Trading Agro" },
        isHidden: false,
      },
    ],
    isVisible: true,
    showOnHome: false,
    status: "approved",
    createdAt: "2025-07-05T10:00:00.000Z",
  },
  {
    id: "rev-namana",
    format: "gallery",
    authorName: "Namana Bags",
    company: "Namana Bags",
    serviceTag: "Скрипти для месенджерів",
    rating: 5,
    images: [
      {
        id: "img-namana-1",
        url: "/reviews/item4.webp",
        alt: "Відгук бренду Namana Bags",
        caption: { uk: "Бренд Namana Bags", ru: "Бренд Namana Bags", en: "Namana Bags" },
        isHidden: false,
      },
    ],
    isVisible: true,
    showOnHome: false,
    status: "approved",
    createdAt: "2025-06-18T10:00:00.000Z",
  },
  {
    id: "rev-maksima",
    format: "gallery",
    authorName: "Максима Метал Сервіс",
    company: "Максима Метал Сервіс",
    serviceTag: "B2B скрипти",
    rating: 5,
    images: [
      {
        id: "img-maksima-1",
        url: "/reviews/item6.webp",
        alt: "Відгук Максима Метал Сервіс",
        caption: { uk: "Компанія «Максима Метал Сервіс»", ru: "Компания «Максима Метал Сервис»", en: "Maksima Metal Service" },
        isHidden: false,
      },
      {
        id: "img-maksima-2",
        url: "/reviews/item8.jpg",
        alt: "Додатковий відгук клієнта",
        caption: { uk: "Скріншот відгуку", ru: "Скриншот отзыва", en: "Client screenshot" },
        isHidden: false,
      },
    ],
    isVisible: true,
    showOnHome: false,
    status: "approved",
    createdAt: "2025-05-10T10:00:00.000Z",
  },
];

function makeBlock(text: string, style: "normal" | "h2" | "h3" = "normal", key = "b1") {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
  };
}

export function getFallbackBlogPosts(lang: Locale): BlogPostDetail[] {
  const posts: Record<Locale, BlogPostDetail[]> = {
    uk: [
      {
        id: "demo-ai-speech-analytics",
        slug: "ai-movna-analityka-dlia-viddilu-prodazhiv",
        title: "Чому скрипт продажів без ШІ мовної аналітики працює лише на половину",
        excerpt:
          "Як штучний інтелект аналізує 100% дзвінків менеджерів за чек-листом, знаходить точки зливу лідів і піднімає конверсію на 20–30%.",
        coverImage: "/whyweelem/7.jpg",
        coverAlt: "ШІ мовна аналітика відділу продажів",
        category: "ШІ та автоматизація",
        readingTimeMinutes: 5,
        publishedAt: "2026-09-12T09:00:00.000Z",
        updatedAt: "2026-10-02T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "problem", text: "Головна проблема класичного контролю дзвінків", level: 2 },
          { id: "how-ai-helps", text: "Що змінює ШІ-транскрибація та оцінка по KPI", level: 2 },
          { id: "results", text: "Вимірювані результати впровадження", level: 2 },
        ],
        body: [
          makeBlock(
            "Навіть ідеально написаний скрипт продажів втрачає ефективність вже через 2–3 тижні, якщо керівник прослуховує менше 5% розмов команди.",
            "normal",
            "p1"
          ),
          makeBlock("Головна проблема класичного контролю дзвінків", "h2", "problem"),
          makeBlock(
            "У середньому РОП витрачає до 12 годин на тиждень на вибірковий аудит. Решта 95% діалогів залишаються «сліпою зоною», де менеджери пропускають кваліфікацію, не закривають заперечення і не пропонують наступний крок.",
            "normal",
            "p2"
          ),
          makeBlock("Що змінює ШІ-транскрибація та оцінка по KPI", "h2", "how-ai-helps"),
          makeBlock(
            "Сучасна мовна аналітика автоматично розшифровує кожен дзвінок або чат, перевіряє його за вашим кастомним чек-листом і формує точкові рекомендації кожному менеджеру.",
            "normal",
            "p3"
          ),
          makeBlock("Вимірювані результати впровадження", "h2", "results"),
          makeBlock(
            "На практиці поєднання Smart-скриптів та AI-аналітики дає +20% до конверсії продажів, +15% до середнього чека та +30% до загального обороту вже в перші місяці роботи.",
            "normal",
            "p4"
          ),
        ],
      },
      {
        id: "demo-ai-chatbots-funnel",
        slug: "ai-chat-boty-ta-shi-agenty-u-prodazhah",
        title: "ШІ чат-боти та AI-агенти: як автоматизувати 80% рутинної комунікації",
        excerpt:
          "Чим інтелектуальний AI-бот з базою знань відрізняється від застарілих кнопкових ботів і як він закриває заявки 24/7 у Telegram, Instagram та Viber.",
        coverImage: "/whyweelem/6.jpg",
        coverAlt: "AI чат-бот для автоматизації продажів",
        category: "ШІ та автоматизація",
        readingTimeMinutes: 4,
        publishedAt: "2026-08-25T09:00:00.000Z",
        updatedAt: "2026-09-10T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "limits", text: "Чому кнопкові боти втрачають клієнтів", level: 2 },
          { id: "ecosystem", text: "Екосистема PROFI-бота з базою знань", level: 2 },
        ],
        body: [
          makeBlock(
            "Клієнти очікують відповідь у месенджері за 2–3 хвилини. Якщо менеджер відповідає через годину, шанс продажу падає в кілька разів.",
            "normal",
            "p1"
          ),
          makeBlock("Чому кнопкові боти втрачають клієнтів", "h2", "limits"),
          makeBlock(
            "Жорсткі сценарії ламаються на першому нестандартному питанні. AI-агент розуміє контекст, ставить уточнювальні запитання та веде діалог природною мовою.",
            "normal",
            "p2"
          ),
          makeBlock("Екосистема PROFI-бота з базою знань", "h2", "ecosystem"),
          makeBlock(
            "Бот використовує ваш каталог, прайс, FAQ та сценарії відпрацювання заперечень, передаючи в CRM вже кваліфікованого та прогрітого ліда.",
            "normal",
            "p3"
          ),
        ],
      },
      {
        id: "demo-lms-onboarding",
        slug: "systema-adaptatsii-ta-lms-dlia-viddilu-prodazhiv",
        title: "Система адаптації та корпоративна LMS: як виводити новачків на план у 2 рази швидше",
        excerpt:
          "Покроковий підхід до побудови бази знань, BPMN-регламентів і чек-листів, які знімають залежність бізнесу від окремих зіркових менеджерів.",
        coverImage: "/whyweelem/2.jpg",
        coverAlt: "Система адаптації та LMS",
        category: "Управління ОП",
        readingTimeMinutes: 6,
        publishedAt: "2026-07-18T09:00:00.000Z",
        updatedAt: "2026-08-01T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "chaos", text: "Ціна хаотичної адаптації нових менеджерів", level: 2 },
          { id: "structure", text: "З чого складається робоча база знань", level: 2 },
        ],
        body: [
          makeBlock(
            "Коли стандарти продажів зберігаються «у голові» власника чи старшого менеджера, кожен новий співробітник виходить на планові показники місяцями.",
            "normal",
            "p1"
          ),
          makeBlock("Ціна хаотичної адаптації нових менеджерів", "h2", "chaos"),
          makeBlock(
            "Ви втрачаєте бюджет на рекламу, час наставників і довіру клієнтів на перших дзвінках непідготовлених спеціалістів.",
            "normal",
            "p2"
          ),
          makeBlock("З чого складається робоча база знань", "h2", "structure"),
          makeBlock(
            "Чітка структура в LMS включає продукт, скрипти, BPMN-процеси, інструкції по CRM, короткі відеоуроки, тести та AI-тренажер для практики перед реальними дзвінками.",
            "normal",
            "p3"
          ),
        ],
      },
    ],
    ru: [
      {
        id: "demo-ai-speech-analytics",
        slug: "ai-movna-analityka-dlia-viddilu-prodazhiv",
        title: "Почему скрипт продаж без ИИ речевой аналитики работает только наполовину",
        excerpt:
          "Как искусственный интеллект анализирует 100% звонков менеджеров по чек-листу, находит точки слива лидов и поднимает конверсию на 20–30%.",
        coverImage: "/whyweelem/7.jpg",
        coverAlt: "ИИ речевая аналитика отдела продаж",
        category: "ИИ и автоматизация",
        readingTimeMinutes: 5,
        publishedAt: "2026-09-12T09:00:00.000Z",
        updatedAt: "2026-10-02T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "problem", text: "Главная проблема классического контроля звонков", level: 2 },
          { id: "how-ai-helps", text: "Что меняет ИИ-транскрибация и оценка по KPI", level: 2 },
          { id: "results", text: "Измеримые результаты внедрения", level: 2 },
        ],
        body: [
          makeBlock(
            "Даже идеально написанный скрипт продаж теряет эффективность через 2–3 недели, если руководитель успевает прослушать меньше 5% разговоров команды.",
            "normal",
            "p1"
          ),
          makeBlock("Главная проблема классического контроля звонков", "h2", "problem"),
          makeBlock(
            "В среднем РОП тратит до 12 часов в неделю на выборочный аудит. Остальные 95% диалогов остаются «слепой зоной», где менеджеры пропускают квалификацию и не отрабатывают возражения.",
            "normal",
            "p2"
          ),
          makeBlock("Что меняет ИИ-транскрибация и оценка по KPI", "h2", "how-ai-helps"),
          makeBlock(
            "Современная речевая аналитика автоматически расшифровывает каждый звонок и чат, оценивает его по кастомному чек-листу и формирует точечные рекомендации каждому менеджеру.",
            "normal",
            "p3"
          ),
          makeBlock("Измеримые результаты внедрения", "h2", "results"),
          makeBlock(
            "На практике связка Smart-скриптов и ИИ-аналитики даёт +20% к конверсии продаж, +15% к среднему чеку и +30% к обороту уже в первые месяцы работы.",
            "normal",
            "p4"
          ),
        ],
      },
      {
        id: "demo-ai-chatbots-funnel",
        slug: "ai-chat-boty-ta-shi-agenty-u-prodazhah",
        title: "ИИ чат-боты и AI-агенты: как автоматизировать 80% рутинной коммуникации",
        excerpt:
          "Чем интеллектуальный AI-бот с базой знаний отличается от устаревших кнопочных ботов и как он обрабатывает заявки 24/7 в Telegram, Instagram и Viber.",
        coverImage: "/whyweelem/6.jpg",
        coverAlt: "AI чат-бот для автоматизации продаж",
        category: "ИИ и автоматизация",
        readingTimeMinutes: 4,
        publishedAt: "2026-08-25T09:00:00.000Z",
        updatedAt: "2026-09-10T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "limits", text: "Почему кнопочные боты теряют клиентов", level: 2 },
          { id: "ecosystem", text: "Экосистема PROFI-бота с базой знаний", level: 2 },
        ],
        body: [
          makeBlock(
            "Клиенты ждут ответа в мессенджере за 2–3 минуты. Если менеджер отвечает через час, вероятность сделки падает в разы.",
            "normal",
            "p1"
          ),
          makeBlock("Почему кнопочные боты теряют клиентов", "h2", "limits"),
          makeBlock(
            "Жёсткие сценарии ломаются на первом нестандартном вопросе. AI-агент понимает контекст, задаёт уточняющие вопросы и ведёт диалог на живом языке.",
            "normal",
            "p2"
          ),
          makeBlock("Экосистема PROFI-бота с базой знаний", "h2", "ecosystem"),
          makeBlock(
            "Бот использует ваш каталог, цены, FAQ и сценарии обработки возражений, передавая в CRM уже квалифицированного и прогретого лида.",
            "normal",
            "p3"
          ),
        ],
      },
      {
        id: "demo-lms-onboarding",
        slug: "systema-adaptatsii-ta-lms-dlia-viddilu-prodazhiv",
        title: "Система адаптации и корпоративная LMS: как выводить новичков на план в 2 раза быстрее",
        excerpt:
          "Пошаговый подход к построению базы знаний, BPMN-регламентов и чек-листов, которые снимают зависимость бизнеса от отдельных звёздных менеджеров.",
        coverImage: "/whyweelem/2.jpg",
        coverAlt: "Система адаптации и LMS",
        category: "Управление ОП",
        readingTimeMinutes: 6,
        publishedAt: "2026-07-18T09:00:00.000Z",
        updatedAt: "2026-08-01T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "chaos", text: "Цена хаотичной адаптации новых менеджеров", level: 2 },
          { id: "structure", text: "Из чего состоит рабочая база знаний", level: 2 },
        ],
        body: [
          makeBlock(
            "Когда стандарты продаж хранятся «в голове» собственника или старшего менеджера, каждый новый сотрудник выходит на план месяцами.",
            "normal",
            "p1"
          ),
          makeBlock("Цена хаотичной адаптации новых менеджеров", "h2", "chaos"),
          makeBlock(
            "Вы теряете рекламный бюджет, время наставников и доверие клиентов на первых звонках неподготовленных специалистов.",
            "normal",
            "p2"
          ),
          makeBlock("Из чего состоит рабочая база знаний", "h2", "structure"),
          makeBlock(
            "Чёткая структура в LMS включает продукт, скрипты, BPMN-процессы, инструкции по CRM, короткие видеоуроки, тесты и ИИ-тренажёр для практики.",
            "normal",
            "p3"
          ),
        ],
      },
    ],
    en: [
      {
        id: "demo-ai-speech-analytics",
        slug: "ai-movna-analityka-dlia-viddilu-prodazhiv",
        title: "Why a Sales Script Without AI Speech Analytics Only Delivers Half the Results",
        excerpt:
          "How AI analyzes 100% of sales calls against your custom checklist, surfaces lead leaks, and lifts team conversion by 20–30%.",
        coverImage: "/whyweelem/7.jpg",
        coverAlt: "AI Speech Analytics for Sales Teams",
        category: "AI & Automation",
        readingTimeMinutes: 5,
        publishedAt: "2026-09-12T09:00:00.000Z",
        updatedAt: "2026-10-02T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "problem", text: "The Blind Spot of Manual Call QA", level: 2 },
          { id: "how-ai-helps", text: "What AI Transcription & KPI Scoring Changes", level: 2 },
          { id: "results", text: "Measurable Business Impact", level: 2 },
        ],
        body: [
          makeBlock(
            "Even a world-class sales script loses impact within weeks when managers review less than 5% of live conversations.",
            "normal",
            "p1"
          ),
          makeBlock("The Blind Spot of Manual Call QA", "h2", "problem"),
          makeBlock(
            "Sales leaders spend up to 12 hours per week on spot-checks, leaving 95% of calls unreviewed—where missed qualification and weak objection handling silently drain revenue.",
            "normal",
            "p2"
          ),
          makeBlock("What AI Transcription & KPI Scoring Changes", "h2", "how-ai-helps"),
          makeBlock(
            "AI speech analytics transcribes every call and chat, scores each step against your custom checklist, and delivers targeted coaching notes to every rep.",
            "normal",
            "p3"
          ),
          makeBlock("Measurable Business Impact", "h2", "results"),
          makeBlock(
            "Pairing Smart Scripts with AI analytics consistently delivers +20% conversion, +15% average deal size, and +30% revenue growth.",
            "normal",
            "p4"
          ),
        ],
      },
      {
        id: "demo-ai-chatbots-funnel",
        slug: "ai-chat-boty-ta-shi-agenty-u-prodazhah",
        title: "AI Chatbots & Agents: Automating 80% of Routine Customer Communication",
        excerpt:
          "How knowledge-backed neural AI agents outperform rigid button bots and qualify leads 24/7 across Telegram, Instagram, and Viber.",
        coverImage: "/whyweelem/6.jpg",
        coverAlt: "AI Chatbot Automation",
        category: "AI & Automation",
        readingTimeMinutes: 4,
        publishedAt: "2026-08-25T09:00:00.000Z",
        updatedAt: "2026-09-10T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "limits", text: "Why Rule-Based Button Bots Lose Leads", level: 2 },
          { id: "ecosystem", text: "Building a Knowledge-Driven PROFI Bot", level: 2 },
        ],
        body: [
          makeBlock(
            "Buyers expect messenger replies within minutes. Every hour of delay dramatically reduces closing probability.",
            "normal",
            "p1"
          ),
          makeBlock("Why Rule-Based Button Bots Lose Leads", "h2", "limits"),
          makeBlock(
            "Rigid flowcharts break on the first non-standard question. Neural AI agents understand intent, ask qualifying questions, and respond naturally.",
            "normal",
            "p2"
          ),
          makeBlock("Building a Knowledge-Driven PROFI Bot", "h2", "ecosystem"),
          makeBlock(
            "Connected to your catalog, pricing, FAQ, and objection library, the bot qualifies prospects and hands warm deals straight to your CRM.",
            "normal",
            "p3"
          ),
        ],
      },
      {
        id: "demo-lms-onboarding",
        slug: "systema-adaptatsii-ta-lms-dlia-viddilu-prodazhiv",
        title: "Onboarding Systems & Corporate LMS: Ramp New Sales Reps 2X Faster",
        excerpt:
          "A structured blueprint for building a knowledge base, BPMN playbooks, and checklists so your revenue stops depending on individual stars.",
        coverImage: "/whyweelem/2.jpg",
        coverAlt: "Corporate LMS and Onboarding",
        category: "Sales Management",
        readingTimeMinutes: 6,
        publishedAt: "2026-07-18T09:00:00.000Z",
        updatedAt: "2026-08-01T09:00:00.000Z",
        availableLocales: ["uk", "ru", "en"],
        headings: [
          { id: "chaos", text: "The Hidden Cost of Chaotic Onboarding", level: 2 },
          { id: "structure", text: "Core Building Blocks of a Scalable LMS", level: 2 },
        ],
        body: [
          makeBlock(
            "When sales standards live only inside the founder's head, every new hire takes months to reach quota.",
            "normal",
            "p1"
          ),
          makeBlock("The Hidden Cost of Chaotic Onboarding", "h2", "chaos"),
          makeBlock(
            "Unstructured ramp-up burns ad spend, drains senior managers' time, and damages brand trust on early calls.",
            "normal",
            "p2"
          ),
          makeBlock("Core Building Blocks of a Scalable LMS", "h2", "structure"),
          makeBlock(
            "A structured corporate LMS combines scripts, BPMN workflows, CRM guides, bite-sized videos, checklists, and AI role-play drills.",
            "normal",
            "p3"
          ),
        ],
      },
    ],
  };

  return posts[lang];
}

export function getFallbackLegal(type: "privacy" | "terms", lang: Locale): LegalDocumentData {
  if (type === "privacy") {
    const map: Record<Locale, LegalDocumentData> = {
      uk: {
        title: "Політика конфіденційності",
        subtitle:
          "Ми цінуємо конфіденційність вашої інформації. У цьому документі описано, які дані ми отримуємо під час користування сайтом Smart Scriptolog та як ми їх захищаємо.",
        updatedAt: "2026-11-30",
        sections: [
          {
            heading: "1. Які дані ми збираємо",
            paragraphs: [
              "Коли ви заповнюєте форму консультації, замовлення послуги або відгуку, ми отримуємо лише ті дані, які ви добровільно надаєте: ім'я, номер телефону, назву компанії, коментар або оцінку.",
              "Для покращення роботи сайту також можуть збиратися знеособлені аналітичні дані (тип пристрою, сторінки перегляду) через Google Analytics 4 без передачі персональних даних.",
            ],
          },
          {
            heading: "2. Мета обробки даних",
            paragraphs: [
              "Дані використовуються виключно для зв'язку з вами щодо консультації, підготовки комерційної пропозиції, виконання договірних зобов'язань та публікації схвалених вами відгуків.",
            ],
          },
          {
            heading: "3. Захист та передача третім сторонам",
            paragraphs: [
              "Ми не продаємо та не передаємо ваші контактні дані третім особам, окрім технічних сервісів доставки заявок та хостингу, необхідних для обробки звернення.",
            ],
          },
          {
            heading: "4. Контакти з питань конфіденційності",
            paragraphs: [
              "Ви можете в будь-який момент запросити оновлення або видалення ваших даних, написавши на smartscriptolog@gmail.com.",
            ],
          },
        ],
      },
      ru: {
        title: "Политика конфиденциальности",
        subtitle:
          "Мы ценим конфиденциальность вашей информации. В этом документе описано, какие данные мы получаем при использовании сайта Smart Scriptolog и как мы их защищаем.",
        updatedAt: "2026-11-30",
        sections: [
          {
            heading: "1. Какие данные мы собираем",
            paragraphs: [
              "Когда вы заполняете форму консультации, заказа услуги или отзыва, мы получаем только те данные, которые вы добровольно указываете: имя, телефон, компанию, комментарий.",
              "Для улучшения работы сайта собирается обезличенная аналитика (Google Analytics 4) без передачи персональных данных.",
            ],
          },
          {
            heading: "2. Цель обработки данных",
            paragraphs: [
              "Данные используются исключительно для связи с вами по заявке, подготовки предложения, оказания услуг и публикации одобренных отзывов.",
            ],
          },
          {
            heading: "3. Защита и передача третьим лицам",
            paragraphs: [
              "Мы не продаём и не передаём ваши контакты третьим лицам, за исключением технических сервисов, обеспечивающих обработку вашего обращения.",
            ],
          },
          {
            heading: "4. Контакты",
            paragraphs: [
              "Для обновления или удаления персональных данных напишите на smartscriptolog@gmail.com.",
            ],
          },
        ],
      },
      en: {
        title: "Privacy Policy",
        subtitle:
          "We value your privacy. This document explains what data we collect when you use Smart Scriptolog and how we protect it.",
        updatedAt: "2026-11-30",
        sections: [
          {
            heading: "1. Data We Collect",
            paragraphs: [
              "When you submit a consultation, service request, or review form, we collect only the details you voluntarily provide (name, phone, company, message).",
              "We also collect anonymized usage metrics via Google Analytics 4 without passing personally identifiable information.",
            ],
          },
          {
            heading: "2. How We Use Data",
            paragraphs: [
              "Your details are used solely to respond to inquiries, deliver consulting services, and publish approved testimonials.",
            ],
          },
          {
            heading: "3. Data Protection",
            paragraphs: [
              "We never sell your personal information or share it with unauthorized third parties.",
            ],
          },
          {
            heading: "4. Contact",
            paragraphs: [
              "To request data updates or deletion at any time, email smartscriptolog@gmail.com.",
            ],
          },
        ],
      },
    };
    return map[lang];
  }

  const termsMap: Record<Locale, LegalDocumentData> = {
    uk: {
      title: "Договір публічної оферти",
      subtitle: "Публічна оферта на надання інформаційно-консультаційних послуг Smart Scriptolog",
      updatedAt: "2026-11-30",
      sections: [
        {
          heading: "1. Загальні положення",
          paragraphs: [
            "Цей документ є офіційною публічною пропозицією (Офертою) на укладення договору про надання інформаційно-консультаційних послуг із розробки скриптів продажів, впровадження ШІ-рішень, навчання персоналу та систематизації відділів продажів.",
          ],
        },
        {
          heading: "2. Предмет договору та порядок надання послуг",
          paragraphs: [
            "Обсяг робіт, строки реалізації, тарифний пакет та фінальна вартість узгоджуються індивідуально після проведення первинного аудиту та заповнення брифа.",
          ],
        },
        {
          heading: "3. Права та обов'язки сторін",
          paragraphs: [
            "Виконавець зобов'язується надати послуги якісно та в узгоджені строки, а Замовник — надати достовірні вхідні матеріали та вчасно здійснити оплату згідно з обраним пакетом.",
          ],
        },
        {
          heading: "4. Контакти Виконавця",
          paragraphs: [
            "Smart Scriptolog (Роман Слєпинцев) · Email: smartscriptolog@gmail.com · Тел.: +38 (096) 280 96 56",
          ],
        },
      ],
    },
    ru: {
      title: "Договор публичной оферты",
      subtitle: "Публичная оферта на оказание информационно-консультационных услуг Smart Scriptolog",
      updatedAt: "2026-11-30",
      sections: [
        {
          heading: "1. Общие положения",
          paragraphs: [
            "Настоящий документ является официальным публичным предложением (Офертой) на оказание информационно-консультационных услуг по разработке скриптов продаж, внедрению ИИ-сервисов, обучению и систематизации отделов продаж.",
          ],
        },
        {
          heading: "2. Предмет договора",
          paragraphs: [
            "Объём работ, сроки и стоимость согласовываются индивидуально после проведения первичного аудита и заполнения брифа.",
          ],
        },
        {
          heading: "3. Права и обязанности сторон",
          paragraphs: [
            "Исполнитель обязуется оказать услуги качественно и в срок, а Заказчик — предоставить исходные данные и оплатить выбранный тариф.",
          ],
        },
        {
          heading: "4. Контакты Исполнителя",
          paragraphs: [
            "Smart Scriptolog (Роман Слепынцев) · Email: smartscriptolog@gmail.com · Тел.: +38 (096) 280 96 56",
          ],
        },
      ],
    },
    en: {
      title: "Terms of Service (Public Offer)",
      subtitle: "Public offer agreement for consulting and sales systematization services by Smart Scriptolog",
      updatedAt: "2026-11-30",
      sections: [
        {
          heading: "1. General Provisions",
          paragraphs: [
            "This document constitutes a public offer for providing consulting services in sales script creation, AI automation, staff training, and sales department systematization.",
          ],
        },
        {
          heading: "2. Scope & Delivery",
          paragraphs: [
            "Exact deliverables, timelines, and pricing are agreed individually after the initial diagnostic audit and brief.",
          ],
        },
        {
          heading: "3. Contact Details",
          paragraphs: [
            "Smart Scriptolog (Roman Slepintsev) · Email: smartscriptolog@gmail.com · Phone: +38 (096) 280 96 56",
          ],
        },
      ],
    },
  };

  return termsMap[lang];
}
