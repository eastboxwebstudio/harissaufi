/**
 * Single source of truth for business information.
 * Every value below comes from the firm's supplied brief.
 * Do not add facts that the firm has not confirmed.
 */

export type Lang = 'ms' | 'en';

/**
 * Live domain. Override at build time without touching the code:
 *   PUBLIC_SITE_URL=https://harissaufipartners.com npm run build
 * Drives canonical URLs, hreflang, Open Graph, JSON-LD and the sitemap.
 */
export const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://harissaufipartners.com';

export const SITE = {
  name: 'Haris Saufi & Partners',
  shortName: 'Haris Saufi & Partners',
  tagline: {
    ms: 'Khidmat Nasihat Guaman Syarie & Perancangan Harta Islam',
    en: 'Syariah Legal Consultation & Islamic Estate Planning',
  },
  description: {
    ms: 'Haris Saufi & Partners menyediakan khidmat nasihat guaman Syarie berkaitan perkahwinan, perceraian, nafkah, hak jagaan, faraid, hibah dan wasiat.',
    en: 'Haris Saufi & Partners provides Syariah legal consultation on marriage, divorce, maintenance, custody, faraid, hibah and wasiat matters.',
  },
};

export const CONTACT = {
  firm: 'Haris Saufi & Partners',
  addressLines: ['A-4, Arked MARA', 'Jalan Besar', '31100 Sungai Siput Utara', 'Perak, Malaysia'],
  street: 'A-4, Arked MARA, Jalan Besar',
  locality: 'Sungai Siput Utara',
  region: 'Perak',
  postcode: '31100',
  country: 'MY',
  email: 'harissaufipartners@gmail.com',
  phones: [{ display: '019-324 1403', tel: '+60193241403' }],
  mapsUrl: 'https://maps.app.goo.gl/KD1LiVBv94FKo7QQ8',
  /** WhatsApp is served by the same published number. */
  whatsapp: '60193241403',
  whatsappMessage:
    'Assalamualaikum Haris Saufi & Partners. Saya ingin mendapatkan maklumat lanjut mengenai khidmat konsultasi guaman Syarie.',
  /** Official consultation channel — the only form on the site. */
  formUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLScFnE78vQNvpEJ8qp_8ARTjBIyp8rCJOGVDW4nHlTBabn1Y8Q/viewform',
  hours: [
    {
      day: { ms: 'Jumaat', en: 'Friday' },
      time: '09:00 – 18:00',
    },
  ],
  hoursNote: {
    ms: 'Hari lain: sila hubungi kami untuk ketersediaan temujanji.',
    en: 'Other days: please contact us for appointment availability.',
  },
};

export const LAWYER = {
  name: 'Saufi Nasir',
  designation: { ms: 'Peguam Syarie', en: 'Syarie Counsel' },
  firm: 'Haris Saufi & Partners',
};

export const whatsappHref = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
  CONTACT.whatsappMessage
)}`;

/** Route slugs. BM is served from the root, English from /en/. */
export const ROUTES = {
  home: '',
  about: 'about-us',
  services: 'legal-services',
  estate: 'estate-planning',
  consultation: 'consultation',
  contact: 'contact',
  privacy: 'privacy-policy',
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Always returns a trailing-slash path so static hosting works without rewrites. */
export function pathFor(lang: Lang, key: RouteKey): string {
  const base = lang === 'ms' ? '' : '/en';
  const slug = ROUTES[key];
  return slug ? `${base}/${slug}/` : `${base}/`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
