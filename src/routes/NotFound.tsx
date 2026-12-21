import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { buttonStyles } from '@/lib/ui'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/utils'

export default function NotFound() {
  usePageTitle('Page not found — Richard Mendes')

  return (
    <section className="relative overflow-hidden">
      <div
        className="bg-blueprint mask-fade-b pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start px-5 py-24 sm:px-8 sm:py-36">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          404 / Not found
        </p>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-paper sm:text-6xl">
          This page took a different route.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
          The link may be outdated, or the case study has moved. Head back to the work to find
          what you came for.
        </p>
        <Link
          to="/"
          className={cn(buttonStyles({ variant: 'primary', size: 'lg' }), 'mt-8')}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to the portfolio
        </Link>
      </div>
    </section>
  )
}
