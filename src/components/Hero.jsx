import { profile } from '../data/profile.js'
import { SocialLinks } from './SocialLinks.jsx'

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="inicio-title">
      <div className="container">
        <p className="eyebrow">
          Hola, soy
        </p>
        <h1 id="inicio-title" className="hero-title">
          <span translate="no">{profile.name}</span>
          <span className="hero-role">{profile.role}</span>
        </h1>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a href="#proyectos" className="button button-primary">
            Ver proyectos
          </a>
          <a href="#contacto" className="button button-ghost">
            Contactarme
          </a>
          {profile.links.cv ? (
            <a href={profile.links.cv} className="button button-ghost" download>
              Descargar CV
            </a>
          ) : null}
        </div>
        <SocialLinks />
      </div>
    </section>
  )
}
