import { config } from '../config.js'

// วาดรูปการ์ดสรุปเป็น PNG แนวตั้ง 1080x1920 สำหรับบันทึกลงเครื่อง
const W = 1080
const H = 1920
const FONT = "Mali, 'Sukhumvit Set', 'Noto Sans Thai', sans-serif"
const GOLD = '#ffd166'
const CREAM = '#fff3d6'
const INK = '#43261c'
const RED = '#b3232b'

// แปลง SVG ที่อยู่บนหน้าเว็บให้เป็นรูปที่วาดลง canvas ได้
function svgToImage(svg) {
  const copy = svg.cloneNode(true)
  // ส่วนที่ซ่อนด้วย CSS ต้องเอาออกเอง เพราะ CSS ไม่ติดไปด้วย
  copy.querySelectorAll('.lid, .zzz').forEach((el) => el.remove())
  const { width, height } = svg.viewBox.baseVal
  copy.setAttribute('width', width * 3)
  copy.setAttribute('height', height * 3)
  const image = new Image()
  const source = new XMLSerializer().serializeToString(copy)
  return new Promise((resolve, reject) => {
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('svg'))
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`
  })
}

function splitWords(text) {
  if (!window.Intl?.Segmenter) return [...text]
  return [...new Intl.Segmenter('th', { granularity: 'word' }).segment(text)].map((s) => s.segment)
}

// ตัดบรรทัดตรงเว้นวรรคก่อน ถ้ายังยาวไปค่อยตัดตามคำไทย
function wrap(ctx, text, maxWidth) {
  const fits = (t) => ctx.measureText(t).width <= maxWidth
  const lines = []
  let line = ''
  for (const phrase of text.split(/\s+/)) {
    const joined = line ? `${line} ${phrase}` : phrase
    if (fits(joined)) {
      line = joined
      continue
    }
    if (line) lines.push(line)
    line = ''
    if (fits(phrase)) {
      line = phrase
      continue
    }
    for (const word of splitWords(phrase)) {
      if (line && !fits(line + word)) {
        lines.push(line)
        line = ''
      }
      line += word
    }
  }
  if (line) lines.push(line)
  return lines
}

function couponPath(ctx, x, y, w, h) {
  const r = 40
  const cut = 20
  const mid = y + h / 2
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + r, r)
  ctx.lineTo(x + w, mid - cut)
  ctx.arc(x + w, mid, cut, -Math.PI / 2, Math.PI / 2, true)
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r)
  ctx.arcTo(x, y + h, x, y + h - r, r)
  ctx.lineTo(x, mid + cut)
  ctx.arc(x, mid, cut, Math.PI / 2, -Math.PI / 2, true)
  ctx.arcTo(x, y, x + r, y, r)
  ctx.closePath()
}

function firework(ctx, x, y, radius, color, inner) {
  ctx.lineCap = 'round'
  for (const [scale, count, c] of [[1, 26, color], [0.55, 16, inner]]) {
    ctx.strokeStyle = c
    ctx.lineWidth = 6
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(x + Math.cos(a) * radius * scale * 0.78, y + Math.sin(a) * radius * scale * 0.78)
      ctx.lineTo(x + Math.cos(a) * radius * scale, y + Math.sin(a) * radius * scale)
      ctx.stroke()
    }
  }
}

function drawSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, H)
  sky.addColorStop(0, '#141736')
  sky.addColorStop(0.42, '#2a2358')
  sky.addColorStop(0.72, '#683a69')
  sky.addColorStop(1, '#a4566a')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, W, H)

  ctx.fillStyle = CREAM
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.35 + (i % 4) * 0.15
    ctx.beginPath()
    ctx.arc((i * 407 + 60) % W, 760 + ((i * 251) % 640), 2.5 + (i % 3), 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 0.9
  firework(ctx, 130, 350, 105, '#ff9ecb', '#7ee0c3')
  firework(ctx, 955, 380, 120, '#8fb8ff', GOLD)
  ctx.globalAlpha = 1
}

export async function makeCard({ coupons, artSvgs, dogSvg, bouquetSvg, lightsSvg, townSvg }) {
  await Promise.all(
    ['500', '700'].map((weight) => document.fonts?.load(`${weight} 40px Mali`, 'สวัสดี Happy 2027')),
  ).catch(() => {}) // โหลดฟอนต์ไม่ได้ก็ใช้ฟอนต์ไทยของเครื่องแทน
  const [dog, bouquet, lights, town, ...arts] = await Promise.all(
    [dogSvg, bouquetSvg, lightsSvg, townSvg, ...artSvgs].map(svgToImage),
  )

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  const font = (weight, size) => (ctx.font = `${weight} ${size}px ${FONT}`)

  drawSky(ctx)
  ctx.drawImage(town, 0, 1330, W, W * (90 / 400))
  ctx.fillStyle = '#4a2c5c'
  ctx.beginPath()
  ctx.moveTo(0, 1570)
  ctx.bezierCurveTo(300, 1490, 520, 1530, 700, 1560)
  ctx.bezierCurveTo(860, 1585, 980, 1560, W, 1530)
  ctx.lineTo(W, H)
  ctx.lineTo(0, H)
  ctx.fill()
  ctx.fillStyle = '#37214b'
  ctx.beginPath()
  ctx.moveTo(0, 1680)
  ctx.bezierCurveTo(320, 1590, 640, 1640, W, 1660)
  ctx.lineTo(W, H)
  ctx.lineTo(0, H)
  ctx.fill()
  ctx.drawImage(lights, 0, 0, W, W * (70 / 410))

  // หัวข้อ
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const title = (text, y, size, color, shadow) => {
    font('700', size)
    if (shadow) {
      ctx.fillStyle = shadow
      ctx.fillText(text, W / 2, y + size * 0.045)
    }
    ctx.fillStyle = color
    ctx.fillText(text, W / 2, y)
  }
  title(config.end.greeting, 290, 62, GOLD, '#8a3b2e')
  title(config.end.year, 470, 200, GOLD, '#8a3b2e')
  title(config.end.title, 600, 78, CREAM)
  font('500', 48)
  ctx.fillText(config.end.text, W / 2, 684)

  // คูปอง
  const x = 60
  const w = W - x * 2
  const textX = x + 262
  const textW = x + w - 50 - textX
  let y = 742
  coupons.forEach((gift, i) => {
    font('500', 38)
    const lines = wrap(ctx, gift.note, textW)
    const labelH = gift.label ? 50 : 0
    const textH = labelH + 66 + lines.length * 56
    const h = Math.max(190, textH + 44)

    ctx.fillStyle = 'rgba(20, 12, 34, 0.35)'
    couponPath(ctx, x, y + 14, w, h)
    ctx.fill()
    ctx.fillStyle = gift.label ? '#ffebb5' : '#fff6e3'
    couponPath(ctx, x, y, w, h)
    ctx.fill()

    ctx.drawImage(arts[i], x + 44, y + h / 2 - 78, 156, 156)
    ctx.strokeStyle = gift.label ? '#d69a35' : '#e2bf8a'
    ctx.lineWidth = 6
    ctx.lineCap = 'butt'
    ctx.setLineDash([14, 10])
    ctx.beginPath()
    ctx.moveTo(x + 228, y + 24)
    ctx.lineTo(x + 228, y + h - 24)
    ctx.stroke()
    ctx.setLineDash([])

    ctx.textAlign = 'left'
    let ty = y + (h - textH) / 2
    if (gift.label) {
      font('700', 34)
      ctx.fillStyle = '#8a4b00'
      ctx.fillText(gift.label, textX, ty + 38)
      ty += labelH
    }
    font('700', 50)
    ctx.fillStyle = RED
    ctx.fillText(gift.name, textX, ty + 50)
    font('500', 38)
    ctx.fillStyle = INK
    lines.forEach((line, n) => ctx.fillText(line, textX, ty + 66 + 42 + n * 56))
    y += h + 30
  })

  // หมาน้อยกับช่อดอกไม้
  const room = H - 50 - (y + 20)
  const dogH = Math.min(290, room)
  const dogW = dogH * (300 / 190)
  const bouquetH = Math.min(380, room)
  const bouquetW = bouquetH * (160 / 200)
  const left = (W - dogW - 30 - bouquetW) / 2
  ctx.drawImage(dog, left, H - 50 - dogH, dogW, dogH)
  ctx.drawImage(bouquet, left + dogW + 30, H - 50 - bouquetH, bouquetW, bouquetH)

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('png')
  return { blob, url: canvas.toDataURL('image/png') }
}
