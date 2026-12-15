import { createContext } from 'react'

/** @type {import('react').Context<{ state: { theme: 'light' | 'dark' }, actions: { toggle: () => void } } | null>} */
export const ThemeContext = createContext(null)
