import { ArrowIcon } from './Icons.jsx'

// Componente compuesto: cada parte es opcional y se combina con children,
// en lugar de acumular props booleanas como showDemo/showTags.
function Root({ children }) {
  return <article className="card project-card">{children}</article>
}

function Title({ children }) {
  return <h3 className="card-title">{children}</h3>
}

function Role({ children }) {
  if (!children) return null
  return <p className="project-role">{children}</p>
}

function Description({ children }) {
  return <p className="project-description">{children}</p>
}

function Tags({ tags }) {
  if (tags.length === 0) return null
  return (
    <ul className="tag-list" aria-label="Tecnologías">
      {tags.map((tag) => (
        <li key={tag} className="tag" translate="no">
          {tag}
        </li>
      ))}
    </ul>
  )
}

function Links({ children }) {
  return <div className="project-links">{children}</div>
}

function Link({ href, children }) {
  if (!href) return null
  return (
    <a href={href} className="text-link" target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowIcon />
    </a>
  )
}

export const ProjectCard = { Root, Title, Role, Description, Tags, Links, Link }
