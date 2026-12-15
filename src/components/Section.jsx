import { createContext, use } from 'react'

// Componente compuesto: <Section id> <Section.Eyebrow/> <Section.Title/> … </Section>
// El id se comparte por contexto para enlazar aria-labelledby sin props repetidas.
const SectionContext = createContext({ id: '' })

function SectionRoot({ id, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <SectionContext value={{ id }}>
        <div className="container">{children}</div>
      </SectionContext>
    </section>
  )
}

function SectionEyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

function SectionTitle({ children }) {
  const { id } = use(SectionContext)
  return (
    <h2 id={`${id}-title`} className="section-title">
      {children}
    </h2>
  )
}

export const Section = Object.assign(SectionRoot, {
  Eyebrow: SectionEyebrow,
  Title: SectionTitle,
})
