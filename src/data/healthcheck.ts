/**
 * Copy for the free website health checker (Google PageSpeed Insights).
 * The optional API key lives in src/config.ts (`pagespeedApiKey`).
 */
export const healthCheckCopy = {
  eyebrow: 'Free website health check',
  title: 'How healthy is your',
  accent: 'website?',
  body: 'Enter your URL and get a live Google PageSpeed report in about 30 seconds.',
  urlLabel: 'Website URL',
  placeholder: 'example.com',
  hint: 'Enter a public website address. Local, private and internal addresses are not supported.',
  deviceLegend: 'Test device',
  mobile: 'Mobile',
  desktop: 'Desktop',
  submit: 'Check my site',
  submitting: 'Checking…',
  noJsFallback:
    'The interactive checker needs JavaScript. You can run the same Google PageSpeed test directly on',
  noJsLinkLabel: 'PageSpeed Insights',
  loadingStatus: ['Loading your page...', 'Measuring speed...', 'Checking SEO...'],
  gauges: [
    { id: 'performance', label: 'Performance' },
    { id: 'seo', label: 'SEO' },
    { id: 'accessibility', label: 'Accessibility' },
    { id: 'best-practices', label: 'Best Practices' },
  ],
  metrics: [
    { id: 'first-contentful-paint', abbr: 'FCP', label: 'First Contentful Paint' },
    { id: 'largest-contentful-paint', abbr: 'LCP', label: 'Largest Contentful Paint' },
    { id: 'total-blocking-time', abbr: 'TBT', label: 'Total Blocking Time' },
    { id: 'cumulative-layout-shift', abbr: 'CLS', label: 'Cumulative Layout Shift' },
    { id: 'speed-index', abbr: 'Speed Index', label: 'Speed Index' },
  ],
  metricsTitle: 'Lab metrics',
  auditsTitle: 'What to fix first',
  noAudits: 'No major failed audits were returned in this run.',
  emptyValue: '—',
  testedLabel: 'Tested URL',
  disclaimer:
    "Scores come from Google Lighthouse (lab data) and can vary between runs. Your URL is sent to Google's PageSpeed API to run this test; nothing is stored by this site.",
  ctaEyebrow: 'Want me to improve this?',
  ctaImprove: 'I can help improve this',
  ctaGreat: 'Nice work! I can still help with new features, SEO or automation.',
  ctaWhatsApp: 'Talk to me on WhatsApp',
  ctaEmail: 'Email me',
  errorFallbackLabel: 'Open this URL in PageSpeed Insights',
  errorWhatsApp: 'Message me on WhatsApp',
  errors: {
    invalidUrl: 'That does not look like a valid website address. Try something like example.com.',
    protocol: 'Only http and https website addresses are supported.',
    privateHost:
      'That looks like a local, private or internal address. Please enter a public website URL.',
    quota:
      'Google PageSpeed is busy or the quota is used up right now. Please try again in a few minutes.',
    timeout:
      'The test took longer than expected and was stopped. Please try again, or run it directly on PageSpeed Insights.',
    network:
      'Could not reach Google PageSpeed. Check your connection and try again, or use the fallback link below.',
    http:
      'Google PageSpeed could not complete the test for this URL. Check that the site is public and try again.',
    invalidResponse:
      'Google PageSpeed returned an unexpected response. Please try again, or run the test directly on PageSpeed Insights.',
  },
};
