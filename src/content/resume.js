/** Structured resume data. RU is primary; EN keys mirror the shape for i18n. */

export const profile = {
  name: 'Иван Мирошниченко',
  nameEn: 'Ivan Miroshnichenko',
  role: 'Web-разработчик',
  roleEn: 'Web Developer',
  location: 'Воронеж · удалённо',
  locationEn: 'Voronezh · remote',
  birthDate: '1994-01-07T07:00:00',
  phone: '+7 (988) 323-46-52',
  phoneHref: 'tel:+79883234652',
  email: 'ban4ello-1160@yandex.ru',
  github: 'https://github.com/ban4ello',
  portfolio: 'https://ban4ello.github.io/resume',
  setka: 'https://set.ki/account/jWd63o2',
  photo: `${import.meta.env.BASE_URL}images/avatar.jpg`,
}

export const skillGraph = {
  /** Coordinates for wide viewBox 0 0 160 72 — nodes span full content width */
  nodes: [
    { id: 'js', label: 'JavaScript', group: 'core', x: 80, y: 12, logo: 'javascript.svg', color: '#F7DF1E' },
    { id: 'ts', label: 'TypeScript', group: 'core', x: 118, y: 18, logo: 'typescript.svg', color: '#3178C6' },
    { id: 'vue', label: 'Vue 2/3', group: 'framework', x: 42, y: 22, logo: 'vue.svg', color: '#42B883' },
    { id: 'figma', label: 'Figma', group: 'ui', x: 148, y: 26, logo: 'figma.svg', color: '#F24E1E' },
    { id: 'vuex', label: 'Vuex', group: 'framework', x: 14, y: 36, logo: 'vuex.svg', color: '#35495E' },
    { id: 'nuxt', label: 'Nuxt', group: 'framework', x: 56, y: 36, logo: 'nuxt.svg', color: '#00DC82' },
    { id: 'vite', label: 'Vite', group: 'tooling', x: 96, y: 32, logo: 'vite.svg', color: '#646CFF' },
    { id: 'sass', label: 'Sass', group: 'ui', x: 134, y: 40, logo: 'sass.svg', color: '#CC6699' },
    { id: 'signalr', label: 'SignalR', group: 'integration', x: 26, y: 52, logo: 'signalr.svg', color: '#512BD4' },
    { id: 'rest', label: 'REST / Axios', group: 'integration', x: 70, y: 50, logo: 'axios.svg', color: '#5A29E4' },
    { id: 'node', label: 'Node.js', group: 'fullstack', x: 110, y: 52, logo: 'node.svg', color: '#339933' },
    { id: 'pg', label: 'PostgreSQL', group: 'fullstack', x: 146, y: 58, logo: 'postgresql.svg', color: '#4169E1' },
    { id: 'git', label: 'Git', group: 'tooling', x: 48, y: 64, logo: 'git.svg', color: '#F05032' },
    { id: 'ci', label: 'GitLab CI/CD', group: 'tooling', x: 92, y: 64, logo: 'gitlab.svg', color: '#FC6D26' },
  ],
  edges: [
    ['js', 'ts'],
    ['js', 'vue'],
    ['vue', 'vuex'],
    ['vue', 'nuxt'],
    ['vue', 'vite'],
    ['vue', 'sass'],
    ['vue', 'rest'],
    ['vite', 'ci'],
    ['rest', 'signalr'],
    ['rest', 'node'],
    ['node', 'pg'],
    ['ci', 'git'],
    ['figma', 'sass'],
    ['ts', 'vite'],
    ['nuxt', 'rest'],
  ],
}

