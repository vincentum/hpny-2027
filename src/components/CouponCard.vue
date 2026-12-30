<script setup>
import GiftArt from './GiftArt.vue'

defineProps({
  gift: { type: Object, required: true },
  compact: Boolean,
})
</script>

<template>
  <article class="coupon" :class="{ compact, special: gift.label }">
    <div class="picture"><GiftArt :kind="gift.art" /></div>
    <div class="words">
      <p v-if="gift.label" class="label">{{ gift.label }}</p>
      <h2>{{ gift.name }}</h2>
      <!-- ตัดบรรทัดตรงเว้นวรรคก่อน คำสั้นๆ จะได้ไม่ตกไปอยู่บรรทัดเดียว -->
      <p class="note"><template v-for="part in gift.note.split(' ')" :key="part"><span>{{ part }}</span>{{ ' ' }}</template></p>
    </div>
  </article>
</template>

<style scoped>
.coupon {
  --paper: #fff6e3;
  --cut: 11px;
  --cut-y: 56%;
  color: var(--ink);
  text-align: center;
  /* รอยปรุสองข้างแบบคูปอง */
  background:
    radial-gradient(circle at 0 var(--cut-y), transparent var(--cut), var(--paper) calc(var(--cut) + 0.6px)) left / 51% 100% no-repeat,
    radial-gradient(circle at 100% var(--cut-y), transparent var(--cut), var(--paper) calc(var(--cut) + 0.6px)) right / 51% 100% no-repeat;
  border-radius: 24px;
  filter: drop-shadow(0 6px 0 rgba(20, 12, 34, 0.35));
}
.special { --paper: #ffebb5; }
.coupon:not(.compact) { display: grid; grid-template-rows: 56fr 44fr; }
.picture { display: grid; place-items: center; padding: 14px 0 10px; }
.picture .art { width: clamp(84px, 17vh, 132px); }
.words {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 0 18px;
  padding: 12px 0 16px;
  border-top: 3px dashed #e2bf8a;
}
h2 { margin: 0; font-size: 25px; font-weight: 700; line-height: 1.6; color: var(--red-deep); }
.note { margin: 0; font-size: 17px; line-height: 1.65; }
.note span { display: inline-block; }
.label { margin: 0; font-size: 18px; font-weight: 700; line-height: 1.5; letter-spacing: 0.06em; color: #8a4b00; }

.compact { --cut: 8px; --cut-y: 50%; display: flex; align-items: center; text-align: left; border-radius: 18px; padding: 6px 16px 6px 18px; }
.compact .picture { flex: none; padding: 0 14px 0 0; }
.compact .picture .art { width: clamp(50px, 8.4vh, 68px); }
.compact .words { flex: 1; min-width: 0; margin: 0; padding: 2px 0 2px 14px; border: 0; border-left: 3px dashed #e2bf8a; }
.compact h2 { font-size: 18px; line-height: 1.55; }
.compact .note { font-size: 14px; line-height: 1.6; }
.compact .label { font-size: 13px; line-height: 1.5; }
.special .words { border-color: #d69a35; }
@media (max-height: 640px) {
  .compact { padding-top: 3px; padding-bottom: 3px; }
  .compact h2 { font-size: 17px; line-height: 1.5; }
  .compact .note { font-size: 13px; line-height: 1.5; }
  .compact .label { font-size: 12px; line-height: 1.4; }
}
</style>
