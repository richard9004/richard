import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { GalleryImage } from '@/data/projects'
import { cn } from '@/lib/utils'

type GalleryProps = {
  items: GalleryImage[]
  compact?: boolean
}

export function Gallery({ items, compact = false }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastIndexRef = useRef(0)
  const isOpen = activeIndex !== null

  const close = useCallback(() => setActiveIndex(null), [])
  const step = useCallback(
    (delta: number) => {
      setActiveIndex((current) =>
        current === null ? current : (current + delta + items.length) % items.length,
      )
    },
    [items.length],
  )
  const openAt = useCallback((index: number) => {
    lastIndexRef.current = index
    setActiveIndex(index)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const opener = triggerRefs.current[lastIndexRef.current]
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key === 'ArrowRight') {
        step(1)
        return
      }
      if (event.key === 'ArrowLeft') {
        step(-1)
        return
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button')
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      opener?.focus()
    }
  }, [isOpen, close, step])

  const current = activeIndex !== null ? items[activeIndex] : null

  return (
    <>
      <div
        className={cn(
          'gap-4',
          compact
            ? 'columns-1 sm:columns-2 lg:columns-4'
            : items.length > 1
              ? 'grid sm:grid-cols-2'
              : 'grid grid-cols-1',
        )}
      >
        {items.map((item, index) => (
          <figure
            key={item.src}
            className={cn('group', compact ? 'mb-4 break-inside-avoid' : 'self-start')}
          >
            <button
              ref={(node) => {
                triggerRefs.current[index] = node
              }}
              type="button"
              onClick={() => openAt(index)}
              aria-label={`View larger: ${item.caption}`}
              className="relative block w-full overflow-hidden rounded-2xl border border-line bg-panel text-left transition-colors duration-300 hover:border-accent/60"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span
                className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink/80 text-paper opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <Maximize2 size={14} />
              </span>
            </button>
            {compact ? (
              <figcaption className="sr-only">{item.caption}</figcaption>
            ) : (
              <figcaption className="mt-3 flex gap-2.5 text-xs leading-relaxed text-dim">
                <span className="font-mono text-accent">{String(index + 1).padStart(2, '0')}</span>
                <span>{item.caption}</span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {current
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Image ${(activeIndex ?? 0) + 1} of ${items.length}: ${current.caption}`}
              className="fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-md"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) close()
              }}
            >
              <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
                  {String((activeIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close image viewer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-panel text-paper transition-colors hover:border-accent hover:text-accent"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <div
                className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-4 sm:px-20"
                onMouseDown={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-ink/80 text-paper backdrop-blur transition-colors hover:border-accent hover:text-accent sm:left-6 sm:h-12 sm:w-12"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <figure className="flex h-full min-h-0 w-full flex-col items-center justify-center gap-4">
                  <img
                    src={current.src}
                    alt={current.alt}
                    className="max-h-[64vh] w-auto max-w-full rounded-xl border border-line-strong object-contain shadow-2xl sm:max-h-[70vh]"
                  />
                  <figcaption className="max-w-3xl text-center text-sm leading-relaxed text-mist">
                    {current.caption}
                  </figcaption>
                </figure>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-ink/80 text-paper backdrop-blur transition-colors hover:border-accent hover:text-accent sm:right-6 sm:h-12 sm:w-12"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
