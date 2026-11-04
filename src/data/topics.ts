import type { Locale } from '../i18n';
import { basePath, locales } from '../i18n';
import type { TopicContent } from '../content/topic-types';
import { arTopics } from '../content/topics.ar';
import { enTopics } from '../content/topics.en';
import { frTopics } from '../content/topics.fr';
import { esTopics } from '../content/topics.es';

export type TopicGroup = 'visit' | 'transport' | 'culture' | 'audiences' | 'routes';

export const GROUP_ORDER: TopicGroup[] = ['visit', 'transport', 'culture', 'audiences', 'routes'];

export interface Topic {
  /** One shared slug across all locales; this keeps hreflang and sitemap pairs exact. */
  slug: string;
  group: TopicGroup;
  priority: 'P0' | 'P1';
  related: string[];
}

export const TOPICS: Topic[] = [
  // A · Tickets and visit basics (7)
  { slug: 'tickets', group: 'visit', priority: 'P0', related: ['opening-hours', 'first-time-visit', 'how-to-get-there'] },
  { slug: 'opening-hours', group: 'visit', priority: 'P0', related: ['tickets', 'visit-duration', 'half-day-trip'] },
  { slug: 'visit-duration', group: 'visit', priority: 'P1', related: ['first-time-visit', 'half-day-trip', 'inside-the-caves'] },
  { slug: 'is-it-worth-visiting', group: 'visit', priority: 'P1', related: ['inside-the-caves', 'photo-guide', 'cap-spartel-route'] },
  { slug: 'first-time-visit', group: 'visit', priority: 'P1', related: ['tickets', 'how-to-get-there', 'faq'] },
  { slug: 'entrance-facilities', group: 'visit', priority: 'P1', related: ['accessibility', 'tickets', 'driving-parking'] },
  { slug: 'faq', group: 'visit', priority: 'P0', related: ['tickets', 'opening-hours', 'how-to-get-there'] },

  // B · Getting there (7)
  { slug: 'how-to-get-there', group: 'transport', priority: 'P0', related: ['from-tangier-center', 'taxi-guide', 'tickets'] },
  { slug: 'from-tangier-center', group: 'transport', priority: 'P0', related: ['how-to-get-there', 'taxi-guide', 'half-day-trip'] },
  { slug: 'from-tangier-airport', group: 'transport', priority: 'P1', related: ['how-to-get-there', 'taxi-guide', 'where-to-stay'] },
  { slug: 'from-tangier-ville-station', group: 'transport', priority: 'P1', related: ['from-tangier-center', 'public-transport', 'how-to-get-there'] },
  { slug: 'taxi-guide', group: 'transport', priority: 'P0', related: ['how-to-get-there', 'from-tangier-center', 'driving-parking'] },
  { slug: 'public-transport', group: 'transport', priority: 'P1', related: ['how-to-get-there', 'taxi-guide', 'budget-visit'] },
  { slug: 'driving-parking', group: 'transport', priority: 'P1', related: ['entrance-facilities', 'how-to-get-there', 'coastal-route'] },

  // C · History, nature and photography (7)
  { slug: 'history', group: 'culture', priority: 'P1', related: ['hercules-legend', 'geology', 'inside-the-caves'] },
  { slug: 'hercules-legend', group: 'culture', priority: 'P1', related: ['history', 'geology', 'africa-shaped-opening'] },
  { slug: 'africa-shaped-opening', group: 'culture', priority: 'P1', related: ['inside-the-caves', 'photo-guide', 'geology'] },
  { slug: 'photo-guide', group: 'culture', priority: 'P0', related: ['photography-spots', 'africa-shaped-opening', 'is-it-worth-visiting'] },
  { slug: 'photography-spots', group: 'culture', priority: 'P1', related: ['photo-guide', 'africa-shaped-opening', 'coastal-route'] },
  { slug: 'geology', group: 'culture', priority: 'P1', related: ['inside-the-caves', 'history', 'hercules-legend'] },
  { slug: 'inside-the-caves', group: 'culture', priority: 'P1', related: ['africa-shaped-opening', 'geology', 'visit-duration'] },

  // D · Visitor types and conditions (6)
  { slug: 'with-kids', group: 'audiences', priority: 'P1', related: ['accessibility', 'tickets', 'first-time-visit'] },
  { slug: 'accessibility', group: 'audiences', priority: 'P1', related: ['for-seniors', 'entrance-facilities', 'faq'] },
  { slug: 'for-seniors', group: 'audiences', priority: 'P1', related: ['accessibility', 'visit-duration', 'taxi-guide'] },
  { slug: 'rainy-day', group: 'audiences', priority: 'P1', related: ['opening-hours', 'inside-the-caves', 'faq'] },
  { slug: 'solo-travel', group: 'audiences', priority: 'P1', related: ['taxi-guide', 'budget-visit', 'first-time-visit'] },
  { slug: 'budget-visit', group: 'audiences', priority: 'P1', related: ['tickets', 'public-transport', 'half-day-trip'] },

  // E · Nearby places and routes (8)
  { slug: 'cap-spartel-route', group: 'routes', priority: 'P0', related: ['half-day-trip', 'coastal-route', 'nearby-attractions'] },
  { slug: 'half-day-trip', group: 'routes', priority: 'P0', related: ['cap-spartel-route', 'one-day-tangier', 'how-to-get-there'] },
  { slug: 'one-day-tangier', group: 'routes', priority: 'P1', related: ['half-day-trip', 'nearby-attractions', 'from-tangier-center'] },
  { slug: 'achakkar-beach', group: 'routes', priority: 'P1', related: ['cap-spartel-route', 'coastal-route', 'half-day-trip'] },
  { slug: 'nearby-attractions', group: 'routes', priority: 'P1', related: ['cap-spartel-route', 'achakkar-beach', 'one-day-tangier'] },
  { slug: 'nearby-restaurants', group: 'routes', priority: 'P1', related: ['achakkar-beach', 'half-day-trip', 'faq'] },
  { slug: 'where-to-stay', group: 'routes', priority: 'P1', related: ['from-tangier-center', 'one-day-tangier', 'how-to-get-there'] },
  { slug: 'coastal-route', group: 'routes', priority: 'P1', related: ['cap-spartel-route', 'photography-spots', 'driving-parking'] }
];

