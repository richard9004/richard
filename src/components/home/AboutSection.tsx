import { Link } from 'react-router'
import {
  ArrowRight,
  Bot,
  ChevronDown,
  Cloud,
  Database,
  Download,
  GraduationCap,
  MonitorSmartphone,
  Server,
  Wrench,
} from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { profile, type SkillGroup } from '@/data/profile'
import { buttonStyles } from '@/lib/ui'

const skillIcons: Record<SkillGroup['icon'], typeof Server> = {
  server: Server,
  monitor: MonitorSmartphone,
  database: Database,
  cloud: Cloud,
  bot: Bot,
  wrench: Wrench,
}

export function AboutSection() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="04 — About"
            title="Eleven years of shipping, from Goa to Hamburg."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="space-y-4">
                <p className="text-lg leading-relaxed text-paper">{profile.about[0]}</p>
                {profile.about.slice(1).map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-mist">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={profile.cvPath}
                  download={profile.cvFilename}
                  className={buttonStyles({ variant: 'secondary', size: 'md' })}
                >
                  <Download size={16} aria-hidden="true" />
                  Download CV
                </a>
                <Link to="/#contact" className={buttonStyles({ variant: 'ghost', size: 'md' })}>
                  Get in touch
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Education
                </h3>
                <ul className="mt-4 space-y-4">
                  {profile.education.map((entry) => (
                    <li key={entry.degree} className="flex gap-3">
                      <GraduationCap
                        size={18}
                        className="mt-0.5 shrink-0 text-mist"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-medium text-paper">{entry.degree}</p>
                        <p className="mt-0.5 text-sm text-mist">
                          {entry.school} ·{' '}
                          <span className="font-mono text-xs text-dim">{entry.period}</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Experience
              </h3>
              <div className="mt-4 rounded-2xl border border-line bg-panel">
                {profile.experience.map((job, index) => (
                  <details
                    key={`${job.company}-${job.period}`}
                    open={index === 0}
                    className="group border-b border-line last:border-b-0"
                  >
                    <summary className="flex cursor-pointer list-none flex-col gap-2 px-5 py-4 transition-colors hover:bg-panel-2/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-paper sm:text-base">
                          {job.role}
                        </span>
                        <span className="mt-0.5 block text-sm text-mist">
                          {job.company}
                          {job.location ? ` · ${job.location}` : ''}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-3">
                        <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] text-dim">
                          {job.period}
                        </span>
                        <ChevronDown
                          size={16}
                          className="shrink-0 text-mist transition-transform duration-300 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </span>
                    </summary>
                    <ul className="space-y-2.5 px-5 pb-5">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-mist">
                          <span
                            className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Toolkit</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skillGroups.map((group) => {
              const Icon = skillIcons[group.icon]
              return (
                <div key={group.title} className="rounded-2xl border border-line bg-panel p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-panel-2 text-accent">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <h4 className="font-display text-base font-semibold tracking-tight text-paper">
                      {group.title}
                    </h4>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-panel-2 px-2 py-1 text-xs leading-relaxed text-mist"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
