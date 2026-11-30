<script setup>
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import AboutSection from '@/components/AboutSection.vue'
import ContactsSection from '@/components/ContactsSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import HeroSection from '@/components/HeroSection.vue'
import LanguagesEducationSection from '@/components/LanguagesEducationSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import SkillsGraph from '@/components/SkillsGraph.vue'

const { t } = useI18n()

watchEffect(() => {
  document.title = t('meta.title')
})
</script>

<template>
  <a class="skip-link" href="#about">{{ t('a11y.skip') }}</a>

  <div class="site">
    <SiteHeader />
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsGraph />
      <ExperienceSection />
      <ProjectsSection />
      <LanguagesEducationSection />
      <ContactsSection />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <span>{{ t('footer.built') }}</span>
        <span>{{ t('footer.updated') }}</span>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.site-footer {
  border-top: 1px solid var(--line);
  padding: 1.5rem 0 2.5rem;
  color: var(--muted);
  font-size: 0.9rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
}
</style>
