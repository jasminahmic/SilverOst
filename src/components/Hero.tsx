import { useEffect, useRef } from 'react'
import { images } from '../content/images'
import { company } from '../content/site'
import { usePrefersReducedMotion } from '../hooks/useScroll'
import { ButtonLink } from './ui/Button'
import { Container } from './ui/Container'
import { Photo } from './ui/Photo'

export function Hero() {
  const layer = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  // Subtle parallax on the hero photograph (disabled for reduced motion).
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight)
        if (layer.current) layer.current.style.transform = `translate3d(0, ${y * 0.3}px, 0)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reduced])

  return (
    <section id="pocetna" aria-label="Uvod" className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <div ref={layer} className="absolute inset-0 -z-10 will-change-transform">
        <Photo image={images.hero} priority label={false} className="size-full" imgClassName="animate-hero-zoom" />
      </div>
      {/* Cinematic grading */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/30" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/30 to-transparent" aria-hidden="true" />

      <Container className="pb-28 pt-40 md:pb-32 lg:pb-36">
        <div className="max-w-4xl">
          <p className="eyebrow animate-fade-up flex items-center gap-4 text-silver" style={{ animationDelay: '300ms' }}>
            <span className="h-px w-10 bg-brand" aria-hidden="true" />
            {company.city} · {company.country}
          </p>

          <h1
            className="animate-fade-up mt-8 font-display text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.92] font-bold tracking-[-0.035em] uppercase"
            style={{ animationDelay: '450ms' }}
          >
            <span className="block text-white">Pouzdanost</span>
            <span className="text-metal -mt-[0.18em] block pt-[0.18em]">koja pokreće.</span>
          </h1>

          <p className="animate-fade-up mt-8 max-w-xl text-base leading-relaxed text-silver/85 md:text-lg" style={{ animationDelay: '650ms' }}>
            SILVER OST – Vaš partner na putu, od svakodnevnog točenja goriva do kompletne brige o vašem vozilu.
          </p>

          <div className="animate-fade-up mt-11 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: '800ms' }}>
            <ButtonLink href="#usluge" arrow>
              Otkrijte naše usluge
            </ButtonLink>
            <ButtonLink href="#kontakt" variant="ghost">
              Kontaktirajte nas
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* Service ribbon */}
      <div className="absolute inset-x-0 bottom-0 hidden border-t border-white/10 bg-ink/40 backdrop-blur-md xl:block">
        <Container className="flex h-16 items-center justify-between gap-6">
          {['Benzinska pumpa', 'Autopraonica', 'Tehnički pregled', 'Caffe', 'Transport', 'Parking'].map((s, i) => (
            <span key={s} className="flex items-center gap-3 whitespace-nowrap font-display text-[11px] font-medium uppercase tracking-[0.22em] text-silver/70">
              <span className="text-brand">0{i + 1}</span>
              {s}
            </span>
          ))}
        </Container>
      </div>

      {/* Scroll indicator */}
      <a
        href="#o-nama"
        aria-label="Pomaknite se prema dolje"
        className="absolute bottom-24 right-8 hidden flex-col items-center gap-3 md:flex lg:right-12"
      >
        <span className="eyebrow [writing-mode:vertical-rl]">Istražite</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-brand" />
        </span>
      </a>

      {images.hero.illustrative && <span className="absolute left-5 top-28 z-10 border border-white/10 bg-ink/50 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-silver/70 backdrop-blur-sm sm:left-auto sm:right-8 lg:right-12">
        Ilustrativna fotografija
      </span>}
    </section>
  )
}
