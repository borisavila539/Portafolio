import { profile } from '../data/profile.js'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons.jsx'

// Solo se muestran los enlaces que tengan valor en profile.links.
const SOCIALS = [
  profile.links.github && { href: profile.links.github, label: 'GitHub', Icon: GithubIcon, external: true },
  profile.links.linkedin && { href: profile.links.linkedin, label: 'LinkedIn', Icon: LinkedinIcon, external: true },
  profile.links.email && { href: `mailto:${profile.links.email}`, label: 'Correo', Icon: MailIcon, external: false },
].filter(Boolean)

export function SocialLinks() {
  if (SOCIALS.length === 0) return null
  return (
    <ul className="socials">
      {SOCIALS.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            className="icon-button"
            aria-label={label}
            title={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  )
}
