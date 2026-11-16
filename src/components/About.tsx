import { images } from '../content/images'
import { Container } from './ui/Container'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const values = [
  { title: 'Posvećenost kvalitetu', text: 'Svaku uslugu obavljamo pažljivo i odgovorno, bez kompromisa.' },
  { title: 'Profesionalan odnos prema kupcima', text: 'Ljubazan, jasan i korektan pristup svakom kupcu.' },
  { title: 'Pouzdane usluge', text: 'Usluga na koju se možete osloniti, svaki put kada dođete.' },
  { title: 'Kontinuirani razvoj poslovanja', text: 'Stalno radimo na unapređenju naših usluga i iskustva kupaca.' },
  { title: 'Više usluga na jednoj lokaciji', text: 'Gorivo, pranje, tehnički pregled, caffe, transport i parking na jednom mjestu.' },
]

export function About() {
  return (
    <section id="o-nama" className="relative bg-ink py-24 md:py-36">
      <Container>
        <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Image column */}
          <div className="relative lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <Photo image={images.about} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] w-full" />
            </Reveal>
            <Reveal delay={200} className="absolute -bottom-8 -right-3 hidden border border-silver/15 bg-charcoal/95 px-7 py-6 backdrop-blur sm:block lg:-right-10">
              <p className="eyebrow">Lokacija</p>
              <p className="mt-2 font-display text-lg font-semibold uppercase tracking-wide text-white">Donji Vakuf</p>
              <p className="mt-1 text-sm text-silver/70">14. Septembra b.b.</p>
            </Reveal>
            <div className="pointer-events-none absolute -left-4 -top-4 hidden size-24 border-l border-t border-silver/25 lg:block" aria-hidden="true" />
          </div>

          {/* Text column */}
          <div className="lg:col-span-7 lg:pt-6">
            <SectionHeading
              index="01"
              eyebrow="O nama"
              title={
                <>
                  Više od usluge. <span className="text-metal">Partnerstvo kojem vjerujete.</span>
                </>
              }
            />
            <Reveal delay={250}>
              <div className="mt-10 space-y-6 text-base leading-[1.85] text-silver/80 md:text-lg">
                <p>
                  <strong className="font-medium text-white">SILVER OST</strong> je kompanija sa sjedištem u Donjem Vakufu. Na jednoj lokaciji, u
                  ulici 14. Septembra, kupcima nudimo benzinsku pumpu, autopraonicu, tehnički pregled vozila, caffe, transport i parking.
                </p>
                <p>
                  Naš cilj je jednostavan: da svaki vozač kod nas dobije pouzdanu uslugu, profesionalan odnos i osjećaj da je njegovo vozilo u
                  sigurnim rukama.
                </p>
              </div>
            </Reveal>

            <ul className="mt-14 border-t border-white/10">
              {values.map((v, i) => (
                <Reveal as="li" key={v.title} delay={i * 80} className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-white/10 py-6 md:grid-cols-[4rem_1fr_1.2fr]">
                  <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-steel transition-colors group-hover:text-brand">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-base font-semibold uppercase tracking-wide text-white">{v.title}</h3>
                  <p className="col-start-2 mt-2 text-sm leading-relaxed text-silver/65 md:col-start-3 md:mt-0">{v.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
