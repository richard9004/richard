import { profile } from '@/data/profile'

export function StackStrip() {
  return (
    <section aria-label="Daily stack" className="border-y border-line bg-panel/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-8">
        <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
          Daily stack
        </p>
        <ul className="flex flex-wrap gap-2">
          {profile.stackStrip.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mist"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
