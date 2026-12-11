import { profile } from '../content'

export function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-14 border-t border-line pt-8">
      <h2 data-reveal className="font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
        {title}
      </h2>
      {intro && (
        <p data-reveal className="mt-4 max-w-2xl text-lg leading-relaxed text-fog">
          {intro}
        </p>
      )}
    </header>
  )
}

export default function About() {
  return (
    <section id="sobre" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-10 border-t border-line pt-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 data-reveal className="font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
          Sobre mim
        </h2>
        <div className="max-w-2xl space-y-6 text-pretty text-lg leading-8 text-snow/80">
          {profile.about.map((p, i) => (
            <p data-reveal key={i}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
