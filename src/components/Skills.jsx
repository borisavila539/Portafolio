import { skills } from '../data/profile.js'
import { Section } from './Section.jsx'

export function Skills() {
  return (
    <Section id="habilidades">
      <Section.Eyebrow>02</Section.Eyebrow>
      <Section.Title>Habilidades</Section.Title>
      <div className="skills-grid">
        {skills.map(({ group, items }) => (
          <div key={group} className="card">
            <h3 className="card-title">{group}</h3>
            <ul className="tag-list">
              {items.map((item) => (
                <li key={item} className="tag" translate="no">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
