import { useEffect, useState } from 'react'
import { company, nav } from '../content/site'
import { useActiveSection, useLockBody, useScrolled } from '../hooks/useScroll'
import { Container } from './ui/Container'
import { Logo } from './ui/Logo'
import { Phone } from './ui/Icons'

const ids = nav.map((n) => n.id)

export function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  useLockBody(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Bar background lives on its own layer: a backdrop-filter on <header> itself would make it
          the containing block for the fixed mobile menu, collapsing the menu to zero height. */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 -z-10 transition-all duration-300 ease-premium ${scrolled ? 'h-16 lg:h-[72px]' : 'h-20 lg:h-24'} ${
          open ? 'bg-ink opacity-100' : scrolled ? 'bg-ink/85 opacity-100 backdrop-blur-xl shadow-[0_1px_0_rgba(191,195,199,0.08)]' : 'opacity-0'
        }`}
      />
      <a href="#sadrzaj" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-silver-light focus:px-4 focus:py-2 focus:text-ink">
        Preskoči na sadržaj
      </a>
      <Container className={`flex items-center justify-between transition-[height] duration-300 ease-premium ${scrolled ? 'h-16 lg:h-[72px]' : 'h-20 lg:h-24'}`}>
        <a href="#pocetna" aria-label="SILVER OST – početna" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {nav.slice(1).map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group relative py-2 font-display text-[12px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-silver/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-brand transition-all duration-300 ease-premium ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#kontakt"
            className="bg-brand-gloss hidden h-11 items-center gap-2.5 px-6 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-silver-light shadow-[0_8px_30px_-10px_rgba(196,26,32,0.3)] sm:inline-flex"
          >
            <Phone className="size-4" />
            Kontakt
          </a>

          <button
            type="button"
            className="relative grid size-11 place-items-center lg:hidden"
            aria-label={open ? 'Zatvori meni' : 'Otvori meni'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`absolute h-px w-6 bg-silver-light transition-all duration-300 ease-premium ${open ? 'rotate-45' : '-translate-y-[5px]'}`} />
            <span className={`absolute h-px w-6 bg-silver-light transition-all duration-300 ease-premium ${open ? '-rotate-45' : 'translate-y-[5px]'}`} />
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-white/10 bg-ink transition-all duration-300 ease-premium lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        } ${scrolled ? 'top-16' : 'top-20'}`}
      >
        <Container className="flex h-full flex-col justify-between pb-10 pt-8">
          <nav aria-label="Mobilna navigacija">
            <ul className="divide-y divide-white/5 border-y border-white/5">
              {nav.map((item, i) => (
                <li
                  key={item.id}
                  className={`transition-all duration-300 ease-premium ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                  style={{ transitionDelay: open ? `${100 + i * 50}ms` : '0ms' }}
                >
                  <a
                    href={`#${item.id}`}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-5 py-4 font-display text-2xl font-semibold uppercase tracking-tight ${active === item.id ? 'text-white' : 'text-silver-light/80 hover:text-white'}`}
                  >
                    <span className="text-[11px] font-medium tracking-[0.2em] text-steel">0{i + 1}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={`space-y-3 transition-opacity delay-300 duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}>
            {Object.values(company.phones).map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} tabIndex={open ? 0 : -1} className="flex items-center justify-between border border-silver/20 px-5 py-4">
                <span className="eyebrow">{p.label}</span>
                <span className="font-display text-sm font-semibold tracking-wider text-white">{p.display}</span>
              </a>
            ))}
          </div>
        </Container>
      </div>
    </header>
  )
}
