import { useState } from "react";
import { company, links } from "../content/site";
import { ButtonLink } from "./ui/Button";
import { Container } from "./ui/Container";
import { Clock, Navigation, Phone, Pin } from "./ui/Icons";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Location() {
  // Map loads only after the visitor's click: faster page and no Google
  // cookies/requests without consent.
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section
      id="lokacija"
      aria-labelledby="lokacija-title"
      className="bg-ink py-24 md:py-36"
    >
      <Container>
        <div id="lokacija-title">
          <SectionHeading
            index="05"
            eyebrow="Lokacija"
            title={
              <>
                Pronađite nas{" "}
                <span className="text-metal">u Donjem Vakufu.</span>
              </>
            }
          />
        </div>

        <div className="mt-16 grid gap-px border border-white/10 bg-white/10 lg:grid-cols-12">
          {/* Info panel */}
          <Reveal className="flex flex-col justify-between bg-charcoal p-8 sm:p-10 lg:col-span-4 lg:p-12">
            <div className="space-y-10">
              <div>
                <p className="eyebrow flex items-center gap-3">
                  <Pin className="size-4 text-river" /> Adresa
                </p>
                <address className="mt-4 font-display text-xl leading-snug font-semibold not-italic tracking-wide text-white uppercase">
                  {company.name}
                  <br />
                  <span className="text-silver/80">{company.street}</span>
                  <br />
                  <span className="text-silver/80">
                    {company.postalCode} {company.city}
                  </span>
                </address>
                <p className="mt-2 text-sm text-steel">{company.country}</p>
              </div>

              <div>
                <p className="eyebrow flex items-center gap-3">
                  <Phone className="size-4 text-river" /> Telefon
                </p>
                <ul className="mt-4 space-y-3">
                  {Object.values(company.phones).map((p) => (
                    <li key={p.tel}>
                      <a href={`tel:${p.tel}`} className="group flex flex-col">
                        <span className="text-xs uppercase tracking-[0.15em] text-steel">
                          {p.label}
                        </span>
                        <span className="font-display text-lg font-semibold tracking-wide text-white transition-colors group-hover:text-river">
                          {p.display}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {company.openingHours.length > 0 && (
                <div>
                  <p className="eyebrow flex items-center gap-3">
                    <Clock className="size-4 text-river" /> Radno vrijeme
                  </p>
                  <dl className="mt-4 space-y-2 text-sm">
                    {company.openingHours.map((h) => (
                      <div key={h.label} className="flex justify-between gap-4">
                        <dt className="text-silver/70">{h.label}</dt>
                        <dd className="text-white">{h.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            <ButtonLink
              href={links.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 w-full"
            >
              <Navigation className="size-4" /> Pokreni navigaciju
            </ButtonLink>
          </Reveal>

          {/* Map */}
          <Reveal
            delay={150}
            className="relative min-h-105 bg-charcoal lg:col-span-8 lg:min-h-140"
          >
            {mapLoaded ? (
              <iframe
                title={`Karta – ${company.name}, ${company.street}, ${company.city}`}
                src={links.mapsEmbed}
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 overflow-hidden">
                {/* Abstract map placeholder */}
                <svg
                  className="absolute inset-0 size-full text-white/6"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="48"
                      height="48"
                      patternUnits="userSpaceOnUse"
                    >
                      <path d="M48 0H0V48" fill="none" stroke="currentColor" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  <path
                    d="M-20 340 C 200 300, 320 180, 520 210 S 860 120, 1200 160"
                    fill="none"
                    stroke="rgba(191,195,199,.18)"
                    strokeWidth="14"
                  />
                  <path
                    d="M380 -20 C 400 160, 460 300, 430 620"
                    fill="none"
                    stroke="rgba(191,195,199,.12)"
                    strokeWidth="8"
                  />
                </svg>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent,#151719_70%)]" />
                <div className="relative flex h-full flex-col items-center justify-center gap-6 p-8 text-center">
                  <span className="relative grid size-16 place-items-center">
                    <span className="absolute inset-0 animate-ping rounded-full bg-river/25 [animation-duration:2.4s]" />
                    <span className="relative grid size-16 place-items-center rounded-full border border-river/60 bg-ink">
                      <Pin className="size-6 text-river" />
                    </span>
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                      Interaktivna karta
                    </p>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-silver/60">
                      Učitavanjem karte prihvatate da se podaci razmjenjuju s
                      uslugom Google Maps.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="h-12 border border-silver/40 px-6 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:border-silver-light hover:bg-white/5"
                    >
                      Prikaži kartu
                    </button>
                    <a
                      href={links.mapsPlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center px-6 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-silver/70 hover:text-white"
                    >
                      Otvori u Google Maps
                    </a>
                  </div>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
