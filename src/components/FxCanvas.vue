<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { reducedMotion } from '../composables/motion.js'

const props = defineProps({
  // true = ยิงพลุต่อเนื่อง, false = รอเรียก confetti() หรือ shoot()
  fireworks: Boolean,
  // selector ของส่วนที่ต้องอ่านง่าย พลุจะไม่แตกตรงนั้นและประกายที่ลอยผ่านจะจางลง
  keepClear: String,
})

const MAX_PARTICLES = 800
const COLORS = ['#ffd166', '#ff6b5e', '#fff3d6', '#7ee0c3', '#8fb8ff', '#ff9ecb', '#c9a2ff']
const pick = (list) => list[Math.floor(Math.random() * list.length)]
const between = (a, b) => a + Math.random() * (b - a)

const canvas = ref(null)
let ctx
let width = 0
let height = 0
let particles = []
let rockets = []
let frame = 0
let last = 0
let untilLaunch = 0.2
let clearAreas = []
let untilMeasure = 0

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = canvas.value.clientWidth
  height = canvas.value.clientHeight
  canvas.value.width = Math.round(width * dpr)
  canvas.value.height = Math.round(height * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  if (props.fireworks && reducedMotion()) drawStill()
}

// วัดจากตัวหนังสือจริง ไม่ใช่กรอบเต็มความกว้าง
function measure() {
  untilMeasure = 0.5
  if (!props.keepClear) return
  clearAreas = [...document.querySelectorAll(props.keepClear)].map((el) => {
    const range = document.createRange()
    range.selectNodeContents(el)
    return el.matches('.coupon') ? el.getBoundingClientRect() : range.getBoundingClientRect()
  })
}

const distance = (r, x, y) =>
  Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))

// 1 = สว่างเต็มที่ และจางลงเมื่อเข้าใกล้ข้อความ
function visibility(x, y) {
  let v = 1
  for (const r of clearAreas) v = Math.min(v, 0.08 + 0.92 * Math.max(0, (distance(r, x, y) - 10) / 24))
  return Math.min(1, v)
}

function burstPoint() {
  let best = { x: width / 2, y: height * 0.8, room: -1 }
  for (let i = 0; i < 30; i++) {
    const x = between(width * 0.08, width * 0.92)
    const y = between(height * 0.08, height * (clearAreas.length ? 0.86 : 0.7))
    const room = clearAreas.reduce((d, r) => Math.min(d, distance(r, x, y)), Infinity)
    if (room > 40) return { x, y }
    if (room > best.room) best = { x, y, room }
  }
  return best
}

function launch() {
  const { x, y: targetY } = burstPoint()
  const y = height + 10
  rockets.push({
    x,
    y,
    targetY,
    vy: -(y - targetY) / 0.8,
    color: pick(COLORS),
  })
}

// linger = ประกายค้างนานกี่เท่าของปกติ
function explode(x, y, color, scale = 1, linger = 1) {
  const count = Math.min(Math.round(between(48, 68)), MAX_PARTICLES - particles.length)
  const second = pick(COLORS)
  const power = between(150, 250) * scale
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + between(-0.08, 0.08)
    const speed = power * (i % 3 === 0 ? between(0.35, 0.6) : between(0.8, 1.05))
    const life = between(1.1, 1.9) * linger
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 95 / linger ** 2,
      drag: 1.5,
      life,
      maxLife: life,
      size: between(1.8, 3),
      color: i % 3 === 0 ? second : color,
    })
  }
}

// ยิงพลุลูกเดียวไปที่ตำแหน่ง (สัดส่วนของจอ 0-1) แล้วเรียก onBurst ตอนแตก
function shoot(fx, fy, color, { onBurst, big = false, linger = 1 } = {}) {
  const x = width * fx
  const targetY = height * fy
  if (reducedMotion()) {
    particles = []
    explode(x, targetY, color)
    for (let i = 0; i < 24; i++) step(1 / 60)
    draw()
    onBurst?.()
    return
  }
  const y = height + 10
  rockets.push({ x, y, targetY, vy: -(y - targetY) / 0.85, color, big, linger, onBurst })
  start()
}

