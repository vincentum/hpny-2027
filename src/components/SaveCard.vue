<script setup>
import { nextTick, ref } from 'vue'
import { config } from '../config.js'
import { makeCard } from '../composables/makeCard.js'
import BouquetArt from './BouquetArt.vue'
import DogPup from './DogPup.vue'
import GiftArt from './GiftArt.vue'

const props = defineProps({ coupons: Array })

const FILE_NAME = 'happy-new-year.png'
const status = ref('closed') // closed | making | ready | failed
const image = ref('')
const canShare = ref(false)
const canDownload = ref(false)
const parts = ref(null)
let file
let openedAt = 0

const ua = navigator.userAgent
const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
const inApp = /Instagram|FBAN|FBAV|Line\//.test(ua)

async function open() {
  if (status.value !== 'closed') return
  status.value = 'making'
  openedAt = Date.now()
  await nextTick()
  try {
    const { blob, url } = await makeCard({
      coupons: props.coupons,
      artSvgs: [...parts.value.querySelectorAll('.art')],
      dogSvg: parts.value.querySelector('.dog svg'),
      bouquetSvg: parts.value.querySelector('.bouquet'),
      lightsSvg: document.querySelector('.sky .lights'),
      townSvg: document.querySelector('.sky .town'),
    })
    if (status.value !== 'making') return // ปิดไปก่อนรูปเสร็จ
    file = new File([blob], FILE_NAME, { type: 'image/png' })
    image.value = url
    canShare.value = !!navigator.canShare?.({ files: [file] })
    // ดาวน์โหลดตรงใช้ไม่ได้ใน iPhone และในเบราว์เซอร์ของแอป
    canDownload.value = !canShare.value && !isIOS && !inApp
    status.value = 'ready'
  } catch {
    if (status.value === 'making') status.value = 'failed'
  }
}

async function share() {
  try {
    await navigator.share({ files: [file] })
  } catch (error) {
    // กดยกเลิกเองไม่ใช่ปัญหา นอกนั้นซ่อนปุ่มแล้วให้แตะค้างที่รูปแทน
    if (error.name !== 'AbortError') canShare.value = false
  }
}

function close() {
  // ปุ่มปิดอาจทับตำแหน่งปุ่มที่เพิ่งกด กันแตะรัวแล้วปิดเอง
  if (Date.now() - openedAt < 700) return
  status.value = 'closed'
}
</script>

<template>
  <button type="button" class="main-button open-save" @click="open">{{ config.save.open }}</button>

  <Teleport to="body">
    <Transition name="fade">
      <div v-if="status !== 'closed'" class="sheet" role="dialog" aria-modal="true" :aria-label="config.save.open">
        <!-- ต้นแบบสำหรับวาดลงรูป ไม่แสดงบนจอ -->
        <div ref="parts" class="parts" aria-hidden="true" inert>
          <GiftArt v-for="gift in coupons" :key="gift.id" :kind="gift.art" />
          <DogPup mood="jump" />
          <BouquetArt />
        </div>

        <p v-if="status === 'making'" class="lead">{{ config.save.making }}</p>
        <p v-else-if="status === 'failed'" class="lead">{{ config.save.failed }}</p>
        <template v-else>
          <img :src="image" :alt="config.end.title" />
          <p class="hint">{{ canShare || canDownload ? config.save.hint : config.save.hintOnly }}</p>
        </template>

        <div class="actions">
          <button v-if="status === 'ready' && canShare" type="button" class="main-button" @click="share">{{ config.save.save }}</button>
          <a v-else-if="status === 'ready' && canDownload" class="main-button" :href="image" :download="FILE_NAME">{{ config.save.save }}</a>
          <button type="button" class="close" @click="close">{{ config.save.close }}</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.open-save { width: auto; min-height: 52px; margin: 0; padding: 6px 18px; font-size: 17px; white-space: nowrap; }
.sheet {
  position: fixed;
  z-index: 20;
  top: 0; right: 0; bottom: 0; left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: calc(16px + env(safe-area-inset-top)) 20px calc(16px + env(safe-area-inset-bottom));
  background: rgba(10, 9, 30, 0.94);
}
img {
  flex: 0 1 auto;
  min-height: 0;
  max-width: 100%;
  border-radius: 18px;
  object-fit: contain;
  -webkit-touch-callout: default;
  -webkit-user-select: auto;
  user-select: auto;
}
.hint { margin: 0; font-size: 15px; line-height: 1.6; text-align: center; white-space: pre-line; }
.actions { display: flex; align-items: center; justify-content: center; gap: 10px; }
.actions .main-button { width: auto; min-width: 170px; margin: 0; text-align: center; text-decoration: none; }
.close {
  min-width: 72px;
  min-height: 48px;
  border: 0;
  background: none;
  color: var(--cream);
  font: inherit;
  font-size: 17px;
  cursor: pointer;
}
.parts { position: absolute; left: -9999px; width: 100px; visibility: hidden; }
</style>
