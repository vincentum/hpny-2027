<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { config } from '../config.js'
import { reducedMotion } from '../composables/motion.js'
import { TOTAL } from '../composables/useGifts.js'
import CouponCard from './CouponCard.vue'
import DogPup from './DogPup.vue'
import FxCanvas from './FxCanvas.vue'
import GiftArt from './GiftArt.vue'
import GiftBox from './GiftBox.vue'

const props = defineProps({
  prizes: Array,
  opened: Number,
  collected: Array,
  sleep: String,
  bubble: String,
})
const emit = defineEmits(['pet', 'reveal', 'finish'])

const phase = ref('idle') // idle > shaking > opening > revealed > (กล่องถัดไป) idle
const canContinue = ref(false)
const round = ref(props.opened) // กล่องที่อยู่บนเวที นับจาก 0
const fx = ref(null)
const stage = ref(null)

const isSecret = computed(() => round.value === TOTAL - 1)
const prize = computed(() => props.prizes[round.value])
const tone = computed(() => ['red', 'cream', 'gold'][round.value])
const dimmed = computed(() => isSecret.value && phase.value !== 'idle')
const progress = computed(() => config.open.progress.replace('{n}', props.opened))

const timers = []
const wait = (ms) => new Promise((done) => timers.push(setTimeout(done, ms)))
onUnmounted(() => timers.forEach(clearTimeout))

async function openBox() {
  // เปลี่ยน phase ทันที แตะรัวแค่ไหนก็เปิดได้ทีละกล่อง
  if (phase.value !== 'idle') return
  phase.value = 'shaking'
  const calm = reducedMotion()
  await wait(calm ? 200 : isSecret.value ? 2300 : 750)

  phase.value = 'opening'
  await wait(calm ? 100 : isSecret.value ? 650 : 320)

  phase.value = 'revealed'
  emit('reveal')
  const r = stage.value.getBoundingClientRect()
  fx.value.confetti(r.left + r.width / 2, r.top + r.height * 0.75, isSecret.value ? 160 : 90)
  await wait(calm ? 100 : 900)
  canContinue.value = true
}

async function goOn() {
  if (!canContinue.value) return
  canContinue.value = false
  if (isSecret.value) {
    emit('finish')
    return
  }
  phase.value = 'leaving'
  await wait(280)
  round.value += 1
  // เว้นจังหวะให้กล่องใหม่เข้ามาก่อน กันนิ้วที่แตะค้างจากปุ่ม
  await wait(350)
  phase.value = 'idle'
}
</script>

<template>
  <main class="screen open-screen">
    <div class="dim" :class="{ on: dimmed }"></div>
    <FxCanvas ref="fx" class="front" />

    <h1 class="progress">{{ progress }}</h1>

    <section ref="stage" class="stage" :class="[phase, { secret: isSecret }]">
      <div class="rays"></div>
      <Transition name="box" mode="out-in">
        <button :key="round" type="button" class="box-button" :aria-label="config.a11y.box" :disabled="phase !== 'idle'" @click="openBox">
          <span class="shaker"><GiftBox :tone="tone" :open="phase === 'opening' || phase === 'revealed' || phase === 'leaving'" /></span>
        </button>
      </Transition>
      <div class="card-spot" aria-live="polite">
        <Transition name="card">
          <CouponCard v-if="phase === 'revealed'" :gift="prize" />
        </Transition>
      </div>
      <div v-if="isSecret && phase === 'opening'" class="flash"></div>
    </section>

    <div class="action">
      <Transition name="fade" mode="out-in">
        <button v-if="canContinue" type="button" class="main-button" @click="goOn">
          {{ isSecret ? config.open.finish : config.open.next }}
        </button>
        <p v-else-if="phase === 'idle'" class="lead">{{ config.open.hint }}</p>
      </Transition>
    </div>

    <footer>
      <DogPup class="pup" :mood="phase === 'revealed' ? 'jump' : 'idle'" :sleep="sleep" :bubble="bubble" @pet="$emit('pet')" />
      <ul class="tray" aria-hidden="true">
        <li v-for="n in TOTAL" :key="n" :class="{ filled: collected[n - 1] }">
          <GiftArt v-if="collected[n - 1]" :kind="collected[n - 1].art" />
          <template v-else>?</template>
        </li>
      </ul>
    </footer>
  </main>
</template>

<style scoped>
.open-screen { grid-template-rows: auto minmax(0, 1fr) auto auto; row-gap: 8px; height: 100vh; height: 100dvh; min-height: 520px; }
.screen .progress { font-size: 22px; }
.dim {
  position: fixed;
  z-index: 1;
  top: 0; right: 0; bottom: 0; left: 0;
  background: #07061a;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.7s;
}
.dim.on { opacity: 0.84; }
.front { z-index: 5; }
.action, .stage { position: relative; z-index: 2; }

