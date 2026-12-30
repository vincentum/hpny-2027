<script setup>
import { config } from '../config.js'
import CouponCard from './CouponCard.vue'
import DogPup from './DogPup.vue'
import FxCanvas from './FxCanvas.vue'
import SaveCard from './SaveCard.vue'

defineProps({ coupons: Array, sleep: String, bubble: String })
defineEmits(['pet'])
</script>

<template>
  <main class="screen end">
    <FxCanvas fireworks keep-clear=".sign, .end h1, .end .lead, .coupon" />
    <header>
      <div class="sign">
        <p>{{ config.end.greeting }}</p>
        <strong :aria-label="config.end.year"><span v-for="(digit, i) in config.end.year" :key="i" :style="{ animationDelay: `${i * 0.18}s` }">{{ digit }}</span></strong>
      </div>
      <h1>{{ config.end.title }}</h1>
      <p class="lead">{{ config.end.text }}</p>
    </header>
    <div class="list">
      <CouponCard v-for="gift in coupons" :key="gift.id" :gift="gift" compact />
    </div>
    <div class="bottom">
      <DogPup class="pup" mood="jump" :sleep="sleep" :bubble="bubble" @pet="$emit('pet')" />
      <SaveCard :coupons="coupons" />
    </div>
  </main>
</template>

<style scoped>
.end { grid-template-rows: auto auto 1fr; row-gap: clamp(8px, 2.2vh, 20px); }
header, .list, .bottom { position: relative; z-index: 1; }
header { text-shadow: 0 2px 8px #141736; }
.list { display: grid; gap: clamp(7px, 1.5vh, 14px); }
.bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
.pup { width: min(50vw, 24vh, 210px); }
/* เผื่อที่ให้หมากระโดด บอลลูนจะได้ไม่บังหน้า */
.pup :deep(.bubble) { bottom: 120%; }
.sign { color: var(--gold); text-align: center; text-shadow: 0 3px 0 #8a3b2e; }
.sign p { margin: 0; font-size: 22px; font-weight: 700; line-height: 1.4; }
.sign strong { display: block; font-size: 76px; line-height: 1.05; letter-spacing: 0.04em; }
.sign span { display: inline-block; animation: hop 2.8s ease-in-out infinite; }
@keyframes hop { 0%, 40%, 100% { transform: none; } 12% { transform: translateY(-7px) rotate(-3deg); } }

/* จอเตี้ย: ป้ายเหลือบรรทัดเดียว และบอลลูนไปอยู่ข้างหัวหมา */
@media (max-height: 760px) {
  .sign { display: flex; justify-content: center; align-items: baseline; gap: 10px; }
  .sign p { font-size: 20px; }
  .sign strong { font-size: 28px; line-height: 1.2; }
  .end { row-gap: 8px; }
  .end .pup { width: 20vh; margin-left: 12px; }
  .pup :deep(.bubble) { right: auto; bottom: 64px; left: 98%; }
  .pup :deep(.bubble)::after {
    right: auto;
    bottom: 11px;
    left: -9px;
    border-width: 8px 10px 8px 0;
    border-color: transparent var(--cream) transparent transparent;
  }
}
</style>
