import { onMounted, onUnmounted, ref, watch } from 'vue'

/**
 * Types an array of lines sequentially (type → pause → next line).
 * When `lines` change (e.g. locale), restarts.
 */
export function useTypewriter(getLines, options = {}) {
  const {
    typingSpeed = 42,
    lineDelay = 280,
    startDelay = 200,
  } = options

  const linesOut = ref([])
  const activeLine = ref(0)
  const done = ref(false)
  const cursorOn = ref(true)

  let timers = []
  let cancelled = false

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id))
    timers = []
  }

  function schedule(fn, ms) {
    const id = window.setTimeout(fn, ms)
    timers.push(id)
    return id
  }

  function reset() {
    clearTimers()
    cancelled = false
    linesOut.value = []
    activeLine.value = 0
    done.value = false
    cursorOn.value = true
  }

  function typeLines() {
    const lines = getLines()
    if (!lines?.length) {
      done.value = true
      return
    }

    linesOut.value = lines.map(() => '')
    let lineIndex = 0
    let charIndex = 0

    const step = () => {
      if (cancelled) return
      const target = lines[lineIndex]

      if (charIndex < target.length) {
        linesOut.value[lineIndex] = target.slice(0, charIndex + 1)
        charIndex += 1
        schedule(step, typingSpeed)
        return
      }

      if (lineIndex + 1 < lines.length) {
        lineIndex += 1
        activeLine.value = lineIndex
        charIndex = 0
        schedule(step, lineDelay)
        return
      }

      done.value = true
      cursorOn.value = false
    }

    schedule(step, startDelay)
  }

  function restart() {
    cancelled = true
    clearTimers()
    cancelled = false
    linesOut.value = []
    activeLine.value = 0
    done.value = false
    cursorOn.value = true
    typeLines()
  }

  onMounted(() => {
    typeLines()
  })

  onUnmounted(() => {
    cancelled = true
    clearTimers()
  })

  watch(
    () => getLines().join('\n'),
    () => restart(),
  )

  return {
    linesOut,
    activeLine,
    done,
    cursorOn,
    restart,
  }
}
