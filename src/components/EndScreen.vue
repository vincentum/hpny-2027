<script setup>
import { config } from '../config.js'
import CouponCard from './CouponCard.vue'
import DogPup from './DogPup.vue'
import FxCanvas from './FxCanvas.vue'

defineProps({ coupons: Array, sleep: String, bubble: String })
defineEmits(['pet'])
</script>

<template>
  <main class="screen end">
    <FxCanvas fireworks />
    <header>
      <h1>{{ config.end.title }}</h1>
      <p class="lead">{{ config.end.text }}</p>
    </header>
    <div class="list">
      <CouponCard v-for="gift in coupons" :key="gift.id" :gift="gift" compact />
    </div>
    <DogPup class="pup" mood="jump" :sleep="sleep" :bubble="bubble" @pet="$emit('pet')" />
  </main>
</template>

<style scoped>
.end { grid-template-rows: auto auto 1fr; row-gap: clamp(8px, 2.2vh, 20px); }
header, .list, .pup { position: relative; z-index: 1; }
header { text-shadow: 0 2px 8px #141736; }
.list { display: grid; gap: clamp(7px, 1.5vh, 14px); }
.pup { align-self: end; justify-self: center; width: min(58vw, 26vh, 240px); }
@media (max-height: 640px) {
  .end .pup { width: 20vh; }
}
</style>
