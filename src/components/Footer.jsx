import { profile } from '../data/profile.js'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <p className="mono">
        Diseñado y construido por <span translate="no">{profile.name}</span> · {year}
      </p>
    </footer>
  )
}
