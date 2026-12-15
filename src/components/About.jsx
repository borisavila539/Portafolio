import { profile } from '../data/profile.js'
import { Section } from './Section.jsx'

export function About() {
  return (
    <Section id="sobre-mi">
      <Section.Eyebrow>01</Section.Eyebrow>
      <Section.Title>Sobre mí</Section.Title>
      <div className="prose">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {profile.location ? <p className="muted"><span aria-hidden="true">📍</span> {profile.location}</p> : null}
      </div>
    </Section>
  )
}
