import { onMounted, onUnmounted, ref, watch } from 'vue'
import { config } from '../config.js'

const DROWSY_MS = 2500

export function useDog(screen) {
  const sleep = ref('awake') // awake | drowsy | asleep
  const bubble = ref('')
  let taps = 0
  let justWoke = false
  let sleepTimer
  let bubbleTimer
  let chatterTimer
  let lastLine = ''

  function restart() {
    clearTimeout(sleepTimer)
    sleep.value = 'awake'
    sleepTimer = setTimeout(() => {
      sleep.value = 'drowsy'
      sleepTimer = setTimeout(() => {
        sleep.value = 'asleep'
        // ตื่นเองได้ ไม่ต้องรอให้แตะ
        sleepTimer = setTimeout(restart, config.dog.napSeconds * 1000)
      }, DROWSY_MS)
    }, config.dog.sleepAfterSeconds * 1000)
  }

  function onInput() {
    justWoke = sleep.value === 'asleep'
    restart()
  }

  function say(text, ms = 1900) {
    bubble.value = text
    clearTimeout(bubbleTimer)
    bubbleTimer = setTimeout(() => (bubble.value = ''), ms)
  }

  // พูดเองเป็นระยะ เงียบตอนง่วงหรือหลับ และไม่พูดทับตอนถูกแตะ
  function scheduleChatter() {
    const [min, max] = config.dog.chatterEverySeconds
    chatterTimer = setTimeout(() => {
      if (sleep.value === 'awake' && !bubble.value) {
        const lines = (config.dog.chatter[screen.value] ?? []).filter((line) => line !== lastLine)
        if (lines.length) {
          lastLine = lines[Math.floor(Math.random() * lines.length)]
          say(lastLine)
        }
      }
      scheduleChatter()
    }, (min + Math.random() * (max - min)) * 1000)
  }

  // หน้าที่มีอนิเมชันก่อน: เงียบไว้จนฉากพร้อม แล้วเริ่มด้วยประโยคแรกเสมอ
  function greet() {
    lastLine = config.dog.firstLine[screen.value]
    say(lastLine, 3200)
    clearTimeout(chatterTimer)
    scheduleChatter()
  }

  function pet() {
    // แตะตอนหลับคือปลุก ยังไม่นับเป็นการแตะเล่น
    if (justWoke) {
      justWoke = false
      return
    }
    taps += 1
    say(taps === 5 ? config.dog.tapFive : config.dog.tap)
    if (taps === 5) taps = 0
  }

  // เข้าหน้าใหม่: หมาต้องตื่น และรอวิ่งถึงที่ก่อนค่อยเริ่มพูด
  watch(screen, () => {
    restart()
    clearTimeout(bubbleTimer)
    bubble.value = ''
    clearTimeout(chatterTimer)
    if (!config.dog.firstLine[screen.value]) scheduleChatter()
  })

  const events = ['pointerdown', 'keydown']
  onMounted(() => {
    events.forEach((e) => window.addEventListener(e, onInput, { capture: true, passive: true }))
    restart()
    scheduleChatter()
  })
  onUnmounted(() => {
    events.forEach((e) => window.removeEventListener(e, onInput, { capture: true }))
    clearTimeout(sleepTimer)
    clearTimeout(bubbleTimer)
    clearTimeout(chatterTimer)
  })

  return { sleep, bubble, pet, greet }
}
