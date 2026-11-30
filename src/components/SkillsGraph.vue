<script setup>
import { computed, ref } from 'vue'
import { skillGraph } from '@/content/resume'
import { useBalloonPop } from '@/composables/useBalloonPop'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const {
  isInflating,
  isOverlayActive,
  poppedSet,
  bursts,
  sizeFor,
  positionFor,
  triggerInflate,
} = useBalloonPop()

const activeId = ref(null)
const graphSvg = ref(null)
const nodes = skillGraph.nodes
const edges = skillGraph.edges
const nodeIds = nodes.map((n) => n.id)

const relatedIds = computed(() => {
  if (!activeId.value || isInflating.value || isOverlayActive.value) return new Set()
  const set = new Set([activeId.value])
  edges.forEach(([a, b]) => {
    if (a === activeId.value || b === activeId.value) {
      set.add(a)
      set.add(b)
    }
  })
  return set
})

const hideGraphNodes = computed(() => isInflating.value || isOverlayActive.value)

const NODE_R = 4.6
const LOGO_R = 2.7

function nodeById(id) {
  return nodes.find((n) => n.id === id)
}

function logoUrl(file) {
  return `${import.meta.env.BASE_URL}images/tech/${file}`
}

function selectNode(id) {
  if (isInflating.value || isOverlayActive.value) return
  activeId.value = activeId.value === id ? null : id
}

function measureOrigins() {
  const svg = graphSvg.value
  if (!svg) return {}

  const map = {}
  nodes.forEach((node) => {
    const el = svg.querySelector(`[data-node-id="${node.id}"]`)
    if (!el) {
      map[node.id] = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      }
      return
    }
    const rect = el.getBoundingClientRect()
    map[node.id] = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
  })
  return map
}

function onFunClick() {
  activeId.value = null
  const screenOrigins = measureOrigins()
  triggerInflate(nodeIds, screenOrigins)
}

function edgeActive(a, b) {
  if (hideGraphNodes.value) return false
  if (!activeId.value) return false
  return relatedIds.value.has(a) && relatedIds.value.has(b) && (a === activeId.value || b === activeId.value)
}

</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <h2 class="section-title">{{ t('skills.title') }}</h2>
      <p class="section-lead">{{ t('skills.subtitle') }}</p>

      <div class="deploy-zone no-print">
        <span class="deploy-hint">{{ t('skills.deployHint') }}</span>
        <button
          v-if="!isInflating && !isOverlayActive"
          class="btn btn-danger"
          type="button"
          @click="onFunClick"
        >
          {{ t('skills.deployBtn') }}
        </button>
        <button v-else class="btn btn-ghost" type="button" disabled>
          …
        </button>
      </div>

      <div class="graph-shell" :class="{ inflating: isInflating }">
        <svg
          ref="graphSvg"
          class="skill-graph"
          viewBox="0 0 160 72"
          role="img"
          aria-label="Technology graph"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#2ec4b6" stop-opacity="0.55" />
              <stop offset="100%" stop-color="#d4a84b" stop-opacity="0.45" />
            </linearGradient>
          </defs>

          <g class="edges">
            <line
              v-for="([a, b], i) in edges"
              :key="i"
              :x1="nodeById(a).x"
              :y1="nodeById(a).y"
              :x2="nodeById(b).x"
              :y2="nodeById(b).y"
              class="edge"
              :class="{
                active: edgeActive(a, b),
                dim: activeId && !edgeActive(a, b),
                faded: hideGraphNodes,
              }"
            />
          </g>

          <g class="nodes">
            <g
              v-for="node in nodes"
              :key="node.id"
              class="node"
              :class="{
                active: relatedIds.has(node.id),
                dim: activeId && !relatedIds.has(node.id),
                hidden: hideGraphNodes,
              }"
              @click="selectNode(node.id)"
            >
              <circle
                class="node-halo"
                :cx="node.x"
                :cy="node.y"
                :r="NODE_R + 0.85"
              />
              <circle
                :data-node-id="node.id"
                :cx="node.x"
                :cy="node.y"
                :r="NODE_R"
                class="node-core"
                :fill="node.color"
              />
              <image
                class="node-logo"
                :href="logoUrl(node.logo)"
                :x="node.x - LOGO_R"
                :y="node.y - LOGO_R"
                :width="LOGO_R * 2"
                :height="LOGO_R * 2"
                preserveAspectRatio="xMidYMid meet"
              />
              <text
                :x="node.x"
                :y="node.y - NODE_R - 1.6"
                text-anchor="middle"
              >
                {{ node.label }}
              </text>
            </g>
          </g>
        </svg>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="isOverlayActive"
        class="balloon-stage no-print"
        aria-hidden="true"
      >
        <div
          v-for="node in nodes"
          v-show="!poppedSet.has(node.id)"
          :key="node.id"
          class="screen-balloon"
          :style="{
            left: `${positionFor(node.id).x}px`,
            top: `${positionFor(node.id).y}px`,
            width: `${sizeFor(node.id)}px`,
            height: `${sizeFor(node.id)}px`,
            background: `radial-gradient(circle at 32% 28%, #ffffffaa 0%, ${node.color} 55%, #0a1620 130%)`,
          }"
        >
          <img class="screen-balloon__logo" :src="logoUrl(node.logo)" :alt="node.label" />
          <span class="screen-balloon__label">{{ node.label }}</span>
        </div>

        <div
          v-for="burst in bursts"
          :key="burst.id"
          class="screen-burst"
          :style="{
            left: `${burst.x}px`,
            top: `${burst.y}px`,
            width: `${burst.size}px`,
            height: `${burst.size}px`,
          }"
        />
      </div>
    </Teleport>
  </section>
