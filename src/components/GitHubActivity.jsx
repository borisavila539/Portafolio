import { useEffect, useState } from 'react'
import { github } from '../data/profile.js'

const LANG_COLORS = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  'C#': '#178600',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#663399',
  Java: '#b07219',
  PHP: '#4F5D95',
}

const HIDDEN = new Set(github.hidden.map((name) => name.toLowerCase()))
const dateFormat = new Intl.DateTimeFormat('es', { month: 'short', year: 'numeric' })
const PROFILE_URL = `https://github.com/${github.user}?tab=repositories`

function useRecentRepos() {
  const [state, setState] = useState({ status: 'loading', repos: [] })

  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://api.github.com/users/${github.user}/repos?sort=pushed&per_page=30`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        return res.json()
      })
      .then((data) => {
        const repos = []
        for (const r of data) {
          if (r.fork || HIDDEN.has(r.name.toLowerCase())) continue
          repos.push(r)
          if (repos.length === github.count) break
        }
        setState({ status: 'ready', repos })
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', repos: [] })
      })
    return () => controller.abort()
  }, [])

  return state
}

function RepoCard({ repo }) {
  return (
    <a className="repo" href={repo.html_url} target="_blank" rel="noopener noreferrer">
      <span className="repo__name" translate="no">
        {repo.name}
      </span>
      {repo.description ? <span className="muted">{repo.description}</span> : null}
      <span className="repo__meta">
        {repo.language ? (
          <span>
            <span className="lang-dot" style={{ background: LANG_COLORS[repo.language] ?? '#94a3b8' }} />
            {repo.language}
          </span>
        ) : null}
        <span>
          <span aria-hidden="true">★</span> {repo.stargazers_count}
        </span>
        <span>{dateFormat.format(new Date(repo.pushed_at))}</span>
      </span>
    </a>
  )
}

export function GitHubActivity() {
  const { status, repos } = useRecentRepos()

  return (
    <div className="more">
      <h3 className="more__title">Actividad reciente en GitHub</h3>
      <p className="muted">Se carga automáticamente desde mi perfil.</p>
      <div className="repos" aria-live="polite" aria-busy={status === 'loading'}>
        {status === 'loading' ? <p className="muted">Cargando repositorios…</p> : null}
        {status === 'error' || (status === 'ready' && repos.length === 0) ? (
          <p className="muted">
            No se pudieron cargar los repositorios.{' '}
            <a className="accent" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
              Verlos en GitHub ↗
            </a>
          </p>
        ) : null}
        {status === 'ready' ? repos.map((repo) => <RepoCard key={repo.id} repo={repo} />) : null}
      </div>
    </div>
  )
}
