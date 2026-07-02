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

export const CF_IMAGES = {
  accountHash: '-sPAUAWeA405NiWJ0SNIQA',
  heroImageId: '8b4611d5-4e7c-4d6a-7e4e-d663754a5400',
  marketImageId: '5deb9055-6f77-4481-d72e-3ddbec022400',
} as const;

export function cfImageUrl(imageId: string, variant = 'public'): string {
  return `https://imagedelivery.net/${CF_IMAGES.accountHash}/${imageId}/${variant}`;
}

export const OG_IMAGE = cfImageUrl(CF_IMAGES.heroImageId);

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('moviemeaz.com Domain Acquisition Inquiry')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring moviemeaz.com.\n\nIntended use:\nBudget range:\n\nThank you.')}`;
