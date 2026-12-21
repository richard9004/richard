import type { CSSProperties } from 'react'
import { Sparkles } from 'lucide-react'
import { Gallery } from '@/components/Gallery'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { analytics, type BarDatum, type Metric } from '@/data/analytics'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

function BarList({ data }: { data: BarDatum[] }) {
  const max = Math.max(...data.map((item) => item.value))

  return (
    <ul className="mt-5 space-y-3.5">
      {data.map((item, index) => (
        <li
          key={item.label}
          className="grid grid-cols-[minmax(0,7.5rem)_1fr_2.5rem] items-center gap-3 sm:grid-cols-[minmax(0,9.5rem)_1fr_3rem]"
        >
          <span className="truncate text-sm text-mist">{item.label}</span>
          <span className="h-1.5 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
            <span
              className="bar-fill bg-accent/85"
              style={
                {
                  width: `${Math.max(2, (item.value / max) * 100)}%`,
                  '--bar-delay': `${index * 70}ms`,
                } as CSSProperties
              }
            />
          </span>
          <span className="text-right font-mono text-xs tabular-nums text-paper">
            {item.value.toLocaleString('en-US')}
          </span>
        </li>
      ))}
    </ul>
  )
}

function BigMetrics({ metrics, highlightFirst = false }: { metrics: Metric[]; highlightFirst?: boolean }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
      {metrics.map((metric, index) => (
        <div key={metric.label} className="flex flex-col-reverse">
          <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
            {metric.label}
          </dt>
          <dd
            className={cn(
              'font-display text-3xl font-semibold tracking-tight sm:text-4xl',
              highlightFirst && index === 0 ? 'text-accent' : 'text-paper',
            )}
          >
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

const AI_CHANNELS = ['Organic Search', 'Organic Video', 'AI Assistant']

export function ImpactSection() {
  const { searchConsole, bing, ga4, reports, intro, capturedOn } = analytics
  const aiChannels = ga4.sessionsByChannel.filter((channel) =>
    AI_CHANNELS.includes(channel.label),
  )
  const organicAndAi = aiChannels.reduce((total, channel) => total + channel.value, 0)
  const organicShare = Math.round((organicAndAi / ga4.totalSessions) * 100)

  return (
    <section id="impact" className="relative border-t border-line bg-panel/25 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="02 — Impact"
            title="Built to be found — in search and in AI answers."
            description={intro}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <article className="flex h-full flex-col rounded-2xl border border-line bg-panel p-6 sm:p-7">
              <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {searchConsole.name}
                </h3>
                <span className="font-mono text-[11px] text-dim">{searchConsole.period}</span>
              </header>
              <div className="mt-6 flex-1">
                <BigMetrics metrics={searchConsole.metrics} highlightFirst />
              </div>
              <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-dim">
                Google organic search performance for getmakedigital.com.
              </p>
            </article>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-3">
            <article className="flex h-full flex-col rounded-2xl border border-line bg-panel p-6 sm:p-7">
              <header>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {bing.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-dim">{bing.period}</p>
              </header>
              <dl className="mt-6 flex flex-1 flex-col justify-between gap-5">
                {bing.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border-b border-line pb-5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-4">
            <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-accent/35 bg-panel p-6 sm:p-7">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent/15 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex flex-1 flex-col">
                <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  <Sparkles size={14} aria-hidden="true" />
                  AI search visibility
                </h3>
                <div className="mt-5 flex items-baseline gap-3">
                  <p className="font-display text-5xl font-semibold tracking-tight text-paper">
                    {ga4.aiSessions}
                  </p>
                  <p className="text-sm leading-snug text-mist">
                    sessions from
                    <br />
                    AI assistants
                  </p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  <span className="text-paper">{ga4.aiNewUsers} new users</span> arrived through{' '}
                  {ga4.aiSource} in 28 days. Organic search, organic video and AI assistants now
                  drive <span className="font-medium text-accent">{organicShare}%</span> of all
                  sessions.
                </p>
                <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-4">
                  {aiChannels.map((channel) => (
                    <div key={channel.label} className="flex flex-col-reverse">
                      <dt className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.08em] text-dim">
                        {channel.label}
                      </dt>
                      <dd className="font-display text-xl font-semibold tracking-tight text-paper">
                        {channel.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="h-full rounded-2xl border border-line bg-panel p-6 sm:p-7">
              <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-paper">
                    Sessions by channel
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
                    {ga4.name} · {ga4.period}
                  </p>
                </div>
                <p className="font-display text-3xl font-semibold tracking-tight text-paper">
                  {ga4.totalSessions.toLocaleString('en-US')}
                  <span className="ml-2 font-sans text-xs font-normal text-mist">sessions</span>
                </p>
              </header>
              <BarList data={ga4.sessionsByChannel} />
            </article>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <article className="h-full rounded-2xl border border-line bg-panel p-6 sm:p-7">
              <header>
                <h3 className="font-display text-lg font-semibold tracking-tight text-paper">
                  Active users by country
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
                  {ga4.name} · Last 28 days
                </p>
              </header>
              <BarList data={ga4.activeUsersByCountry} />
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-display text-lg font-semibold tracking-tight text-paper">
              Source reports
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
              Click any report to enlarge
            </p>
          </div>
          <div className="mt-5">
            <Gallery items={reports} compact />
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-dim">
            Data captured on {capturedOn} from Google Analytics 4, Google Search Console and Bing
            Webmaster Tools for{' '}
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-mist underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
            >
              {profile.websiteLabel}
            </a>
            . Figures are point-in-time snapshots and will change.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
