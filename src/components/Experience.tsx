import { education, experience } from '../content'
import { SectionTitle } from './About'

export default function Experience() {
  return (
    <section id="trajetoria" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        title="Trajetória"
        intro="Cada vaga veio por prova ou por convite. Do primeiro computador no Exército à automação com IA."
      />

      <ol className="divide-y divide-line">
        {experience.map((job) => (
          <li
            data-reveal
            key={job.company + job.period}
            className="grid gap-3 py-8 first:pt-0 md:grid-cols-[13rem_1fr] md:gap-10"
          >
            <div className="text-sm text-fog">
              <p className={job.current ? 'font-medium text-accent' : ''}>{job.period}</p>
              <p className="mt-1">{job.place}</p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">{job.role}</h3>
              <p className="mt-1 text-snow/80">{job.company}</p>
              {job.achievement && (
                <p className="mt-4 inline-flex items-start gap-2 rounded-lg border border-accent/25 bg-accent/10 px-3 py-1.5 text-sm font-medium text-[#d9c7ff]">
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 fill-accent" aria-hidden>
                    <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                  </svg>
                  {job.achievement}
                </p>
              )}
              <p className="mt-4 max-w-2xl leading-relaxed text-fog">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-10 md:grid-cols-[13rem_1fr] md:gap-10">
        <h3 data-reveal className="font-display text-2xl font-semibold">Formação</h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {education.map((e) => (
            <li data-reveal key={e.title} className="rounded-2xl border border-line bg-panel/60 p-5">
              <p className="font-medium leading-snug">{e.title}</p>
              <p className="mt-2 text-sm text-fog">
                {e.place} · {e.period}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
