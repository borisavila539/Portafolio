import { education, experience } from '../data/profile.js'
import { Section } from './Section.jsx'

function TimelineItem({ period, role, org, children }) {
  return (
    <li className="timeline-item">
      <p className="timeline-period">{period}</p>
      <div>
        <h4 className="card-title">
          {role} <span className="muted">· {org}</span>
        </h4>
        {children}
      </div>
    </li>
  )
}

export function Experience() {
  return (
    <Section id="experiencia">
      <Section.Eyebrow>04</Section.Eyebrow>
      <Section.Title>Experiencia y formación</Section.Title>

      <h3 className="subsection-title">Experiencia</h3>
      <ol className="timeline">
        {experience.map((item) => (
          <TimelineItem key={`${item.period}-${item.role}`} {...item}>
            {item.highlights?.length ? (
              <ul className="highlights">
                {item.highlights.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            ) : null}
          </TimelineItem>
        ))}
      </ol>

      {education.length > 0 ? (
        <>
          <h3 className="subsection-title">Formación</h3>
          <ol className="timeline">
            {education.map((item) => (
              <TimelineItem key={`${item.period}-${item.role}`} {...item} />
            ))}
          </ol>
        </>
      ) : null}
    </Section>
  )
}
