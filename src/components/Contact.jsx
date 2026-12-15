import { profile } from '../data/profile.js'
import { useReveal } from '../hooks/useReveal.js'

const SOCIALS = [
  profile.links.github && { label: 'GitHub', href: profile.links.github },
  profile.links.linkedin && { label: 'LinkedIn', href: profile.links.linkedin },
].filter(Boolean)

// Variante centrada de sección: componente propio en vez de un prop booleano.
export function Contact() {
  const ref = useReveal()
  return (
    <section ref={ref} id="contacto" className="section section--contact reveal" aria-labelledby="contacto-title">
      <div className="container contact">
        <p className="mono accent">05. ¿Qué sigue?</p>
        <h2 id="contacto-title">Hablemos</h2>
        <p className="contact__lead">
          ¿Tienes un proyecto, una oportunidad laboral o simplemente quieres saludar? Escríbeme y te responderé lo
          antes posible.
        </p>
        {profile.links.email ? (
          <a className="btn btn--big" href={`mailto:${profile.links.email}`}>
            Envíame un correo
          </a>
        ) : null}
        {SOCIALS.length > 0 ? (
          <ul className="socials">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
