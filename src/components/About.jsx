import { profile } from '../data/profile.js'
import { RichText } from './RichText.jsx'
import { Section } from './Section.jsx'

export function About() {
  return (
    <Section id="sobre-mi">
      <Section.Title number="01">Sobre mí</Section.Title>
      <div className="about">
        <div className="about__text">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
        <ul className="about__stats">
          {profile.stats.map((stat) => (
            <li key={stat.label}>
              <span className="stat__num">{stat.value}</span>
              <span className="stat__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
