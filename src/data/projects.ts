/**
 * Selected work — live client sites.
 * ---------------------------------------------------------------------------
 * Screenshots live in /public/projects/ as 1200×750 WebP crops (16:10, under
 * ~120 KB). To add a project:
 *   1. Capture the live homepage and save it as /public/projects/<slug>.webp.
 *   2. Add the entry below with `image: '/projects/<slug>.webp'`. Projects
 *      without an `image` fall back to generated layout artwork.
 * ---------------------------------------------------------------------------
 */

export type ProjectCategory = 'WordPress' | 'Business' | 'Portfolio';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Extra categories used for filtering only (e.g. a shop that is also WordPress). */
  tags: string[];
  description: string;
  /** Short "what was built" line shown in the modal. */
  scope: string;
  tech: string[];
  /** External live URL. Leave empty for demo entries. */
  liveUrl: string;
  /** Optional screenshot in /public/projects/. Empty = generated artwork. */
  image?: string;
  /** Two hex colours that drive the generated placeholder artwork. */
  palette: [string, string];
  /** Layout variant for the generated artwork. */
  art: 'business' | 'shop' | 'travel' | 'portfolio' | 'seo' | 'restaurant' | 'ai' | 'clinic';
  /** Demo data — shows a "design templates" chip so nothing looks like a fake claim. */
  demo?: boolean;
}

export const categories = ['All', 'WordPress', 'Business', 'Portfolio'] as const;

export const projects: Project[] = [
  {
    slug: 'biats-institute',
    title: 'BIATS Institute of Technology',
    category: 'WordPress',
    tags: ['WordPress', 'Business'],
    description:
      'WordPress website for NDT and professional training institute in Kerala, India, with courses, faculties, course booking, careers, and blog.',
    scope: 'WordPress site with course management, faculty pages, booking system, and blog.',
    tech: ['WordPress'],
    liveUrl: 'https://biatsinstitute.com/',
    image: '/projects/biats-institute.webp',
    palette: ['#0f766e', '#0ea5e9'],
    art: 'business',
  },
  {
    slug: 'bose-design-services',
    title: 'Bose Design Services',
    category: 'WordPress',
    tags: ['WordPress', 'Business'],
    description:
      'Engineering services website with CADD, engineering services, testing and analysis, architectural, and digital marketing modules.',
    scope: 'Corporate website with service pages, portfolio, case studies, and blog.',
    tech: ['WordPress'],
    liveUrl: 'https://www.bosedesignservices.co.in/',
    image: '/projects/bose-design-services.webp',
    palette: ['#9d174d', '#f59e0b'],
    art: 'business',
  },
  {
    slug: 'jedox-couriers',
    title: 'Jedox Couriers',
    category: 'Business',
    tags: ['Business'],
    description:
      'Courier services and delivery driver jobs website in Scotland with multi-drop routes and job listings.',
    scope: 'WordPress site with delivery job listings, areas covered, and booking system.',
    tech: ['WordPress'],
    liveUrl: 'https://jedox-couriers.co.uk/',
    image: '/projects/jedox-couriers.webp',
    palette: ['#15803d', '#f97316'],
    art: 'business',
  },
  {
    slug: 'jedox-fleet-services',
    title: 'Jedox Fleet Services',
    category: 'Business',
    tags: ['Business'],
    description:
      'Fleet maintenance and vehicle repair website with service listings, booking system, and Google review integration.',
    scope: 'WordPress site with service pages, booking system, and Google review integration.',
    tech: ['WordPress'],
    liveUrl: 'https://jedoxfleetservices.co.uk/',
    image: '/projects/jedox-fleet-services.webp',
    palette: ['#0369a1', '#22d3ee'],
    art: 'business',
  },
  {
    slug: 'crtraining-solutions',
    title: 'CR Training Solutions',
    category: 'WordPress',
    tags: ['WordPress', 'Business'],
    description:
      'Health and safety training company website in Edinburgh with course catalog, booking system, and consultancy.',
    scope: 'WordPress site with course catalog, booking system, and consultancy information.',
    tech: ['WordPress'],
    liveUrl: 'https://crtraining.co.uk/',
    image: '/projects/crtraining-solutions.webp',
    palette: ['#0369a1', '#22d3ee'],
    art: 'seo',
  },
  {
    slug: 'profidusch',
    title: 'Profi-Dusch',
    category: 'WordPress',
    tags: ['WordPress', 'Business'],
    description:
      'Website for a bathroom renovation service (bathtub to shower) in Germany, with pricing, a gallery, and Google review integration.',
    scope: 'WordPress site with service pages, pricing calculator, gallery, and Google review integration.',
    tech: ['WordPress'],
    liveUrl: 'https://profidusch.de/',
    image: '/projects/profidusch.webp',
    palette: ['#0e7490', '#14b8a6'],
    art: 'clinic',
  },
  {
    slug: 'wonderwood-montessori',
    title: 'Wonderwood Montessori',
    category: 'Business',
    tags: ['Business'],
    description:
      'Montessori preschool website with programme, enrolment and contact information.',
    scope: 'WordPress site for early-years education with enrolment information.',
    tech: ['WordPress'],
    liveUrl: 'https://wonderwoodmontessori.com.au/',
    palette: ['#4d7c0f', '#ca8a04'],
    art: 'restaurant',
  },
  {
    slug: 'signorella',
    title: 'Signorella',
    category: 'Portfolio',
    tags: ['Portfolio'],
    description:
      'Portfolio website for artist/designer Signorella featuring work samples and projects.',
    scope: 'Portfolio website showcasing work samples.',
    tech: [],
    liveUrl: 'https://www.signorella.com/',
    image: '/projects/signorella.webp',
    palette: ['#4338ca', '#06b6d4'],
    art: 'portfolio',
  },
  {
    slug: 'trigona-digital',
    title: 'Trigona Digital',
    category: 'Business',
    tags: ['Business'],
    description:
      'Engineering design services website in India with CAD, CFD, FEA, piping, and Tekla modelling services.',
    scope: 'WordPress site with service pages, case studies, and contact for engineering consultancy.',
    tech: ['WordPress'],
    liveUrl: 'https://trigona.in/',
    image: '/projects/trigona-digital.webp',
    palette: ['#7c3aed', '#22d3ee'],
    art: 'ai',
  },
];