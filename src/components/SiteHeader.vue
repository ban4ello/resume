<script setup>
import { setLocale } from '@/i18n'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const links = [
  { href: '#about', key: 'nav.about' },
  { href: '#skills', key: 'nav.skills' },
  { href: '#experience', key: 'nav.experience' },
  { href: '#projects', key: 'nav.projects' },
  { href: '#contacts', key: 'nav.contacts' },
]

function toggleLang() {
  setLocale(locale.value === 'ru' ? 'en' : 'ru')
}
</script>

<template>
  <header class="site-header no-print">
    <div class="container site-header__inner">
      <a class="logo" href="#top" aria-label="Home">IM</a>

      <nav class="nav" aria-label="Primary">
        <a v-for="link in links" :key="link.href" :href="link.href">
          {{ t(link.key) }}
        </a>
      </nav>

      <button class="lang" type="button" @click="toggleLang">
        {{ t('a11y.langSwitch') }}
      </button>
    </div>
  </header>
</template>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 30;
  backdrop-filter: blur(14px);
  background: rgba(7, 20, 31, 0.72);
  border-bottom: 1px solid var(--line);
}

.site-header__inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 64px;
}

.logo {
  font-family: var(--font-display);
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--gold);
  text-decoration: none;
}

.nav {
  display: none;
  gap: 1.1rem;
  margin-left: auto;
}

.nav a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
}

.nav a:hover {
  color: var(--text);
}

.lang {
  margin-left: auto;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text);
  border-radius: 999px;
  padding: 0.35rem 0.85rem;
  font-weight: 600;
  font-size: 0.85rem;
}

.lang:hover {
  border-color: var(--gold);
  color: var(--gold);
}

@media (min-width: 900px) {
  .nav {
    display: flex;
  }

  .lang {
    margin-left: 0;
  }
}
</style>