function confetti(x, y, amount = 90) {
  if (reducedMotion()) return
  const count = Math.min(amount, MAX_PARTICLES - particles.length)
  for (let i = 0; i < count; i++) {
    const angle = between(-Math.PI * 0.92, -Math.PI * 0.08)
    const speed = between(220, 620)
    const life = between(1.7, 2.8)
    particles.push({
      paper: true,
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 560,
      drag: 1.4,
      life,
      maxLife: life,
      size: between(6, 11),
      spin: between(-9, 9),
      angle: between(0, 6),
      color: pick(COLORS),
    })
  }
  start()
}

function step(dt) {
  if (props.keepClear && (untilMeasure -= dt) <= 0) measure()
  if (props.fireworks) {
    untilLaunch -= dt
    if (untilLaunch <= 0) {
      if (particles.length < MAX_PARTICLES - 70) launch()
      untilLaunch = between(0.3, 0.65)
    }
  }

  rockets = rockets.filter((r) => {
    r.y += r.vy * dt
    if (r.y > r.targetY) return true
    explode(r.x, r.y, r.color, r.big ? 1.7 : 1, r.linger)
    if (r.big) explode(r.x, r.y, r.color, 1.15, r.linger)
    r.onBurst?.()
    return false
  })

  particles = particles.filter((p) => {
    const slow = Math.exp(-p.drag * dt)
    p.vx *= slow
    p.vy = p.vy * slow + p.gravity * dt
    p.x += p.vx * dt
    p.y += p.vy * dt
    if (p.paper) p.angle += p.spin * dt
    p.life -= dt
    return p.life > 0 && p.y < height + 30
  })
}

function streak(x, y, dx, dy, size, color) {
  ctx.strokeStyle = color
  ctx.lineWidth = size
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x - dx, y - dy)
  ctx.stroke()
}

function draw() {
  ctx.clearRect(0, 0, width, height)
  ctx.lineCap = 'round'

  for (const r of rockets) {
    ctx.globalAlpha = 0.9 * visibility(r.x, r.y)
    streak(r.x, r.y, 0, -22, 2.5, r.color)
  }

  for (const p of particles) {
    ctx.globalAlpha = Math.min(1, (p.life / p.maxLife) * 1.5) * visibility(p.x, p.y)
    if (p.paper) {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.scale(1, Math.cos(p.angle * 1.7))
      ctx.fillStyle = p.color
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66)
      ctx.restore()
    } else {
      streak(p.x, p.y, p.vx * 0.06, p.vy * 0.06, p.size, p.color)
    }
  }
  ctx.globalAlpha = 1
}

// ลดการเคลื่อนไหว: วาดพลุนิ่งๆ ภาพเดียว
function drawStill() {
  particles = []
  measure()
  for (const color of [COLORS[0], COLORS[1], COLORS[4]]) {
    const { x, y } = burstPoint()
    explode(x, y, color)
  }
  untilLaunch = 99
  for (let i = 0; i < 24; i++) step(1 / 60)
  rockets = []
  draw()
}

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.034)
  last = now
  step(dt)
  draw()
  frame = props.fireworks || particles.length || rockets.length ? requestAnimationFrame(tick) : 0
}

function start() {
  if (frame || document.hidden) return
  last = performance.now()
  frame = requestAnimationFrame(tick)
}

function stop() {
  cancelAnimationFrame(frame)
  frame = 0
}

function onVisibility() {
  if (document.hidden) stop()
  else if ((props.fireworks && !reducedMotion()) || particles.length || rockets.length) start()
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  resize()
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVisibility)
  if (props.fireworks && !reducedMotion()) start()
  // ฟอนต์มาแล้วขนาดข้อความเปลี่ยน ภาพนิ่งต้องวาดใหม่
  if (props.fireworks && reducedMotion()) document.fonts?.ready.then(() => canvas.value && drawStill())
})

onUnmounted(() => {
  stop()
  window.removeEventListener('resize', resize)
  document.removeEventListener('visibilitychange', onVisibility)
})

defineExpose({ confetti, shoot })
</script>

<template>
  <canvas ref="canvas" class="fx" aria-hidden="true"></canvas>
</template>

<style scoped>
.fx {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
