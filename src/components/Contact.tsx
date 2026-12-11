import { profile } from '../content'
import { scrollToId } from '../lib/motion'
import { ArrowIcon, GitHubIcon, LinkedInIcon } from './Icons'

export function Contact() {
  const links = [
    { label: 'LinkedIn', handle: '/in/crizcamargo', href: profile.links.linkedin, Icon: LinkedInIcon },
    { label: 'GitHub', handle: '@crizrafael', href: profile.links.github, Icon: GitHubIcon },
  ]
  return (
    <section id="contato" className="relative mx-auto max-w-6xl px-6 py-24">
      <div data-reveal className="grain relative overflow-hidden rounded-[2rem] border border-accent/20 bg-panel p-8 sm:p-14">
        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-accent/15 blur-[100px]" />
        <h2 className="relative max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Vamos conversar
        </h2>
        <p className="relative mt-6 max-w-xl text-lg leading-relaxed text-fog">
          Estou aberto a novas oportunidades e a trocar ideias sobre automação, IA aplicada a TI e Google Workspace.
        </p>
        <div className="relative mt-10 grid gap-4 sm:grid-cols-2">
          {links.map(({ label, handle, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-line bg-ink/50 p-5 transition hover:border-accent/40"
            >
              <span className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon />
                </span>
                <span>
                  <span className="block font-semibold">{label}</span>
                  <span className="block text-sm text-fog">{handle}</span>
                </span>
              </span>
              <ArrowIcon className="size-5 text-fog transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>
          {profile.name} · {new Date().getFullYear()}
        </p>
        <a
          href="#inicio"
          onClick={(e) => { e.preventDefault(); scrollToId('inicio') }}
          className="w-fit rounded-full border border-line px-4 py-2 transition hover:border-accent/50 hover:text-accent"
        >
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}
