// Fundo de estrelas em canvas 2D, com leve paralaxe ao mover o mouse.
import { useEffect, useRef } from 'react'

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1
    let stars: { x: number; y: number; z: number; r: number; tw: number }[] = []
    let mx = 0, my = 0, cx = 0, cy = 0

    const build = () => {
      dpr = Math.min(window.devicePixelRatio, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      const count = Math.round((w * h) / 5200)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.1 + 0.25,
        tw: Math.random() * Math.PI * 2,
      }))
    }
    build()

    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / w - 0.5) * 2
      my = (e.clientY / h - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('resize', build)

    let raf = 0
    const draw = (time: number) => {
      cx += (mx - cx) * 0.04
      cy += (my - cy) * 0.04
      const scroll = window.scrollY
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const x = (s.x - cx * 14 * s.z + w) % w
        const y = (((s.y - cy * 14 * s.z - scroll * 0.05 * s.z) % h) + h) % h
        const a = reduced ? 0.6 : 0.35 + 0.65 * Math.abs(Math.sin(time * 0.0006 * (1 + s.z) + s.tw))
        ctx.globalAlpha = a * s.z
        ctx.fillStyle = s.z > 0.85 ? '#dcc8ff' : '#efeaf8'
        ctx.beginPath()
        ctx.arc(x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', build)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <canvas ref={ref} className="absolute inset-0" />
      <div className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]" />
      <div className="absolute -right-40 bottom-[-10%] h-[560px] w-[560px] rounded-full bg-sky/10 blur-[160px]" />
    </div>
  )
}
