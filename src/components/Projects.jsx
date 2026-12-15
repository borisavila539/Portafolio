import { useState } from 'react'
import { projects } from '../data/profile.js'
import { ProjectCard } from './ProjectCard.jsx'
import { Section } from './Section.jsx'

const ALL = 'Todos'
const TAGS = [ALL, ...new Set(projects.flatMap((p) => p.tags))].sort((a, b) =>
  a === ALL ? -1 : b === ALL ? 1 : a.localeCompare(b, 'es'),
)
const TAG_SET = new Set(TAGS)

// El filtro vive en la URL (?tag=React) para poder compartir el enlace.
function readTagFromUrl() {
  const tag = new URLSearchParams(window.location.search).get('tag')
  return tag && TAG_SET.has(tag) ? tag : ALL
}

function writeTagToUrl(tag) {
  const url = new URL(window.location.href)
  if (tag === ALL) url.searchParams.delete('tag')
  else url.searchParams.set('tag', tag)
  window.history.replaceState(null, '', url)
}

export function Projects() {
  const [activeTag, setActiveTag] = useState(readTagFromUrl)

  // Estado derivado durante el render: sin useEffect ni estado duplicado.
  const visible = activeTag === ALL ? projects : projects.filter((p) => p.tags.includes(activeTag))

  function selectTag(tag) {
    setActiveTag(tag)
    writeTagToUrl(tag)
  }

  return (
    <Section id="proyectos">
      <Section.Eyebrow>03</Section.Eyebrow>
      <Section.Title>Proyectos</Section.Title>

      {TAGS.length > 2 ? (
        <div className="filters" role="group" aria-label="Filtrar proyectos por tecnología">
          {TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className="filter"
              aria-pressed={tag === activeTag}
              onClick={() => selectTag(tag)}
              translate={tag === ALL ? undefined : 'no'}
            >
              {tag}
            </button>
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {visible.length === 1 ? '1 proyecto' : `${visible.length} proyectos`}
      </p>

      {visible.length > 0 ? (
        <div className="projects-grid">
          {visible.map((project) => (
            <ProjectCard.Root key={project.title}>
              <ProjectCard.Title>{project.title}</ProjectCard.Title>
              <ProjectCard.Role>{project.role}</ProjectCard.Role>
              <ProjectCard.Description>{project.description}</ProjectCard.Description>
              <ProjectCard.Tags tags={project.tags} />
              <ProjectCard.Links>
                {project.links.map((link) => (
                  <ProjectCard.Link key={link.href} href={link.href}>
                    {link.label}
                  </ProjectCard.Link>
                ))}
              </ProjectCard.Links>
            </ProjectCard.Root>
          ))}
        </div>
      ) : (
        <p className="muted">Todavía no hay proyectos con esta tecnología.</p>
      )}
    </Section>
  )
}
