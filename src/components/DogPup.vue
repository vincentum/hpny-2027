<script setup>
import { computed } from 'vue'
import { config } from '../config.js'
import BouquetArt from './BouquetArt.vue'

const props = defineProps({
  mood: { type: String, default: 'idle' }, // run | idle | jump | sit
  sleep: { type: String, default: 'awake' }, // awake | drowsy | asleep
  bubble: { type: String, default: '' },
  carry: Boolean, // คาบกล่องของขวัญ
  bouquet: Boolean, // คาบช่อดอกไม้
})
defineEmits(['pet'])

const state = computed(() => (props.sleep === 'awake' ? props.mood : props.sleep))
const asleep = computed(() => props.sleep === 'asleep')
const happy = computed(() => !!props.bubble && !asleep.value)
const mouthOpen = computed(() => !props.carry && !props.bouquet && (happy.value || state.value === 'jump' || state.value === 'sit'))
</script>

<template>
  <button type="button" class="dog" :class="`is-${state}`" :aria-label="config.a11y.dog" @click="$emit('pet')">
    <Transition name="bubble">
      <span v-if="bubble" :key="bubble" class="bubble" role="status">{{ bubble }}</span>
    </Transition>

    <svg viewBox="0 0 300 190" aria-hidden="true">
      <ellipse class="shadow" cx="146" cy="178" rx="104" ry="8" fill="#160f26" opacity=".38" />

      <g class="all">
        <g class="legs">
          <g class="leg far back"><rect x="82" y="126" width="21" height="48" rx="10" fill="#6b3f1d" /><ellipse cx="95" cy="171" rx="14" ry="7.5" fill="#c98f55" /></g>
          <g class="leg far front"><rect x="186" y="126" width="21" height="48" rx="10" fill="#6b3f1d" /><ellipse cx="199" cy="171" rx="14" ry="7.5" fill="#c98f55" /></g>
        </g>

        <g class="upper">
          <path class="tail" d="M62 104C40 98 24 82 20 58c-1-8 9-10 12-3 6 17 20 27 40 30Z" fill="#87512a" />
          <path d="M60 94c10-14 34-14 60-13l62-3c24 0 36 14 34 36-2 24-16 34-40 34l-88 2c-28 0-42-14-42-32 0-10 4-18 14-24Z" fill="#93592e" />
          <path d="M72 146c30-12 92-14 124-4-6 4-12 6-20 6l-88 2c-6 0-12-1-16-4Z" fill="#dba76c" />
          <path d="M82 92c26-6 60-6 84-7" fill="none" stroke="#ae7342" stroke-width="6" stroke-linecap="round" opacity=".7" />
        </g>

        <g class="legs">
          <g class="leg near back"><path d="M52 112c4-14 38-16 42 4 2 12-4 20-6 28v20c0 14-22 14-22 0v-20c-6-8-17-18-14-32Z" fill="#87512a" /><ellipse cx="81" cy="172" rx="15" ry="8" fill="#dba76c" /></g>
          <g class="leg near front"><rect x="166" y="118" width="22" height="56" rx="11" fill="#87512a" /><ellipse cx="180" cy="172" rx="15" ry="8" fill="#dba76c" /></g>
        </g>

        <g class="upper">
          <g class="head">
            <path d="M190 112 206 66" stroke="#93592e" stroke-width="42" stroke-linecap="round" />

            <g class="scarf-tail">
              <path d="M184 104c-10 8-18 20-20 34l15 4c2-12 8-22 16-28Z" fill="#b9272d" />
              <path d="M190 106c-4 10-4 24 0 36l15-4c-3-10-3-20 0-28Z" fill="#d8383a" />
              <path d="M165 132l15 4M189 136l14-4" stroke="#ffd166" stroke-width="4" stroke-linecap="round" />
            </g>
            <path d="M171 84c14 13 36 18 54 9 5-2 9 3 8 8l-2 9c-1 4-4 6-8 7-22 7-46-1-60-17-3-3-3-7-1-10l3-5c1-3 4-3 6-1Z" fill="#e04645" />
            <path d="M176 96c12 9 30 13 46 8" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 9" />

            <path d="M212 22c20 0 33 12 38 25 14 2 30 9 31 21 1 14-18 20-40 20-34 3-66-3-66-33 0-20 16-33 37-33Z" fill="#93592e" />
            <path d="M238 60c10-7 24-10 34-5 6 3 9 8 9 13 1 14-18 20-40 20-10 1-20 0-28-2 8-4 14-18 25-26Z" fill="#e6b77e" />

            <g v-if="mouthOpen">
              <path d="M270 74c-2 14-8 22-17 22s-14-7-15-18c10 3 22 1 32-4Z" fill="#7a2230" />
              <path d="M264 84c-3 7-6 11-11 11-5 0-8-3-10-8 6-4 14-5 21-3Z" fill="#ff8f94" />
            </g>
            <path v-else d="M271 73c-8 7-21 8-32 3" fill="none" stroke="#5a3115" stroke-width="3" stroke-linecap="round" />

            <path d="M269 49c8-1 15 3 15 9 0 5-5 9-10 9s-11-5-11-10c0-4 2-7 6-8Z" fill="#33201a" />
            <ellipse cx="272" cy="54" rx="3.4" ry="2" fill="#fff" opacity=".6" />
            <ellipse cx="226" cy="68" rx="8" ry="5" fill="#ff8a7a" opacity=".5" />
            <ellipse cx="238" cy="33" rx="5.5" ry="3.4" fill="#e6b77e" transform="rotate(20 238 33)" />

            <path v-if="asleep" d="M228 50c3 5 12 5 15 0" fill="none" stroke="#33201a" stroke-width="3.4" stroke-linecap="round" />
            <path v-else-if="happy" d="M228 52c2-9 13-9 15 0" fill="none" stroke="#33201a" stroke-width="3.8" stroke-linecap="round" />
            <g v-else>
              <g class="eye">
                <ellipse cx="236" cy="48" rx="6.4" ry="8" fill="#33201a" />
                <circle cx="238.6" cy="44.6" r="2.5" fill="#fff" />
              </g>
              <path class="lid" d="M227 48c0-13 18-13 18 0Z" fill="#93592e" />
            </g>

            <path class="ear" d="M206 26c-18-5-35 9-41 32-6 21-2 41 11 43 15 2 23-14 27-33 3-15 12-35 3-42Z" fill="#643a1b" />

            <g v-if="bouquet" class="parcel">
              <g transform="translate(267 80) rotate(38) scale(0.68)"><BouquetArt class="held" x="-80" y="-165" width="160" height="200" /></g>
            </g>
            <g v-else-if="carry" class="parcel">
              <path d="M262 76c-4 6-6 10-6 18M262 76c6 6 8 10 7 18" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-linecap="round" />
              <rect x="238" y="98" width="48" height="38" rx="6" fill="#d8383a" />
              <rect x="234" y="91" width="56" height="13" rx="5" fill="#f05f58" />
              <path d="M257 91h10v45h-10z" fill="#ffd166" />
              <path d="M262 92c-10 0-16-10-9-13 6-2 9 6 9 13Zm0 0c10 0 16-10 9-13-6-2-9 6-9 13Z" fill="#ffe09a" />
            </g>
          </g>
        </g>
      </g>

      <g v-if="asleep" class="zzz" fill="#fff3d6">
        <text x="252" y="46" font-size="22">z</text>
        <text x="266" y="28" font-size="28">z</text>
        <text x="282" y="8" font-size="34">z</text>
      </g>
    </svg>
  </button>
