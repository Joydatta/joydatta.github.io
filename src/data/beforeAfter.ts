/**
 * Before/after comparison slider entries.
 *
 * Seed array is intentionally EMPTY: the section renders only when at least
 * one real entry is present, so nothing placeholder is shown.
 *
 * To add one:
 *   1. Put two images in /public/before-after/ (same dimensions, ideally 16:10,
 *      e.g. 1200×750 WebP under ~150 KB each).
 *   2. Add an entry below:
 *      {
 *        title: 'Homepage refresh',
 *        beforeImage: '/before-after/homepage-before.webp',
 *        afterImage: '/before-after/homepage-after.webp',
 *        caption: 'Short factual caption about what changed.',
 *      }
 */
export interface BeforeAfterItem {
  title: string;
  beforeImage: string;
  afterImage: string;
  caption: string;
}

export const beforeAfter: BeforeAfterItem[] = [];
