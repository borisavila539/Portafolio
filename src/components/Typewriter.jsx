import { useLayoutEffect, useRef } from 'react'

/**
 * Escribe y borra cada palabra en bucle.
 * El texto cambia en el DOM mediante una ref (valor transitorio y frecuente):
 * así no se renderiza React en cada letra.
 */
export function Typewriter({ words }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    el.textContent = words[0]
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let w = 0
    let i = words[0].length
    let deleting = true
    let timer

    const tick = () => {
      const word = words[w]
      i += deleting ? -1 : 1
      el.textContent = word.slice(0, i)
      let delay = deleting ? 40 : 80
      if (!deleting && i === word.length) {
        deleting = true
        delay = 2000
      } else if (deleting && i === 0) {
        deleting = false
        w = (w + 1) % words.length
        delay = 300
      }
      timer = setTimeout(tick, delay)
    }

    timer = setTimeout(tick, 2000)
    return () => clearTimeout(timer)
  }, [words])

  return (
    <>
      <span ref={ref} className="typed" aria-hidden="true" />
      <span className="sr-only">{words.map((x) => x.replace(/\.$/, '')).join(', ')}.</span>
    </>
  )
}