</template>

<style scoped lang="scss">
.section-lead {
  margin-bottom: 0.85rem;
}

.deploy-zone {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1rem;
}

.deploy-hint {
  color: var(--muted);
  font-size: 0.95rem;
}

.graph-shell {
  position: relative;
  width: 100%;
  border: 1px solid var(--line);
  border-radius: calc(var(--radius) + 4px);
  background:
    radial-gradient(400px 220px at 50% 20%, rgba(46, 196, 182, 0.08), transparent 60%),
    rgba(16, 37, 54, 0.55);
  overflow: hidden;
}

.graph-shell.inflating {
  border-color: rgba(46, 196, 182, 0.45);
}

.skill-graph {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 160 / 72;
  min-height: 280px;
  max-height: 420px;
}

.edge {
  stroke: rgba(138, 163, 181, 0.35);
  stroke-width: 0.45;
  transition: stroke 0.25s ease, stroke-width 0.25s ease, opacity 0.25s ease;
}

.edge.active {
  stroke: url(#edgeGrad);
  stroke-width: 0.7;
}

.edge.dim,
.edge.faded {
  opacity: 0.18;
}

.node {
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.node.hidden {
  opacity: 0;
  pointer-events: none;
}

.node text {
  fill: var(--muted);
  font-size: 3.6px;
  font-family: var(--font-body);
  font-weight: 700;
  pointer-events: none;
  transition: fill 0.2s ease, opacity 0.2s ease;
}

.node-halo {
  fill: transparent;
  stroke: transparent;
  stroke-width: 0.45;
  transition: stroke 0.2s ease, fill 0.2s ease;
}

.node.active .node-halo {
  stroke: var(--gold);
  fill: rgba(212, 168, 75, 0.12);
}

.node-core {
  stroke: rgba(255, 255, 255, 0.28);
  stroke-width: 0.28;
  transition: filter 0.2s ease;
}

.node-logo {
  pointer-events: none;
}

.node.active text {
  fill: var(--text);
}

.node.dim {
  opacity: 0.28;
}

@media (max-width: 640px) {
  .skill-graph {
    min-height: 220px;
    max-height: 300px;
  }

  .node text {
    font-size: 4px;
  }
}
</style>

<style lang="scss">
/* Unscoped: teleported overlay lives under body */
.balloon-stage {
  position: fixed;
  inset: 0;
  z-index: 80;
  pointer-events: none;
  overflow: hidden;
}

.screen-balloon {
  position: absolute;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow:
    inset -8px -10px 18px rgba(0, 0, 0, 0.18),
    0 12px 40px rgba(0, 0, 0, 0.28);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  will-change: width, height, left, top;
}

.screen-balloon__logo {
  width: 42%;
  height: 42%;
  object-fit: contain;
  pointer-events: none;
}

.screen-balloon__label {
  color: #fff;
  font-family: var(--font-body, 'Figtree', sans-serif);
  font-weight: 700;
  font-size: clamp(0.65rem, 1.8vw, 1rem);
  text-align: center;
  padding: 0 0.5rem;
  opacity: 0.95;
  max-width: 80%;
  line-height: 1.15;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}

.screen-burst {
  position: absolute;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  border: 3px solid rgba(255, 210, 122, 0.85);
  background: rgba(255, 210, 122, 0.18);
  animation: screen-burst 0.55s ease-out forwards;
}

@keyframes screen-burst {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0.35);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.15);
  }
}
</style>
