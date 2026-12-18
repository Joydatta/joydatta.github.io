// ---------------------------------------------------------------------------
// SITE CONFIG — the single place to edit your personal details and links.
// Every value marked "TODO: REPLACE" must be updated before you go live.
// ---------------------------------------------------------------------------

/** Production site origin, WITHOUT a trailing slash.
 *  GitHub Pages hostnames are lowercase: "https://joydatta.github.io". */
export const siteUrl = 'https://joydatta.github.io';

/** Sub-path the site is served from.
 *  - Root site (joydatta.github.io, repo named joydatta.github.io) or a custom domain: '' (empty string).
 *  - Project site (joydatta.github.io/repo-name): '/repo-name'.
 *  Must start with "/" when set and must NOT end with "/". */
export const basePath = '';

/** Normalised base used by the withBase() helper. */
const normalizedBase = basePath.replace(/\/+$/, '');

/**
 * Prefix an internal path with the configured base path.
 * Use this for every local asset, anchor link and page link so the site
 * works both at the domain root and under a project-repo sub-path.
 */
export function withBase(path = '/'): string {
  // External links, hashes, mailto/tel stay untouched.
  if (/^(https?:|mailto:|tel:|data:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${p}`;
}

/** Absolute canonical URL for a path. */
export function absoluteUrl(path = '/'): string {
  return `${siteUrl}${withBase(path)}`;
}

// --- Identity --------------------------------------------------------------

export const name = 'Joy Datta';
export const title = 'Web Developer & WordPress Expert';
export const fiverrDisplayName = 'Joychandradatta';
export const fiverrHandle = '@joychandra_';
export const location = 'Muktagacha, Mymensingh, Bangladesh';
export const timezone = 'GMT+6 (Asia/Dhaka)';
export const availability = 'Available for new projects';
export const experience = '5+ years';
export const hourlyRate = 20;

// --- Contact ---------------------------------------------------------------

export const email = 'djoy982@gmail.com';

/** Phone in international format, used for tel: links. */
export const phone = '+8801842040908';
export const whatsappNumber = '8801842040908';
export const whatsappUrl = `https://wa.me/${whatsappNumber}`;

/** Cal.com / Calendly booking link.
 *  TODO: REPLACE — set your own link, or point it to mailto: to "Book a call" by email. */
export const bookingUrl = '';

// --- Marketplace & social profiles (TODO: REPLACE the placeholders) --------

/** Your public Fiverr profile URL. */
export const fiverrProfileUrl = 'https://www.fiverr.com/s/L3vkAZj';

/** Direct URL of your WordPress gig (TODO: REPLACE with the actual gig URL). */
export const fiverrGigUrl = 'https://www.fiverr.com/s/L3vkAZj';

/** GitHub profile. */
export const githubUrl = 'https://github.com/Joydatta';

/** Facebook profile. */
export const facebookUrl = 'https://www.facebook.com/profile.php?id=61597463802707';

/** X (Twitter) profile. */
export const xUrl = 'https://x.com/DevJD2000';

/** Instagram profile. */
export const instagramUrl = 'https://www.instagram.com/dev_joy2000/';

/** LinkedIn profile. */
export const linkedinUrl = 'https://www.linkedin.com/in/joy-chandra-datta/';

// --- Integrations ----------------------------------------------------------

/** Web3Forms access key (https://web3forms.com — free, no backend needed).
 *  TODO: REPLACE with your own access key. The contact form also needs it
 *  in src/components/Contact.astro (data-access-key attribute is read from here). */
export const web3formsKey = 'YOUR_WEB3FORMS_ACCESS_KEY';

/** Optional GA4 measurement ID (e.g. "G-XXXXXXXXXX"). Analytics is OFF by default.
 *  TODO: REPLACE only if you want analytics enabled. */
export const analyticsId = '';

/** Optional Google PageSpeed Insights API key for the website health checker.
 *  Leave '' to call the API without a key (works, but with lower shared rate
 *  limits). A key placed in browser code is PUBLIC — anyone can read it. If you
 *  add one, create it in Google Cloud Console with the PageSpeed Insights API
 *  enabled and restrict it to your site's HTTP referrer(s) (and consider an API
 *  quota cap) so it cannot be abused elsewhere. */
export const pagespeedApiKey = '';

/** Intro video (YouTube). Leave youtubeId empty to hide the section and its
 *  VideoObject JSON-LD completely. When set, paste the 11-character video ID
 *  (from youtube.com/watch?v=<ID> or youtu.be/<ID>). See README for steps. */
export const introVideo = {
  youtubeId: '',
  title: 'Meet Joy: WordPress, SEO and AI automation',
};

// --- Features & availability ------------------------------------------------

/** Working hours in your own time zone (Asia/Dhaka, GMT+6), 24-hour "HH:MM".
 *  Shape: { start: 'HH:MM', end: 'HH:MM' }. Leave null to hide the 24h overlap
 *  bar in the time-zone widget. Only set real hours you are happy to publish. */
export type WorkingHours = { start: string; end: string };
export const workingHours: WorkingHours | null = null;

/** Optional offers. Turned off until you decide to offer them. */
export const offers = {
  /** When true, shows a "Free quick review of your current website" card. */
  freeAudit: false,
};

// --- SEO -------------------------------------------------------------------

export const seoTitle = `${name} — WordPress Developer & Elementor Pro Expert`;
export const seoDescription =
  'Hire Joy Datta, a WordPress developer and Elementor Pro expert with 5+ years of experience. Fast, responsive, SEO-ready websites plus AI automation, with 100+ projects delivered worldwide.';

/** Human-readable review aggregate (drives the badge + JSON-LD). */
export const reviewStats = {
  rating: 5.0,
  count: 90,
};