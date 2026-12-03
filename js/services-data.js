/** Каталог веб-сервисов (демо: abudkina.github.io) */
window.SERVICES = [
  {
    group: "backend",
    groupTitle: "Флагманы · Backend и AI",
    accent: "#22d3a6",
    items: [
      {
        title: "ERU Support — мультиагентная поддержка",
        slug: "eru-support",
        url: "",
        image: "",
        cta: { label: "Запросить доступ и сценарии", href: "https://t.me/glash23" },
        concept:
          "Пятиуровневая система техподдержки для портала объявлений: бот первой линии отвечает по базе знаний, сам классифицирует обращение и заводит тикет, отдельные агенты следят за массовыми инцидентами, группируют похожие тикеты и пишут руководителю отчёт о качестве поддержки и слабых местах продукта.",
        features: [
          "RAG по базе знаний с порогом релевантности и честной эскалацией на человека",
          "Тикет создаётся автоматически: категория, приоритет, тема, переписка",
          "Детектор всплесков: 5 похожих обращений за час → инцидент и единый ответ",
          "Ассистент оператора: группы похожих тикетов, шаблоны и черновики ответов",
          "Отчёт AI-менеджера: динамика категорий, повторяющиеся темы, слабые места",
        ],
        stack: [
          "Python 3.11 · FastAPI",
          "SQLAlchemy 2.0 async · asyncpg",
          "PostgreSQL 16 + pgvector · Alembic",
          "Anthropic Claude · embeddings",
          "JWT + TOTP 2FA · RBAC",
          "Telegram · WhatsApp · Max · SMTP",
          "Docker Compose · pytest",
          "React 19 · Vite (админка)",
        ],
        money:
          "Внедрение под клиента: лицензия на инсталляцию, настройка базы знаний и порогов качества, обучение операторов, поддержка. Демо и код — по запросу.",
        feature:
          "Пять уровней агентов в одном сервисе: бот, ассистент оператора, AI-менеджер отчётов, детектор инцидентов и контролёр качества — с деградацией до шаблонных ответов, если LLM недоступен.",
      },
      {
        title: "Telegram Registration Funnel",
        slug: "telegram-funnel",
        url: "",
        image: "",
        cta: { label: "Код на GitHub ↗", href: "https://github.com/abudkina/TelegramApp" },
        concept:
          "Мини-воронка регистраций в Telegram: бот собирает контакт, отправляет серию сообщений по таймингу и отдаёт владельцу дашборд с конверсией и дневной динамикой в Mini App.",
        features: [
          "Кнопка «Поделиться номером» вместо ручного ввода",
          "Follow-up-цепочка из YAML: тексты и задержки без правки кода",
          "Дашборд: конверсия, последние пользователи, динамика по дням",
          "Антифрод: принимается только собственный контакт отправителя",
        ],
        stack: ["Python · aiogram 3", "FastAPI · uvicorn", "SQLite", "PyYAML", "Mini App · HTML/JS", "SOCKS-прокси"],
        money:
          "Внутренний инструмент под задачи маркетинга: настройка воронки и текстов под клиента, запуск бота, Mini App на домене заказчика.",
        feature:
          "Маркетолог меняет сценарий воронки в YAML, не трогая код: тексты, задержки и кнопки описаны конфигом, а события пишутся в отдельную таблицу — метрики считаются из реальных действий.",
      },
    ],
  },

  {
    group: "ai",
    groupTitle: "AI-продукты и каталоги",
    accent: "#815cff",
    items: [
      {
        title: "AstroNumer Love",
        slug: "astronumer-love",
        url: "https://astronumer-love.ru",
        linkLabel: "astronumer-love.ru ↗",
        image: "images/services/astronumer-love.png",
        concept:
          "Онлайн ИИ-астролог совместимости пары (не дейтинг). Ввод: имена, даты/время/города рождения. Один расчёт — одна из 23 эзотерических систем. На выходе: балл + структурированный AI-отчёт (динамика, карма, прогноз, языки любви и т.д.). Без регистрации.",
        features: [
          "23 синастрические системы на выбор",
          "Балл совместимости + AI-отчёт",
          "Динамика, карма, прогноз, языки любви",
          "Без регистрации — one-shot расчёт",
          "Оплата полного отчёта через YooKassa",
        ],
        stack: [
          "FastAPI",
          "HTML/JS/CSS",
          "MySQL",
          "AI",
          "YooKassa",
          "Yandex SMTP",
          "Beget · Метрика",
        ],
        money:
          "Freemium one-shot: бесплатно расчёт + AI-превью; полный отчёт ~199 ₽ (промо с 799) через YooKassa. Подписок нет. Доступ привязан к паре + системе.",
        feature:
          "23 реальные синастрические движки (Веданга, HD, Ба Цзы, Цзы Вэй, Матрица судьбы, нумерологии и др.) + глубокая AI-интерпретация в одном потоке без регистрации.",
      },
      {
        title: "AI-агент MyNutri",
        slug: "my-nutri-ai",
        url: "https://abudkina.github.io/my-nutri-ai/assistant/",
        linkLabel: "my-nutri-ai ↗",
        image: "images/services/my-nutri-ai.png",
        concept:
          "Онлайн ИИ-нутрициолог для персональных планов питания (не кабинет врача). Ввод: цель, пол, возраст, вес, аллергии/ограничения. Один диалог — подбор тарифа и путь к оплате/созвону. На выходе: рекомендация PRO/Базовый/индивидуальный + кнопки Payment / Booking. Без регистрации.",
        features: [
          "3 тарифа на выбор (Базовый / PRO / с куратором)",
          "Интейк в чате + AI-рекомендация",
          "FAQ на доказательной базе",
          "Без регистрации — one-shot воронка до оплаты",
          "Оплата sandbox / запись на бесплатный 15‑мин созвон",
        ],
        stack: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Ollama (локальный LLM)",
          "Rules-engine",
          "GitHub Pages",
          "localStorage (демо)",
        ],
        money:
          "Freemium one-shot: бесплатный интейк + подбор тарифа; Базовый от 99 ₽, PRO 299 ₽/мес, индивидуальный — цена на бесплатном созвоне. На демо — sandbox-оплата; на Pages агент в браузере без облака.",
        feature:
          "Локальный AI-агент (Ollama / rules-engine) ведёт от цели до PRO 299 ₽ или консультации: бриф → интейк → тариф → кнопки оплаты и слотов, без жёстких диет и осуждения.",
      },
      {
        title: "Всё Прост",
        slug: "VseProstPublic",
        url: "https://abudkina.github.io/VseProstPublic/",
        linkLabel: "VseProstPublic ↗",
        image: "images/services/vse-prost.png",
        concept:
          "Платформа «Всё Прост» — каталог бытовых проблем и готовых решений (не форум). Ввод: категория / тема / хештег или поиск. Одна проблема — несколько конкретных решений (товар, лайфхак, средство). На выходе: карточка с описанием, рейтингами (цена, эффективность, сложность), комментариями и подтверждениями. Просмотр без регистрации; корзина, избранное и рейтинг — по аккаунту.",
        features: [
          "Проблема → решения (дом, красота, здоровье, ребёнок…)",
          "Рейтинги: цена / эффективность / сложность",
          "Корзина, избранное, комментарии, уведомления",
          "Админка: категории, темы, хештеги, модерация",
          "Каталог + UGC (добавление проблем и решений)",
        ],
        stack: [
          "HTML/JS/CSS",
          "Webpack",
          "REST API · JWT",
          "Яндекс.Метрика",
          "SMTP (сброс пароля)",
        ],
        money:
          "Freemium-каталог: бесплатный просмотр проблем и решений; платные решения через корзину и баланс аккаунта. Подписок нет. Доступ к покупке привязан к пользователю.",
        feature:
          "Не «советы в ленте», а связка «проблема → конкретное решение» с рейтингами и покупкой в одном потоке.",
      },
    ],
  },
  {
    group: "b2b",
    groupTitle: "B2B и Micro-SaaS",
    accent: "#377dff",
    items: [
      {
        title: "SaaS Revenue & Equity Simulator",
        slug: "saas-revenue-equity-simulator",
        image: "images/services/saas-revenue-equity-simulator.png",
        concept:
          "Комбайн для фаундеров: симулятор роста MRR (цена, конверсия, отток) и калькулятор долей с вестингом по методу Франка Деммлера. Убирает боль «сколько отдавать кофаундеру?».",
        features: [
          "Ползунки: цена, посетители, конверсия, отток",
          "График прогноза на 12–24 месяца",
          "Equity Split: идея, код, деньги, нетворкинг",
          "Визуализация размывания доли по раундам",
          "Шеринг всех параметров через URL",
        ],
        stack: ["React / JS", "Recharts", "URLSearchParams"],
        money: "Лид-магнит для венчурных студий; встраиваемый виджет для акселераторов.",
        feature: "При росте оттока график «тает»; цвета с бычьего зелёного на медвежий красный.",
      },
      {
        title: "3D Product Configurator",
        slug: "interactive-3d-product-configurator",
        image: "images/services/3d-configurator.png",
        concept:
          "Витрина товара с вращением и кастомизацией в реальном времени. Показывает работу с 3D на вебе — e-commerce поднимает конверсию такими конфигураторами.",
        features: [
          "Загрузка glTF-модели",
          "OrbitControls: вращение, зум, панорама",
          "Смена материалов MeshStandardMaterial",
          "Палитры Pantone / RAL",
          "Скриншот в высоком разрешении",
        ],
        stack: ["Three.js / R3F", "Vite", "glTF"],
        money: "Заказы от магазинов на конфигураторы под их каталог.",
        feature: "Палитра-пипетка вместо скучного color input; анимация «распаковки» модели.",
      },
      {
        title: "Size & Fit Finder",
        slug: "interactive-size-fit-finder",
        image: "images/services/size-fit-finder.png",
        concept:
          "Пошаговый квиз подбора размера одежды: рост, вес, посадка → идеальный размер по таблице. Снижает возвраты в e-commerce.",
        features: [
          "State machine для шагов визарда",
          "Анимированная смена вопросов",
          "Таблица размеров S–XL в JSON",
          "Результат с уверенностью (например 95%)",
          "Прогресс-бар сверху",
        ],
        stack: ["React Reducer", "Framer Motion"],
        money: "Кастом под Shopify / WooCommerce вместо тупых плагинов.",
        feature: "Слайдер с силуэтами комплекции вместо сухого ввода цифр.",
      },
      {
        title: "B2B ROI & Pricing Calculator",
        slug: "b2b-roi-pricing-calculator",
        image: "images/services/b2b-roi-pricing-calculator.png",
        concept:
          "Калькулятор для B2B-лендингов: «сколько сэкономите, внедрив наш сервис?». Сложная математика, PDF-отчёт для босса.",
        features: [
          "Динамические формы с ветвлением",
          "Расчёты на Math.js",
          "PDF с логотипом (html2canvas + jsPDF)",
          "Отправка на email через Formspree",
        ],
        stack: ["Math.js", "html2pdf", "Formspree"],
        money: "Кастомные калькуляторы для B2B (цена за лида).",
        feature: "Крупная цифра экономии по центру с анимацией счётчика, как касса.",
      },
      {
        title: "NeonPitch — Pitch Deck Builder",
        slug: "interactive-pitch-deck-builder",
        image: "images/services/interactive-pitch-deck-builder.png",
        concept:
          "Браузерный конструктор интерактивных питч-деков вместо статичных PDF. Стартап собирает слайды с живыми калькуляторами, анимациями, видео и режимом презентатора; инвестор крутит цифры прямо в презентации. Всё локально, без бэкенда.",
        features: [
          "Слайды с FullPage.js / Reveal.js",
          "Живые калькуляторы и графики (Chart.js)",
          "Анимации GSAP, встроенное видео",
          "Режим презентатора",
          "IndexedDB, Web Workers, OffscreenCanvas",
        ],
        stack: [
          "Vite · TypeScript",
          "FullPage.js · Reveal.js",
          "GSAP · Chart.js",
          "IndexedDB (idb)",
          "Web Workers · OffscreenCanvas",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "Премиум-конструктор для стартапов + услуга «дизайн и вёрстка питч-дека под ключ»; freemium для укорочения цикла сделки.",
        feature:
          "Интерактивные калькуляторы (юнит-экономика, runway, TAM/SAM/SOM, прогноз выручки) с пересчётом графиков в Web Worker прямо на слайде — цифры проверяемые, а не картинка.",
      },
      {
        title: "Floor Plan & Desk Booking",
        slug: "dynamic-floor-plan-desk-booking",
        image: "images/services/dynamic-floor-plan-desk-booking.png",
        concept:
          "Интерактивная SVG-карта офиса для бронирования столов на день. Без бэкенда и API — данные в LocalStorage. Ценность: быстрый запуск для гибридных офисов и коворкингов — карта, фильтры, «мои брони», тепловая аналитика загрузки.",
        features: [
          "SVG-план офиса",
          "Бронь на день: имя, время",
          "Фильтры зон и «мои брони»",
          "Тепловая карта загрузки",
          "Скрытый админ-сброс",
        ],
        stack: [
          "React 18 · Vite",
          "SVG",
          "LocalStorage",
          "Web Workers",
          "OffscreenCanvas",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "MIT, явной модели в коде нет. Логичный путь: white-label / коробочное встраивание для коворкингов и офисов (кастом карты, брендинг, доработки под клиента).",
        feature:
          "8-bit пиксельный UX: цвет столов (свободно/занято), при наведении на занятый — пиксельный аватар и цитата «Я работаю!», плюс тепловая карта загрузки и скрытый админ-сброс — всё без сервера.",
      },
      {
        title: "Invoice & Proposal Studio",
        slug: "Invoice-Proposal-Instant-Studio",
        image: "images/services/invoice-proposal-instant-studio.png",
        concept:
          "Студия мгновенных счетов и КП для фрилансеров: ввёл данные → получил PDF. Без регистрации, данные только в браузере (IndexedDB / LocalStorage). Список счетов, редактор, база клиентов, логотип, автонумерация, превью, штампы «ОПЛАЧЕНО» / «ЧЕРНОВИК».",
        features: [
          "Список счетов и редактор",
          "База клиентов",
          "Логотип drag-and-drop",
          "Автонумерация и превью PDF",
          "Штампы «ОПЛАЧЕНО» / «ЧЕРНОВИК»",
        ],
        stack: [
          "Vite · TypeScript",
          "html2canvas · jsPDF",
          "IndexedDB · LocalStorage",
          "Drag-and-Drop API",
          "Web Worker · OffscreenCanvas",
          "Vitest · Playwright",
        ],
        money:
          "Freemium: «Классика» и «Минимализм» бесплатно; «Полночь» и «Аврора» — $5. Сейчас демо-разблокировка без реальной оплаты.",
        feature:
          "Мгновенный красивый PDF счёта/КП в браузере без аккаунта и сервера — данные не уходят на сторону.",
      },
      {
        title: "Email Signature Creator",
        slug: "email-signature-creator",
        image: "images/services/email-signature-creator.png",
        concept:
          "Генератор корпоративных HTML-подписей для отделов продаж: фото, логотип, соцсети, баннер, бренд-цвета. Без сервера, данные в браузере. Готовый код сразу в Outlook, Gmail и Apple Mail.",
        features: [
          "ФИО, должность, телефон",
          "Фото, логотип, соцсети, баннер",
          "Бренд-цвета и шрифт",
          "Живой предпросмотр",
          "Копировать HTML / скачать файл",
        ],
        stack: [
          "Vite · TypeScript",
          "HTML/CSS (таблицы + инлайн)",
          "FileReader · Clipboard API",
          "Web Worker · OffscreenCanvas",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "B2B: единый корпоративный шаблон для всей компании (бренд, логотип, баннер, шрифт) вместо разовой самообслуживающейся утилиты.",
        feature:
          "Перетаскивание живого превью подписи прямо в зону почтового клиента + копирование HTML / скачивание файла.",
      },
      {
        title: "Should I Freelance?",
        slug: "should-i-freelance-tool",
        image: "images/services/should-i-freelance-tool.png",
        concept:
          "Калькулятор «сколько брать в час?»: чистая зарплата, налоги по стране, отпуск, больничные, накладные → минимальная ставка без минуса.",
        features: [
          "Слайдеры с мгновенным пересчётом",
          "Пресеты налогов: US, EU, РФ, СНГ",
          "Неоплачиваемое время: поиск клиентов, админ",
          "Сравнение со средней по рынку",
          "График безубыточности + шеринг URL",
        ],
        stack: ["Math.js", "Chart.js", "URLSearchParams"],
        money: "Лид-магнит для курсов фриланса; партнёрки на биллинг/CRM.",
        feature: "Ставка как спидометр: красный ниже рынка, зелёный выше.",
      },
      {
        title: "Promo Video Script Timeline",
        slug: "promo-video-script-timeline",
        image: "images/services/promo-video-script-timeline.png",
        concept:
          "Конструктор сценариев роликов: Hook → Story → Offer → CTA. Тайминги, тексты и заметки для монтажёра.",
        features: [
          "Горизонтальный таймлайн с дорожками",
          "Drag-and-drop шаблонов сцен",
          "Счётчик хронометража",
          "Заметки «что на экране»",
          "Экспорт Markdown / PDF / бриф",
        ],
        stack: ["Timeline UI", "Drag-and-Drop", "html2pdf", "LocalStorage"],
        money: "Премиум-шаблоны структур; встраивание в CRM продакшенов.",
        feature: "Режим «кинохлопушка»; цвета: Hook красный, Story синий, Offer зелёный, CTA золотой.",
      },
    ],
  },
  {
    group: "devtools",
    groupTitle: "DevTools и данные",
    accent: "#47dcc5",
    items: [
      {
        title: "Размытие номеров",
        slug: "avto-wheat",
        url: "https://avto-wheat.vercel.app/",
        linkLabel: "avto-wheat ↗",
        image: "images/services/license-plate-blur.png",
        concept:
          "Онлайн-инструмент для автоматического размытия номерных знаков на фото (не облачный модератор). Ввод: фото или пакет снимков. Один проход — детекция номеров и маскировка на устройстве. На выходе: обработанные кадры с пикселизацией номеров + превью боксов. Без регистрации и без отправки фото на сервер.",
        features: [
          "Детекция и маскировка номеров в браузере",
          "Real-time после загрузки + пакетная очередь",
          "При сомнении — скорее размыть лишнее",
          "Без аккаунта — drop → blur → скачать",
          "Данные остаются на устройстве",
        ],
        stack: [
          "Vite · React · TypeScript",
          "ML in browser",
          "Web Worker",
          "IndexedDB",
          "Vercel",
        ],
        money:
          "Self-hosted MVP: 0 ₽ / фото на клиенте. Опциональный облачный fallback для сложных кадров — копейки на кадр. White-label / интеграция в backend платформы по запросу.",
        feature:
          "Локальный пайплайн на клиенте: номера ловятся и маскируются так, чтобы глифы не читались — без облака, без pay-per-image и без утечки личных фото третьей стороне.",
      },
      {
        title: "CSV Visual Explorer (No-Code BI)",
        slug: "csv-visual-explorer",
        image: "images/services/csv-visual-explorer.png",
        concept:
          "No-code BI в браузере: загрузил CSV → сразу статистика, корреляции и графики. Без сервера и аккаунтов, данные не уходят в сеть.",
        features: [
          "Drag-and-drop CSV",
          "Статистика: среднее, медиана, мин/макс",
          "Тепловая карта корреляций Пирсона",
          "Линия / столбцы / scatter",
          "Обработка в Web Worker",
        ],
        stack: [
          "Vite · TypeScript",
          "PapaParse",
          "Chart.js",
          "Canvas · OffscreenCanvas",
          "Web Worker",
          "Vitest · Playwright",
        ],
        money:
          "Демо SaaS: Free (до 1 МБ, 0 ₽) / Pro (до 100 МБ, 990 ₽/мес). Оплата не подключена — только переключатель лимита в браузере.",
        feature:
          "Всё локально + анимированная диаграмма рассеяния («разлетающиеся точки») и тепловая карта корреляций Пирсона.",
      },
      {
        title: "Regex Constructor 2.0",
        slug: "regex-constructor-2.0-node-graph",
        image: "images/services/regex-constructor.png",
        concept:
          "Регулярки как blueprint: блоки «цифра», «буква», «повтор», соединения линиями → готовый RegExp и песочница.",
        features: [
          "Холст узлов (React Flow)",
          "Контекстное меню блоков",
          "Соединения со стрелками",
          "Подсветка совпадений в тесте",
          "Код для JS / Python / PHP",
        ],
        stack: ["React Flow", "CodeMirror", "TypeScript"],
        money: "Pro-инструмент для разработчиков (как Regex101 Pro).",
        feature: "Блоки-пазлы с неоновой обводкой; звук щелчка при соединении.",
      },
      {
        title: "CSS Grid Architect",
        slug: "CSS-Grid-Architect",
        image: "images/services/css-grid-architect.png",
        concept:
          "Визуальный редактор CSS Grid: таскаешь ячейки, двигаешь разделители, настраиваешь gap/padding — и сразу получаешь готовый HTML/CSS (grid-template-areas). Без бэкенда, всё в браузере. Ускоряет вёрстку сеток и убирает ручной подбор fr/areas.",
        features: [
          "Строки / колонки, объединение ячеек",
          "Разделители, gap, padding, max-width",
          "Живая генерация HTML/CSS",
          "Экспорт в чистый CSS / Bootstrap / Tailwind",
          "Режим «Синяя линия»",
        ],
        stack: [
          "React 19 · TypeScript · Vite",
          "CSS Grid · ResizeObserver",
          "Web Worker",
          "LocalStorage",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "Пока задел: основа под плагин Figma или платный генератор для верстальщиков (экспорт JSON/PNG, шаринг по ссылке, пресеты Bootstrap/Tailwind). Сейчас MIT, бесплатно.",
        feature:
          "Режим «Синяя линия» — сетка как архитектурный чертёж + живая генерация кода в чистый CSS / Bootstrap / Tailwind из одного визуального холста.",
      },
      {
        title: "Meta Tag Inspector Pro",
        slug: "meta-tag-inspector-pro",
        image: "images/services/meta-tag-inspector-pro.png",
        concept:
          "Ввёл URL — увидел, как ссылка выглядит в Google, X, Slack, Telegram. Проверка OG и Twitter Cards.",
        features: [
          "Парсинг мета через CORS-proxy",
          "Превью сниппетов",
          "Подсветка ошибок title/description",
          "Генератор недостающих тегов",
        ],
        stack: ["fetch", "DOMParser", "CSS-превью"],
        money: "SEO-аудиты и трафик на сайт.",
        feature: "Карточка «мутирует» при смене вкладки превью.",
      },
      {
        title: "PDF Layout Inspector",
        slug: "pdf-layout-inspector",
        image: "images/services/pdf-layout-inspector.png",
        concept:
          "Бесплатный браузерный инструмент для верстальщиков и дизайнеров: загрузил PDF — сразу видишь текстовые блоки и изображения в цветных рамках. Быстрая проверка ровности текста и «улетевшей» вёрстки без сервера и API-ключей; файлы остаются только в браузере.",
        features: [
          "Цветные рамки текста и изображений",
          "Лупа с метриками шрифта",
          "Линейка px / pt / мм",
          "Мульти-файл: наложение PDF и картинки",
          "Экспорт карты блоков в PNG",
        ],
        stack: [
          "Vite · TypeScript",
          "pdf.js",
          "Canvas · OffscreenCanvas",
          "Web Workers",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "Сейчас нет: MIT, бесплатный open-source. Потенциал — Pro (пакетная проверка, сравнение макетов), SaaS для студий, донаты / спонсорство.",
        feature:
          "Визуальная карта блоков поверх PDF + лупа с метриками шрифта + линейка + мульти-файл + экспорт карты в PNG — всё локально, без отправки файлов.",
      },
      {
        title: "Algorithm Visualizer",
        slug: "algorithm-data-flow-visualizer",
        image: "images/services/algorithm-data-flow-visualizer.png",
        concept:
          "Живая CS: пузырёк, быстрая сортировка, Дейкстра на сетке. Для студентов и EdTech.",
        features: [
          "Выбор алгоритма",
          "Скорость и свой массив",
          "Стены на графе кликом",
          "Счётчик шагов и сравнений",
        ],
        stack: ["Canvas / P5.js", "чистые алгоритмы"],
        money: "Встраиваемый виджет для образовательных платформ.",
        feature: "Звук: тик сравнения, свист свапа, динь найденного пути.",
      },
      {
        title: "Web Component Doc Generator",
        slug: "web-component-doc-generator",
        image: "images/services/web-component-doc-generator.png",
        concept:
          "Лёгкий аналог Storybook для нативных веб-компонентов (Custom Elements). По JSON-манифесту показывает каталог, песочницу с редактором свойств и HTML-код — без тяжёлого фреймворка и бэкенда. Ценность: быстро документировать и крутить дизайн-систему на чистых custom elements.",
        features: [
          "Каталог из JSON-манифеста",
          "Песочница iframe/srcdoc",
          "Редактор свойств",
          "HTML-код (CodeMirror 6)",
          "Стресс-тест: N экземпляров + FPS",
        ],
        stack: [
          "Vite · TypeScript",
          "iframe / srcdoc",
          "CodeMirror 6",
          "Web Worker · rAF",
          "OffscreenCanvas",
          "LocalStorage · URL hash",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "Сейчас нет: MIT, бесплатный open-source. Возможные направления: SaaS-хостинг манифестов/команд, платные шаблоны/плагины, enterprise-поддержка, white-label для дизайн-систем.",
        feature:
          "Встроенный стресс-тест производительности (N экземпляров + FPS) прямо в доке — плюс нулевой бэкенд: кинул манифест → сразу живая песочница.",
      },
    ],
  },
  {
    group: "viral",
    groupTitle: "Виральные генераторы и контент",
    accent: "#ff7ad9",
    items: [
      {
        title: "LoveStory Page",
        slug: "LoveStory",
        url: "https://abudkina.github.io/LoveStory/",
        linkLabel: "LoveStory ↗",
        image: "images/services/love-story.png",
        concept:
          "Генератор love story из переписки Telegram (не чат-бот и не облачный анализ). Ввод: HTML-экспорт чата (messages.html + папка photos). Алгоритм локально собирает статистику, цитаты, хронологию, облако слов и лучшие моменты. На выходе: готовая страница с анимациями и share-ссылкой. Аккаунт в LocalStorage; переписка никуда не уходит.",
        features: [
          "Экспорт Telegram Desktop → messages.html / папка с фото",
          "Статистика: сообщения, дни, сердечки, пики активности",
          "Цитаты, хронология вех, облако слов, хайлайты",
          "Share-ссылка (gzip в URL) + HTML-подарок + Web Share",
          "Кабинет историй: просмотр, копирование ссылки, удаление",
        ],
        stack: [
          "Next.js 15 · React 19",
          "TypeScript",
          "Tailwind CSS 4",
          "LocalStorage",
          "CompressionStream · Web Share API",
          "GitHub Pages",
        ],
        money:
          "Бесплатно без ограничений и скрытых платежей. Монетизация не заложена: лид-магнит / подарок к датам (14 февраля, годовщина); возможны премиум-темы или white-label для свадебных сервисов.",
        feature:
          "Не «статистика чата», а готовая открытка «проблема → love story»: из сырого export — страница, которой хочется поделиться партнёру.",
      },
      {
        title: "True or False",
        slug: "TruthOrFalse",
        url: "https://abudkina.github.io/TruthOrFalse/",
        linkLabel: "True or False ↗",
        image: "images/services/truth-or-false.png",
        concept:
          "Квиз, где игрок ловит AI на галлюцинациях. В каждом раунде два коротких факта: один настоящий, один выдуманный. Выбираешь, где враньё — получаешь объяснение. Без регистрации, без API в рантайме: факты собраны с AI и проверены вручную.",
        features: [
          "5–10 раундов в зависимости от режима",
          "8 категорий · 21 проверенный раунд",
          "Объяснение после каждого выбора",
          "Классика / марафон / блиц / daily",
          "Статистика и серии в localStorage",
        ],
        stack: [
          "HTML / JS / CSS",
          "ES modules",
          "localStorage",
          "GitHub Pages / static hosting",
          "AI только на этапе сборки фактов",
        ],
        money:
          "Пока freemium-заготовка: игра бесплатна целиком. Логичный следующий шаг — паки новых раундов / daily+ без рекламы (~99 ₽) или white-label для медиа.",
        feature:
          "Не «ещё один trivia», а тренировка скепсиса к AI: враньё звучит правдоподобно, а после ответа видно, как модель ошибается.",
      },
      {
        title: "Screenshot Beautifier Pro",
        slug: "screenshot-beautifier-pro",
        image: "images/services/screenshot-beautifier-pro.png",
        concept:
          "Онлайн-инструмент для превращения скриншотов в готовые мокапы (iPhone / iPad / MacBook) для App Store, Google Play и соцсетей — без Photoshop. Фон, тень, отражение, экспорт PNG 2×; всё локально в браузере.",
        features: [
          "Мокапы iPhone / iPad / MacBook",
          "Фон, тень, отражение",
          "Экспорт PNG 2×",
          "Пакетный экспорт до 5 скринов в ZIP",
          "Parallax tilt в превью",
        ],
        stack: [
          "Vite · TypeScript",
          "Canvas · html-to-image",
          "Web Worker · OffscreenCanvas",
          "LocalStorage · IndexedDB",
          "JSZip",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "Freemium: бесплатный экспорт с водяным знаком; снятие — $5 (сейчас демо-оплата в браузере, лицензия в LocalStorage; реальный платёжный провайдер ещё не подключён).",
        feature:
          "Локальная обработка без бэкенда + пакетный экспорт до 5 скриншотов в ZIP + parallax tilt в превью.",
      },
      {
        title: "Gradient Mesh Generator",
        slug: "gradient-mesh-generator",
        image: "images/services/gradient-mesh-generator.png",
        concept:
          "Сетчатые градиенты: точки на холсте + интерполяция цветов → ассет для дизайна.",
        features: [
          "Якоря с drag",
          "Билинейная / бикубическая интерполяция",
          "Экспорт SVG и CSS radial-gradient",
          "Палитры Material / Tailwind",
        ],
        stack: ["Canvas 2D", "ImageData"],
        money: "Премиум-сеты готовых мешей.",
        feature: "Режим «топография» — линии как карта высот.",
      },
      {
        title: "Social Mockup & Quote Studio",
        slug: "social-mockup-quote-studio",
        image: "images/services/social-mockup-quote-studio.png",
        concept:
          "Карточки для Twitter, LinkedIn, Instagram: текст → стильная картинка с правильными отступами.",
        features: [
          "Шаблоны: цитата, твит, объявление",
          "Текст, фон, шрифт, accent",
          "Код с подсветкой",
          "Аватар drag-and-drop",
          "Экспорт 1:1 и 16:9",
        ],
        stack: ["html2canvas", "CodeMirror"],
        money: "Вирусный трафик + премиум-шаблоны.",
        feature: "Режим «тру крайм»: красный неон на чёрном.",
      },
      {
        title: "Vector Trace Studio",
        slug: "vector-trace-studio",
        image: "images/services/vector-trace-studio.png",
        concept:
          "Ч/б рисунок или логотип → SVG-пути для лазера, плоттера и стикеров.",
        features: [
          "Порог бинаризации",
          "Сглаживание путей",
          "Оверлей SVG на исходник",
          "Скачивание чистого SVG",
        ],
        stack: ["Canvas", "Potrace / marching squares"],
        money: "Конвертация логотипов для типографий.",
        feature: "Слайдер точности как «машина времени» ломаных → Безье.",
      },
      {
        title: "Seamless Pattern Lab",
        slug: "Seamless-Pattern-Lab",
        image: "images/services/seamless-pattern-lab.png",
        concept:
          "Рисовалка бесшовных текстур: рисуешь в центре — повторяется как обои. Для мерча и текстиля.",
        features: [
          "Живой холст",
          "Repeat / Half-drop / Brick",
          "Масштаб",
          "Превью на мокапе футболки",
          "Экспорт PNG/JPG",
        ],
        stack: ["Canvas", "OffscreenCanvas"],
        money: "Кастомизатор принтов для Shopify.",
        feature: "Автопалитра из референса; фактурная кисть.",
      },
      {
        title: "Typewriter.fm Focus Writer",
        slug: "typewriter-fm-focus-writer",
        image: "images/services/typewriter-fm-focus-writer.png",
        concept:
          "Полноэкранный минималистичный редактор для deep work: ощущение печатной машинки (звук, шрифты, дрожание, «грязные» чернила) без чатов, вкладок и облака. Текст остаётся на устройстве.",
        features: [
          "Полноэкранное чистое поле",
          "Звук печатной машинки (Howler + Web Audio)",
          "Громкость зависит от скорости печати",
          "Дрожание букв и «грязные» чернила",
          "LocalStorage / IndexedDB — без облака",
        ],
        stack: [
          "Vite · TypeScript",
          "Howler.js · Web Audio",
          "LocalStorage · IndexedDB",
          "Web Workers",
          "OffscreenCanvas",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "Премиум $2/мес — разблокировка машинок (Olivetti, Adler). Сейчас мок: оплата не подключена, флаг в localStorage.",
        feature:
          "ASMR-письмо: динамика громкости от скорости печати + библиотека машинок и аналоговые визуальные эффекты в одном чистом поле.",
      },
      {
        title: "QR Menu Generator",
        slug: "QR-Menu-Generator-PWA",
        image: "images/services/qr-menu-generator-pwa.png",
        concept:
          "Владелец кафе вносит блюда — сайт генерирует QR. Гость сканирует адаптивное меню офлайн.",
        features: [
          "Админка: позиции, фото, цена",
          "Категории меню",
          "QR (qrcode.js)",
          "Офлайн-меню",
          "LocalStorage",
        ],
        stack: ["LocalStorage", "Service Worker", "qrcode.js"],
        money: "Коробка / настройка меню для ресторанов.",
        feature: "Перелистывание как винтажное меню.",
      },
      {
        title: "Animated Handwriting Studio",
        slug: "animated-handwriting-studio",
        image: "images/services/animated-handwriting-studio.png",
        concept:
          "Браузерная студия «живых» рукописных подписей и видео: текст или росчерк мышью → анимация пера → WebM/PNG. Без сервера, регистрации и API-ключей. Для поздравлений и персонализированных рассылок (кириллица).",
        features: [
          "Режимы «Текст» и «Моя подпись»",
          "5 эффектов пера",
          "Stroke-анимация SVG + GSAP",
          "Экспорт WebM / PNG",
          "Офлайн в браузере, LocalStorage / IndexedDB",
        ],
        stack: [
          "React 19 · TypeScript · Vite",
          "opentype.js",
          "GSAP · SVG stroke",
          "Canvas captureStream · MediaRecorder",
          "Web Worker",
          "LocalStorage · IndexedDB",
          "Vitest · Playwright",
          "GitHub Pages",
        ],
        money:
          "Биллинга нет. Идея: B2B — имя клиента → короткое рукописное видео для email/мессенджеров. Сейчас — бесплатная клиентская студия.",
        feature:
          "Реальная stroke-анимация своего почерка или кириллического текста с экспортом в видео — полностью офлайн в браузере.",
      },
    ],
  },
  {
    group: "interactive",
    groupTitle: "Canvas, Audio и интерактив",
    accent: "#60a5fa",
    items: [
      {
        title: "Scrollytelling Data Story",
        slug: "Scrollytelling-Data-Story",
        image: "images/services/scrollytelling-data-story.png",
        concept:
          "Документальный лендинг: скролл оживляет мир — графики, частицы, pin-сцены. Дорогой вид вёрстки для ESG и сторителлинга.",
        features: [
          "GSAP ScrollTrigger",
          "Pin между сценами",
          "Canvas-частицы",
          "Прогресс скролла",
          "Упрощённый мобильный режим",
        ],
        stack: ["GSAP", "Lenis", "Chart.js", "Canvas"],
        money: "Лендинги корпоративных ESG-отчётов.",
        feature: "Машина времени шрифтов: машинка → пиксель → гротеск.",
      },
      {
        title: "Audio Synthesizer & Groovebox",
        slug: "browser-audio-synthesizer-groovebox",
        image: "images/services/browser-audio-synthesizer-groovebox.png",
        concept:
          "Драм-машина и синтез в браузере: сетка 16×16, фильтры, бит. Глубокий Web Audio API.",
        features: [
          "Step sequencer",
          "Kick / Snare / Hi-Hat синтезом",
          "Oscillator + Gain + Filter",
          "Delay, Reverb",
          "Запись WAV (MediaRecorder)",
        ],
        stack: ["Web Audio API", "Tone.js optional", "Canvas"],
        money: "Пресеты паттернов; звуковой движок для игр.",
        feature: "Неоновая сетка-эквалайзер в такт.",
      },
      {
        title: "Canvas Shader Playground",
        slug: "canvas-shader-playground",
        image: "images/services/canvas-shader-playground.png",
        concept:
          "Shadertoy в браузере: пишешь GLSL — мгновенный предпросмотр на WebGL. Пресеты, шеринг URL, экспорт кадра.",
        features: [
          "CodeMirror + тема «матрица»",
          "u_time, u_mouse, u_resolution",
          "8+ пресетов (огонь, вода, туннель…)",
          "LZString в URL hash",
          "PNG 1920×1080, fullscreen, VJ Party",
        ],
        stack: ["WebGL", "CodeMirror", "LZString", "Web Audio"],
        money: "Премиум-галерея шейдеров; заказ фонов для лендингов.",
        feature: "VJ Party: микрофон → u_beat; пиксельный дым ошибок.",
      },
      {
        title: "Physics Playground",
        slug: "physics-playground-matterjs-magic",
        image: "images/services/physics-playground-matterjs-magic.png",
        concept:
          "Коробка с физикой: шары, домино, взрывы, жидкость, рэгдолл, смена гравитации.",
        features: [
          "Matter.js твёрдые тела",
          "Кинуть шар / платформа / взорвать",
          "Режим частиц-жидкости",
          "Гравитация вверх / луна",
          "Тряпичная кукла",
        ],
        stack: ["Matter.js", "Canvas"],
        money: "Игровая механика для сайтов; дорогая демка.",
        feature: "Переворот устройства — всё падает «в потолок» со звуком.",
      },
      {
        title: "ASCII / Glitch Video Filter",
        slug: "ascii-glitch-video-filter",
        image: "images/services/ascii-glitch-video-filter.png",
        concept:
          "Веб-камера → ASCII «Матрица» или киберпанк-глитч. Запись короткой петли WebM/GIF.",
        features: [
          "getUserMedia",
          "ASCII по плотности символов",
          "Глитч: сортировка пикселей, RGB-сдвиг",
          "Сила эффекта",
          "MediaRecorder запись",
        ],
        stack: ["Canvas", "MediaRecorder", "getUserMedia"],
        money: "Аватарки/сторис; продажа кода фильтра.",
        feature: "Свайп влево — Матрица, вправо — глитч.",
      },
    ],
  },
];
