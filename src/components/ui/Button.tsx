import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowRight } from './Icons'

type Variant = 'primary' | 'ghost' | 'text'

const base =
  'group relative inline-flex items-center justify-center gap-3 font-display text-[12px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 ease-premium disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-gloss text-silver-light h-14 px-8 shadow-[0_10px_40px_-12px_rgba(196,26,32,0.3)] hover:shadow-[0_14px_50px_-10px_rgba(196,26,32,0.45)]',
  ghost: 'h-14 px-8 border border-silver/30 text-silver-light hover:border-brand hover:bg-brand/10 backdrop-blur-sm',
  text: 'text-silver-light hover:text-white',
}

type Common = { variant?: Variant; arrow?: boolean; children: ReactNode; className?: string }

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="inline-flex items-center gap-3 [&>svg]:shrink-0">{children}</span>
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 ease-premium group-hover:translate-x-1" />}
    </>
  )
}

export function ButtonLink({ variant = 'primary', arrow, children, className = '', ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </a>
  )
}

export function Button({ variant = 'primary', arrow, children, className = '', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}
