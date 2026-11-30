<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="languages-education" class="section">
    <div class="container">
      <div class="meta-grid">
        <div>
          <h2 class="section-title">{{ t('about.languagesTitle') }}</h2>
          <ul>
            <li v-for="(lang, i) in tm('about.languages')" :key="i">
              <strong>{{ lang.name }}</strong> - {{ lang.level }}
            </li>
          </ul>
        </div>
        <div>
          <h2 class="section-title">{{ t('about.educationTitle') }}</h2>
          <p>
            <strong>{{ t('about.education.degree') }}</strong><br />
            {{ t('about.education.title') }} - {{ t('about.education.year') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.meta-grid {
  display: grid;
  gap: 1.5rem;
}

.meta-grid .section-title {
  margin-bottom: 0.5rem;
  font-size: 1.35rem;
}

.meta-grid ul {
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--muted);
}

.meta-grid p {
  margin: 0;
  color: var(--muted);
}

@media (min-width: 700px) {
  .meta-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
