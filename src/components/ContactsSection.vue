<script setup>
import { profile } from '@/content/resume'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const links = [
  { key: 'contacts.phone', href: profile.phoneHref, label: profile.phone, external: false },
  { key: 'contacts.email', href: `mailto:${profile.email}`, label: profile.email, external: false },
  { key: 'contacts.github', href: profile.github, label: 'github.com/ban4ello', external: true },
  { key: 'contacts.setka', href: profile.setka, label: 'set.ki', external: true },
]
</script>

<template>
  <section id="contacts" class="section">
    <div class="container">
      <h2 class="section-title">{{ t('contacts.title') }}</h2>
      <p class="section-lead">{{ t('contacts.subtitle') }}</p>

      <ul class="contacts">
        <li v-for="item in links" :key="item.key">
          <span>{{ t(item.key) }}</span>
          <a
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
          >{{ item.label }}</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.contacts {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.85rem;
  max-width: 36rem;
}

.contacts li {
  display: grid;
  gap: 0.15rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--line);
}

.contacts span {
  color: var(--muted);
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.contacts a {
  color: var(--text);
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
}

.contacts a:hover {
  color: var(--gold);
}
</style>
