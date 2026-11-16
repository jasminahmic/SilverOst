import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  index?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ index, eyebrow, title, intro, align = 'left', className = '' }: Props) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal className={`flex items-center gap-4 ${center ? 'justify-center' : ''}`}>
        {index && <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-brand">{index}</span>}
        <span className="h-px w-10 bg-brand" aria-hidden="true" />
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-white uppercase text-balance">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={200}>
          <p className={`mt-6 max-w-2xl text-base leading-relaxed text-silver/80 md:text-lg ${center ? 'mx-auto' : ''}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
