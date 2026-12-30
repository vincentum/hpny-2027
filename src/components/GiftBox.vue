<script setup>
defineProps({
  tone: { type: String, default: 'red' }, // red | cream | gold
  open: Boolean,
})
</script>

<template>
  <svg class="box" :class="[`tone-${tone}`, { open }]" viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="190" rx="84" ry="8" fill="#160f26" opacity=".4" />
    <ellipse class="glow" cx="100" cy="86" rx="64" ry="15" fill="#ffe9a8" />
    <rect x="28" y="84" width="144" height="104" rx="14" class="base" />
    <path d="M28 100h144v14H28z" fill="#3a1420" opacity=".16" />
    <rect x="86" y="84" width="28" height="104" class="ribbon" />
    <path d="M42 126v44" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28" />
    <g class="lid">
      <rect x="18" y="64" width="164" height="36" rx="11" class="top" />
      <rect x="84" y="64" width="32" height="36" class="ribbon" />
      <path d="M100 64C66 66 44 44 54 26c10-17 42 2 46 38Z" class="bow" />
      <path d="M100 64c34 2 56-20 46-38-10-17-42 2-46 38Z" class="bow" />
      <path d="M92 56C76 54 64 44 66 35M108 56c16-2 28-12 26-21" fill="none" class="crease" stroke-width="4" stroke-linecap="round" />
      <rect x="87" y="50" width="26" height="20" rx="9" class="knot" />
      <path d="M32 74h28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4" />
    </g>
  </svg>
</template>

<style scoped>
.box { display: block; width: 100%; overflow: visible; }
.tone-red { --base: #cf3337; --top: #ea524e; --ribbon: #ffd166; --bow: #ffdc85; --deep: #d99a2b; }
.tone-cream { --base: #f3dcb2; --top: #fff0d2; --ribbon: #d8383a; --bow: #ee5a55; --deep: #a8242a; }
.tone-gold { --base: #e9a92f; --top: #ffcf5c; --ribbon: #c92f35; --bow: #ea524e; --deep: #951f27; }
.base { fill: var(--base); }
.top { fill: var(--top); }
.ribbon { fill: var(--ribbon); }
.bow { fill: var(--bow); }
.crease { stroke: var(--deep); }
.knot { fill: var(--deep); }
.lid {
  transform-origin: 176px 96px;
  transition: transform 0.5s cubic-bezier(0.3, 1.3, 0.5, 1), opacity 0.35s 0.2s;
}
.glow { opacity: 0; transition: opacity 0.3s; }
.open .lid { transform: translate(46px, -34px) rotate(58deg); opacity: 0; }
.open .glow { opacity: 1; }
</style>
