import { useEffect, useRef } from 'react'
import { company } from '../content/site'
import { Close } from './ui/Icons'

/**
 * Short privacy notice for the contact form and map.
 * TODO (before launch): have this text reviewed for compliance with the
 * Bosnian data-protection law and adjust it to the chosen form provider.
 */
export function PrivacyDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="privacy-title"
      className="m-auto max-h-[85vh] w-[min(640px,calc(100vw-2rem))] border border-white/10 bg-charcoal p-0 text-silver-light backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-charcoal px-6 py-5 sm:px-8">
        <h2 id="privacy-title" className="font-display text-lg font-semibold uppercase tracking-wide text-white">
          Obavještenje o privatnosti
        </h2>
        <button type="button" onClick={onClose} aria-label="Zatvori" className="grid size-10 place-items-center border border-white/15 hover:border-white/50">
          <Close className="size-5" />
        </button>
      </div>
      <div className="space-y-5 px-6 py-6 text-sm leading-relaxed text-silver/80 sm:px-8">
        <p>
          <strong className="text-white">Rukovalac podacima:</strong> {company.name}, {company.street}, {company.postalCode} {company.city},{' '}
          {company.country}. Telefon: {company.phones.station.display}.
        </p>
        <p>
          <strong className="text-white">Kontakt obrazac:</strong> podatke koje unesete (ime, e-mail, telefon i poruka) koristimo isključivo kako bismo
          odgovorili na vaš upit. Podatke ne prodajemo i ne ustupamo trećim licima u marketinške svrhe. Čuvamo ih samo onoliko dugo koliko je
          potrebno za obradu upita.
        </p>
        <p>
          <strong className="text-white">Google Maps:</strong> karta se učitava tek nakon vašeg klika. Tada se uspostavlja veza sa serverima kompanije
          Google, koja može obrađivati podatke poput vaše IP adrese u skladu sa svojim pravilima privatnosti.
        </p>
        <p>
          <strong className="text-white">Vaša prava:</strong> u svakom trenutku možete zatražiti uvid, ispravku ili brisanje svojih podataka tako što
          ćete nas kontaktirati putem navedenog telefona.
        </p>
      </div>
    </dialog>
  )
}
