import {
  about,
  education,
  experience,
  languages,
  profile,
  projects,
} from '@/content/resume'

export const ru = {
  meta: {
    title: `${profile.name} - ${profile.role}`,
    description:
      'Web-разработчик с 7+ годами опыта в enterprise и продуктовых командах. Ведущий разработчик Биржа-Уют.',
  },
  nav: {
    about: 'Обо мне',
    skills: 'Стек',
    experience: 'Опыт',
    projects: 'Проекты',
    contacts: 'Контакты',
  },
  hero: {
    greeting: 'Привет, я',
    name: profile.name,
    role: profile.role,
    location: profile.location,
    taglineBefore: '7+ лет во фронтенде · ведущий разработчик ',
    taglineLink: 'Биржа-Уют',
    taglineUrl: 'https://yut-pro.ru/about',
    tagline: '7+ лет во фронтенде · ведущий разработчик Биржа-Уют',
    ctaContact: 'Связаться',
    ctaPdf: 'Скачать PDF',
  },
  about: {
    title: 'Обо мне',
    agePrefix: 'Мне',
    lead: about.lead,
    body: about.body,
    uniqueLabel: 'Чем полезен',
    unique: about.unique,
    hardLabel: 'Hard skills',
    softLabel: 'Soft skills',
    hardSkills: about.hardSkills,
    softSkills: about.softSkills,
    languagesTitle: 'Языки',
    educationTitle: 'Образование',
    languages: languages.map((l) => ({ name: l.name, level: l.level })),
    education: {
      title: education.title,
      year: education.year,
      degree: education.degree,
    },
  },
  skills: {
    title: 'Стек',
    subtitle: 'Связный граф технологий. Нажми на ноду - подсветятся связи.',
    deployHint: 'Или…',
    deployBtn: 'Нажми на меня',
    resetBtn: 'Собрать снова',
  },
  experience: {
    title: 'Опыт',
    items: experience.map((job) => ({
      company: job.company,
      url: job.url,
      period: job.period,
      role: job.role,
      summary: job.summary,
      highlights: job.highlights,
      stack: Array.isArray(job.stack) ? job.stack : [job.stack],
    })),
  },
  projects: {
    title: 'Пет-проекты',
    items: projects.map((p) => ({
      title: p.title,
      blurb: p.blurb,
      tags: p.tags,
      links: p.links || [],
    })),
  },
  contacts: {
    title: 'Контакты',
    subtitle: 'Предпочтительный способ связи - телефон или email.',
    phone: 'Телефон',
    email: 'Email',
    github: 'GitHub',
    setka: 'Setka',
  },
  footer: {
    built: 'Собрано на Vue 3 + Vite',
    updated: 'Актуально на 2026',
  },
  a11y: {
    skip: 'К содержанию',
    langSwitch: 'English',
  },
}
