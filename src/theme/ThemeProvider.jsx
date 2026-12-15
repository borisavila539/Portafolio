import { useCallback, useMemo, useState } from 'react'
import { ThemeContext } from './ThemeContext.js'

const STORAGE_KEY = 'theme:v1'
const THEME_COLOR = { light: '#f7f7f5', dark: '#0b0d10' }

// El script inline de index.html ya fijó data-theme antes de pintar:
// lo leemos una sola vez (inicialización perezosa) en vez de recalcularlo.
const readInitialTheme = () =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // modo privado o almacenamiento bloqueado: el tema sigue funcionando en la sesión
  }
}

/** Único lugar que sabe cómo se guarda el tema. */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme)

  // La lógica vive en el evento, no en un efecto.
  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      applyTheme(next)
      return next
    })
  }, [])

  const value = useMemo(() => ({ state: { theme }, actions: { toggle } }), [theme, toggle])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
