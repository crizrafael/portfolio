import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// ?og gera a imagem de prévia do LinkedIn: sem animações e sem menu
export const ogMode = () => new URLSearchParams(window.location.search).has('og')
export const reducedMotion = () => ogMode() || window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (reducedMotion() || lenis) return () => {}
  lenis = new Lenis({ duration: 1.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  if (lenis) lenis.scrollTo(target, { offset: -24 })
  else target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
}

export function stopScroll(stop: boolean) {
  if (!lenis) return
  if (stop) lenis.stop()
  else lenis.start()
}

// Revela elementos com [data-reveal] quando entram na tela.
export function setupReveals(root: HTMLElement) {
  if (reducedMotion()) return () => {}
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: Number(el.dataset.reveal) || 0,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })
  }, root)
  return () => ctx.revert()
}

export { gsap, ScrollTrigger }
