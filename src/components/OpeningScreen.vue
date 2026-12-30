<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { config } from '../config.js'
import { reducedMotion } from '../composables/motion.js'
import FxCanvas from './FxCanvas.vue'

const emit = defineEmits(['done'])

const HOLD_MS = 3000
const LAST_HOLD_MS = 7500
const GAP_MS = 320
const COLORS = ['#ffd166', '#ff9ecb', '#7ee0c3', '#8fb8ff', '#ff6b5e', '#c9a2ff']

const messages = config.opening.messages
const index = ref(0)
const showing = ref(false)
const fx = ref(null)
let timer
let extras = []

const isLast = () => index.value === messages.length - 1

function shoot() {
  const shot = index.value
  const color = COLORS[shot % COLORS.length]
  // ข้อความเด้งออกมาตอนพลุแตกพอดี
  fx.value.shoot(0.5, 0.3, color, {
    big: true,
    linger: isLast() ? 2.6 : 1.7,
    onBurst: () => {
      if (shot === index.value) reveal()
    },
  })
  if (!reducedMotion()) shootAround(shot)
}

// พลุลูกเล็กรอบๆ ข้อความ ยิ่งใกล้จบยิ่งเยอะ สลับซ้ายขวาและเว้นแถวข้อความไว้ให้อ่านออก
function shootAround(shot) {
  const count = isLast() ? 22 : 4 + shot
  const spread = isLast() ? 6300 : 2300
  extras = Array.from({ length: count }, (_, i) =>
    setTimeout(() => {
      const x = (i % 2 ? 0.58 : 0.08) + Math.random() * 0.34
      const y = i % 3 === 0 ? 0.1 + Math.random() * 0.08 : 0.44 + Math.random() * 0.16
      fx.value.shoot(x, y, COLORS[(shot + i + 1) % COLORS.length], { linger: 1.5 })
    }, 150 + (i / count) * spread),
  )
}

function reveal() {
  if (showing.value) return
  showing.value = true
  timer = setTimeout(next, isLast() ? LAST_HOLD_MS : HOLD_MS)
}

function next() {
  clearTimeout(timer)
  extras.forEach(clearTimeout)
  if (isLast()) {
    emit('done')
    return
  }
  showing.value = false
  index.value += 1
  timer = setTimeout(shoot, GAP_MS)
}

// แตะตอนข้อความขึ้น = ไปลูกต่อไป, แตะตอนพลุยังไม่แตก = ขึ้นข้อความเลย
function onTap() {
  if (showing.value) {
    next()
    return
  }
  clearTimeout(timer)
  reveal()
}

onMounted(async () => {
  await nextTick()
  timer = setTimeout(shoot, 500)
})
onUnmounted(() => {
  clearTimeout(timer)
  extras.forEach(clearTimeout)
})
</script>

<template>
  <main class="screen opening" @click="onTap">
    <FxCanvas ref="fx" />
    <div class="message" aria-live="polite">
      <Transition name="burst">
        <p v-if="showing" :key="index" :class="{ first: index === 0 }" :style="{ '--glow': COLORS[index % COLORS.length] }">
          <span v-for="line in messages[index].split('\n')" :key="line">{{ line }}</span>
        </p>
      </Transition>
    </div>
    <div class="bottom">
      <div class="dots" aria-hidden="true">
        <i v-for="(_, i) in messages" :key="i" :class="{ on: i < index || (i === index && showing) }"></i>
      </div>
      <button type="button" class="skip">{{ config.opening.hint }}</button>
    </div>
  </main>
</template>

<style scoped>
.opening { cursor: pointer; }
.message {
  position: absolute;
  z-index: 1;
  top: 30%;
  right: 20px;
  left: 20px;
  display: grid;
  place-items: center;
  height: 0;
}
.message p {
  grid-area: 1 / 1;
  margin: 0;
  font-size: clamp(25px, 7.4vw, 32px);
  font-weight: 700;
  line-height: 1.65;
  text-align: center;
  text-shadow: 0 0 14px #141736, 0 0 26px #141736, 0 2px 4px #141736;
}
.message span { display: block; }
.message .first { font-size: clamp(28px, 8vw, 36px); color: var(--gold); }
.burst-enter-active { animation: burst 0.6s cubic-bezier(0.2, 1.5, 0.4, 1) both; }
@keyframes burst { from { opacity: 0; transform: scale(0.15); } 40% { opacity: 1; } }
.burst-leave-active { transition: opacity 0.28s, transform 0.28s; }
.burst-leave-to { opacity: 0; transform: translateY(-14px); }

.bottom { position: relative; z-index: 1; align-self: end; display: grid; justify-items: center; gap: 4px; }
.dots { display: flex; gap: 9px; }
.dots i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255, 243, 214, 0.3); transition: background 0.3s; }
.dots .on { background: var(--gold); }
.skip {
  min-width: 160px;
  min-height: 48px;
  border: 0;
  background: none;
  color: var(--cream);
  font: inherit;
  font-size: 16px;
  opacity: 0.85;
  cursor: pointer;
}
</style>
