<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <h2 class="section-title">{{ t('projects.title') }}</h2>

      <div class="projects">
        <article
          v-for="(project, i) in tm('projects.items')"
          :key="i"
          class="project-item"
        >
          <h3>{{ project.title }}</h3>
          <p>{{ project.blurb }}</p>

          <ul v-if="project.links?.length" class="links">
            <li v-for="link in project.links" :key="link.url">
              <a :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
            </li>
          </ul>

          <ul class="tags">
            <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.projects {
  display: grid;
  gap: 1rem;
}

.project-item {
  padding: 1.35rem 1.4rem;
  border-top: 1px solid var(--line);
}

.project-item h3 {
  margin: 0 0 0.5rem;
  font-family: var(--font-display);
  font-size: 1.2rem;
}

.project-item p {
  margin: 0 0 0.85rem;
  color: var(--muted);
}

.links {
  margin: 0 0 0.85rem;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.35rem;
}

.links a {
  font-weight: 600;
  text-decoration: none;
  color: var(--teal);
}

.links a:hover {
  color: var(--gold);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tags li {
  padding: 0.2rem 0.65rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--teal);
  font-size: 0.8rem;
  font-weight: 600;
}

@media (min-width: 800px) {
  .projects {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }

  .project-item {
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: rgba(16, 37, 54, 0.28);
  }
}
</style>
