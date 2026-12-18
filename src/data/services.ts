/**
 * Services offered. The first entry is rendered as the featured card.
 */
export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  features: string[];
  badge?: string;
  featured?: boolean;
}

export const services: Service[] = [
  {
    id: 'wordpress',
    title: 'WordPress design & development',
    tagline: 'Elementor Pro builds',
    description:
      'Business websites, portfolios, blogs and WooCommerce stores — designed around your brand and built so you can update content yourself without breaking the layout.',
    icon: 'layout-template',
    features: [
      'Custom Elementor Pro page design',
      'WooCommerce setup and product pages',
      'Editable, well-organised content structure',
      'Launch-ready forms, maps and integrations',
    ],
    featured: true,
  },
  {
    id: 'responsive',
    title: 'Responsive design & speed',
    tagline: 'Mobile-first performance',
    description:
      'Every layout is built for phones first, then scaled up. Images are compressed, scripts are trimmed and Core Web Vitals are checked before launch.',
    icon: 'smartphone',
    features: [
      'Breakpoints tested from 320px to 1920px',
      'Image, font and script optimisation',
      'Core Web Vitals review before handover',
    ],
    featured: true,
  },
  {
    id: 'seo',
    title: 'SEO optimisation',
    tagline: 'Search-ready foundations',
    description:
      'On-page and technical SEO fundamentals: structure, metadata, schema and analytics set up correctly from day one.',
    icon: 'search',
    features: [
      'On-page & technical SEO audit and fixes',
      'Schema markup and sitemap setup',
      'Search Console & GA4 configuration',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI automation',
    tagline: 'New for 2026',
    description:
      'Newly added service. I am building real automation workflows now and will showcase them here. Connect your website to the tools you already use. I build chatbots, lead-capture pipelines and automated follow-ups with n8n, Make or Zapier.',
    icon: 'workflow',
    features: [
      'AI chatbot trained on your content',
      'Lead capture and follow-up workflows',
      'Automated email and CRM flows',
    ],
    badge: 'New',
  },
  {
    id: 'maintenance',
    title: 'Maintenance & support',
    tagline: 'Keep it healthy',
    description:
      'Updates, backups, bug fixes and small design changes — so your site stays fast, secure and current after launch.',
    icon: 'wrench',
    features: [
      'WordPress core, theme and plugin updates',
      'Bug fixing and layout repairs',
      'Backups, security and speed checks',
    ],
  },
];