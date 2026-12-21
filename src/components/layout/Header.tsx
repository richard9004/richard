import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { SocialLinks } from '@/components/SocialLinks'
import { profile } from '@/data/profile'
import { buttonStyles } from '@/lib/ui'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Work', id: 'work' },
  { label: 'Impact', id: 'impact' },
  { label: 'Videos', id: 'videos' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

export function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [activeSection, setActiveSection] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!isHome) return
    const ids = ['top', ...navItems.map((item) => item.id)]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'top' ? '' : entry.target.id)
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:h-[4.5rem] sm:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-3"
          aria-label="Richard Mendes — home"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-sm font-bold tracking-tight text-accent-ink transition-colors group-hover:bg-accent-strong">
            RM
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-paper">
              Richard Mendes
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-dim sm:block">
              Senior Full Stack Engineer
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = isHome && activeSection === item.id
            return (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm transition-colors',
                  isActive ? 'text-accent' : 'text-mist hover:text-paper',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={profile.cvPath}
            download={profile.cvFilename}
            className={buttonStyles({ variant: 'secondary', size: 'sm' })}
          >
            <Download size={15} aria-hidden="true" />
            Download CV
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong text-paper md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-line bg-ink/95 px-5 pb-6 pt-3 md:hidden">
          <nav aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-3 text-base text-paper transition-colors hover:text-accent"
              >
                {item.label}
                <ArrowUpRight size={16} className="text-dim" aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-4">
            <a
              href={profile.cvPath}
              download={profile.cvFilename}
              onClick={() => setMenuOpen(false)}
              className={buttonStyles({ variant: 'secondary', size: 'md', className: 'w-full' })}
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <SocialLinks />
          </div>
        </div>
      ) : null}
    </header>
  )
}
