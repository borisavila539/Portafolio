import { skills } from '../data/profile.js'
import { Section } from './Section.jsx'

export function Skills() {
  return (
    <Section id="habilidades">
      <Section.Title number="03">Habilidades</Section.Title>
      <div className="skills">
        {skills.map(({ icon, group, kind, items }) => (
          <div key={group} className="skill-card">
            <h3>
              <span aria-hidden="true">{icon}</span> {group}
            </h3>
            <ul className="tags">
              {items.map((item) => (
                <li key={item} translate={kind === 'tech' ? 'no' : undefined}>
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
