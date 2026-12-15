import { projects } from '../data/profile.js'
import { GitHubActivity } from './GitHubActivity.jsx'
import { ProjectCard } from './ProjectCard.jsx'
import { Section } from './Section.jsx'

export function Projects() {
  return (
    <Section id="proyectos">
      <Section.Title number="04">Proyectos destacados</Section.Title>
      <div className="projects">
        {projects.map((p) => (
          <ProjectCard.Root key={p.title} layout={p.layout}>
            <ProjectCard.Top icon={p.icon} kind={p.kind} />
            <ProjectCard.Title>{p.title}</ProjectCard.Title>
            <ProjectCard.Role>{p.role}</ProjectCard.Role>
            <ProjectCard.Description>{p.description}</ProjectCard.Description>
            <ProjectCard.Modules modules={p.modules} />
            <ProjectCard.Tags tags={p.tags} />
            <ProjectCard.Links links={p.links} />
          </ProjectCard.Root>
        ))}
      </div>
      <GitHubActivity />
    </Section>
  )
}
