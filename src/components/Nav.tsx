import { useEffect, useState } from 'react'
import { ogMode, scrollToId } from '../lib/motion'

const items = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
]

export default function Nav() {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  if (ogMode()) return null
  return (
    <nav aria-label="Seções" className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <ul className="glass flex items-center gap-1 rounded-full p-1.5 text-sm shadow-lg shadow-black/40">
        {items.map(({ id, label }) => (
          <li key={id} className={id === 'trajetoria' ? 'hidden sm:block' : ''}>
            <a
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(id)
              }}
              aria-current={active === id ? 'true' : undefined}
              className={`block rounded-full px-3.5 py-2 font-medium transition-colors sm:px-4 ${
                active === id ? 'bg-accent text-ink' : 'text-fog hover:text-snow'
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
