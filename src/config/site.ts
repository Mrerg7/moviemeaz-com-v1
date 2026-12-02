export const SITE = {
  name: 'moviemeaz.com',
  title: 'moviemeaz.com | The Premier Domain for Arizona\'s Film Industry',
  description:
    'Own moviemeaz.com — the perfect premium .com domain for actors, crew, producers, and every professional in Arizona\'s booming film industry. Short, brandable, keyword-rich. Inquire today.',
  url: 'https://moviemeaz.com',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  location: 'Arizona',
  publishedDate: '2026-07-02',
} as const;

/** Project-owned imagery served from Workers Static Assets (public/images). */
export const IMAGES = {
  hero: '/images/hero-crew.jpg',
  market: '/images/market-desert.jpg',
} as const;

export const OG_IMAGE = new URL(IMAGES.hero, SITE.url).href;

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('moviemeaz.com Domain Acquisition Inquiry')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring moviemeaz.com.\n\nIntended use:\nBudget range:\n\nThank you.')}`;
