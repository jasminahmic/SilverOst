import type { ReactNode } from 'react'
import { company, links, nav } from '../content/site'
import { Container } from './ui/Container'
import { ArrowUpRight, Facebook, Instagram } from './ui/Icons'
import { Logo } from './ui/Logo'

const services = [
  { id: 'benzinska-pumpa', label: 'Benzinska pumpa' },
  { id: 'autopraonica', label: 'Autopraonica' },
  { id: 'tehnicki-pregled', label: 'Tehnički pregled' },
  { id: 'caffe', label: 'Caffe' },
  { id: 'transport', label: 'Transport' },
  { id: 'parking', label: 'Parking' },
]

export function Footer({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const socials = [
    { href: company.social.facebook, label: 'Facebook', Icon: Facebook },
    { href: company.social.instagram, label: 'Instagram', Icon: Instagram },
  ].filter((s) => s.href)

  return (
    <footer className="relative bg-[#050606] pt-20 md:pt-28">
      <div className="absolute inset-x-0 top-0 h-px hairline" aria-hidden="true" />
      <Container>
        <div className="grid gap-14 pb-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-silver/60">
              Benzinska pumpa, autopraonica, tehnički pregled, caffe, transport i parking na jednoj lokaciji u Donjem Vakufu.
            </p>
            {socials.length > 0 && (
              <ul className="mt-8 flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center border border-white/10 text-silver hover:border-silver hover:text-white">
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <FooterCol title="Navigacija" className="lg:col-span-2">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-sm text-silver/60 transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Usluge" className="lg:col-span-2">
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-sm text-silver/60 transition-colors hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Kontakt" className="lg:col-span-4">
            <li className="text-sm leading-relaxed text-silver/60">
              {company.street}, {company.postalCode} {company.city}
              <br />
              {company.country}
            </li>
            {Object.values(company.phones).map((p) => (
              <li key={p.tel} className="text-sm">
                <span className="text-steel">{p.label}: </span>
                <a href={`tel:${p.tel}`} className="text-silver-light hover:text-white">
                  {p.display}
                </a>
              </li>
            ))}
            {company.email && (
              <li className="text-sm">
                <a href={`mailto:${company.email}`} className="text-silver-light hover:text-white">
                  {company.email}
                </a>
              </li>
            )}
            <li>
              <a
                href={links.mapsPlace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-silver hover:text-white"
              >
                Google Maps <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          </FooterCol>
        </div>

        {/* Oversized wordmark */}
        <p aria-hidden="true" className="text-metal select-none overflow-hidden whitespace-nowrap text-center font-logo text-[clamp(1.75rem,7.5vw,7.5rem)] leading-none font-bold tracking-[0.06em] opacity-[0.12]">
          SILVER OST
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 text-xs text-steel sm:flex-row">
          <p>© {new Date().getFullYear()} SILVER OST. Sva prava zadržana.</p>
          <button type="button" onClick={onOpenPrivacy} className="hover:text-silver-light">
            Obavještenje o privatnosti
          </button>
        </div>
      </Container>
    </footer>
  )
}

function FooterCol({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="eyebrow text-silver">{title}</h2>
      <ul className="mt-6 space-y-3">{children}</ul>
    </div>
  )
}
