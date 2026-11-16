import { useState, type FormEvent, type ReactNode } from 'react'
import { company, links } from '../content/site'
import { contactConfigured, submitContact, type ContactPayload } from '../lib/contact'
import { Button } from './ui/Button'
import { Container } from './ui/Container'
import { ArrowUpRight, Check, Mail, Phone, Pin } from './ui/Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

type Errors = Partial<Record<keyof ContactPayload | 'consent', string>>
type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-configured'

const empty: ContactPayload = { name: '', email: '', phone: '', message: '' }

function validate(v: ContactPayload, consent: boolean): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Molimo unesite ime i prezime.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Molimo unesite ispravnu e-mail adresu.'
  if (v.phone.trim() && !/^[+()\d\s/.-]{6,20}$/.test(v.phone.trim())) e.phone = 'Broj telefona nije u ispravnom formatu.'
  if (v.message.trim().length < 10) e.message = 'Poruka treba imati najmanje 10 znakova.'
  if (!consent) e.consent = 'Potrebna je vaša saglasnost za obradu podataka.'
  return e
}

export function Contact({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const [values, setValues] = useState(empty)
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (k: keyof ContactPayload) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (honeypot) return // bot
    const found = validate(values, consent)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    setStatus('sending')
    const res = await submitContact(values)
    if (res.ok) {
      setStatus('success')
      setValues(empty)
      setConsent(false)
    } else {
      setStatus(res.reason === 'not-configured' ? 'not-configured' : 'error')
    }
  }

  return (
    <section id="kontakt" className="grain relative isolate overflow-hidden bg-ink py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" aria-hidden="true" />
      <div className="absolute -right-40 top-20 -z-10 size-[600px] rounded-full bg-silver/[0.04] blur-3xl" aria-hidden="true" />
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="06"
              eyebrow="Kontakt"
              title={
                <>
                  Tu smo <span className="text-metal">za vas.</span>
                </>
              }
              intro="Imate pitanje o našim uslugama? Pozovite nas direktno ili nam pošaljite poruku."
            />

            <div className="mt-12 space-y-4">
              {Object.values(company.phones).map((p, i) => (
                <Reveal key={p.tel} delay={i * 100}>
                  <a
                    href={`tel:${p.tel}`}
                    className="group flex items-center justify-between gap-4 border border-white/10 bg-charcoal/60 p-6 transition-all duration-300 hover:border-silver/50 hover:bg-charcoal"
                  >
                    <span className="flex items-center gap-5">
                      <span className="grid size-12 shrink-0 place-items-center border border-silver/25 text-silver-light transition-colors group-hover:border-silver-light">
                        <Phone className="size-5" />
                      </span>
                      <span>
                        <span className="eyebrow block">{p.label}</span>
                        <span className="mt-1 block font-display text-xl font-semibold tracking-wide text-white">{p.display}</span>
                      </span>
                    </span>
                    <span className="hidden font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-silver/60 transition-colors group-hover:text-white sm:block">
                      Pozovite
                    </span>
                  </a>
                </Reveal>
              ))}

              {company.email && (
                <Reveal delay={200}>
                  <a href={`mailto:${company.email}`} className="group flex items-center gap-5 border border-white/10 bg-charcoal/60 p-6 hover:border-silver/50">
                    <span className="grid size-12 place-items-center border border-silver/25 text-silver-light">
                      <Mail className="size-5" />
                    </span>
                    <span>
                      <span className="eyebrow block">E-mail</span>
                      <span className="mt-1 block text-white">{company.email}</span>
                    </span>
                  </a>
                </Reveal>
              )}

              <Reveal delay={250}>
                <div className="flex items-start gap-5 p-6">
                  <span className="grid size-12 shrink-0 place-items-center border border-silver/25 text-silver-light">
                    <Pin className="size-5" />
                  </span>
                  <address className="not-italic leading-relaxed">
                    <span className="font-display font-semibold tracking-[0.15em] text-white">{company.name}</span>
                    <br />
                    <span className="text-silver/75">
                      {company.street}
                      <br />
                      {company.postalCode} {company.city}
                      <br />
                      {company.country}
                    </span>
                    <a
                      href={links.mapsPlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-silver hover:text-white"
                    >
                      Google Maps <ArrowUpRight className="size-3.5" />
                    </a>
                  </address>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <Reveal delay={150} className="lg:col-span-7">
            <div className="border border-white/10 bg-charcoal/70 p-6 backdrop-blur-sm sm:p-10 lg:p-14">
              {status === 'success' ? (
                <div role="status" className="flex min-h-[460px] flex-col items-center justify-center text-center">
                  <span className="grid size-16 place-items-center rounded-full border border-river/60 text-river">
                    <Check className="size-7" />
                  </span>
                  <h3 className="mt-8 font-display text-2xl font-semibold uppercase tracking-wide text-white">Poruka je poslana</h3>
                  <p className="mt-3 max-w-sm text-silver/70">Hvala vam na upitu. Javit ćemo vam se u najkraćem mogućem roku.</p>
                  <Button variant="ghost" className="mt-10" onClick={() => setStatus('idle')}>
                    Nova poruka
                  </Button>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} aria-describedby="form-note">
                  <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">Pošaljite upit</h3>
                  <p id="form-note" className="mt-2 text-sm text-silver/60">
                    Polja označena * su obavezna.
                  </p>

                  <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                    <Field id="name" label="Ime i prezime *" error={errors.name}>
                      <input id="f-name" type="text" autoComplete="name" value={values.name} onChange={set('name')} {...aria('name', errors)} className={input} />
                    </Field>
                    <Field id="email" label="E-mail *" error={errors.email}>
                      <input id="f-email" type="email" autoComplete="email" value={values.email} onChange={set('email')} {...aria('email', errors)} className={input} />
                    </Field>
                    <Field id="phone" label="Telefon" error={errors.phone} className="sm:col-span-2">
                      <input id="f-phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} {...aria('phone', errors)} className={input} />
                    </Field>
                    <Field id="message" label="Poruka *" error={errors.message} className="sm:col-span-2">
                      <textarea id="f-message" rows={5} value={values.message} onChange={set('message')} {...aria('message', errors)} className={`${input} resize-none`} />
                    </Field>
                  </div>

                  {/* Honeypot (hidden from people, visible to bots) */}
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                    </label>
                  </div>

                  <div className="mt-8">
                    <label htmlFor="f-consent" className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed text-silver/70">
                      <input
                        id="f-consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked)
                          if (errors.consent) setErrors((er) => ({ ...er, consent: undefined }))
                        }}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? 'e-consent' : undefined}
                        className="mt-0.5 size-5 shrink-0 cursor-pointer appearance-none border border-silver/40 bg-transparent transition checked:border-river checked:bg-river checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%2308090A%22%20stroke-width=%222.5%22%3E%3Cpath%20d=%22m5%2012.5%204.5%204.5L19%207.5%22/%3E%3C/svg%3E')]"
                      />
                      <span>
                        Saglasan/na sam da SILVER OST obrađuje moje podatke isključivo radi odgovora na ovaj upit, u skladu s{' '}
                        <button type="button" onClick={onOpenPrivacy} className="text-silver-light underline decoration-silver/40 underline-offset-4 hover:decoration-silver-light">
                          obavještenjem o privatnosti
                        </button>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p id="e-consent" className="mt-2 pl-9 text-xs text-[#e8a3a3]">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <div aria-live="polite">
                    {status === 'not-configured' && (
                      <Notice>
                        Slanje poruka putem obrasca trenutno nije dostupno. Molimo kontaktirajte nas telefonom:{' '}
                        <a className="text-white underline underline-offset-4" href={`tel:${company.phones.station.tel}`}>
                          {company.phones.station.display}
                        </a>
                        .
                      </Notice>
                    )}
                    {status === 'error' && (
                      <Notice>
                        Poruka nije poslana zbog tehničke greške. Pokušajte ponovo ili nas pozovite na{' '}
                        <a className="text-white underline underline-offset-4" href={`tel:${company.phones.station.tel}`}>
                          {company.phones.station.display}
                        </a>
                        .
                      </Notice>
                    )}
                  </div>

                  <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
                    <p className="text-xs text-steel">{contactConfigured ? 'Odgovaramo u najkraćem mogućem roku.' : ''}</p>
                    <Button type="submit" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
                      {status === 'sending' ? 'Slanje…' : 'Pošalji poruku'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

const input =
  'peer block w-full border-0 border-b border-silver/25 bg-transparent px-0 pb-3 pt-2 text-base text-white placeholder-transparent transition-colors focus:border-brand focus:outline-none focus:ring-0 aria-[invalid=true]:border-[#e8a3a3]/70'

function aria(k: keyof ContactPayload, errors: Errors) {
  return { 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined }
}

function Field({ id, label, error, children, className = '' }: { id: string; label: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="eyebrow block text-silver/70">
        {label}
      </label>
      {children}
      {error && (
        <p id={`e-${id}`} className="mt-2 text-xs text-[#e8a3a3]">
          {error}
        </p>
      )}
    </div>
  )
}

function Notice({ children }: { children: ReactNode }) {
  return <p className="mt-8 border-l-2 border-silver/50 bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-silver/85">{children}</p>
}
