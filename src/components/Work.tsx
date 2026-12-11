import { useEffect, useRef, useState } from 'react'
import { certifications, projects, stack, type Project } from '../content'
import { gsap, reducedMotion, stopScroll } from '../lib/motion'
import { ArrowIcon, CloseIcon } from './Icons'
import ProjectVisual from './ProjectVisual'

const tabs = ['Projetos', 'Certificações', 'Tecnologias'] as const
type Tab = (typeof tabs)[number]

function ProjectCard({ p, onOpen, featured }: { p: Project; onOpen: () => void; featured?: boolean }) {
  return (
    <article
      className={`group glass relative flex flex-col overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/30 ${
        featured ? 'lg:col-span-2 lg:flex-row lg:gap-8' : ''
      }`}
    >
      <div className={`relative h-48 shrink-0 ${featured ? 'lg:h-auto lg:w-1/2' : ''}`}>
        <ProjectVisual kind={p.visual} />
      </div>
      <div className={`flex flex-1 flex-col pt-6 ${featured ? 'lg:py-4' : ''}`}>
        <p className="text-sm font-medium text-accent">{p.category}</p>
        <h3 className={`mt-2 font-display font-semibold leading-tight ${featured ? 'text-3xl' : 'text-2xl'}`}>{p.title}</h3>
        <p className="mt-1 text-sm text-fog">
          {p.company} · {p.period}
        </p>
        <p className="mt-4 leading-relaxed text-snow/75">{p.short}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full bg-snow/[0.06] px-3 py-1 text-xs text-snow/80">
              {t}
            </li>
          ))}
        </ul>
        <button
          onClick={onOpen}
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:border-accent/50 hover:text-accent after:absolute after:inset-0"
        >
          Ver detalhes <ArrowIcon />
        </button>
      </div>
    </article>
  )
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (project && !d.open) {
      d.showModal()
      stopScroll(true)
      if (!reducedMotion()) gsap.fromTo(d, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' })
    }
    if (!project && d.open) d.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={() => { stopScroll(false); onClose() }}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}
      className="m-auto w-[min(720px,calc(100%-2rem))] max-h-[88vh] overflow-y-auto rounded-3xl border border-line bg-panel p-0 text-snow backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-fog">
                {project.company} · {project.period}
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold">{project.title}</h3>
            </div>
            <button onClick={() => ref.current?.close()} aria-label="Fechar" className="rounded-full border border-line p-2 transition hover:border-accent/50 hover:text-accent">
              <CloseIcon />
            </button>
          </div>
          <div className="mt-6 h-52">
            <ProjectVisual kind={project.visual} />
          </div>
          <p className="mt-6 leading-relaxed text-fog">{project.description}</p>
          <h4 className="mt-6 font-display text-lg font-semibold">O que foi feito</h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
          {project.metric && (
            <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl border border-accent/20 bg-accent/5 p-4">
              <span className="font-display text-2xl font-bold text-accent">{project.metric.value}</span>
              <span className="text-fog">{project.metric.label}</span>
            </div>
          )}
        </div>
      )}
    </dialog>
  )
}

export default function Work() {
  const [tab, setTab] = useState<Tab>('Projetos')
  const [open, setOpen] = useState<Project | null>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion() || !panel.current) return
    gsap.fromTo(panel.current.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' })
  }, [tab])

  return (
    <section id="projetos" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="border-t border-line pt-8">
      <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 data-reveal className="font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
          Projetos
        </h2>
        <div data-reveal role="tablist" aria-label="Conteúdo do portfólio" className="glass flex w-fit gap-1 rounded-full p-1.5">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${tab === t ? 'bg-accent text-ink' : 'text-fog hover:text-snow'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div ref={panel} role="tabpanel" className="grid gap-5 md:grid-cols-2">
        {tab === 'Projetos' &&
          projects.map((p, i) => <ProjectCard key={p.id} p={p} featured={i === 0} onOpen={() => setOpen(p)} />)}

        {tab === 'Certificações' &&
          certifications.map((c) => (
            <div key={c.title} className="glass flex items-center justify-between gap-6 rounded-3xl p-6">
              <div>
                <p className="font-display text-xl font-semibold">{c.title}</p>
                <p className="mt-1 text-fog">{c.issuer}</p>
              </div>
              <span className="shrink-0 text-sm text-fog">{c.date}</span>
            </div>
          ))}

        {tab === 'Tecnologias' &&
          stack.map((g) => (
            <div key={g.group} className="glass rounded-3xl p-6">
              <p className="font-display text-lg font-semibold">{g.group}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="rounded-xl border border-line bg-ink/60 px-3.5 py-2 text-sm">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>

      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  )
}
