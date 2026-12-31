<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { config } from '../config.js'
import { reducedMotion } from '../composables/motion.js'
import BouquetArt from './BouquetArt.vue'
import DogPup from './DogPup.vue'

defineProps({ sleep: String, bubble: String })
const emit = defineEmits(['pet', 'shown', 'done'])

const RUN_MS = 2300
const PAUSE_MS = 350
const GROW_MS = 1200

const phase = ref('run') // run = คาบวิ่งเข้ามา | grow = ช่อขยายกลางจอ | ready = แตะไปต่อได้
const root = ref(null)
const from = ref({})
let timer

// ให้ช่อใหญ่เริ่มจากตำแหน่งและขนาดเดียวกับช่อที่คาบอยู่
function grow() {
  const held = root.value.querySelector('.held').getBoundingClientRect()
  const big = root.value.querySelector('.big').getBoundingClientRect()
  const dog = root.value.querySelector('.dog > svg').getBoundingClientRect()
  from.value = {
    '--dx': `${held.left + held.width / 2 - big.left - big.width / 2}px`,
    '--dy': `${held.top + held.height / 2 - big.top - big.height / 2}px`,
    '--s': (109 * (dog.width / 300)) / big.width,
    animationDuration: `${GROW_MS}ms`,
  }
  phase.value = 'grow'
  timer = setTimeout(ready, GROW_MS)
}

function ready() {
  phase.value = 'ready'
  emit('shown')
}

onMounted(() => {
  if (reducedMotion()) {
    // ไม่มีอนิเมชัน แสดงภาพสุดท้ายเลย แต่กันแตะรัวต่อจากหน้าพลุ
    phase.value = 'grow'
    timer = setTimeout(ready, 600)
  } else {
    timer = setTimeout(grow, RUN_MS + PAUSE_MS)
  }
})
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <main ref="root" class="screen flower" :class="phase">
    <header>
      <h1>{{ config.flowers.title }}</h1>
      <p class="lead">{{ config.flowers.text }}</p>
    </header>
    <div class="stage">
      <div class="big" :style="from"><BouquetArt /></div>
    </div>
    <div class="runner" :style="{ animationDuration: `${RUN_MS}ms` }">
      <DogPup
        class="pup"
        :bouquet="phase === 'run'"
        :mood="phase === 'run' ? 'run' : 'sit'"
        :sleep="sleep"
        :bubble="bubble"
        @pet="$emit('pet')"
      />
    </div>
    <button type="button" class="next" :disabled="phase !== 'ready'" @click="$emit('done')">
      <span>{{ config.opening.hint }}</span>
    </button>
  </main>
</template>

<style scoped>
.flower {
  --dog: min(48vw, 24vh, 210px);
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  padding-bottom: calc(58px + env(safe-area-inset-bottom));
}
header, .stage, .runner { position: relative; z-index: 1; }
header, .stage { pointer-events: none; }
header { opacity: 0; transition: opacity 0.6s; text-shadow: 0 2px 8px #141736; }
.ready header { opacity: 1; }

/* ช่อใหญ่ 160:200 พอดีกับที่ว่างตรงกลางเสมอ */
.stage { display: grid; place-items: center; min-height: 0; padding: 10px 0 6px; }
.big {
  width: min(76vw, 320px, calc((100vh - 226px - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 62px - var(--dog) * 0.64) * 0.8));
  visibility: hidden;
}
.grow .big, .ready .big { visibility: visible; }
.grow .big { animation: grow cubic-bezier(0.3, 1.25, 0.5, 1) both; }
.ready .big { transform-origin: 50% 90%; animation: sway 3.6s ease-in-out infinite; }
@keyframes grow { from { transform: translate(var(--dx), var(--dy)) rotate(38deg) scale(var(--s)); } }
@keyframes sway { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-2deg); } 75% { transform: rotate(2deg); } }

/* เว้นที่เหนือหัวหมาไว้ให้บอลลูน */
.runner { padding-top: 62px; pointer-events: none; animation: run-in cubic-bezier(0.25, 0.6, 0.4, 1) both; }
.pup { width: var(--dog); margin: 0 auto; }
.ready .pup { pointer-events: auto; }
.pup :deep(.bubble) { right: -24px; bottom: calc(100% + 16px); }
@keyframes run-in { from { transform: translateX(-90%); } to { transform: none; } }

.next {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 0 0 calc(16px + env(safe-area-inset-bottom));
  border: 0;
  background: none;
  color: var(--cream);
  font: inherit;
  font-size: 16px;
  cursor: pointer;
}
.next span { opacity: 0; transition: opacity 0.5s 0.4s; }
.ready .next span { opacity: 0.85; }

@media (max-height: 640px) {
  .flower { padding-bottom: calc(46px + env(safe-area-inset-bottom)); }
  .next { padding-bottom: calc(10px + env(safe-area-inset-bottom)); }
  .big { width: min(76vw, calc((100vh - 200px - 62px - var(--dog) * 0.64) * 0.8)); }
}
</style>
