// Desenha a frente, o verso e o cordão do crachá em <canvas>, usados como texturas no Three.js.
import { profile } from '../content'

export const CARD_W = 1024
export const CARD_H = 1440

const INK = '#0a0610'
const PANEL = '#120c1c'
const ACCENT = '#a77bff'
const SNOW = '#f3effb'
const FOG = '#a59db5'

const DISPLAY = '"Bricolage Grotesque Variable", system-ui, sans-serif'
const MONO = '"JetBrains Mono Variable", ui-monospace, monospace'

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function cardShell(ctx: CanvasRenderingContext2D, fill: string) {
  ctx.clearRect(0, 0, CARD_W, CARD_H)
  roundRect(ctx, 0, 0, CARD_W, CARD_H, 64)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.save()
  ctx.clip()
}

function slot(ctx: CanvasRenderingContext2D, color: string) {
  roundRect(ctx, CARD_W / 2 - 90, 46, 180, 34, 17)
  ctx.fillStyle = color
  ctx.fill()
}

function barcode(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  // Barras determinísticas a partir do nome, para não mudar a cada recarga.
  let seed = [...profile.name].reduce((a, c) => a + c.charCodeAt(0), 7)
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  ctx.fillStyle = color
  let cx = x
  while (cx < x + w) {
    const bw = 3 + Math.floor(rand() * 4) * 3
    if (rand() > 0.35) ctx.fillRect(cx, y, bw, h)
    cx += bw + 4
  }
}

export async function loadFonts() {
  if (!('fonts' in document)) return
  await Promise.allSettled([
    document.fonts.load(`700 80px ${DISPLAY}`),
    document.fonts.load(`500 30px ${MONO}`),
  ])
}

export function drawFront(photo: HTMLImageElement | null): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = CARD_W
  c.height = CARD_H
  const ctx = c.getContext('2d')!
  cardShell(ctx, PANEL)

  // Grade sutil de fundo
  ctx.strokeStyle = 'rgba(167,123,255,0.05)'
  ctx.lineWidth = 2
  for (let gx = 0; gx < CARD_W; gx += 48) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, CARD_H); ctx.stroke()
  }
  for (let gy = 0; gy < CARD_H; gy += 48) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(CARD_W, gy); ctx.stroke()
  }

  // Faixa superior
  ctx.fillStyle = ACCENT
  ctx.fillRect(0, 0, CARD_W, 128)
  slot(ctx, INK)
  ctx.fillStyle = INK
  ctx.font = `600 28px ${MONO}`
  ctx.textBaseline = 'middle'
  ctx.fillText('ITOPS', 64, 104)
  ctx.textAlign = 'right'
  ctx.fillText('ACCESS CARD', CARD_W - 64, 104)
  ctx.textAlign = 'left'

  // Foto
  const px = 64, py = 184, pw = 520, ph = 664
  ctx.save()
  roundRect(ctx, px, py, pw, ph, 36)
  ctx.clip()
  ctx.fillStyle = '#1e1430'
  ctx.fillRect(px, py, pw, ph)
  if (photo) {
    const scale = Math.max(pw / photo.width, ph / photo.height)
    const dw = photo.width * scale
    const dh = photo.height * scale
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh)
  }
  // leve tom verde e linhas de scanner para combinar com o cartão
  ctx.fillStyle = 'rgba(167,123,255,0.08)'
  ctx.fillRect(px, py, pw, ph)
  ctx.fillStyle = 'rgba(0,0,0,0.12)'
  for (let sy = py; sy < py + ph; sy += 6) ctx.fillRect(px, sy, pw, 2)
  ctx.restore()
  roundRect(ctx, px, py, pw, ph, 36)
  ctx.strokeStyle = 'rgba(167,123,255,0.5)'
  ctx.lineWidth = 3
  ctx.stroke()

  // Coluna lateral
  const sx = 630
  ctx.fillStyle = FOG
  ctx.font = `500 24px ${MONO}`
  ctx.fillText('NÍVEL', sx, 214)
  ctx.fillStyle = ACCENT
  ctx.font = `700 78px ${DISPLAY}`
  ctx.fillText('Sênior', sx - 4, 290)
  ctx.fillStyle = FOG
  ctx.font = `500 24px ${MONO}`
  ctx.fillText('STATUS', sx, 404)
  ctx.fillStyle = ACCENT
  ctx.beginPath(); ctx.arc(sx + 12, 450, 10, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = SNOW
  ctx.font = `600 34px ${DISPLAY}`
  ctx.fillText('ATIVO', sx + 36, 452)
  ctx.fillStyle = FOG
  ctx.font = `500 24px ${MONO}`
  ctx.fillText('LOCAL', sx, 548)
  ctx.fillStyle = SNOW
  ctx.font = `600 34px ${DISPLAY}`
  ctx.fillText('Joinville - SC', sx, 596)
  ctx.fillText('Brasil', sx, 640)
  ctx.fillStyle = FOG
  ctx.font = `500 24px ${MONO}`
  ctx.fillText('DESDE', sx, 734)
  ctx.fillStyle = SNOW
  ctx.font = `600 34px ${DISPLAY}`
  ctx.fillText('2020', sx, 782)

  // Nome e cargo
  ctx.fillStyle = SNOW
  ctx.font = `700 118px ${DISPLAY}`
  ctx.fillText('CRISTIAN', 60, 960)
  ctx.fillStyle = ACCENT
  ctx.fillText('CAMARGO', 60, 1072)
  ctx.fillStyle = FOG
  ctx.font = `500 34px ${MONO}`
  ctx.fillText('> ITOps · Automação · IA', 64, 1168)

  // Rodapé com código de barras
  ctx.fillStyle = 'rgba(255,255,255,0.06)'
  ctx.fillRect(0, 1240, CARD_W, 200)
  barcode(ctx, 64, 1282, 560, 96, SNOW)
  ctx.fillStyle = FOG
  ctx.font = `500 24px ${MONO}`
  ctx.textAlign = 'right'
  ctx.fillText('ID 2026-ITOPS', CARD_W - 64, 1310)
  ctx.fillText('ITOPS', CARD_W - 64, 1352)
  ctx.textAlign = 'left'

  ctx.restore()
  return c
}

