import type { ReactNode } from 'react'
import { images, type SiteImage } from '../content/images'
import { company, links } from '../content/site'
import { ButtonLink } from './ui/Button'
import { Container } from './ui/Container'
import { ArrowUpRight, Navigation, Phone } from './ui/Icons'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

type Service = {
  id: string
  number: string
  name: string
  headline: string
  description: string
  body: string
  image: SiteImage
  points: { title: string; text: string }[]
  cta: ReactNode
}

const services: Service[] = [
  {
    id: 'benzinska-pumpa',
    number: '01',
    name: 'Benzinska pumpa',
    headline: 'Svaki put počinje kod nas.',
    description: 'Pouzdana stanica za vaše svakodnevne potrebe na putu.',
    body: 'Bilo da krećete na posao, na duži put ili samo prolazite kroz Donji Vakuf, naša benzinska pumpa je mjesto na kojem brzo i jednostavno nastavljate dalje.',
    image: images.fuel,
    points: [
      { title: 'Ponuda goriva', text: 'Za aktuelnu ponudu goriva obratite se osoblju stanice ili nas pozovite.' },
      { title: 'Usluga točenja', text: 'Brza i korektna usluga točenja goriva.' },
      { title: 'Informacije za vozače', text: 'Rado ćemo vam pomoći korisnim informacijama za vaše putovanje.' },
    ],
    cta: (
      <ButtonLink href={`tel:${company.phones.station.tel}`} variant="ghost">
        <Phone className="size-4" /> {company.phones.station.display}
      </ButtonLink>
    ),
  },
  {
    id: 'autopraonica',
    number: '02',
    name: 'Autopraonica',
    headline: 'Briga o svakom detalju.',
    description: 'Usluga pranja i održavanja vozila.',
    body: 'Čisto vozilo nije samo pitanje izgleda. Redovno pranje čuva lak, poboljšava preglednost i produžava vijek vašeg vozila.',
    image: images.wash,
    points: [
      { title: 'Pranje vozila', text: 'Usluga pranja vašeg vozila na našoj lokaciji.' },
      { title: 'Održavanje', text: 'Briga o izgledu i očuvanju vašeg vozila.' },
      { title: 'Informacije', text: 'Za detalje o uslugama pranja kontaktirajte nas.' },
    ],
    cta: (
      <ButtonLink href="#kontakt" variant="ghost" arrow>
        Kontaktirajte nas
      </ButtonLink>
    ),
  },
  {
    id: 'tehnicki-pregled',
    number: '03',
    name: 'Tehnički pregled',
    headline: 'Sigurnost počinje ispravnim vozilom.',
    description: 'Usluge tehničkog pregleda vozila u Donjem Vakufu.',
    body: 'Ispravno vozilo je temelj sigurne vožnje za vas, vaše putnike i sve učesnike u saobraćaju. Svakom vozilu pristupamo profesionalno, pažljivo i odgovorno.',
    image: images.inspection,
    points: [
      { title: 'Tehnički pregled vozila', text: 'Pregled vozila na našoj lokaciji u Donjem Vakufu.' },
      { title: 'Sigurnost na prvom mjestu', text: 'Pažljiv i temeljit pristup svakom vozilu.' },
      { title: 'Direktan kontakt', text: `Za termine i informacije pozovite ${company.phones.inspection.display}.` },
    ],
    cta: (
      <ButtonLink href={`tel:${company.phones.inspection.tel}`} arrow>
        Informišite se o tehničkom pregledu
      </ButtonLink>
    ),
  },
  {
    id: 'caffe',
    number: '04',
    name: 'Caffe',
    headline: 'Zastanite. Predahnite.',
    description: 'Caffe i market za ugodan predah na putu.',
    body: 'Uz kafu na našoj natkrivenoj terasi ili u caffe kutku unutar objekta, kratka pauza postaje ugodan dio svakog putovanja.',
    image: images.cafe,
    points: [
      { title: 'Caffe terasa', text: 'Natkrivena terasa za predah uz kafu, ljeti i zimi.' },
      { title: 'Caffe kutak i market', text: 'Ugodan prostor unutar objekta i market s ponudom za put.' },
      { title: 'Uz sve naše usluge', text: 'Popijte kafu dok točite gorivo, perete vozilo ili čekate tehnički pregled.' },
    ],
    cta: (
      <ButtonLink href={`tel:${company.phones.station.tel}`} variant="ghost">
        <Phone className="size-4" /> {company.phones.station.display}
      </ButtonLink>
    ),
  },
  {
    id: 'transport',
    number: '05',
    name: 'Transport',
    headline: 'Pouzdano od polazišta do odredišta.',
    description: 'Transportne usluge za vaše potrebe.',
    body: 'Za informacije o transportnim uslugama i mogućnostima saradnje obratite nam se direktno — rado ćemo pronaći rješenje koje vam odgovara.',
    image: images.transport,
    points: [
      { title: 'Transportne usluge', text: 'Za detalje o ponudi transporta kontaktirajte nas.' },
      { title: 'Pouzdan partner', text: 'Odgovoran i korektan pristup svakom poslu.' },
      { title: 'Direktan kontakt', text: 'Upit pošaljite putem kontakt forme ili nas pozovite telefonom.' },
    ],
    cta: (
      <ButtonLink href="#kontakt" arrow>
        Pošaljite upit
      </ButtonLink>
    ),
  },
  {
    id: 'parking',
    number: '06',
    name: 'Parking',
    headline: 'Prostor za vaše vozilo.',
    description: 'Parking na našoj lokaciji u Donjem Vakufu.',
    body: 'Prostran parking uz objekat omogućava da bez žurbe obavite sve što vam treba — natočite gorivo, popijete kafu ili sačekate tehnički pregled.',
    image: images.parking,
    points: [
      { title: 'Parking uz objekat', text: 'Parkirajte vozilo na lokaciji, uz sve naše usluge.' },
      { title: 'Lako dostupna lokacija', text: `${company.street}, ${company.city}.` },
      { title: 'Informacije', text: 'Za informacije o parkingu kontaktirajte nas.' },
    ],
    cta: (
      <ButtonLink href={links.directions} target="_blank" rel="noopener noreferrer" variant="ghost">
        <Navigation className="size-4" /> Pokreni navigaciju
      </ButtonLink>
    ),
  },
]