const CONTENT: Record<Locale, Record<string, TopicContent>> = {
  ar: arTopics,
  en: enTopics,
  fr: frTopics,
  es: esTopics
};

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function getTopicContent(slug: string, locale: Locale): TopicContent | undefined {
  return CONTENT[locale][slug];
}

/** A topic page exists only for locales with real, reviewed content. No language fallback. */
export function hasTopic(slug: string, locale: Locale): boolean {
  return Boolean(CONTENT[locale][slug]);
}

export function topicSlugsForLocale(locale: Locale): string[] {
  return TOPICS.filter((t) => hasTopic(t.slug, locale)).map((t) => t.slug);
}

export function topicsForLocale(locale: Locale): Topic[] {
  return TOPICS.filter((t) => hasTopic(t.slug, locale));
}

export function topicPath(locale: Locale, slug: string): string {
  return `${basePath(locale)}${slug}/`;
}

export function topicUrl(site: string, locale: Locale, slug: string): string {
  return `${site.replace(/\/$/, '')}${topicPath(locale, slug)}`;
}

/** Only published locales are announced; x-default points to the Arabic (default) edition. */
export function topicAlternates(site: string, slug: string): { hreflang: string; href: string }[] {
  const published = locales.filter((l) => hasTopic(slug, l));
  const out = published.map((l) => ({ hreflang: l, href: topicUrl(site, l, slug) }));
  if (published.includes('ar')) {
    out.push({ hreflang: 'x-default', href: topicUrl(site, 'ar', slug) });
  }
  return out;
}

export function relatedTopics(slug: string, locale: Locale): Topic[] {
  const topic = getTopic(slug);
  if (!topic) return [];
  return topic.related
    .filter((s) => hasTopic(s, locale))
    .map((s) => getTopic(s)!)
    .filter((t) => Boolean(t));
}
