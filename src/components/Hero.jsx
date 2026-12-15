import { profile } from '../data/profile.js'
import { RichText } from './RichText.jsx'
import { Typewriter } from './Typewriter.jsx'

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="inicio-title">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="mono accent">{profile.greeting}</p>
          <h1 id="inicio-title" translate="no">
            {profile.name}.
          </h1>
          <p className="hero__subtitle">
            {profile.typedPrefix} <Typewriter words={profile.typedWords} />
          </p>
          <p className="hero__lead">
            <RichText text={profile.lead} />
          </p>
          <div className="hero__actions">
            <a href="#proyectos" className="btn">
              Ver proyectos
            </a>
            {profile.links.github ? (
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>
        <div className="hero__avatar">
          <img
            src={profile.avatar}
            alt={`Foto de ${profile.name}`}
            width="280"
            height="280"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}
