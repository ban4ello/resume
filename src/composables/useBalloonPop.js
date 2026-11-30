import { computed, ref } from 'vue'

/** Start diameter in px (matches visible graph nodes roughly) */
const START_SIZE = 28

const inflating = ref(false)
const origins = ref({})
const positions = ref({})
const sizes = ref({})
const popped = ref([])
const bursts = ref([])
const overlayActive = ref(false)

let rafId = 0
let startTs = 0
let finishTimer = 0

function popTargetPx() {
  return Math.min(window.innerWidth, window.innerHeight) * 0.85
}

function initialSizes(ids) {
  return Object.fromEntries(ids.map((id) => [id, START_SIZE]))
}

function centroidOf(map, ids) {
  let x = 0
  let y = 0
  let n = 0
  ids.forEach((id) => {
    const p = map[id]
    if (!p) return
    x += p.x
    y += p.y
    n += 1
  })
  if (!n) {
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  }
  return { x: x / n, y: y / n }
}

function spreadPosition(origin, center, progress, index, total) {
  let dx = origin.x - center.x
  let dy = origin.y - center.y
  let dist = Math.hypot(dx, dy)

  // Nodes stacked near the center get an even radial start direction
  if (dist < 12) {
    const angle = (index / Math.max(total, 1)) * Math.PI * 2 - Math.PI / 2
    dx = Math.cos(angle)
    dy = Math.sin(angle)
    dist = 48
  } else {
    dx /= dist
    dy /= dist
  }

  // Grow separation with inflate progress; keep them evenly spaced outward
  const travel = dist * (1 + progress * 2.8) + progress * Math.min(window.innerWidth, window.innerHeight) * 0.22

  return {
    x: center.x + dx * travel,
    y: center.y + dy * travel,
  }
}

export function useBalloonPop() {
  const isInflating = computed(() => inflating.value)
  const poppedSet = computed(() => new Set(popped.value))
  const isOverlayActive = computed(() => overlayActive.value)

  function sizeFor(id) {
    if (poppedSet.value.has(id)) return 0
    return sizes.value[id] || START_SIZE
  }

  function positionFor(id) {
    return positions.value[id] || origins.value[id] || { x: 0, y: 0 }
  }

  /**
   * @param {string[]} allNodeIds
   * @param {Record<string, { x: number, y: number }>} screenOrigins - viewport centers
   */
  function triggerInflate(allNodeIds = [], screenOrigins = {}) {
    if (inflating.value) return

    if (finishTimer) {
      window.clearTimeout(finishTimer)
      finishTimer = 0
    }

    origins.value = { ...screenOrigins }
    positions.value = { ...screenOrigins }
    sizes.value = initialSizes(allNodeIds)
    popped.value = []
    bursts.value = []
    overlayActive.value = true
    inflating.value = true
    document.body.style.overflow = 'hidden'
    startTs = performance.now()

    const target = popTargetPx()
    const growPerSec = (target - START_SIZE) / 1.85
    const center = centroidOf(screenOrigins, allNodeIds)

    const grow = (now) => {
      if (!inflating.value) return

      const elapsed = (now - startTs) / 1000
      const nextSizes = { ...sizes.value }
      const nextPositions = { ...positions.value }
      let allPopped = true

      allNodeIds.forEach((id, index) => {
        if (popped.value.includes(id)) return

        const local = Math.max(0, elapsed - index * 0.06)
        const wobble = Math.sin(local * 5 + index) * 5
        const size = Math.min(target + 1, START_SIZE + local * growPerSec + wobble)
        nextSizes[id] = size

        const progress = Math.min(1, Math.max(0, (size - START_SIZE) / (target - START_SIZE)))
        const origin = origins.value[id] || center
        nextPositions[id] = spreadPosition(origin, center, progress, index, allNodeIds.length)

        if (size >= target) {
          const pos = nextPositions[id]
          popped.value = [...popped.value, id]
          bursts.value = [
            ...bursts.value,
            {
              id: `${id}-${now}`,
              nodeId: id,
              x: pos.x,
              y: pos.y,
              at: now,
              size: target * 0.9,
            },
          ]
        } else {
          allPopped = false
        }
      })

      sizes.value = nextSizes
      positions.value = nextPositions
      bursts.value = bursts.value.filter((b) => now - b.at < 650)

      if (allPopped && popped.value.length >= allNodeIds.length) {
        inflating.value = false
        rafId = 0
        // Finish bursts, then fully restore graph (no manual "rebuild")
        finishTimer = window.setTimeout(() => {
          resetBalloons(allNodeIds)
          finishTimer = 0
        }, 480)
        return
      }

      rafId = requestAnimationFrame(grow)
    }

    rafId = requestAnimationFrame(grow)
  }

  function resetBalloons(allNodeIds = []) {
    if (rafId) cancelAnimationFrame(rafId)
    rafId = 0
    if (finishTimer) {
      window.clearTimeout(finishTimer)
      finishTimer = 0
    }
    inflating.value = false
    overlayActive.value = false
    popped.value = []
    bursts.value = []
    sizes.value = initialSizes(allNodeIds)
    origins.value = {}
    positions.value = {}
    document.body.style.overflow = ''
  }

  return {
    isInflating,
    isOverlayActive,
    origins,
    positions,
    sizes,
    popped,
    poppedSet,
    bursts,
    sizeFor,
    positionFor,
    triggerInflate,
    resetBalloons,
    START_SIZE,
  }
}
