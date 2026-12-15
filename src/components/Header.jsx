import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'

const NAV = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#proyectos', label: 'Proyectos' },
]

function useScrolled(offset = 10) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    // React descarta el setState si el booleano no cambia: sin renders extra.
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

export function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={scrolled ? 'nav scrolled' : 'nav'}>
      <div className="container nav__inner">
        <a href="#inicio" className="nav__logo" translate="no">
          <span className="accent" aria-hidden="true">&lt;</span>
          {profile.logo}
          <span className="accent" aria-hidden="true"> /&gt;</span>
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="menu-principal" aria-label="Principal" className={open ? 'nav__links open' : 'nav__links'}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <a href="#contacto" className="btn btn--small" onClick={close}>
            Contacto
          </a>
        </nav>
      </div>
    </header>
  )
}
