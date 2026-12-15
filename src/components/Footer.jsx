import { profile } from '../data/profile.js'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="muted">
          © {year} <span translate="no">{profile.name}</span>. Hecho con <span translate="no">React</span> y{' '}
          <span translate="no">Vite</span>.
        </p>
      </div>
    </footer>
  )
}