export function drawBack(): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = CARD_W
  c.height = CARD_H
  const ctx = c.getContext('2d')!
  cardShell(ctx, ACCENT)
  slot(ctx, INK)

  ctx.strokeStyle = INK
  ctx.lineWidth = 34
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(250, 420); ctx.lineTo(420, 560); ctx.lineTo(250, 700)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(480, 720); ctx.lineTo(720, 720)
  ctx.stroke()

  ctx.fillStyle = INK
  ctx.font = `700 76px ${DISPLAY}`
  const lines = ['Se uma tarefa', 'se repete, ela', 'deve ser', 'automatizada.']
  lines.forEach((l, i) => ctx.fillText(l, 96, 900 + i * 86))

  ctx.font = `600 28px ${MONO}`
  ctx.fillText('linkedin.com/in/crizcamargo', 96, 1330)
  ctx.restore()
  return c
}

export function drawStrap(): HTMLCanvasElement {
  // Textura do cordão: o texto corre ao longo do comprimento (eixo V).
  const c = document.createElement('canvas')
  c.width = 128
  c.height = 1024
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#150e22'
  ctx.fillRect(0, 0, 128, 1024)
  ctx.fillStyle = ACCENT
  ctx.fillRect(0, 0, 8, 1024)
  ctx.fillRect(120, 0, 8, 1024)
  ctx.save()
  ctx.translate(64, 0)
  ctx.rotate(Math.PI / 2)
  ctx.fillStyle = SNOW
  ctx.font = `600 44px ${MONO}`
  ctx.textBaseline = 'middle'
  ctx.fillText('CRISTIAN CAMARGO', 40, 0)
  ctx.fillStyle = ACCENT
  ctx.fillText('·  ITOPS  ·', 560, 0)
  ctx.restore()
  return c
}
