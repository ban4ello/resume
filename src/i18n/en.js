import {
  about,
  education,
  experience,
  languages,
  profile,
  projects,
} from '@/content/resume'

export const en = {
  meta: {
    title: `${profile.nameEn} - ${profile.roleEn}`,
    description:
      'Web developer with 7+ years in enterprise and product teams. Lead developer of Birzha-Uyut.',
  },
  nav: {
    about: 'About',
    skills: 'Stack',
    experience: 'Experience',
    projects: 'Projects',
    contacts: 'Contacts',
  },
  hero: {
    greeting: "Hi, I'm",
    name: profile.nameEn,
    role: profile.roleEn,
    location: profile.locationEn,
    taglineBefore: '7+ years in frontend · lead developer of ',
    taglineLink: 'Birzha-Uyut',
    taglineUrl: 'https://yut-pro.ru/about',
    tagline: '7+ years in frontend · lead developer of Birzha-Uyut',
    ctaContact: 'Contact',
    ctaPdf: 'Download PDF',
  },
  about: {
    title: 'About',
    agePrefix: 'I’m',
    lead: about.leadEn,
    body: about.bodyEn,
    uniqueLabel: 'What I bring',
    unique: about.uniqueEn,
    hardLabel: 'Hard skills',
    softLabel: 'Soft skills',
    hardSkills: about.hardSkillsEn,
    softSkills: about.softSkillsEn,
    languagesTitle: 'Languages',
    educationTitle: 'Education',
    languages: languages.map((l) => ({ name: l.nameEn, level: l.levelEn })),
    education: {
      title: education.titleEn,
      year: education.year,
      degree: education.degreeEn,
    },
  },
  skills: {
    title: 'Stack',
    subtitle: 'A connected tech graph. Click a node to highlight links.',
    deployHint: 'Or…',
    deployBtn: 'Click me',
    resetBtn: 'Rebuild',
  },
  experience: {
    title: 'Experience',
    items: experience.map((job) => ({
      company: job.companyEn || job.company,
      url: job.url,
      period: job.periodEn,
      role: job.roleEn,
      summary: job.summaryEn,
      highlights: job.highlightsEn,
      stack: Array.isArray(job.stack) ? job.stack : [job.stack],
    })),
  },
  projects: {
    title: 'Side projects',
    items: projects.map((p) => ({
      title: p.titleEn || p.title,
      blurb: p.blurbEn,
      tags: p.tags,
      links: p.links || [],
    })),
  },
  contacts: {
    title: 'Contacts',
    subtitle: 'Preferred contact: phone or email.',
    phone: 'Phone',
    email: 'Email',
    github: 'GitHub',
    setka: 'Setka',
  },
  footer: {
    built: 'Built with Vue 3 + Vite',
    updated: 'Current as of 2026',
  },
  a11y: {
    skip: 'Skip to content',
    langSwitch: 'RU',
  },
}
