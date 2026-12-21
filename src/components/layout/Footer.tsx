import { SocialLinks } from '@/components/SocialLinks'
import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1.5">
          <p className="text-sm text-mist">
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp; Tailwind
            CSS.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
            {profile.location} · {profile.workAuth}
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}
