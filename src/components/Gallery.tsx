import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery, srcSet } from '../content/images'
import { useLockBody } from '../hooks/useScroll'
import { Container } from './ui/Container'
import { ChevronLeft, ChevronRight, Close, Expand } from './ui/Icons'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const categories = ['Sve', ...Array.from(new Set(gallery.map((g) => g.category)))]

// Editorial grid rhythm (applied by position in the filtered list)
const spans = ['md:col-span-7 md:row-span-2', 'md:col-span-5', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4', 'md:col-span-5', 'md:col-span-7']

export function Gallery() {
  const [filter, setFilter] = useState('Sve')
  const [index, setIndex] = useState<number | null>(null)
  const items = filter === 'Sve' ? gallery : gallery.filter((g) => g.category === filter)
  const hasIllustrative = gallery.some((g) => g.illustrative)

  return (
    <section id="galerija" className="bg-charcoal py-24 md:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Galerija"
            title={
              <>
                Pogled na <span className="text-metal">Silver Ost.</span>
              </>
            }
          />
          <Reveal delay={150} className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div role="group" aria-label="Filtriraj galeriju" className="flex gap-2 pb-1">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={filter === c}
                  onClick={() => setFilter(c)}
                  className={`h-10 shrink-0 border px-4 font-display text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    filter === c ? 'border-silver-light bg-silver-light text-ink' : 'border-white/15 text-silver/70 hover:border-silver/60 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {hasIllustrative && (
          <Reveal delay={200}>
            <p className="mt-8 max-w-2xl border-l border-silver/30 pl-4 text-xs leading-relaxed text-steel">
              Fotografije označene kao „Ilustrativno“ ne prikazuju stvarni objekat SILVER OST. Ostale fotografije su snimljene na našoj lokaciji.
            </p>
          </Reveal>
        )}

        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-12 lg:auto-rows-[280px]">
          {items.map((item, i) => (
            <Reveal key={item.src + filter} delay={(i % 4) * 80} className={`${filter === 'Sve' ? spans[i % spans.length] : 'md:col-span-6'}`}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block size-full overflow-hidden text-left"
                aria-label={`Otvori fotografiju: ${item.alt}`}
              >
                <Photo
                  image={item}
                  sizes="(min-width:768px) 50vw, 100vw"
                  label={false}
                  className="size-full"
                  imgClassName="transition-all duration-300 ease-premium group-hover:scale-105 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <p className="eyebrow text-silver/80">{item.category}</p>
                    {item.illustrative && <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-silver/50">Ilustrativno</p>}
                  </div>
                  <span className="grid size-10 translate-y-2 place-items-center border border-white/20 text-white opacity-0 transition-all duration-300 ease-premium group-hover:translate-y-0 group-hover:opacity-100">
                    <Expand className="size-4" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      {index !== null && <Lightbox items={items} index={index} onChange={setIndex} onClose={() => setIndex(null)} />}
    </section>
  )
}

type LightboxProps = {
  items: typeof gallery
  index: number
  onChange: (i: number) => void
  onClose: () => void
}

function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  useLockBody(true)

  const prev = useCallback(() => onChange((index - 1 + items.length) % items.length), [index, items.length, onChange])
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange])

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    return () => opener?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab' && dialog.current) {
        // simple focus trap
        const f = dialog.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  const item = items[index]

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Galerija fotografija"
      className="animate-fade-up fixed inset-0 z-[100] flex flex-col bg-ink/97 backdrop-blur-xl [animation-duration:.3s]"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touchX.current = null
      }}
    >
      <div className="flex h-20 shrink-0 items-center justify-between px-5 sm:px-8">
        <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-silver">
          {String(index + 1).padStart(2, '0')} <span className="text-steel">/ {String(items.length).padStart(2, '0')}</span>
        </p>
        <button ref={closeBtn} type="button" onClick={onClose} aria-label="Zatvori galeriju" className="grid size-11 place-items-center border border-white/15 text-white hover:border-white/50">
          <Close className="size-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img
          key={item.src}
          src={item.src}
          srcSet={srcSet(item.src, item.widths)}
          sizes="90vw"
          alt={item.alt}
          className="animate-fade-up max-h-full max-w-full object-contain [animation-duration:.3s]"
        />
        <button type="button" onClick={prev} aria-label="Prethodna fotografija" className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center border border-white/15 text-white hover:border-white/50 sm:grid lg:left-8">
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" onClick={next} aria-label="Sljedeća fotografija" className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center border border-white/15 text-white hover:border-white/50 sm:grid lg:right-8">
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="flex h-24 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        <div>
          <p className="eyebrow text-silver">{item.category}</p>
          <p className="mt-1 text-sm text-silver/70">
            {item.alt}
            {item.illustrative && <span className="text-steel"> · Ilustrativna fotografija</span>}
          </p>
        </div>
        <div className="flex gap-2 sm:hidden">
          <button type="button" onClick={prev} aria-label="Prethodna fotografija" className="grid size-11 place-items-center border border-white/15 text-white">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={next} aria-label="Sljedeća fotografija" className="grid size-11 place-items-center border border-white/15 text-white">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
