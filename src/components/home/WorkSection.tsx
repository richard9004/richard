import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Tag } from '@/components/Tag'
import { projects, type Project } from '@/data/projects'
import { cn } from '@/lib/utils'

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1
  const href = `/work/${project.slug}`
  const cover = project.gallery[0]

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className={cn('lg:col-span-7', reversed && 'lg:order-2')}>
        <Link
          to={href}
          tabIndex={-1}
          aria-hidden="true"
          className="group relative block overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-300 hover:border-accent/50"
        >
          <img
            src={cover.src}
            alt=""
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/90">
              {project.period}
            </span>
            <span className="inline-flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-accent text-accent-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </Link>
      </Reveal>

      <Reveal delay={120} className={cn('lg:col-span-5', reversed && 'lg:order-1')}>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
          <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
          <span className="h-px w-7 bg-line-strong" aria-hidden="true" />
          <span>{project.category}</span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
          <Link to={href} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 text-base leading-relaxed text-mist">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
          {project.stack.slice(0, 4).map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
          {project.highlights.slice(0, 2).map((highlight) => (
            <div key={highlight.label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                {highlight.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-snug text-paper">{highlight.value}</dd>
            </div>
          ))}
        </dl>

        <Link
          to={href}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
        >
          Read case study
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Reveal>
    </article>
  )
}

export function WorkSection() {
  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="01 — Selected work"
            title="Five products. Real users. Real constraints."
            description="From point-of-sale terminals to NHS data tools — a selection of products I've designed, built, migrated and shipped."
          />
        </Reveal>

        <div className="mt-14 space-y-20 sm:mt-16 lg:space-y-28">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