.stage { --box: min(60vw, 34vh, 250px); display: flex; align-items: flex-end; justify-content: center; }
.box-button {
  position: relative;
  width: var(--box);
  padding: 0;
  border: 0;
  background: none;
  transform-origin: 50% 96%;
  cursor: pointer;
  transition: transform 0.45s cubic-bezier(0.4, 1.2, 0.5, 1);
}
.shaker { display: block; transform-origin: 50% 95%; }
.idle .shaker { animation: invite 1.9s ease-in-out infinite; }
@keyframes invite {
  0%, 60%, 100% { transform: none; }
  70% { transform: scale(1.04, 0.95); }
  80% { transform: translateY(-12px) scale(0.98, 1.03); }
  92% { transform: scale(1.02, 0.98); }
}
.shaking .shaker { animation: shake 0.25s linear 3; }
@keyframes shake {
  0%, 100% { transform: none; }
  20% { transform: rotate(-7deg); }
  50% { transform: rotate(7deg) translateY(-5px); }
  80% { transform: rotate(-4deg); }
}
.secret.shaking .shaker { animation: shake-gold 2.3s linear both; }
@keyframes shake-gold {
  0%, 12%, 20%, 34% { transform: none; }
  4% { transform: rotate(-3deg); } 8% { transform: rotate(3deg); }
  24% { transform: rotate(-5deg); } 28% { transform: rotate(5deg); }
  42% { transform: rotate(-7deg) scale(1.02); } 47% { transform: rotate(7deg) scale(1.03); }
  52% { transform: rotate(-8deg) scale(1.04); } 57% { transform: rotate(8deg) scale(1.05); }
  62% { transform: rotate(-9deg) scale(1.06); } 66% { transform: rotate(9deg) scale(1.07); }
  70% { transform: rotate(-10deg) scale(1.08); } 74% { transform: rotate(10deg) scale(1.09); }
  78% { transform: rotate(-11deg) scale(1.1); } 82% { transform: rotate(11deg) scale(1.11); }
  86% { transform: rotate(-12deg) scale(1.12); } 90% { transform: rotate(12deg) scale(1.13); }
  94% { transform: rotate(-12deg) scale(1.14); } 100% { transform: scale(1.12); }
}
/* กล่องถอยลงไปอยู่หลังการ์ด */
.revealed .box-button { transform: scale(0.72); }

.box-enter-active, .box-leave-active { transition: opacity 0.2s, transform 0.3s; }
.box-enter-from { opacity: 0; transform: translateY(-60px); }
.box-leave-to { opacity: 0; transform: scale(0.6); }

.card-spot { position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: grid; place-items: center; pointer-events: none; }
.card-spot .coupon { width: min(100%, 310px); margin-bottom: 5vh; }
.card-enter-active { animation: card-up 0.7s cubic-bezier(0.25, 1.5, 0.45, 1) both; }
@keyframes card-up { from { transform: translateY(42%) scale(0.12) rotate(-14deg); opacity: 0; } 35% { opacity: 1; } }
.card-leave-active { transition: opacity 0.2s, transform 0.25s; }
.card-leave-to { opacity: 0; transform: translateY(-30px) scale(0.9); }

.rays {
  position: absolute;
  bottom: calc(var(--box) * 0.55 - 380px); left: 50%;
  width: 760px; height: 760px;
  margin-left: -380px;
  border-radius: 50%;
  background: repeating-conic-gradient(rgba(255, 215, 110, 0.75) 0 9deg, transparent 9deg 24deg);
  -webkit-mask-image: radial-gradient(circle, #000 12%, transparent 66%);
  mask-image: radial-gradient(circle, #000 12%, transparent 66%);
  opacity: 0;
  transform: scale(0.1);
  pointer-events: none;
}
.secret.shaking .rays { opacity: 0.5; transform: scale(0.5); transition: opacity 1.3s 1s, transform 1.3s 1s; }
.secret.opening .rays, .secret.revealed .rays { opacity: 1; transform: scale(1); transition: opacity 0.3s, transform 0.5s; }
.secret.revealed .rays { animation: turn 26s linear infinite; }
@keyframes turn { to { transform: scale(1) rotate(360deg); } }
.flash {
  position: fixed;
  z-index: 4;
  top: 0; right: 0; bottom: 0; left: 0;
  background: radial-gradient(circle at 50% 46%, #fffbe8, rgba(255, 214, 110, 0.65) 45%, transparent 85%);
  pointer-events: none;
  animation: flash 0.65s ease-in both;
}
@keyframes flash { from { opacity: 0; } to { opacity: 0.9; } }

.action { display: grid; align-items: center; min-height: 64px; }
footer { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; padding-top: 24px; }
.pup { flex: none; width: min(38vw, 160px, 22vh); }
/* หน้านี้มีปุ่มอยู่เหนือหัวหมา บอลลูนเลยไปอยู่ข้างๆ แทน */
.pup :deep(.bubble) { right: auto; bottom: 58px; left: 96%; }
.pup :deep(.bubble)::after {
  right: auto;
  bottom: 9px;
  left: -9px;
  border-width: 8px 10px 8px 0;
  border-color: transparent var(--cream) transparent transparent;
}
.tray { display: flex; gap: 8px; margin: 0; padding: 0; list-style: none; }
.tray li {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  padding: 7px;
  border: 2.5px dashed rgba(255, 243, 214, 0.6);
  border-radius: 16px;
  font-size: 20px;
  font-weight: 700;
}
.tray .filled { border: 2.5px solid var(--gold); background: #fff6e3; }
@media (max-height: 640px) {
  footer { padding-top: 0; }
  .pup :deep(.bubble) { bottom: 53px; padding: 1px 14px; font-size: 16px; }
  .screen .progress { font-size: 19px; }
}
@media (prefers-reduced-motion: reduce) {
  .flash { display: none; }
}
</style>
