// Componente compuesto: cada parte es opcional y se combina con children,
// en lugar de acumular props booleanas (showRole, showLinks, isWide…).
const LAYOUT_CLASS = { wide: 'project project--wide' }

function Root({ layout, children }) {
  return <article className={LAYOUT_CLASS[layout] ?? 'project'}>{children}</article>
}

function Top({ icon, kind }) {
  return (
    <div className="project__top">
      <span className="project__icon" aria-hidden="true">
        {icon}
      </span>
      <span className="project__kind">{kind}</span>
    </div>
  )
}

function Title({ children }) {
  return <h3>{children}</h3>
}

function Role({ children }) {
  if (!children) return null
  return <span className="project__role">{children}</span>
}

function Description({ children }) {
  return <p>{children}</p>
}

function Modules({ modules }) {
  if (!modules?.length) return null
  return (
    <ul className="project__modules">
      {modules.map((m) => (
        <li key={m.name}>
          <strong>{m.name}:</strong> {m.detail}
        </li>
      ))}
    </ul>
  )
}

function Tags({ tags }) {
  if (tags.length === 0) return null
  return (
    <ul className="tags" aria-label="Tecnologías">
      {tags.map((tag) => (
        <li key={tag} translate="no">
          {tag}
        </li>
      ))}
    </ul>
  )
}

function Links({ links }) {
  if (links.length === 0) return null
  return (
    <div className="project__links">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

export const ProjectCard = { Root, Top, Title, Role, Description, Modules, Tags, Links }