export function Services() {
  return (
    <section id="usluge" className="relative bg-charcoal">
      {/* Overview */}
      <Container className="pb-16 pt-24 md:pb-24 md:pt-36">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Naše usluge"
            title={
              <>
                Sve što vam treba. <span className="text-metal">Na jednom mjestu.</span>
              </>
            }
          />
          <Reveal delay={200} className="max-w-sm text-silver/70 lg:pb-3">
            Benzinska pumpa, autopraonica, tehnički pregled, caffe, transport i parking — šest usluga, jedan standard kvaliteta.
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 120} className="bg-charcoal">
              <a href={`#${s.id}`} className="group relative block overflow-hidden">
                <Photo
                  image={s.image}
                  sizes="(min-width:768px) 33vw, 100vw"
                  label={false}
                  className="aspect-[4/5] w-full"
                  imgClassName="transition-transform duration-300 ease-premium group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 lg:p-9">
                  <span className="font-display text-[11px] font-semibold tracking-[0.25em] text-brand">{s.number}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold uppercase tracking-tight text-white lg:text-3xl">{s.name}</h3>
                  <p className="mt-3 max-w-xs text-sm text-silver/75">{s.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-silver-light transition-colors duration-300 group-hover:text-brand-light">
                    Saznajte više
                    <ArrowUpRight className="size-4 transition-transform duration-300 ease-premium group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
                {s.image.illustrative && (
                  <span className="absolute right-4 top-4 border border-white/10 bg-ink/60 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-silver/70 backdrop-blur-sm">
                    Ilustrativno
                  </span>
                )}
              </a>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Detail sections */}
      {services.map((s, i) => (
        <ServiceDetail key={s.id} service={s} reverse={i % 2 === 1} />
      ))}
    </section>
  )
}

function ServiceDetail({ service: s, reverse }: { service: Service; reverse: boolean }) {
  return (
    <article id={s.id} aria-labelledby={`${s.id}-title`} className={`relative ${reverse ? 'bg-ink' : 'bg-charcoal'}`}>
      <div className="grid lg:min-h-[88vh] lg:grid-cols-2">
        <div className={`relative min-h-[60vh] overflow-hidden lg:min-h-full ${reverse ? 'lg:order-2' : ''}`}>
          <Reveal className="absolute inset-0">
            <Photo image={s.image} sizes="(min-width:1024px) 50vw, 100vw" className="size-full" labelPosition={reverse ? 'bottom-left' : 'bottom-right'} />
          </Reveal>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 select-none font-display text-[clamp(8rem,22vw,18rem)] leading-none font-bold text-white/[0.06] max-lg:left-4 lg:-bottom-12 lg:right-6"
          >
            {s.number}
          </span>
        </div>

        <div className="flex items-center">
          <div className={`w-full px-5 py-20 sm:px-8 md:py-28 lg:max-w-[640px] lg:px-16 xl:px-20 ${reverse ? 'lg:ml-auto' : ''}`}>
            <Reveal className="flex items-center gap-4">
              <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-brand">Usluga {s.number}</span>
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              <span className="eyebrow">{s.name}</span>
            </Reveal>
            <Reveal delay={100}>
              <h3 id={`${s.id}-title`} className="mt-6 font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-white uppercase text-balance">
                {s.headline}
              </h3>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 text-lg text-silver-light">{s.description}</p>
              <p className="mt-4 leading-relaxed text-silver/70">{s.body}</p>
            </Reveal>

            <ul className="mt-10 border-t border-white/10">
              {s.points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={240 + i * 80} className="flex gap-5 border-b border-white/10 py-5">
                  <span className="mt-2.5 h-px w-5 shrink-0 bg-river" aria-hidden="true" />
                  <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">{p.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-silver/65">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={480} className="mt-10">
              {s.cta}
            </Reveal>
          </div>
        </div>
      </div>
    </article>
  )
}
