<script setup>
import { computed } from 'vue'
import { profile } from '@/content/resume'
import { usePdf } from '@/composables/usePdf'
import { useTypewriter } from '@/composables/useTypewriter'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { downloadPdf } = usePdf()

const TAGLINE_INDEX = 3

const getLines = () => [
  t('hero.greeting'),
  t('hero.name'),
  t('hero.role'),
  t('hero.tagline'),
  t('hero.location'),
]

const { linesOut, activeLine, done, cursorOn } = useTypewriter(getLines, {
  typingSpeed: 36,
  lineDelay: 220,
  startDelay: 160,
})

const lineClass = computed(() => [
  'hero__typed-line hero__typed-line--greeting',
  'hero__typed-line hero__typed-line--title',
  'hero__typed-line hero__typed-line--role',
  'hero__typed-line hero__typed-line--tagline',
  'hero__typed-line hero__typed-line--location',
])

const taglineLinked = computed(
  () => done.value || activeLine.value > TAGLINE_INDEX,
)
</script>

<template>
  <section id="top" class="hero section">
    <div class="container hero__grid">
      <div class="hero__copy">
        <div class="hero__typed" aria-live="polite">
          <p
            v-for="(line, i) in linesOut"
            :key="i"
            :class="[lineClass[i], { 'is-active': activeLine === i && cursorOn }]"
          >
            <template v-if="i === TAGLINE_INDEX && taglineLinked">
              <span class="hero__typed-text">{{ t('hero.taglineBefore') }}</span>
              <a
                class="hero__tagline-link"
                :href="t('hero.taglineUrl')"
                target="_blank"
                rel="noopener noreferrer"
              >{{ t('hero.taglineLink') }}</a>
            </template>
            <span v-else class="hero__typed-text">{{ line }}</span>
            <span
              v-if="activeLine === i && cursorOn"
              class="hero__cursor"
              aria-hidden="true"
            >|</span>
          </p>
        </div>

        <div v-show="done" class="hero__actions">
          <a class="btn btn-primary" href="#contacts">{{ t('hero.ctaContact') }}</a>
          <button class="btn btn-ghost no-print" type="button" @click="downloadPdf">
            {{ t('hero.ctaPdf') }}
          </button>
        </div>
      </div>

      <div class="hero__visual">
        <div class="hero-photo">
          <img :src="profile.photo" :alt="t('hero.name')" width="480" height="360" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  min-height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: clamp(2rem, 6vw, 4rem);
  padding-bottom: clamp(3rem, 8vw, 5rem);
}

.hero__grid {
  display: grid;
  gap: 2.5rem;
  align-items: center;
}

.hero__copy {
  min-width: 0;
  max-width: 100%;
}

.hero__typed {
  display: grid;
  gap: 0.35rem;
  min-height: 13rem;
}

.hero__typed-line {
  margin: 0;
  max-width: 100%;
}

.hero__typed-text {
  word-break: normal;
  overflow-wrap: break-word;
}

.hero__typed-line--greeting {
  color: var(--muted);
  font-size: 1rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero__typed-line--title {
  margin-top: 0.15rem;
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 4.5vw, 3.35rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--text);
}

.hero__typed-line--title .hero__typed-text {
  /* Keep Latin surnames intact; wrap only on spaces */
  white-space: normal;
  overflow-wrap: normal;
  word-break: keep-all;
}

.hero__typed-line--role {
  margin-top: 0.55rem;
  font-size: clamp(1.1rem, 2.2vw, 1.4rem);
  color: var(--gold);
  font-weight: 600;
}

.hero__typed-line--tagline,
.hero__typed-line--location {
  color: var(--muted);
  max-width: 40rem;
  font-size: 1.05rem;
  line-height: 1.4;
}

.hero__tagline-link {
  color: var(--gold);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid rgba(212, 168, 75, 0.45);
}

.hero__tagline-link:hover {
  color: var(--teal);
  border-bottom-color: var(--teal);
}

.hero__cursor {
  display: inline;
  margin-left: 2px;
  color: var(--gold);
  animation: blink 0.85s step-end infinite;
  font-weight: 400;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
  animation: fadeIn 0.45s ease both;
}

.hero__visual {
  justify-self: center;
  width: min(100%, 420px);
  min-width: 0;
}

.hero-photo {
  position: relative;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  aspect-ratio: 5 / 4;
}

.hero-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, transparent 40%, rgba(7, 20, 31, 0.35));
  pointer-events: none;
}

.hero-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  animation: rise 0.9s ease both;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(12px) scale(1.02);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (min-width: 900px) {
  .hero__grid {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 3rem;
  }

  .hero__visual {
    justify-self: end;
  }
}

@media print {
  .hero__typed {
    min-height: 0;
  }

  .hero__actions {
    animation: none;
  }
}
</style>
