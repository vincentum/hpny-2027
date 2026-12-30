<script setup>
defineProps({ moon: Boolean })

// เว้นแถบหัวข้อ (8-25%) ไว้ ดาวหลังตัวหนังสือจะดูเหมือนวรรณยุกต์
const stars = Array.from({ length: 34 }, (_, i) => ({
  left: `${(i * 37.7 + 5) % 98}%`,
  top: `${i % 7 === 0 ? 2 + (i % 5) : 26 + ((i * 23.3) % 40)}%`,
  size: `${2 + (i % 3)}px`,
  delay: `${-(i % 9) * 0.5}s`,
}))
// วางหลอดไฟบนเส้นโค้งเดียวกับสายไฟ (สองช่วง ช่วงละ 210 หน่วย)
const colors = ['#ffd166', '#ff6b5e', '#7ee0c3', '#ffd166', '#ff9ecb', '#8fb8ff']
const bulbs = Array.from({ length: 10 }, (_, i) => {
  const t = ((i % 5) + 0.5) / 5
  const [from, to] = i < 5 ? [8, 24] : [24, 8]
  const y = (1 - t) ** 2 * from + 2 * t * (1 - t) * 74 + t ** 2 * to
  return [-5 + 210 * (Math.floor(i / 5) + t), y + 3, colors[i % colors.length]]
})
</script>

<template>
  <div class="sky" aria-hidden="true">
    <i v-for="(s, i) in stars" :key="i" class="star" :style="{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }"></i>

    <svg class="moon" :class="{ hidden: !moon }" viewBox="0 0 60 60"><path d="M40 6a26 26 0 1 0 14 34A22 22 0 0 1 40 6Z" fill="#ffe7ae" /></svg>

    <svg class="lights" viewBox="0 0 410 70">
      <path d="M-5 8Q100 74 205 24Q310 74 415 8" fill="none" stroke="#0c0f26" stroke-width="3" />
      <g v-for="([x, y, c], i) in bulbs" :key="i" class="bulb" :style="{ animationDelay: `${(i % 3) * -0.7}s` }">
        <circle :cx="x" :cy="y + 8" r="13" :fill="c" opacity=".2" />
        <rect :x="x - 3.5" :y="y - 4" width="7" height="7" rx="2" fill="#0c0f26" />
        <path :d="`M${x} ${y + 17}c-8-5-8-15 0-15s8 10 0 15Z`" :fill="c" />
      </g>
    </svg>

    <svg class="ground" viewBox="0 0 400 260" preserveAspectRatio="none">
      <path d="M0 70Q100 20 210 54Q310 84 400 44V260H0Z" fill="#4a2c5c" />
      <path d="M0 104Q130 54 260 88Q340 108 400 86V260H0Z" fill="#37214b" />
    </svg>
    <svg class="town" viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice">
      <g fill="#2c2050">
        <path d="M14 90V48l24-20 24 20v42ZM74 90V60l18-15 18 15v30ZM292 90V52l22-18 22 18v38ZM344 90V40l24-20 24 20v50Z" />
      </g>
      <g fill="#ffcf6e">
        <rect x="26" y="54" width="9" height="11" rx="2" /><rect x="42" y="54" width="9" height="11" rx="2" />
        <rect x="87" y="64" width="10" height="10" rx="2" /><rect x="308" y="58" width="11" height="11" rx="2" />
        <rect x="356" y="48" width="9" height="11" rx="2" /><rect x="372" y="48" width="9" height="11" rx="2" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.sky {
  position: fixed;
  z-index: 0;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  overflow: hidden;
  background: linear-gradient(#141736 0%, #2a2358 42%, #683a69 72%, #a4566a 100%);
}
.star { position: absolute; border-radius: 50%; background: #fff3d6; animation: twinkle 3.4s ease-in-out infinite; }
@keyframes twinkle { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.25; } }
.moon { position: absolute; top: 27%; right: 26px; width: 48px; transition: opacity 0.3s; }
.hidden { opacity: 0; }
.lights { position: absolute; top: env(safe-area-inset-top); left: 50%; width: 100%; max-width: 460px; transform: translateX(-50%); overflow: visible; }
.bulb { animation: glow 2.1s ease-in-out infinite; }
@keyframes glow { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }
.ground { position: absolute; bottom: 0; left: 0; width: 100%; height: 36%; }
.town { position: absolute; bottom: 27.5%; left: 0; width: 100%; height: 90px; overflow: visible; }
</style>
