/**
 * Fiverr packages + hourly option.
 *
 * Basic comes from the live Fiverr gig "I will build a modern responsive
 * WordPress website with Elementor Pro".
 *
 * Standard and Premium are PLACEHOLDER tiers — fill in price, delivery time
 * and features from your gig's pricing table, then remove `placeholder: true`.
 */
export interface PricingTier {
  id: string;
  name: string;
  /** USD price. Use null for a placeholder tier that is not priced yet. */
  price: number | null;
  /** Marketing tagline shown under the tier name. */
  tagline: string;
  delivery: string;
  revisions: string;
  features: string[];
  ctaLabel: string;
  /** Marks a card that still needs real data from the gig. */
  placeholder?: boolean;
  highlight?: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 100,
    tagline: 'Starter website',
    delivery: '2-day delivery',
    revisions: '2 revisions',
    features: [
      'Up to 5-page responsive WordPress website',
      'Built with Elementor Pro',
      'Basic on-page SEO',
      'Contact form setup',
      'Mobile, tablet and desktop tested',
    ],
    ctaLabel: 'Order Basic on Fiverr',
    highlight: true,
  },
  {
    id: 'standard',
    name: 'Standard',
    // TODO: REPLACE — copy from your Fiverr gig pricing table.
    price: null,
    tagline: 'Business website — details to confirm',
    delivery: 'Delivery time TBD',
    revisions: 'Revisions TBD',
    features: [
      'Everything in Basic',
      'TODO: pages / product count',
      'TODO: extra sections, blog or shop setup',
      'TODO: advanced SEO or automation add-on',
    ],
    ctaLabel: 'Choose Standard on Fiverr',
    placeholder: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    // TODO: REPLACE — copy from your Fiverr gig pricing table.
    price: null,
    tagline: 'Full store or larger site — details to confirm',
    delivery: 'Delivery time TBD',
    revisions: 'Revisions TBD',
    features: [
      'Everything in Standard',
      'TODO: WooCommerce store setup',
      'TODO: SEO package or automation workflow',
      'TODO: priority support add-on',
    ],
    ctaLabel: 'Choose Premium on Fiverr',
    placeholder: true,
  },
];

export const hourlyOption = {
  rate: 20,
  title: 'Flexible hourly hiring',
  description:
    'For ongoing work, redesigns or projects that are hard to scope up front. Weekly payments and a simple time log so you always know what you are paying for.',
  features: ['$20/hour', 'Weekly payments', 'Ideal for long-term projects', 'Clear task-based updates'],
  ctaLabel: 'Request hourly offer',
};

export const pricingNote = 'Custom quotes available for larger projects.';
export const pricingBuyerNote = 'Order through Fiverr for buyer protection.';

export const customOption = {
  title: 'Custom project',
  tagline: 'Larger or unusual scope',
  heading: 'Need more pages, an online store, SEO or AI automation?',
  description:
    'Get a custom quote tailored to your project scope. I will scope the work, provide a clear timeline, and deliver a custom Fiverr offer or hourly rate.',
  ctaLabel: 'Get a custom quote',
  secondaryLabel: 'Ask a question',
};