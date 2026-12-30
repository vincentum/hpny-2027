<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { config } from '../config.js'
import { reducedMotion } from '../composables/motion.js'
import DogPup from './DogPup.vue'

defineProps({ sleep: String, bubble: String })
defineEmits(['pet', 'start'])

const RUN_MS = 2300
const arrived = ref(reducedMotion())
let timer
onMounted(() => {
  if (!arrived.value) timer = setTimeout(() => (arrived.value = true), RUN_MS)
})
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <main class="screen intro" :class="{ arrived }">
    <header class="late">
      <h1>{{ config.intro.title }}</h1>
      <p class="lead">{{ config.intro.text }}</p>
    </header>
    <div class="runner" :style="{ animationDuration: `${RUN_MS}ms` }">
      <DogPup class="pup" carry :mood="arrived ? 'idle' : 'run'" :sleep="sleep" :bubble="bubble" @pet="$emit('pet')" />
    </div>
    <button type="button" class="main-button late" :disabled="!arrived" @click="$emit('start')">
      {{ config.intro.button }}
    </button>
  </main>
</template>

<style scoped>
.intro { grid-template-rows: auto 1fr auto; row-gap: 12px; padding-bottom: calc(44px + env(safe-area-inset-bottom)); }
header { padding-top: 5vh; }
.runner { align-self: end; padding-bottom: 5vh; animation: run-in cubic-bezier(0.25, 0.6, 0.4, 1) both; }
.pup { width: min(82%, 44vh); margin: 0 auto; }
@keyframes run-in { from { transform: translateX(-115%); } to { transform: none; } }
.late { opacity: 0; transform: translateY(12px); transition: opacity 0.5s, transform 0.5s; }
.arrived .late { opacity: 1; transform: none; }
.arrived .main-button.late { transition-delay: 0.25s; }
.arrived .main-button.late:active { transform: translateY(4px); transition: none; }
</style>
