import fs from 'node:fs';

const html = fs.readFileSync('dist/index.html', 'utf8');

const count = (re) => (html.match(re) || []).length;

console.log('H1 count:', count(/<h1[\s>]/g));
console.log('H2 count:', count(/<h2[\s>]/g));
console.log('H3 count:', count(/<h3[\s>]/g));
console.log('h1 text:', (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || ['', ''])[1].replace(/<[^>]+>/g, '').trim());

// images
const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
console.log('\nImages:', imgs.length);
imgs.forEach((tag) => {
  const alt = /alt="([^"]*)"/.exec(tag);
  const loading = /loading="([^"]*)"/.exec(tag);
  const dims = /width="(\d+)"/.exec(tag) && /height="(\d+)"/.exec(tag);
  console.log(' -', (alt ? `alt="${alt[1]}"` : 'NO ALT').padEnd(52), 'loading=' + (loading ? loading[1] : 'eager'), dims ? 'dims ✓' : 'no dims');
});

// aria
console.log('\nButtons without accessible name:', count(/<button(?![^>]*aria-label)[^>]*>\s*<svg/g));
console.log('aria-hidden svgs:', count(/aria-hidden="true"/g));
console.log('aria-label count:', count(/aria-label=/g));

// schema
const ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html);
if (ld) {
  const data = JSON.parse(ld[1]);
  console.log('\nJSON-LD @graph types:', data['@graph'].map((n) => n['@type']).join(', '));
  const svc = data['@graph'].find((n) => n['@type'] === 'ProfessionalService');
  console.log('AggregateRating:', JSON.stringify(svc.aggregateRating));
  console.log('Review count in schema:', svc.review.length);
  console.log('Rating values valid:', svc.review.every((r) => r.reviewRating.ratingValue === 5));
}

// links
const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>/g)];
const externalBlank = anchors.filter((m) => m[0].includes('target="_blank"') && !m[0].includes('noopener'));
console.log('\nTotal anchors:', anchors.length, '| target=_blank without noopener:', externalBlank.length);
const insecure = anchors.filter((m) => m[1].startsWith('http://'));
console.log('http:// links:', insecure.length);

// nav landmarks
console.log('\n<main> present:', /<main[\s>]/.test(html), '| <nav> count:', count(/<nav[\s>]/g));
console.log('skip link:', /Skip to content/.test(html));
console.log('lang attr:', /<html lang="en"/.test(html));