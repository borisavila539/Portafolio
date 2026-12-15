import { createContext, use } from 'react'
import { useReveal } from '../hooks/useReveal.js'

// Componente compuesto: <Section id> <Section.Title number="01">…</Section.Title> … </Section>
// El id se comparte por contexto para enlazar aria-labelledby sin repetir props.
const SectionContext = createContext({ id: '' })

function SectionRoot({ id, children }) {
  const ref = useReveal()
  return (
    <section ref={ref} id={id} className="section reveal" aria-labelledby={`${id}-title`}>
      <SectionContext value={{ id }}>
        <div className="container">{children}</div>
      </SectionContext>
    </section>
  )
}

function SectionTitle({ number, children }) {
  const { id } = use(SectionContext)
  return (
    <h2 id={`${id}-title`} className="section__title">
      <span className="mono accent">{number}.</span> {children}
    </h2>
  )
}

function SectionSubtitle({ children }) {
  return <h3 className="sub-title">{children}</h3>
}

export const Section = Object.assign(SectionRoot, {
  Title: SectionTitle,
  Subtitle: SectionSubtitle,
})
