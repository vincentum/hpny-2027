<script setup>
defineProps({ kind: { type: String, required: true } })
</script>

<template>
  <svg class="art" viewBox="0 0 100 100" aria-hidden="true">
    <template v-if="kind === 'coffee'">
      <path d="M38 26c-5-6 5-9 0-16M54 26c-5-6 5-9 0-16" fill="none" stroke="#c9a27a" stroke-width="4" stroke-linecap="round" />
      <path d="M70 46h8c16 0 16 26-4 26h-8" fill="none" stroke="#d8383a" stroke-width="7" />
      <path d="M18 36h56v28c0 14-10 22-28 22S18 78 18 64Z" fill="#e8504c" />
      <ellipse cx="46" cy="36" rx="28" ry="8" fill="#fff3d6" />
      <ellipse cx="46" cy="37" rx="22" ry="5.5" fill="#7a4a27" />
      <path d="M46 74c-12-7-10-16-4-16 3 0 4 3 4 3s1-3 4-3c6 0 8 9-4 16Z" fill="#fff3d6" />
      <ellipse cx="46" cy="91" rx="36" ry="5" fill="#f0c987" />
    </template>

    <template v-else-if="kind === 'dessert'">
      <path d="M14 58 74 36c8 4 13 11 14 22Z" fill="#ffc9c4" />
      <path d="M14 58h74v12H14z" fill="#f7cf8b" />
      <path d="M14 69h74v6H14z" fill="#e8504c" />
      <path d="M14 74h74v10c0 3-2 5-5 5H19c-3 0-5-2-5-5Z" fill="#f7cf8b" />
      <path d="M14 58h74v5c-5 6-10 6-14 0-4 7-10 7-14 0-5 6-10 6-14 0-5 6-11 6-15 0-5 5-12 4-17 0Z" fill="#ffc9c4" />
      <path d="M60 40c-15-9-11-23 1-22 12-2 17 12 2 23Z" fill="#d8383a" />
      <path d="M52 19c4-5 7-3 9-8 2 5 6 3 9 7-5 4-12 5-18 1Z" fill="#58a56b" />
      <path d="M57 26v1M63 25v1M60 32v1" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round" />
    </template>

    <template v-else-if="kind === 'grill'">
      <path d="M32 26c-5-6 5-9 0-16M50 22c-5-6 5-9 0-16M68 26c-5-6 5-9 0-16" fill="none" stroke="#cbb29b" stroke-width="4" stroke-linecap="round" />
      <path d="M16 52h68l-8 26c-2 6-6 8-12 8H36c-6 0-10-2-12-8Z" fill="#a34a35" />
      <path d="M34 66h32v9c0 3-2 4-4 4H38c-2 0-4-1-4-4Z" fill="#4a1f22" />
      <path d="M40 79c-2-7 4-7 4-12 5 3 4 6 6 7 1-2 1-4 3-6 5 4 6 8 4 11Z" fill="#ffb53c" />
      <rect x="10" y="44" width="80" height="10" rx="5" fill="#5b4a56" />
      <path d="M20 44c-2-12 8-15 15-12 8 2 14 3 13 12Z" fill="#b5413c" />
      <path d="M25 40c3-5 10-5 17-1" fill="none" stroke="#ffd9c4" stroke-width="3.4" stroke-linecap="round" />
      <path d="M52 44c-1-10 7-14 14-12 9 1 16 4 14 12Z" fill="#8f3430" />
      <path d="M57 40c4-5 12-4 18 0" fill="none" stroke="#ffd9c4" stroke-width="3.4" stroke-linecap="round" />
    </template>

    <template v-else-if="kind === 'hug'">
      <path d="M50 88C8 62 10 24 32 22c11-1 18 11 18 11s7-12 18-11c22 2 24 40-18 66Z" fill="#e8504c" />
      <path d="M24 38c1-5 4-8 8-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55" />
      <path d="M36 47c2-5 7-5 9 0M56 47c2-5 7-5 9 0" fill="none" stroke="#5a1a22" stroke-width="3.4" stroke-linecap="round" />
      <path d="M46 53c2 4 7 4 9 0" fill="none" stroke="#5a1a22" stroke-width="3" stroke-linecap="round" />
      <path d="M12 58c4 14 18 18 32 12M88 58c-4 14-18 18-32 12" fill="none" stroke="#b9272d" stroke-width="9" stroke-linecap="round" />
      <path d="M82 20v-9M77.500 15.500h9M14 21v-7M10.500 17.500h7" stroke="#ffc446" stroke-width="3.4" stroke-linecap="round" />
    </template>

    <template v-else>
      <!-- พัดลมมือถือกับกล่องของขวัญทอง -->
      <rect x="6" y="60" width="46" height="34" rx="6" fill="#e9a92f" />
      <rect x="2" y="50" width="54" height="14" rx="5" fill="#ffcf5c" />
      <path d="M24 50h10v44H24z" fill="#d8383a" />
      <path d="M29 51c-14 1-20-10-15-15 6-5 15 4 15 15Zm0 0c14 1 20-10 15-15-6-5-15 4-15 15Z" fill="#ea524e" />
      <rect x="59" y="56" width="17" height="38" rx="8" fill="#ea524e" />
      <circle cx="67.500" cy="70" r="3.500" fill="#fff3d6" />
      <circle cx="67.500" cy="32" r="27" fill="#fff8e8" stroke="#ea524e" stroke-width="5" />
      <g class="blades" fill="#f5b942">
        <path d="M67.500 32c-13-5-11-20 0-20 7 1 7 12 0 20Z" />
        <path d="M67.500 32c-13-5-11-20 0-20 7 1 7 12 0 20Z" transform="rotate(120 67.500 32)" />
        <path d="M67.500 32c-13-5-11-20 0-20 7 1 7 12 0 20Z" transform="rotate(240 67.500 32)" />
      </g>
      <circle cx="67.500" cy="32" r="15" fill="none" stroke="#e7cfa6" stroke-width="1.800" />
      <circle cx="67.500" cy="32" r="5" fill="#ea524e" />
    </template>
  </svg>
</template>

<style scoped>
.art { display: block; width: 100%; overflow: visible; }
.blades { transform-origin: 67.5px 32px; animation: spin 1.1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
