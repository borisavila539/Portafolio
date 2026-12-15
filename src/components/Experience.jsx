import { experience } from '../data/profile.js'
import { Section } from './Section.jsx'

export function Experience() {
  return (
    <Section id="experiencia">
      <Section.Eyebrow>04</Section.Eyebrow>
      <Section.Title>Experiencia</Section.Title>
      <ol className="timeline">
        {experience.map((item) => (
          <li key={`${item.period}-${item.role}`} className="timeline-item">
            <p className="timeline-period">{item.period}</p>
            <div>
              <h3 className="card-title">
                {item.role} <span className="muted">· {item.org}</span>
              </h3>
              <p className="muted">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
