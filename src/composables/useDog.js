import { onMounted, onUnmounted, ref } from 'vue'
import { config } from '../config.js'

const DROWSY_MS = 2500

export function useDog() {
  const sleep = ref('awake') // awake | drowsy | asleep
  const bubble = ref('')
  let taps = 0
  let justWoke = false
  let sleepTimer
  let bubbleTimer

  function restart() {
    clearTimeout(sleepTimer)
    sleep.value = 'awake'
    sleepTimer = setTimeout(() => {
      sleep.value = 'drowsy'
      sleepTimer = setTimeout(() => (sleep.value = 'asleep'), DROWSY_MS)
    }, config.dog.sleepAfterSeconds * 1000)
  }

  function onInput() {
    justWoke = sleep.value === 'asleep'
    restart()
  }

  function pet() {
    // แตะตอนหลับคือปลุก ยังไม่นับเป็นการแตะเล่น
    if (justWoke) {
      justWoke = false
      return
    }
    taps += 1
    bubble.value = taps === 5 ? config.dog.tapFive : config.dog.tap
    if (taps === 5) taps = 0
    clearTimeout(bubbleTimer)
    bubbleTimer = setTimeout(() => (bubble.value = ''), 1900)
  }

  const events = ['pointerdown', 'keydown']
  onMounted(() => {
    events.forEach((e) => window.addEventListener(e, onInput, { capture: true, passive: true }))
    restart()
  })
  onUnmounted(() => {
    events.forEach((e) => window.removeEventListener(e, onInput, { capture: true }))
    clearTimeout(sleepTimer)
    clearTimeout(bubbleTimer)
  })

  return { sleep, bubble, pet }
}
