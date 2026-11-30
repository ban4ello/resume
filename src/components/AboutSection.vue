<script setup>
import { formatAgeEn, formatAgeRu, useExactAge } from '@/composables/useExactAge'
import { useI18n } from 'vue-i18n'

const { t, tm, locale } = useI18n()
const { ageText } = useExactAge(() => (locale.value === 'en' ? formatAgeEn : formatAgeRu))
</script>

<template>
  <section id="about" class="section">
    <div class="container">
      <h2 class="section-title">{{ t('about.title') }}</h2>

      <p class="about-age">
        {{ t('about.agePrefix') }}
        <span class="about-age__value">{{ ageText }}</span>
      </p>

      <p class="about-lead">{{ t('about.lead') }}</p>

      <div class="about-body">
        <div class="about-block">
          <p class="about-block__lead">{{ t('about.body.lead') }}</p>
          <ul class="about-block__list">
            <li v-for="(item, i) in tm('about.body.points')" :key="`p-${i}`">{{ item }}</li>
          </ul>
        </div>

        <div class="about-block">
          <p class="about-block__lead">{{ t('about.body.fullstackLabel') }}</p>
          <ul class="about-block__list">
            <li v-for="(item, i) in tm('about.body.projects')" :key="`f-${i}`">{{ item }}</li>
          </ul>
          <p class="about-block__extra">{{ t('about.body.extras') }}</p>
        </div>
      </div>

      <div class="about-unique">
        <p class="about-unique__label">{{ t('about.uniqueLabel') }}</p>
        <p>{{ t('about.unique') }}</p>

        <div class="skills-grid">
          <div>
            <h4>{{ t('about.hardLabel') }}</h4>
            <ul>
              <li v-for="(item, i) in tm('about.hardSkills')" :key="`h-${i}`">{{ item }}</li>
            </ul>
          </div>
          <div>
            <h4>{{ t('about.softLabel') }}</h4>
            <ul>
              <li v-for="(item, i) in tm('about.softSkills')" :key="`s-${i}`">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.about-age {
  margin: 0 0 1.25rem;
  max-width: 48rem;
  font-size: 1.1rem;
}

.about-age__value {
  color: var(--gold);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.about-lead {
  margin: 0 0 1rem;
  max-width: 48rem;
  font-size: 1.2rem;
  font-weight: 500;
}

.about-body {
  display: grid;
  gap: 1.15rem;
  margin: 0 0 1.75rem;
  max-width: 42rem;
}

.about-block {
  padding: 1rem 0 0;
  border-top: 1px solid var(--line);
}

.about-block__lead {
  margin: 0 0 0.55rem;
  color: var(--text);
  font-weight: 600;
  line-height: 1.45;
}

.about-block__list {
  margin: 0;
  padding-left: 1.15rem;
  color: var(--muted);
  line-height: 1.55;
}

.about-block__list li + li {
  margin-top: 0.35rem;
}

.about-block__extra {
  margin: 0.65rem 0 0;
  color: var(--muted);
  line-height: 1.55;
}

.about-unique {
  max-width: 48rem;
  padding: 1.25rem 1.4rem;
  border-left: 3px solid var(--gold);
  background: linear-gradient(90deg, var(--gold-soft), transparent);
  border-radius: 0 var(--radius) var(--radius) 0;
}

.about-unique__label {
  margin: 0 0 0.35rem;
  color: var(--gold);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.about-unique > p:nth-child(2) {
  margin: 0 0 1rem;
}

.skills-grid {
  display: grid;
  gap: 1rem;
}

.skills-grid h4 {
  margin: 0 0 0.4rem;
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--teal);
}

.skills-grid ul {
  margin: 0;
  padding-left: 1.1rem;
  color: var(--text);
}

.skills-grid li + li {
  margin-top: 0.25rem;
}

@media (min-width: 700px) {
  .skills-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
