import { profile } from '../data/profile.js'
import { Section } from './Section.jsx'
import { SocialLinks } from './SocialLinks.jsx'

export function Contact() {
  return (
    <Section id="contacto">
      <Section.Eyebrow>05</Section.Eyebrow>
      <Section.Title>Hablemos</Section.Title>
      <div className="contact">
        <p className="hero-summary">
          ¿Tienes un proyecto o una vacante en mente? Escríbeme y te respondo lo antes posible.
        </p>
        {profile.links.email ? (
          <a href={`mailto:${profile.links.email}`} className="button button-primary contact-email">
            {profile.links.email}
          </a>
        ) : null}
        <SocialLinks />
      </div>
    </Section>
  )
}
