import { CONTACT, LAWYER, SITE, SITE_URL, absoluteUrl, type Lang } from '../config';

const ORG_ID = `${SITE_URL}/#organisation`;
const PERSON_ID = `${SITE_URL}/#saufi-nasir`;
const SITE_ID = `${SITE_URL}/#website`;

/** Verified business entity. No ratings, reviews or credentials are asserted. */
export function legalServiceSchema(lang: Lang) {
  return {
    '@type': ['LegalService', 'Attorney'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: 'Haris Saufi & Partners — Peguam Syarie',
    url: absoluteUrl('/'),
    logo: absoluteUrl('/images/brand/logo-navy.png'),
    image: absoluteUrl('/images/og-default.jpg'),
    description: SITE.description[lang],
    email: CONTACT.email,
    telephone: CONTACT.phones[0].tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.street,
      addressLocality: CONTACT.locality,
      addressRegion: CONTACT.region,
      postalCode: CONTACT.postcode,
      addressCountry: CONTACT.country,
    },
    areaServed: [
      'Perak',
      'Selangor',
      'Putrajaya',
      'Kuala Lumpur',
      'Labuan',
      'Negeri Sembilan',
      'Sabah',
    ].map((name) => ({ '@type': 'AdministrativeArea', name })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Friday',
        opens: '09:00',
        closes: '18:00',
      },
    ],
    knowsLanguage: ['ms', 'en'],
    employee: { '@id': PERSON_ID },
    hasMap: CONTACT.mapsUrl,
  };
}

/** Only the verified name and designation are published. */
export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: LAWYER.name,
    jobTitle: 'Peguam Syarie',
    worksFor: { '@id': ORG_ID },
    image: absoluteUrl('/images/portrait/saufi-nasir-760.webp'),
    url: absoluteUrl('/about-us/'),
  };
}

export function websiteSchema(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: absoluteUrl(lang === 'ms' ? '/' : '/en/'),
    name: SITE.name,
    inLanguage: lang === 'ms' ? 'ms-MY' : 'en-MY',
    publisher: { '@id': ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(items: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema(opts: {
  lang: Lang;
  path: string;
  name: string;
  description: string;
}) {
  return {
    '@type': 'WebPage',
    '@id': `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: opts.lang === 'ms' ? 'ms-MY' : 'en-MY',
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
  };
}
