import { education, experience } from '../data/profile.js'
import { Section } from './Section.jsx'

export function Experience() {
  return (
    <Section id="experiencia">
      <Section.Title number="02">Experiencia</Section.Title>
      <div className="timeline">
        {experience.map((item) => (
          <article key={`${item.period}-${item.org}`} className="tl-item">
            <div className="tl-item__head">
              <h3>
                {item.role} <span className="accent">@ {item.org}</span>
              </h3>
              <span className="mono muted">{item.period}</span>
            </div>
            {item.highlights.length > 0 ? (
              <ul className="tl-list">
                {item.highlights.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>

      {education.length > 0 ? (
        <>
          <Section.Subtitle>Formación académica</Section.Subtitle>
          <div className="edu">
            {education.map((item) => (
              <div key={item.title} className="edu__card">
                <span className="mono accent">{item.period}</span>
                <h4>{item.title}</h4>
                <p className="muted">{item.org}</p>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </Section>
  )
}
