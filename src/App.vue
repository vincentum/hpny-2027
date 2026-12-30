<script setup>
import { ref } from 'vue'
import NightSky from './components/NightSky.vue'
import IntroScreen from './components/IntroScreen.vue'
import OpenScreen from './components/OpenScreen.vue'
import EndScreen from './components/EndScreen.vue'
import { TOTAL, useGifts } from './composables/useGifts.js'
import { useDog } from './composables/useDog.js'

const { prizes, opened, collected, commit } = useGifts()
const screen = ref(opened.value >= TOTAL ? 'end' : opened.value > 0 ? 'open' : 'intro')
const { sleep, bubble, pet } = useDog(screen)
</script>

<template>
  <NightSky :moon="screen === 'intro'" />
  <Transition name="fade" mode="out-in">
    <IntroScreen v-if="screen === 'intro'" :sleep="sleep" :bubble="bubble" @pet="pet" @start="screen = 'open'" />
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
