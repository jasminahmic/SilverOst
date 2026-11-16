import { links, reviews } from '../content/site'
import { ButtonLink } from './ui/Button'
import { Container } from './ui/Container'
import { Star } from './ui/Icons'
import { Reveal } from './ui/Reveal'

/**
 * Renders genuine Google reviews only when `reviews.enabled` is set by a
 * permitted integration. Otherwise it simply invites visitors to read the
 * reviews on Google — no placeholder names, quotes, stars or counts.
 */
export function Reviews() {
  const live = reviews.enabled && reviews.items.length > 0

  return (
    <section aria-labelledby="recenzije-title" className="border-y border-white/5 bg-charcoal py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal className="flex items-center gap-4">
              <span className="h-px w-10 bg-silver/40" aria-hidden="true" />
              <span className="eyebrow">Google recenzije</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="recenzije-title" className="mt-6 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.02em] text-white uppercase">
                Iskustva <span className="text-metal">naših kupaca.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl leading-relaxed text-silver/70">
                Vaše mišljenje nam je važno. Pročitajte iskustva drugih kupaca ili podijelite svoje na našem Google profilu.
              </p>
            </Reveal>
          </div>

          <Reveal delay={250} className="lg:col-span-5 lg:justify-self-end">
            {live && reviews.rating !== null && (
              <div className="mb-8 flex items-center gap-5">
                <span className="font-display text-6xl font-semibold text-white">{reviews.rating.toFixed(1)}</span>
                <div>
                  <Stars rating={reviews.rating} />
                  {reviews.total !== null && <p className="mt-1 text-sm text-silver/60">{reviews.total} recenzija na Googleu</p>}
                </div>
              </div>
            )}
            <ButtonLink href={links.reviews} target="_blank" rel="noopener noreferrer" variant="ghost" arrow>
              Pogledajte sve Google recenzije
            </ButtonLink>
          </Reveal>
        </div>

        {live && (
          <ul className="mt-16 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {reviews.items.slice(0, 3).map((r, i) => (
              <Reveal as="li" key={r.author + i} delay={i * 100} className="flex flex-col bg-charcoal p-8">
                <Stars rating={r.rating} />
                <blockquote className="mt-6 flex-1 leading-relaxed text-silver/85">“{r.text}”</blockquote>
                <p className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-white">{r.author}</p>
                <p className="text-xs text-steel">{r.relativeTime} · Google</p>
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-1 text-silver-light" role="img" aria-label={`Ocjena ${rating} od 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-4 ${i < Math.round(rating) ? '' : 'opacity-20'}`} />
      ))}
    </span>
  )
}
