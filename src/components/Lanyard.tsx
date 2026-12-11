// Crachá 3D pendurado num cordão, com física própria (integração de Verlet).
// Arraste o crachá com o mouse ou o dedo e solte para ele balançar.
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { CARD_H, CARD_W, drawBack, drawFront, drawStrap, loadFonts } from '../lib/badge'
import { profile } from '../content'
import { reducedMotion } from '../lib/motion'

type P = { x: number; y: number; px: number; py: number; pinned?: boolean }

const CARD_HEIGHT = 2.5
const CARD_WIDTH = (CARD_HEIGHT * CARD_W) / CARD_H
const CLIP_GAP = 0.16 // distância do gancho até a borda de cima do crachá
const SEGMENTS = 12
const SEG_LEN = 0.25
const GRAVITY = -16
const DAMPING_PER_SEC = 0.25 // fração da velocidade que sobra após 1 s
const MAX_THROW = 9 // velocidade máxima (unidades/s) ao arremessar o crachá
const STRAP_WIDTH = 0.2
const MAX_STRETCH = 1.75 // quanto o cordão estica ao puxar o crachá para baixo

export default function Lanyard() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduced = reducedMotion()

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    el.appendChild(renderer.domElement)
    renderer.domElement.style.touchAction = 'pan-y'
    renderer.domElement.setAttribute('aria-hidden', 'true')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 13)

    scene.add(new THREE.AmbientLight(0xffffff, 1.6))
    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(3, 4, 6)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0xa77bff, 2)
    rim.position.set(-5, -2, -3)
    scene.add(rim)

    // --- Crachá ---
    const frontTex = new THREE.CanvasTexture(drawFront(null))
    const backTex = new THREE.CanvasTexture(drawBack())
    for (const t of [frontTex, backTex]) {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = renderer.capabilities.getMaxAnisotropy()
    }
    const cardMat = (map: THREE.Texture) =>
      new THREE.MeshPhysicalMaterial({
        map,
        transparent: true,
        alphaTest: 0.5,
        roughness: 0.42,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.22,
      })
    const card = new THREE.Group()
    const planeGeo = new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT)
    const front = new THREE.Mesh(planeGeo, cardMat(frontTex))
    front.position.z = 0.012
    const back = new THREE.Mesh(planeGeo, cardMat(backTex))
    back.rotation.y = Math.PI
    back.position.z = -0.012
    // miolo do cartão, para ter espessura quando gira
    const coreShape = new THREE.Shape()
    const r = 0.16, w = CARD_WIDTH / 2, h = CARD_HEIGHT / 2
    coreShape.moveTo(-w + r, -h)
    coreShape.lineTo(w - r, -h)
    coreShape.quadraticCurveTo(w, -h, w, -h + r)
    coreShape.lineTo(w, h - r)
    coreShape.quadraticCurveTo(w, h, w - r, h)
    coreShape.lineTo(-w + r, h)
    coreShape.quadraticCurveTo(-w, h, -w, h - r)
    coreShape.lineTo(-w, -h + r)
    coreShape.quadraticCurveTo(-w, -h, -w + r, -h)
    const coreGeo = new THREE.ExtrudeGeometry(coreShape, { depth: 0.02, bevelEnabled: false })
    coreGeo.translate(0, 0, -0.01)
    const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0x1a1128, roughness: 0.6 }))
    card.add(core, front, back)

    // gancho metálico
    const metal = new THREE.MeshStandardMaterial({ color: 0xcfd8d5, metalness: 1, roughness: 0.28 })
    const clipGeo = new THREE.BoxGeometry(0.34, 0.2, 0.06)
    const clip = new THREE.Mesh(clipGeo, metal)
    clip.position.set(0, CARD_HEIGHT / 2 + 0.05, 0)
    const ringGeo = new THREE.TorusGeometry(0.08, 0.022, 10, 24)
    const ring = new THREE.Mesh(ringGeo, metal)
    ring.position.set(0, CARD_HEIGHT / 2 + CLIP_GAP, 0)
    card.add(clip, ring)
    scene.add(card)

    // --- Cordão (fita plana reconstruída a cada quadro) ---
    const strapTex = new THREE.CanvasTexture(drawStrap())
    strapTex.colorSpace = THREE.SRGBColorSpace
    strapTex.wrapT = THREE.RepeatWrapping
    strapTex.anisotropy = renderer.capabilities.getMaxAnisotropy()
    const SAMPLES = 80
    const strapGeo = new THREE.BufferGeometry()
    const strapPos = new Float32Array((SAMPLES + 1) * 2 * 3)
    const strapUv = new Float32Array((SAMPLES + 1) * 2 * 2)
    const idx: number[] = []
    for (let i = 0; i < SAMPLES; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3
      idx.push(a, b, c, b, d, c)
    }
    strapGeo.setIndex(idx)
    strapGeo.setAttribute('position', new THREE.BufferAttribute(strapPos, 3))
    strapGeo.setAttribute('uv', new THREE.BufferAttribute(strapUv, 2))
    const strap = new THREE.Mesh(
      strapGeo,
      new THREE.MeshStandardMaterial({ map: strapTex, side: THREE.DoubleSide, roughness: 0.75 }),
    )
    strap.frustumCulled = false
    scene.add(strap)

    // --- Física ---
    let anchorY = 4.2
    let anchorX = 0
    const pts: P[] = []
    const reset = (drop: boolean) => {
      pts.length = 0
      const off = drop && !reduced ? 4.5 : 0
      for (let i = 0; i <= SEGMENTS; i++) {
        const y = anchorY - i * SEG_LEN + (i === 0 ? 0 : off)
        const x = anchorX + (i === 0 ? 0 : i * 0.05)
        pts.push({ x, y, px: x, py: y, pinned: i === 0 })
      }
      // último ponto do cordão = gancho; mais um ponto = base do crachá
      const top = pts[pts.length - 1]
      const by = top.y - (CLIP_GAP + CARD_HEIGHT)
      pts.push({ x: top.x + 0.3, y: by, px: top.x + 0.3, py: by })
    }
    reset(true)

    const constrain = (a: P, b: P, len: number) => {
      const dx = b.x - a.x, dy = b.y - a.y
      const dist = Math.hypot(dx, dy) || 1e-6
      const diff = (dist - len) / dist
      const wa = a.pinned ? 0 : b.pinned ? 1 : 0.5
      const wb = b.pinned ? 0 : a.pinned ? 1 : 0.5
      a.x += dx * diff * wa; a.y += dy * diff * wa
      b.x -= dx * diff * wb; b.y -= dy * diff * wb
    }

    // --- Interação ---
    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const hit = new THREE.Vector3()
    let dragging = false
    let grab = { dx: 0, dy: 0 }
    let pointer = { x: 0, y: 0 }
    let pointerVel = { x: 0, y: 0 }
    let lastMove = performance.now()
    let subDt = 1 / 180
    let hover = false

    const toWorld = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)
      raycaster.ray.intersectPlane(plane, hit)
      return hit
    }
    const cardCenter = () => {
      const top = pts[SEGMENTS], bot = pts[SEGMENTS + 1]
      const dx = bot.x - top.x, dy = bot.y - top.y
      const len = Math.hypot(dx, dy) || 1
      const k = (CLIP_GAP + CARD_HEIGHT / 2) / len
      return { x: top.x + dx * k, y: top.y + dy * k }
    }
    const onDown = (e: PointerEvent) => {
      toWorld(e)
      const hits = raycaster.intersectObject(card, true)
      if (!hits.length) return
      dragging = true
      const c = cardCenter()
      grab = { dx: c.x - hit.x, dy: c.y - hit.y }
      pointer = { x: hit.x, y: hit.y }
      renderer.domElement.setPointerCapture(e.pointerId)
      el.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      const p = toWorld(e)
      const now = performance.now()
      const dt = Math.max((now - lastMove) / 1000, 1 / 240)
      lastMove = now
      // velocidade do ponteiro suavizada, usada no arremesso
      pointerVel = {
        x: pointerVel.x * 0.6 + ((p.x - pointer.x) / dt) * 0.4,
        y: pointerVel.y * 0.6 + ((p.y - pointer.y) / dt) * 0.4,
      }
      pointer = { x: p.x, y: p.y }
      if (!dragging) {
        hover = raycaster.intersectObject(card, true).length > 0
        el.style.cursor = hover ? 'grab' : ''
      }
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      // arremesso: o crachá sai com a velocidade do ponteiro; o cordão, proporcionalmente menos
      if (performance.now() - lastMove > 80) pointerVel = { x: 0, y: 0 }
      const sp = Math.hypot(pointerVel.x, pointerVel.y)
      const k = sp > MAX_THROW ? MAX_THROW / sp : 1
      pts.forEach((p, i) => {
        const f = Math.min(i / SEGMENTS, 1)
        p.px = p.x - pointerVel.x * k * f * subDt
        p.py = p.y - pointerVel.y * k * f * subDt
      })
      el.style.cursor = hover ? 'grab' : ''
      if (renderer.domElement.hasPointerCapture(e.pointerId)) renderer.domElement.releasePointerCapture(e.pointerId)
    }
    renderer.domElement.addEventListener('pointerdown', onDown)
    renderer.domElement.addEventListener('pointermove', onMove)
    renderer.domElement.addEventListener('pointerup', onUp)
    renderer.domElement.addEventListener('pointercancel', onUp)

    // --- Tamanho ---
    const resize = () => {
      const { clientWidth: cw, clientHeight: ch } = el
      renderer.setSize(cw, ch, false)
      renderer.domElement.style.width = cw + 'px'
      renderer.domElement.style.height = ch + 'px'
      camera.aspect = cw / ch
      // afasta a câmera em telas estreitas para o crachá caber
      camera.position.z = cw / ch < 0.75 ? 12.5 : 10.5
      camera.updateProjectionMatrix()
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      const newAnchor = halfH + 0.4
      const dy = newAnchor - anchorY
      anchorY = newAnchor
      for (const p of pts) { p.y += dy; p.py += dy }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    // --- Fotos e fontes ---
    let disposed = false
    loadFonts().then(() => {
      if (disposed) return
      backTex.image = drawBack()
      backTex.needsUpdate = true
      const img = new Image()
      img.onload = () => {
        if (disposed) return
        frontTex.image = drawFront(img)
        frontTex.needsUpdate = true
      }
      img.onerror = () => {
        frontTex.image = drawFront(null)
        frontTex.needsUpdate = true
      }
      img.src = profile.photo
      strapTex.image = drawStrap()
      strapTex.needsUpdate = true
    })

    // --- Laço de animação ---
    let spin = 0, spinVel = 0
    let visible = true
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    io.observe(el)
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: SEGMENTS + 1 }, () => new THREE.Vector3()))
    const tmp = new THREE.Vector3(), tan = new THREE.Vector3(), side = new THREE.Vector3()
    const Z = new THREE.Vector3(0, 0, 1)
    let last = performance.now()
    let t = 0
    let raf = 0
    let stretch = 1 // fator elástico do cordão

    const step = (dt: number) => {
      t += dt
      subDt = dt
      const wind = reduced ? 0 : Math.sin(t * 0.7) * 0.35 + Math.sin(t * 1.9) * 0.12
      // enquanto arrasta, amortece forte para o cordão não acumular tremedeira
      const damping = Math.pow(dragging ? 0.002 : DAMPING_PER_SEC, dt)
      for (const p of pts) {
        if (p.pinned) continue
        const vx = (p.x - p.px) * damping
        const vy = (p.y - p.py) * damping
        p.px = p.x; p.py = p.y
        p.x += vx + wind * dt * dt
        p.y += vy + GRAVITY * dt * dt
      }
      if (dragging) {
        // move o crachá para o ponteiro mantendo a orientação atual
        const c = cardCenter()
        let tx = (pointer.x + grab.dx - c.x) * 0.5
        let ty = (pointer.y + grab.dy - c.y) * 0.5
        const top = pts[SEGMENTS], bot = pts[SEGMENTS + 1]
        // o cordão estica como elástico até um limite
        const rest = SEGMENTS * SEG_LEN
        const reach = rest * MAX_STRETCH
        const nx = top.x + tx - anchorX, ny = top.y + ty - anchorY
        const d = Math.hypot(nx, ny)
        if (d > reach) {
          tx = anchorX + (nx / d) * reach - top.x
          ty = anchorY + (ny / d) * reach - top.y
        }
        top.x += tx; top.y += ty
        bot.x += tx; bot.y += ty
        stretch = Math.min(Math.max(1, Math.min(d, reach) / rest), MAX_STRETCH)
      } else if (stretch > 1) {
        // ao soltar, o elástico volta ao tamanho normal aos poucos (e o crachá quica)
        stretch = 1 + (stretch - 1) * Math.pow(0.03, dt)
        if (stretch < 1.001) stretch = 1
      }
      const segLen = SEG_LEN * stretch
      for (let k = 0; k < 18; k++) {
        pts[0].x = anchorX; pts[0].y = anchorY
        for (let i = 0; i < SEGMENTS; i++) constrain(pts[i], pts[i + 1], segLen)
        constrain(pts[SEGMENTS], pts[SEGMENTS + 1], CLIP_GAP + CARD_HEIGHT)
      }
    }

    const render = () => {
      raf = requestAnimationFrame(render)
      if (!visible) { last = performance.now(); return }
      const now = performance.now()
      const elapsed = Math.min((now - last) / 1000, 1 / 30)
      last = now
      // passos fixos para a física ficar estável em qualquer taxa de quadros
      const sub = 3
      for (let i = 0; i < sub; i++) step(elapsed / sub)

      const top = pts[SEGMENTS], bot = pts[SEGMENTS + 1]
      const dx = bot.x - top.x, dy = bot.y - top.y
      const len = Math.hypot(dx, dy) || 1
      const angle = Math.atan2(dx / len, -dy / len)
      const c = cardCenter()
      // giro em Y: impulsionado pela velocidade lateral, volta devagar para a frente
      const vx = (top.x - top.px) / Math.max(elapsed / sub, 1e-4)
      spinVel += (vx * 0.06 - spin * 2.2) * elapsed - spinVel * 1.6 * elapsed
      spin += spinVel * elapsed * 4
      const tiltX = hover && !dragging ? (pointer.y - c.y) * -0.08 : 0
      const tiltY = hover && !dragging ? (pointer.x - c.x) * 0.12 : 0
      card.position.set(c.x, c.y, 0)
      card.rotation.set(tiltX, spin + tiltY, angle, 'ZYX')

      // cordão: do ponto fixo até o gancho
      for (let i = 0; i <= SEGMENTS; i++) curve.points[i].set(pts[i].x, pts[i].y, 0)
      let acc = 0
      let prev = curve.getPoint(0, tmp).clone()
      for (let i = 0; i <= SAMPLES; i++) {
        const u = i / SAMPLES
        const p = curve.getPoint(u, tmp)
        curve.getTangent(u, tan)
        side.crossVectors(tan, Z).normalize().multiplyScalar(STRAP_WIDTH / 2)
        acc += p.distanceTo(prev)
        prev.copy(p)
        const o = i * 6
        strapPos[o] = p.x - side.x; strapPos[o + 1] = p.y - side.y; strapPos[o + 2] = -0.02
        strapPos[o + 3] = p.x + side.x; strapPos[o + 4] = p.y + side.y; strapPos[o + 5] = -0.02
        const v = acc / 1.6
        const q = i * 4
        strapUv[q] = 0; strapUv[q + 1] = v
        strapUv[q + 2] = 1; strapUv[q + 3] = v
      }
      strapGeo.attributes.position.needsUpdate = true
      strapGeo.attributes.uv.needsUpdate = true
      strapGeo.computeVertexNormals()

      renderer.render(scene, camera)
    }
    render()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onDown)
      renderer.domElement.removeEventListener('pointermove', onMove)
      renderer.domElement.removeEventListener('pointerup', onUp)
      renderer.domElement.removeEventListener('pointercancel', onUp)
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          const mats = Array.isArray(o.material) ? o.material : [o.material]
          mats.forEach((m) => { m.map?.dispose(); m.dispose() })
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className="absolute inset-0" />
}
