// Language-neutral facts for Hercules Caves (مغارة هرقل), Tangier, Morocco.
// Single source of truth — keep the rating snapshot in sync with Google Maps.

export const rating = {
  value: '4.0',
  reviewCount: '17,126',
  best: '5',
  worst: '1',
  /** Date of the rating snapshot supplied by the site owner (2026-11-04). */
  checked: '4 November 2026'
};

export const plusCode = 'Q356+X8C';
export const geo = { latitude: 35.7599335, longitude: -5.9392319 };
export const mapsUrl = 'https://maps.app.goo.gl/vPP3S3mZ3VG9v59P9';

/** Official admission information, checked 4 November 2026. */
export const official = {
  checked: '4 November 2026',
  publishedHours: '09:00–17:00',
  ticketUrlEn: 'https://e-services.minculture.gov.ma/en/tickets/grottes-dhercule',
  ticketUrlFr: 'https://e-services.minculture.gov.ma/fr/tickets/grottes-dhercule',
  tourismUrl: 'https://www.visitmorocco.com/en/travel/tangier',
  cityTourUrl: 'https://tanger.city-tour.com/en/map-schedule',
  prices: [30, 10, 80, 40] as const
};

// Per-locale attraction names.
export const names = {
  ar: 'مغارة هرقل',
  en: 'Hercules Caves',
  fr: 'Grottes d’Hercule',
  es: 'Cuevas de Hércules'
};

// SEO site name format: attraction + city + "visitor guide".
export const siteNames = {
  ar: 'مغارة هرقل طنجة — دليل الزيارة',
  en: 'Hercules Caves Tangier — Visitor Guide',
  fr: 'Grottes d’Hercule Tanger — Guide de visite',
  es: 'Cuevas de Hércules Tánger — Guía de visita'
};
