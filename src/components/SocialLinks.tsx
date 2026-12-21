import { Globe, Mail } from 'lucide-react'
import { profile, type Social } from '@/data/profile'
import { cn } from '@/lib/utils'
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from './icons/BrandIcons'

function SocialIcon({ icon }: { icon: Social['icon'] }) {
  switch (icon) {
    case 'github':
      return <GitHubIcon />
    case 'linkedin':
      return <LinkedInIcon />
    case 'youtube':
      return <YouTubeIcon />
    case 'website':
      return <Globe size={17} aria-hidden="true" />
    case 'mail':
      return <Mail size={17} aria-hidden="true" />
  }
}

function accessibleLabel(social: Social) {
  if (social.icon === 'mail') return 'Email Richard Mendes'
  if (social.icon === 'website') return 'Get Make Digital website (opens in a new tab)'
  return `Richard Mendes on ${social.label} (opens in a new tab)`
}

type SocialLinksProps = {
  className?: string
  links?: Social[]
}

export function SocialLinks({ className, links = profile.socials }: SocialLinksProps) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {links.map((social) => {
        const isExternal = social.href.startsWith('http')
        return (
          <li key={social.label}>
            <a
              href={social.href}
              aria-label={accessibleLabel(social)}
              title={social.label}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-panel text-mist transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <SocialIcon icon={social.icon} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
