<script setup>
import { ref } from 'vue'
import NightSky from './components/NightSky.vue'
import OpeningScreen from './components/OpeningScreen.vue'
import FlowerScreen from './components/FlowerScreen.vue'
import IntroScreen from './components/IntroScreen.vue'
import OpenScreen from './components/OpenScreen.vue'
import EndScreen from './components/EndScreen.vue'
import { TOTAL, useGifts } from './composables/useGifts.js'
import { useDog } from './composables/useDog.js'

const { prizes, opened, collected, commit } = useGifts()
const screen = ref(opened.value >= TOTAL ? 'end' : opened.value > 0 ? 'open' : 'opening')
const { sleep, bubble, pet, greet } = useDog(screen)

// แตะรัวตอนออกจากหน้าดอกไม้ ต้องไม่กดปุ่มของหน้าถัดไปตามไปด้วย
let introAt = 0
function toIntro() {
  introAt = Date.now()
  screen.value = 'intro'
}
function toOpen() {
  if (Date.now() - introAt > 700) screen.value = 'open'
}
</script>

<template>
  <NightSky :moon="screen === 'intro'" />
  <Transition name="fade" mode="out-in">
    <OpeningScreen v-if="screen === 'opening'" @done="screen = 'flowers'" />
    <FlowerScreen v-else-if="screen === 'flowers'" :sleep="sleep" :bubble="bubble" @pet="pet" @shown="greet" @done="toIntro" />
    <IntroScreen v-else-if="screen === 'intro'" :sleep="sleep" :bubble="bubble" @pet="pet" @start="toOpen" />
    <OpenScreen
      v-else-if="screen === 'open'"
      :prizes="prizes"
      :opened="opened"
      :collected="collected"
      :sleep="sleep"
      :bubble="bubble"
      @pet="pet"
      @reveal="commit"
      @finish="screen = 'end'"
    />
    <EndScreen v-else :coupons="collected" :sleep="sleep" :bubble="bubble" @pet="pet" />
  </Transition>
</template>