</template>

<style scoped>
.dog {
  position: relative;
  display: block;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.dog > svg {
  display: block;
  width: 100%;
  overflow: visible;
}
.bubble {
  position: absolute;
  z-index: 3;
  right: 0;
  bottom: 96%;
  padding: 6px 16px;
  border-radius: 20px;
  background: var(--cream);
  color: var(--ink);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.7;
  white-space: nowrap;
  box-shadow: 0 4px 0 rgba(20, 12, 34, 0.35);
}
.bubble::after {
  content: '';
  position: absolute;
  right: 26%;
  bottom: -9px;
  border: 10px solid transparent;
  border-bottom-width: 0;
  border-top-color: var(--cream);
}
.bubble-enter-active { animation: pop 0.35s cubic-bezier(0.3, 1.6, 0.5, 1); }
.bubble-leave-active { position: absolute; transition: opacity 0.15s; }
.bubble-leave-to { opacity: 0; }
@keyframes pop { from { transform: scale(0.4); opacity: 0; } }

/* จุดหมุนใช้พิกัดเดียวกับ viewBox */
.tail { transform-origin: 66px 96px; }
.head { transform-origin: 192px 112px; transition: transform 0.7s ease; }
.ear { transform-origin: 202px 32px; }
.eye { transform-origin: 236px 48px; }
.lid { transform-origin: 236px 38px; transform: scaleY(0); transition: transform 0.9s ease; }
.scarf-tail { transform-origin: 188px 106px; }
.parcel { transform-origin: 262px 78px; }
.legs { transform-origin: 140px 176px; transition: transform 0.7s ease; }
.upper { transform-origin: 140px 150px; transition: transform 0.7s ease; }
.shadow { transform-origin: 146px 178px; }
.leg.far.back { transform-origin: 92px 130px; }
.leg.far.front { transform-origin: 196px 130px; }
.leg.near.back { transform-origin: 74px 124px; }
.leg.near.front { transform-origin: 177px 124px; }

.eye { animation: blink 4.2s infinite; }
@keyframes blink {
  0%, 93%, 100% { transform: scaleY(1); }
  96% { transform: scaleY(0.08); }
}

.is-idle .tail, .is-jump .tail, .is-sit .tail { animation: wag 0.34s ease-in-out infinite alternate; }
@keyframes wag { from { transform: rotate(-16deg); } to { transform: rotate(20deg); } }
.is-idle .ear { animation: ear 3.4s ease-in-out infinite; }
@keyframes ear {
  0%, 70%, 100% { transform: rotate(0); }
  78% { transform: rotate(9deg); }
  86% { transform: rotate(-3deg); }
}
.is-idle .head { animation: nod 2.6s ease-in-out infinite alternate; }
@keyframes nod { from { transform: rotate(-1.5deg); } to { transform: rotate(2deg); } }

.is-run .all { animation: gallop 0.36s ease-in-out infinite; }
@keyframes gallop {
  0%, 100% { transform: translateY(0) rotate(1.2deg); }
  50% { transform: translateY(-11px) rotate(-1.8deg); }
}
.is-run .all { transform-origin: 140px 150px; }
.is-run .leg { animation: stride 0.36s ease-in-out infinite alternate; }
.is-run .leg.front { animation-name: stride-front; }
.is-run .leg.far { animation-delay: -0.1s; }
@keyframes stride { from { transform: rotate(36deg); } to { transform: rotate(-30deg); } }
@keyframes stride-front { from { transform: rotate(-38deg); } to { transform: rotate(30deg); } }
.is-run .ear { animation: flap 0.36s ease-in-out infinite; }
@keyframes flap { 0%, 100% { transform: rotate(12deg); } 50% { transform: rotate(40deg); } }
.is-run .tail { animation: wag 0.18s ease-in-out infinite alternate; }
.is-run .scarf-tail { animation: flutter 0.24s ease-in-out infinite alternate; }
@keyframes flutter { from { transform: rotate(38deg); } to { transform: rotate(56deg); } }
.is-run .parcel { animation: swing 0.36s ease-in-out infinite alternate; }
@keyframes swing { from { transform: rotate(-7deg); } to { transform: rotate(9deg); } }

.is-jump .all { transform-origin: 140px 176px; animation: jump 0.86s infinite; }
@keyframes jump {
  0%, 100% { transform: scale(1.05, 0.92); animation-timing-function: cubic-bezier(0.2, 0.7, 0.4, 1); }
  45% { transform: translateY(-46px) rotate(-5deg); animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4); }
  88% { transform: translateY(0); }
}
.is-jump .shadow { animation: shrink 0.86s infinite; }
@keyframes shrink { 0%, 88%, 100% { transform: scaleX(1); } 45% { transform: scaleX(0.7); } }
.is-jump .ear { animation: ear-jump 0.86s infinite; }
@keyframes ear-jump { 0%, 100% { transform: rotate(0); } 30% { transform: rotate(8deg); } 70% { transform: rotate(48deg); } }
.is-jump .leg.back { animation: kick 0.86s infinite; }
.is-jump .leg.front { animation: kick-front 0.86s infinite; }
@keyframes kick { 0%, 88%, 100% { transform: none; } 45% { transform: rotate(26deg); } }
@keyframes kick-front { 0%, 88%, 100% { transform: none; } 45% { transform: rotate(-32deg); } }

