<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="experience" class="section">
    <div class="container">
      <h2 class="section-title">{{ t('experience.title') }}</h2>

      <ol class="timeline">
        <li
          v-for="(job, i) in tm('experience.items')"
          :key="i"
          class="experience-item"
        >
          <div class="experience-item__meta">
            <p class="period">{{ job.period }}</p>
            <p class="role">{{ job.role }}</p>
          </div>

          <div class="experience-item__body">
            <h3>
              <a v-if="job.url" :href="job.url" target="_blank" rel="noopener noreferrer">
                {{ job.company }}
              </a>
              <span v-else>{{ job.company }}</span>
            </h3>
            <p class="summary">{{ job.summary }}</p>
            <ul>
              <li v-for="(item, idx) in job.highlights" :key="idx">{{ item }}</li>
            </ul>
            <ul v-if="job.stack?.length" class="stack-badges">
              <li v-for="tech in job.stack" :key="tech">{{ tech }}</li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped lang="scss">
.timeline {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 1.25rem;
}

.experience-item {
  display: grid;
  gap: 0.85rem;
  padding: 1.35rem 1.4rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: rgba(16, 37, 54, 0.35);
}

.period {
  margin: 0;
  color: var(--gold);
  font-weight: 600;
  font-size: 0.95rem;
}

.role {
  margin: 0.2rem 0 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.experience-item h3 {
  margin: 0 0 0.5rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
}

.experience-item h3 a {
  color: inherit;
  text-decoration: none;
}

.experience-item h3 a:hover {
  color: var(--teal);
}

.summary {
  margin: 0 0 0.75rem;
  color: var(--muted);
}

ul {
  margin: 0 0 0.85rem;
  padding-left: 1.1rem;
  color: var(--text);
}

li + li {
  margin-top: 0.35rem;
}

.stack-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.stack-badges li {
  margin: 0;
  padding: 0.28rem 0.7rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--teal);
  background: rgba(46, 196, 182, 0.08);
  font-size: 0.8rem;
  font-weight: 600;
}

@media (min-width: 800px) {
  .experience-item {
    grid-template-columns: 220px 1fr;
    gap: 1.5rem;
  }
}
</style>
