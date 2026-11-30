import { createI18n } from 'vue-i18n'
import { ru } from './ru'
import { en } from './en'

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('resume-locale') : null

export const i18n = createI18n({
  legacy: false,
  locale: saved || 'ru',
  fallbackLocale: 'ru',
  messages: { ru, en },
})

export function setLocale(locale) {
  i18n.global.locale.value = locale
  localStorage.setItem('resume-locale', locale)
  document.documentElement.lang = locale
}