export const experience = [
  {
    id: 'comfort',
    company: 'Биржа-Уют',
    companyEn: 'Birzha-Uyut',
    url: 'https://yut-pro.ru/',
    period: 'Август 2026 - н.в.',
    periodEn: 'Aug 2026 - present',
    role: 'Ведущий web-разработчик',
    roleEn: 'Lead Web Developer',
    summary:
      'B2B-биржа заказов для строительной отрасли. Веду разработку end-to-end: архитектура, frontend/backend, инфраструктура, демо и согласование фич с заказчиками.',
    summaryEn:
      'B2B order exchange for construction. Lead end-to-end: architecture, frontend/backend, infrastructure, demos and feature discussions with clients.',
    highlights: [
      'Стек: Vue 3 + TypeScript + PrimeVue, NestJS + Prisma + PostgreSQL, Docker (Postgres, Redis, MinIO)',
      'Auth, модерация, уведомления, биржевые сценарии, mobile-first UI',
      'Подъём и сопровождение серверов/окружения, демо заказчикам, обсуждение и приоритизация фич',
    ],
    highlightsEn: [
      'Stack: Vue 3 + TypeScript + PrimeVue, NestJS + Prisma + PostgreSQL, Docker (Postgres, Redis, MinIO)',
      'Auth, moderation, notifications, exchange flows, mobile-first UI',
      'Server/environment setup, client demos, feature discussions and prioritization',
    ],
    stack: ['Vue 3', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker', 'Redis', 'PrimeVue'],
  },
  {
    id: 'manzana',
    company: 'Manzana Group',
    url: 'https://www.manzanagroup.ru',
    period: 'Октябрь 2022 - Август 2026',
    periodEn: 'Oct 2022 - Aug 2026',
    role: 'Фронтенд-разработчик',
    roleEn: 'Frontend Developer',
    summary:
      'Вырос до самостоятельного ведения сложных фич в enterprise SPA (Campaign / Loyalty / Contact Center): code review, развитие продуктовых модулей.',
    summaryEn:
      'Grew into owning complex features on an enterprise SPA (Campaign / Loyalty / Contact Center): code review and product module development.',
    highlights: [
      'UI конструктора маркетинговых цепочек: ноды email/SMS/push/WhatsApp/Viber, условия, A/B-тесты, webhook’и',
      'Конфигурируемые формы Loyalty на секционной архитектуре entity configs',
      'Интеграции Campaign ↔ Loyalty Hub, шаг единичного начисления бонусов',
      'Локализация vue-i18n (ru/en/ge), RBAC, GrapesJS, jsPlumb, ECharts, SignalR',
    ],
    highlightsEn: [
      'Marketing journey builder UI: email/SMS/push/WhatsApp/Viber nodes, conditions, A/B tests, webhooks',
      'Configurable Loyalty entity forms on a sectional config architecture',
      'Campaign ↔ Loyalty Hub integrations, single bonus accrual step',
      'vue-i18n (ru/en/ge), RBAC, GrapesJS, jsPlumb, ECharts, SignalR',
    ],
    stack: ['Vue', 'Vuex', 'Vue Router', 'Vite', 'Sass', 'GrapesJS', 'jsPlumb', 'ECharts', 'Keycloak', 'GitLab CI/CD'],
  },
  {
    id: 'altessa',
    company: 'Altessa Solutions',
    url: null,
    period: 'Октябрь 2022 - Сентябрь 2023',
    periodEn: 'Oct 2022 - Sep 2023',
    role: 'Фронтенд-разработчик',
    roleEn: 'Frontend Developer',
    summary:
      'Адаптивные интерфейсы по Figma на Vue/Nuxt, оценка поточных задач, интеграция с backend через gRPC.',
    summaryEn:
      'Responsive Figma-to-Vue/Nuxt interfaces, task estimation, gRPC backend integration.',
    highlights: [
      'Новый функционал и оптимизация на Nuxt.js + Vuetify/Tailwind',
      'Взаимодействие с backend (gRPC), Scrum',
    ],
    highlightsEn: [
      'Features and performance work on Nuxt.js + Vuetify/Tailwind',
      'Backend collaboration via gRPC, Scrum delivery',
    ],
    stack: ['Vue.js', 'Nuxt.js', 'Vuex', 'Vuetify', 'Tailwind', 'SASS', 'Axios', 'Webpack'],
  },
  {
    id: 'eventscouts',
    company: 'EventScouts',
    url: 'https://event-scouts.com/',
    period: 'Сентябрь 2020 - Октябрь 2022',
    periodEn: 'Sep 2020 - Oct 2022',
    role: 'Фронтенд-разработчик',
    roleEn: 'Frontend Developer',
    summary:
      'Mobile-first SPA для поиска мероприятий: адаптив по Figma, новые фичи, поддержка, REST.',
    summaryEn:
      'Mobile-first event discovery SPA: Figma UI, features, support, REST integrations.',
    highlights: [
      'Кроссбраузерный интерфейс на Vue.js + Vuetify',
      'Оптимизация и внедрение функционала по Scrum',
    ],
    highlightsEn: [
      'Cross-browser Vue.js + Vuetify UI',
      'Feature delivery and optimization under Scrum',
    ],
    stack: ['Vue.js', 'Vuex', 'Vuetify', 'SASS', 'Axios', 'Webpack'],
  },
  {
    id: 'noname',
    company: '[noname] startup',
    url: null,
    period: 'Январь 2020 - Сентябрь 2020',
    periodEn: 'Jan 2020 - Sep 2020',
    role: 'Фронтенд-разработчик',
    roleEn: 'Frontend Developer',
    summary: 'Интерфейс по макетам Figma на Vue.js, доведение продукта до MVP.',
    summaryEn: 'Figma-based Vue.js UI, shipping the product to MVP.',
    highlights: ['Разработка и багфиксинг в Scrum-команде'],
    highlightsEn: ['Feature work and bugfixing in a Scrum team'],
    stack: ['Vue.js', 'Vuex', 'SASS', 'Axios', 'Webpack'],
  },
  {
    id: 'wok',
    company: 'WOK-email',
    url: 'https://wok.email/',
    period: 'Январь 2019 - Январь 2020',
    periodEn: 'Jan 2019 - Jan 2020',
    role: 'Фронтенд-разработчик',
    roleEn: 'Frontend Developer',
    summary:
      'Админка с нуля, UI-компоненты на Vue.js, библиотека генерации адаптивных HTML-писем.',
    summaryEn:
      'Admin UI from scratch, Vue components, responsive HTML email generation library.',
    highlights: [
      'Система администрирования и бизнес-логика UI',
      'Библиотека отзывчивых HTML-писем',
    ],
    highlightsEn: [
      'Admin system and UI business logic',
      'Responsive HTML email generation library',
    ],
    stack: ['Vue.js', 'Element UI', 'SASS', 'Axios', 'Webpack'],
  },
]

export const projects = [
  {
    id: 'report-docs',
    title: 'Report-Documentation',
    blurb:
      'Fullstack с нуля: дашборд и визуализация на Vue 3/Vite + Node/Express/PostgreSQL (JWT, uploads, Swagger), изоляция схем, PM2, backup/restore.',
    blurbEn:
      'Fullstack from scratch: Vue 3/Vite dashboard + Node/Express/PostgreSQL (JWT, uploads, Swagger), schema isolation, PM2, backup/restore.',
    tags: ['Vue 3', 'Vite', 'Node.js', 'PostgreSQL'],
    links: [],
  },
  {
    id: 'extensions',
    title: 'Chrome extensions & utilities',
    blurb:
      'Расширения для автоматизации форм и нормализации громкости вкладок - в Chrome Web Store.',
    blurbEn:
      'Extensions for form automation and tab volume normalization - on the Chrome Web Store.',
    tags: ['Chrome', 'Automation'],
    links: [
      {
        label: 'Form Fill Helper',
        url: 'https://chromewebstore.google.com/detail/form-fill-helper/fnpccoknjlgldhjldjiheaoldipnceho',
      },
      {
        label: 'Tab Volume Normalizer',
        url: 'https://chromewebstore.google.com/detail/tab-volume-normalizer-com/oajencfjdhbkjnfhgikankklbalafbmp?hl=ru&utm_source=ext_sidebar',
      },
    ],
  },
  {
    id: 'mentoring',
    title: 'Менторство по веб-разработке',
    titleEn: 'Web development mentoring',
    blurb:
      'Индивидуальное менторство: разбор практических задач, code review, помощь с входом во frontend и построением учебного трека.',
    blurbEn:
      '1:1 mentoring: practical tasks, code review, help entering frontend and building a learning path.',
    tags: ['Mentoring', 'Frontend'],
    links: [],
  },
]

export const about = {
  lead:
    'Web-разработчик с 7+ годами коммерческого опыта в enterprise и продуктовых командах: лояльность, CRM, маркетинг-автоматизация, EdTech, а также B2B: платформа Биржа-Уют (биржа заказов для строительной отрасли), где веду разработку как lead - от архитектуры до демо с заказчиками.',
  leadEn:
    'Web developer with 7+ years in enterprise and product teams: loyalty, CRM, marketing automation, EdTech, and B2B: Birzha-Uyut (construction order marketplace), which I lead end-to-end from architecture to client demos.',
  body: {
    lead: 'Веду фичи от постановки до релиза в крупных кодовых базах',
    points: ['проектирование UI', 'интеграции с API', 'code review', 'CI/CD'],
    fullstackLabel: 'Fullstack-опыт',
    projects: [
      'Report-Documentation (Node.js/Express + PostgreSQL)',
      'Биржа-Уют - Vue 3 + TypeScript + NestJS + Prisma/PostgreSQL, Docker-инфраструктура',
    ],
    extras: 'подъём серверов, демо и обсуждение фич с заказчиками',
  },
  bodyEn: {
    lead: 'I own features end-to-end in large codebases',
    points: ['UI design', 'API integrations', 'code review', 'CI/CD'],
    fullstackLabel: 'Fullstack experience',
    projects: [
      'Report-Documentation (Node.js/Express + PostgreSQL)',
      'Birzha-Uyut - Vue 3 + TypeScript + NestJS + Prisma/PostgreSQL, Docker infra',
    ],
    extras: 'server setup, demos and feature talks with clients',
  },
  unique:
    'Быстро разбираюсь в сложных enterprise SPA (конструкторы процессов, конфигурируемые формы, RBAC, real-time) и довожу задачи до релиза.',
  uniqueEn:
    'I ramp up fast on complex enterprise SPAs (flow builders, configurable forms, RBAC, real-time) and ship reliably.',
  hardSkills: [
    'Enterprise SPA и сложные UI-сценарии',
    'TypeScript / современный JavaScript',
    'Интеграции API, real-time, CI/CD',
    'Fullstack: Node.js, NestJS, PostgreSQL, Docker',
  ],
  hardSkillsEn: [
    'Enterprise SPAs and complex UI flows',
    'TypeScript / modern JavaScript',
    'API integrations, real-time, CI/CD',
    'Fullstack: Node.js, NestJS, PostgreSQL, Docker',
  ],
  softSkills: [
    'Ответственность и доведение до релиза',
    'Коммуникация с заказчиками и командой',
    'Менторство и code review',
    'Самостоятельность в неопределённости',
  ],
  softSkillsEn: [
    'Ownership through to release',
    'Client and team communication',
    'Mentoring and code review',
    'Autonomy under ambiguity',
  ],
}

export const languages = [
  { name: 'Русский', level: 'Родной', nameEn: 'Russian', levelEn: 'Native' },
  { name: 'Английский', level: 'B2', nameEn: 'English', levelEn: 'B2' },
]

export const education = {
  title: 'ХНУВД',
  titleEn: 'KhNUIA',
  year: '2015',
  degree: 'Высшее',
  degreeEn: 'Higher education',
}
