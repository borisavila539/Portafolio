import { profile } from '../data/profile.js'
import { ThemeToggle } from './ThemeToggle.jsx'

// JSX estático elevado a nivel de módulo: no se recrea en cada render.
const NAV = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#contacto', label: 'Contacto' },
]

const initials = profile.name
  .split(/\s+/)
  .map((part) => part[0])
  .slice(0, 2)
  .join('')

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#inicio" className="brand" aria-label={`${profile.name}, ir al inicio`} translate="no">
          {initials}
        </a>
        <nav aria-label="Principal" className="nav">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
