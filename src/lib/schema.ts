import type { Locale } from '../i18n';
import { htmlLang } from '../i18n';
import {
  names,
  plusCode,
  geo,
  mapsUrl
} from '../data/site';

export function buildAttractionSchema(opts: {
  locale: Locale;
  canonical: string;
  heroImage: string;
  description: string;
}) {
  const { locale, canonical, heroImage, description } = opts;
  const origin = canonical ? new URL(canonical).origin : 'https://herculescave.com';
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${origin}/#attraction`,
    name: names[locale],
    alternateName: Object.values(names),
    description,
    ...(canonical ? { url: canonical } : {}),
    ...(heroImage ? { image: heroImage } : {}),

    address: {
      '@type': 'PostalAddress',
      streetAddress: plusCode,
      addressLocality: 'Tangier',
      addressRegion: 'Tangier-Tetouan-Al Hoceima',
      addressCountry: 'MA'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: geo.latitude,
      longitude: geo.longitude
    },
    sameAs: [mapsUrl]
  };
}

export function buildFaqSchema(faqs: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };
}

/** WebSite identifies the independent guide, not the attraction operator. */
export function buildWebSiteSchema(opts: { site: string; locale: Locale; name: string; url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${opts.site}/#website`,
    url: opts.url,
    name: opts.name,
    inLanguage: htmlLang[opts.locale]
  };
}

export function buildTopicWebPageSchema(opts: {
  site: string;
  canonical: string;
  locale: Locale;
  title: string;
  description: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${opts.canonical}#webpage`,
    url: opts.canonical,
    name: opts.title,
    description: opts.description,
    inLanguage: htmlLang[opts.locale],
    isPartOf: { '@id': `${opts.site}/#website` },
    about: { '@id': `${opts.site}/#attraction` },
    breadcrumb: { '@id': `${opts.canonical}#breadcrumb` }
  };
}

export function buildBreadcrumbSchema(opts: {
  canonical: string;
  items: { name: string; item: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${opts.canonical}#breadcrumb`,
    itemListElement: opts.items.map((entry, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: entry.name,
      item: entry.item
    }))
  };
}
