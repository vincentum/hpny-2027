import { computed, ref } from 'vue'
import { config } from '../config.js'

const KEY = 'hpny-2027'
export const TOTAL = 3

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // บางเบราว์เซอร์ปิด storage ไว้ ยังเล่นต่อได้แต่ refresh แล้วเริ่มใหม่
  }
}

function clearIfReset() {
  const url = new URL(window.location.href)
  if (url.searchParams.get('reset') !== '1') return
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ไม่มี storage ก็ไม่มีอะไรให้ล้าง
  }
  // เอา ?reset=1 ออก ไม่งั้น refresh แล้วจะโดนล้างซ้ำ
  url.searchParams.delete('reset')
  window.history.replaceState(null, '', url)
}

function drawTwo() {
  const pool = config.gifts.map((g) => g.id)
  return [0, 1].map(() => pool.splice(Math.floor(Math.random() * pool.length), 1)[0])
}

function isValid(state) {
  const ids = config.gifts.map((g) => g.id)
  return (
    Array.isArray(state?.draws) &&
    state.draws.length === 2 &&
    state.draws[0] !== state.draws[1] &&
    state.draws.every((id) => ids.includes(id)) &&
    Number.isInteger(state.opened) &&
    state.opened >= 0 &&
    state.opened <= TOTAL
  )
}

export function useGifts() {
  clearIfReset()

  // สุ่มครั้งเดียวตั้งแต่เข้าเว็บแล้วเก็บไว้ refresh ตอนไหนก็ได้ผลเดิม
  const stored = load()
  const state = isValid(stored) ? stored : { draws: drawTwo(), opened: 0 }
  save(state)

  const prizes = [
    ...state.draws.map((id) => config.gifts.find((g) => g.id === id)),
    config.secret,
  ]
  const opened = ref(state.opened)

  function commit() {
    if (opened.value >= TOTAL) return
    opened.value += 1
    save({ draws: state.draws, opened: opened.value })
  }

  return {
    prizes,
    opened,
    collected: computed(() => prizes.slice(0, opened.value)),
    commit,
  }
}
