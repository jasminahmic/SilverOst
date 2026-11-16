import { images } from '../content/images'
import { Container } from './ui/Container'
import { Gauge, Layers, Route, Shield } from './ui/Icons'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const pillars = [
  { icon: Shield, title: 'Pouzdanost', text: 'Dosljedna usluga na koju možete računati — danas, sutra i svaki sljedeći put.' },
  { icon: Gauge, title: 'Profesionalnost', text: 'Stručan, ljubazan i korektan pristup svakom kupcu i svakom vozilu.' },
  { icon: Route, title: 'Pristupačnost', text: 'Lako dostupna lokacija u Donjem Vakufu i jednostavan kontakt telefonom.' },
  { icon: Layers, title: 'Raznovrsnost usluga', text: 'Gorivo, pranje, tehnički pregled, caffe, transport i parking — sve što vam treba, na jednom mjestu.' },
]

export function WhyUs() {
  return (
    <section aria-labelledby="zasto-title" className="grain relative isolate overflow-hidden bg-ink py-24 md:py-36">
      <div className="absolute inset-0 -z-10 opacity-35">
        <Photo image={images.why} label={false} className="size-full" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/80 to-ink" aria-hidden="true" />

      <Container>
        <div id="zasto-title">
          <SectionHeading
            index="03"
            eyebrow="Naše vrijednosti"
            align="center"
            title={
              <>
                Zašto odabrati <span className="text-metal">Silver Ost?</span>
              </>
            }
          />
        </div>

        <div className="mt-20 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 120} className="group relative bg-ink/90 p-8 backdrop-blur-sm transition-colors duration-300 hover:bg-charcoal/95 lg:p-10">
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-river to-transparent transition-transform duration-300 ease-premium group-hover:scale-x-100" />
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center border border-silver/25 text-silver-light transition-colors duration-300 group-hover:border-river group-hover:text-river">
                  <Icon className="size-6" />
                </span>
                <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-brand">0{i + 1}</span>
              </div>
              <h3 className="mt-10 font-display text-xl font-semibold uppercase tracking-wide text-white">{title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-silver/70">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
      {images.why.illustrative && (
        <span className="absolute bottom-3 right-3 text-[9px] uppercase tracking-[0.18em] text-silver/40">Ilustrativna fotografija</span>
      )}
    </section>
  )
}
