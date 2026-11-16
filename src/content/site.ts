/**
 * SILVER OST — single source of truth for business data and copy.
 *
 * RULE: only verified information lives here. Anything unknown is `null` / empty
 * and the UI hides it automatically until it is filled in. Do not invent
 * opening hours, fuel types, prices, wash packages, reviews or history.
 */

export const company = {
  name: 'SILVER OST',
  street: '14. Septembra b.b.',
  postalCode: '70220',
  city: 'Donji Vakuf',
  country: 'Bosna i Hercegovina',
  /** Shown in the map query and directions link. */
  mapsQuery: 'SILVER OST, 14. Septembra, Donji Vakuf, Bosnia and Herzegovina',
  phones: {
    station: { label: 'Benzinska pumpa', display: '+387 30 205-474', tel: '+38730205474' },
    inspection: { label: 'Tehnički pregled', display: '030/205-111', tel: '+38730205111' },
  },
  /** TODO: add an official e-mail address when provided (shown in Contact + Footer). */
  email: null as string | null,
  /**
   * TODO: add verified opening hours, e.g.
   * [{ label: 'Benzinska pumpa', value: 'Pon–Ned 06:00–22:00' }]
   */
  openingHours: [] as { label: string; value: string }[],
  /** TODO: add only official profiles. Empty entries are not rendered. */
  social: {
    facebook: '',
    instagram: '',
  },
} as const

const q = encodeURIComponent(company.mapsQuery)

export const links = {
  /** Directions from the visitor's current location. */
  directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  /** Opens the place in Google Maps. TODO: replace with the exact Google Business Profile share link. */
  mapsPlace: `https://www.google.com/maps/search/?api=1&query=${q}`,
  /**
   * Map iframe. TODO: replace with the official embed code from the verified
   * Google Business Profile ("Share → Embed a map") for a pin-exact location.
   */
  mapsEmbed: `https://maps.google.com/maps?q=${q}&z=16&hl=bs&output=embed`,
  /** TODO: replace with the Google Business Profile "reviews" link. */
  reviews: `https://www.google.com/maps/search/?api=1&query=${q}`,
}

export const nav = [
  { id: 'pocetna', label: 'Početna' },
  { id: 'o-nama', label: 'O nama' },
  { id: 'usluge', label: 'Usluge' },
  { id: 'tehnicki-pregled', label: 'Tehnički pregled' },
  { id: 'galerija', label: 'Galerija' },
  { id: 'kontakt', label: 'Kontakt' },
] as const

export type Review = {
  author: string
  rating: number
  text: string
  relativeTime: string
}

/**
 * Google reviews. Keep `enabled: false` until a permitted integration
 * (Google Places API / Business Profile API) supplies genuine data.
 * Never hand-write reviews here.
 */
export const reviews = {
  enabled: false,
  rating: null as number | null,
  total: null as number | null,
  items: [] as Review[],
}
