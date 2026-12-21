import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleCheck, ExternalLink } from 'lucide-react'
import { Gallery } from '@/components/Gallery'
import { Reveal } from '@/components/Reveal'
import { Tag } from '@/components/Tag'
import { getProjectBySlug, projects } from '@/data/projects'
import { buttonStyles } from '@/lib/ui'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const project = getProjectBySlug(slug)
  usePageTitle(project ? `${project.title} — Richard Mendes` : 'Page not found — Richard Mendes')

  if (!project) return <NotFound />

  const index = projects.findIndex((item) => item.slug === project.slug)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const cover = project.gallery[0]

  return (
    <article className="pb-20 sm:pb-28">
      <header className="relative overflow-hidden border-b border-line">
        <div
          className="bg-blueprint mask-fade-b pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-28 right-[-8%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(195,242,91,0.14),transparent)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-accent"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All work
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
            <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-7 bg-line-strong" aria-hidden="true" />
            <span>{project.category}</span>
            <span className="h-px w-7 bg-line-strong" aria-hidden="true" />
            <span>{project.period}</span>
          </div>

          <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-paper sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">{project.headline}</p>

          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-panel p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Role</dt>
              <dd className="mt-2 text-sm leading-relaxed text-paper">{project.role}</dd>
            </div>
            <div className="bg-panel p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Period</dt>
              <dd className="mt-2 text-sm leading-relaxed text-paper">{project.period}</dd>
            </div>
            <div className="bg-panel p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <Tag key={item} className="px-2.5 py-0.5 text-[10px]">
                    {item}
                  </Tag>
                ))}
              </dd>
            </div>
            <div className="bg-panel p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Links</dt>
              <dd className="mt-2 text-sm leading-relaxed text-paper">
                {project.links.length > 0 ? (
                  <span className="flex flex-col gap-1.5">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 break-all text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-strong"
                      >
                        {link.label}
                        <ExternalLink size={13} className="shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </span>
                ) : (
                  <span className="text-mist">Walkthrough available on request</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mt-10">
          <figure className="overflow-hidden rounded-2xl border border-line bg-panel">
            <img
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              className="block h-auto w-full"
              fetchPriority="high"
            />
          </figure>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Overview
              </h2>
              <div className="mt-4 space-y-4">
                {project.overview.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraph}
                    className={cn(
                      'leading-relaxed',
                      paragraphIndex === 0
                        ? 'text-lg text-paper'
                        : 'text-base text-mist',
                    )}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                The challenge
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mist">{project.challenge}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="rounded-2xl border border-line bg-panel p-6 sm:p-7">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  What I built
                </h2>
                <ul className="mt-5 space-y-4">
                  {project.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="flex gap-3 text-sm leading-relaxed text-mist"
                    >
                      <CircleCheck
                        size={17}
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {project.highlights.map((highlight, highlightIndex) => (
            <Reveal key={highlight.label} delay={highlightIndex * 80}>
              <div className="h-full rounded-2xl border border-line bg-panel p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                  {highlight.label}
                </p>
                <p className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-paper">
                  {highlight.value}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <section className="mt-16" aria-labelledby="screens-heading">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2
                id="screens-heading"
                className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl"
              >
                Screens
              </h2>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                Click any image to enlarge
              </p>
            </div>
            <div className="mt-5">
              <Gallery items={project.gallery} />
            </div>
          </Reveal>
        </section>

        <nav aria-label="More case studies" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          <Link
            to={`/work/${prev.slug}`}
            className="group rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-accent/60"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
              <ArrowLeft size={14} aria-hidden="true" />
              Previous project
            </span>
            <span className="mt-2 block font-display text-xl font-semibold tracking-tight text-paper transition-colors group-hover:text-accent">
              {prev.title}
            </span>
          </Link>
          <Link
            to={`/work/${next.slug}`}
            className="group rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-accent/60 sm:text-right"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
              Next project
              <ArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="mt-2 block font-display text-xl font-semibold tracking-tight text-paper transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </Link>
        </nav>

        <Reveal className="mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-panel p-8 sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Next step
                </p>
                <h2 className="mt-3 max-w-lg font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                  Want this kind of work on your team?
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-mist">
                  I&apos;m open to senior full stack roles across the EU — remote or onsite.
                </p>
              </div>
              <Link
                to="/#contact"
                className={cn(buttonStyles({ variant: 'primary', size: 'lg' }), 'shrink-0')}
              >
                Let&apos;s talk
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  )
}
