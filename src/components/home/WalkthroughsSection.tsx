import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { YouTubeIcon } from '@/components/icons/BrandIcons'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Tag } from '@/components/Tag'
import { channelUrl, videos } from '@/data/videos'

export function WalkthroughsSection() {
  const [playingId, setPlayingId] = useState<string | null>(null)

  return (
    <section id="videos" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="03 — Walkthroughs"
            title="I also show how I build."
            description="Practical, end-to-end builds from my YouTube channel, CodeInMinute — AI apps in Python, React front ends and real deployments."
          />
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {videos.map((video, index) => {
            const playing = playingId === video.id

            return (
              <Reveal key={video.id} delay={(index % 2) * 100}>
                <article className="flex h-full flex-col">
                  <div className="overflow-hidden rounded-2xl border border-line bg-panel">
                    {playing ? (
                      <div className="aspect-video w-full bg-black">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingId(video.id)}
                        aria-label={`Play video: ${video.title}`}
                        className="group relative block w-full text-left"
                      >
                        <img
                          src={video.thumbnail}
                          alt=""
                          width={video.thumbnailWidth}
                          height={video.thumbnailHeight}
                          loading="lazy"
                          decoding="async"
                          className="block aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        <span
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/20"
                          aria-hidden="true"
                        />
                        <span
                          className="pointer-events-none absolute left-1/2 top-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-accent-ink shadow-2xl transition-transform duration-300 group-hover:scale-110"
                          aria-hidden="true"
                        >
                          <Play size={20} fill="currentColor" />
                        </span>
                        <span
                          className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper backdrop-blur"
                          aria-hidden="true"
                        >
                          Watch · YouTube
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Tag>{video.topic}</Tag>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                      {video.channel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-paper sm:text-xl">
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      {video.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{video.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-12">
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
          >
            <YouTubeIcon width={16} height={16} />
            More on my YouTube channel
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
