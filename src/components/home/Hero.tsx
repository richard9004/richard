import { Link } from 'react-router'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import profileImg from '@/assets/profile.jpg'
import { Reveal } from '@/components/Reveal'
import { SocialLinks } from '@/components/SocialLinks'
import { profile } from '@/data/profile'
import { buttonStyles } from '@/lib/ui'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="bg-blueprint mask-fade-b pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(195,242,91,0.16),transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="inline-flex items-start gap-2.5 rounded-full border border-line bg-panel/80 px-3.5 py-2 font-mono text-[11px] uppercase leading-snug tracking-[0.1em] text-mist sm:items-center">
                <span className="relative mt-1 flex h-2 w-2 shrink-0 sm:mt-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {profile.availability}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[2.65rem] font-semibold leading-[0.98] tracking-[-0.035em] text-paper sm:text-6xl lg:text-[4.05rem]">
                {profile.heroHeadline[0]} {profile.heroHeadline[1]}{' '}
                <span className="text-accent">{profile.heroHeadline[2]}</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
                {profile.heroIntro}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/#work" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                  View my work
                  <ArrowDown size={17} aria-hidden="true" />
                </Link>
                <a
                  href={profile.cvPath}
                  download={profile.cvFilename}
                  className={buttonStyles({ variant: 'secondary', size: 'lg' })}
                >
                  <Download size={17} aria-hidden="true" />
                  Download CV
                </a>
                <Link to="/#contact" className={buttonStyles({ variant: 'ghost', size: 'lg' })}>
                  Get in touch
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                  Find me
                </span>
                <SocialLinks />
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-3xl border-r-2 border-t-2 border-accent/70 sm:-right-4 sm:-top-4"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-3xl border-b-2 border-l-2 border-accent/70 sm:-bottom-4 sm:-left-4"
              aria-hidden="true"
            />
            <div className="relative rounded-3xl border border-line bg-panel p-2.5 shadow-2xl shadow-black/40">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={profileImg}
                  alt="Portrait of Richard Mendes smiling in a dark T-shirt against a pink wall."
                  width={800}
                  height={800}
                  fetchPriority="high"
                  className="aspect-square w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent-ink">
                  11+ yrs experience
                </span>
              </div>
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-2.5 rounded-2xl border border-line-strong bg-panel-2/95 px-4 py-3 shadow-xl backdrop-blur sm:left-6">
              <MapPin size={16} className="shrink-0 text-accent" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-sm font-medium text-paper">{profile.location}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  Remote across the EU
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:mt-16 sm:grid-cols-4">
            {profile.heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1.5 text-xs leading-snug text-mist sm:text-sm">{stat.label}</dt>
                <dd className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
