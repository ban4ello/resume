import { onMounted, onUnmounted, ref, watch } from 'vue'

/** Birth: 7 Jan 1994, 07:00 local time */
export const BIRTH_DATE = new Date(1994, 0, 7, 7, 0, 0)

export function getAgeParts(now = new Date(), birth = BIRTH_DATE) {
  let years = now.getFullYear() - birth.getFullYear()
  let months = now.getMonth() - birth.getMonth()
  let days = now.getDate() - birth.getDate()
  let hours = now.getHours() - birth.getHours()
  let minutes = now.getMinutes() - birth.getMinutes()
  let seconds = now.getSeconds() - birth.getSeconds()

  if (seconds < 0) {
    seconds += 60
    minutes -= 1
  }
  if (minutes < 0) {
    minutes += 60
    hours -= 1
  }
  if (hours < 0) {
    hours += 24
    days -= 1
  }
  if (days < 0) {
    const daysInPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate()
    days += daysInPrevMonth
    months -= 1
  }
  if (months < 0) {
    months += 12
    years -= 1
  }

  return { years, months, days, hours, minutes, seconds }
}

export function formatAgeRu(parts) {
  const { years, months, days, hours, minutes, seconds } = parts
  return `${years} лет, ${months} мес., ${days} дн., ${hours} ч : ${minutes} мин : ${seconds} сек`
}

export function formatAgeEn(parts) {
  const { years, months, days, hours, minutes, seconds } = parts
  return `${years} y, ${months} mo, ${days} d, ${hours} h : ${minutes} min : ${seconds} sec`
}

/**
 * @param {() => (parts: ReturnType<typeof getAgeParts>) => string} getFormatter
 */
export function useExactAge(getFormatter) {
  const ageText = ref('')
  let timer

  function tick() {
    const parts = getAgeParts()
    ageText.value = getFormatter()(parts)
  }

  onMounted(() => {
    tick()
    timer = window.setInterval(tick, 1000)
  })

  onUnmounted(() => {
    if (timer) window.clearInterval(timer)
  })

  watch(getFormatter, () => tick())

  return { ageText }
}
