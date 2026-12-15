import { use } from 'react'
import { ThemeContext } from '../theme/ThemeContext.js'
import { MoonIcon, SunIcon } from './Icons.jsx'

export function ThemeToggle() {
  const { state, actions } = use(ThemeContext)
  const isDark = state.theme === 'dark'
  const label = isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'

  return (
    <button type="button" className="icon-button" onClick={actions.toggle} aria-label={label} title={label}>
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
