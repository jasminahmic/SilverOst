import { useState } from 'react'
import { srcSet, type SiteImage } from '../../content/images'

type Props = {
  image: SiteImage
  sizes?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  /** Show the "Ilustrativna fotografija" label (default: when image is illustrative). */
  label?: boolean
  labelPosition?: 'bottom-left' | 'bottom-right' | 'top-right'
}

const labelPos = {
  'bottom-left': 'bottom-3 left-3',
  'bottom-right': 'bottom-3 right-3',
  'top-right': 'top-3 right-3',
}

/**
 * Photograph with black-and-silver grade, graceful fallback and an honest
 * "illustrative" label whenever the photo is not of the real SILVER OST site.
 */
export function Photo({ image, sizes = '100vw', className = '', imgClassName = '', priority, label, labelPosition = 'bottom-left' }: Props) {
  const [failed, setFailed] = useState(false)
  const showLabel = label ?? image.illustrative

  return (
    <div className={`relative overflow-hidden bg-charcoal ${className}`}>
      {failed ? (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#2a2e32,transparent_60%),linear-gradient(160deg,#1d2023,#08090a)]" aria-hidden="true" />
      ) : (
        <img
          src={image.src}
          srcSet={srcSet(image.src, image.widths)}
          sizes={sizes}
          alt={image.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
          style={{ objectPosition: image.position }}
          className={`photo-grade absolute inset-0 size-full object-cover ${imgClassName}`}
        />
      )}
      {showLabel && image.illustrative && (
        <span
          className={`pointer-events-none absolute z-10 ${labelPos[labelPosition]} border border-white/10 bg-ink/60 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-silver/80 backdrop-blur-sm`}
        >
          Ilustrativna fotografija
        </span>
      )}
    </div>
  )
}
