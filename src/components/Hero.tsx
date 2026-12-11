import { lazy, Suspense, useEffect, useRef } from 'react'
import { profile } from '../content'
import { gsap, ogMode, reducedMotion, scrollToId } from '../lib/motion'
import { DownIcon, GitHubIcon, LinkedInIcon } from './Icons'

const Lanyard = lazy(() => import('./Lanyard'))

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-hero]', { y: 28, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.09, delay: 0.15 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="inicio" ref={root} className="relative min-h-[100svh] overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-8 px-6 pb-16 pt-28 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
        <div className="relative z-10">
          <p data-hero className="mb-7 flex items-center gap-2.5 text-sm text-fog">
            <span className="size-2 rounded-full bg-accent" />
            {profile.available}
          </p>
          <h1 data-hero className="text-snow font-display text-6xl font-semibold leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[5.5rem]">
            Cristian
            <br />
            <span className="text-accent">Camargo</span>
          </h1>
          <p data-hero className="mt-6 text-xl font-medium text-snow sm:text-2xl">
            {profile.role}
          </p>
          <p data-hero className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-fog sm:text-lg">
            {profile.heroIntro}
          </p>
          <div data-hero className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              onClick={(e) => { e.preventDefault(); scrollToId('projetos') }}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-[#c4a6ff]"
            >
              Ver projetos
              <DownIcon className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contato"
              onClick={(e) => { e.preventDefault(); scrollToId('contato') }}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-snow transition hover:border-accent/50 hover:text-accent"
            >
              Fale comigo
            </a>
          </div>
          <div data-hero className="mt-10 flex items-center gap-5 text-fog">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-accent">
              <LinkedInIcon />
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-accent">
              <GitHubIcon />
            </a>
          </div>
        </div>

        <div className="relative -mx-6 h-[500px] sm:h-[600px] lg:mx-0 lg:h-[100svh] lg:self-stretch">
          <Suspense fallback={null}>
            <Lanyard />
          </Suspense>
          <p hidden={ogMode()} className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-fog/70 lg:bottom-16">
            Arraste o crachá
          </p>
        </div>
      </div>
    </section>
  )
}
