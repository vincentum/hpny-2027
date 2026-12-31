<script setup>
import { config } from '../config.js'

// [x, y, ขนาด, หมุน] เรียงจากดอกหลังไปดอกหน้า
const flowers = [
  ['rose', 80, 27, 0.95, 10],
  ['rose', 20, 78, 0.85, -20],
  ['rose', 141, 76, 0.85, 30],
  ['peony', 43, 48, 0.95, 0],
  ['peony', 117, 46, 0.95, 20],
  ['rose', 51, 90, 1, 40],
  ['rose', 111, 89, 1, -15],
  ['peony', 80, 68, 1.12, 10],
]
const turns = (n, offset = 0) => Array.from({ length: n }, (_, i) => offset + (i * 360) / n)
</script>

<template>
  <svg class="bouquet" viewBox="0 0 160 200" role="img" :aria-label="config.a11y.bouquet">
    <!-- กระดาษห่อด้านหลัง -->
    <path d="M6 72 34 40l46-26 46 26 28 32-60 100H66Z" fill="#f3d3b0" />
    <path d="M14 76 40 48l40-22 40 22 26 28-54 92H68Z" fill="#fff0da" />

    <g fill="#4f9a63">
      <path d="M58 34C44 28 40 14 44 6c12 2 20 12 20 24ZM104 34c14-6 18-20 14-28-12 2-20 12-20 24Z" />
      <path d="M22 62C8 58 2 48 3 38c12 0 22 8 25 20ZM138 60c14-4 20-14 19-24-12 0-22 8-25 20Z" fill="#3f8354" />
      <path d="M28 98C14 104 4 100 0 92c8-8 20-8 30-2ZM132 98c14 6 24 2 28-6-8-8-20-8-30-2Z" />
    </g>
    <g fill="#fff8e8">
      <circle cx="62" cy="14" r="4" /><circle cx="70" cy="7" r="3.2" /><circle cx="98" cy="13" r="4" />
      <circle cx="91" cy="6" r="3.2" /><circle cx="18" cy="54" r="3.600" /><circle cx="143" cy="52" r="3.600" />
    </g>

    <g v-for="([kind, x, y, size, turn], i) in flowers" :key="i" :transform="`translate(${x} ${y}) rotate(${turn}) scale(${size})`">
      <template v-if="kind === 'rose'">
        <ellipse v-for="a in turns(5)" :key="`o${a}`" cy="-10" rx="13" ry="11" fill="#c9292f" stroke="#961a26" stroke-width="1.400" :transform="`rotate(${a})`" />
        <ellipse v-for="a in turns(3, 36)" :key="`m${a}`" cy="-6" rx="10.500" ry="8.500" fill="#e23f40" stroke="#a81f2a" stroke-width="1.400" :transform="`rotate(${a})`" />
        <circle r="7.500" fill="#c9292f" />
        <path d="M-2.500 1c0-4.500 6-4.500 6 0 0 5-9 5.500-9.500-1C-6.500-7.500 6-9 7.500-1" fill="none" stroke="#861522" stroke-width="1.800" stroke-linecap="round" />
      </template>
      <template v-else>
        <ellipse v-for="a in turns(9)" :key="`a${a}`" cy="-17" rx="9.500" ry="10" fill="#f59ab5" stroke="#e27c9b" stroke-width="1.200" :transform="`rotate(${a})`" />
        <ellipse v-for="a in turns(8, 20)" :key="`b${a}`" cy="-12" rx="8" ry="8.500" fill="#ffb9cc" stroke="#ee8fab" stroke-width="1.100" :transform="`rotate(${a})`" />
        <ellipse v-for="a in turns(6, 8)" :key="`c${a}`" cy="-7" rx="6.500" ry="7" fill="#ffd3df" stroke="#f3a3ba" stroke-width="1" :transform="`rotate(${a})`" />
        <ellipse v-for="a in turns(4, 30)" :key="`d${a}`" cy="-3" rx="4.500" ry="5" fill="#ffe9ef" stroke="#f3a3ba" stroke-width="0.900" :transform="`rotate(${a})`" />
        <circle r="2" fill="#ffd166" />
      </template>
    </g>

    <!-- กระดาษห่อด้านหน้ากับโบว์ -->
    <path d="M10 88c22 22 46 26 70 26s48-4 70-26l-52 82 10 26H52l10-26Z" fill="#ffe3bd" />
    <path d="M10 88c18 30 44 50 88 82l10 26H52l10-26Z" fill="#fff3d6" />
    <path d="M12 91c18 29 44 48 84 77" fill="none" stroke="#e8c79a" stroke-width="1.600" />
    <path d="M80 164c-20-16-34-12-32 0 2 11 18 10 32 0Zm0 0c20-16 34-12 32 0-2 11-18 10-32 0Z" fill="#d8383a" />
    <path d="M78 166 64 190l10-2 5 8 4-28ZM82 166l14 24-10-2-5 8-4-28Z" fill="#b9272d" />
    <circle cx="80" cy="165" r="6.500" fill="#f05f58" />
  </svg>
</template>

<style scoped>
.bouquet { display: block; overflow: visible; }
</style>