/* นั่ง: ก้นลงพื้น ขาหน้ายังตั้ง */
.leg { transition: transform 0.4s ease; }
.is-sit .upper { transform-origin: 180px 130px; transform: translateY(-14px) rotate(-25deg); }
.is-sit .head { transform: rotate(21deg); }
.is-sit .leg.back { transform-origin: 80px 178px; transform: scale(1.15, 0.66); }

.is-drowsy .lid { transform: scaleY(1.05); }
.is-drowsy .eye { animation: none; }
.is-drowsy .head { transform: rotate(5deg); }

.is-asleep .legs { transform: scaleY(0.55); }
.is-asleep .upper { transform: translateY(22px); animation: breathe 2.6s ease-in-out infinite alternate; }
@keyframes breathe {
  from { transform: translateY(22px) scaleY(0.98); }
  to { transform: translateY(20px) scaleY(1.03); }
}
.is-asleep .head { transform: rotate(9deg); }
.zzz text { font-weight: 700; opacity: 0; animation: zzz 2.7s infinite; }
.zzz text:nth-child(2) { animation-delay: 0.5s; }
.zzz text:nth-child(3) { animation-delay: 1s; }
@keyframes zzz {
  0% { opacity: 0; transform: translateY(10px); }
  30%, 60% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-10px); }
}

@media (prefers-reduced-motion: reduce) {
  .zzz text { opacity: 1; }
}
</style>
