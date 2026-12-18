/**
 * Generates the raster assets that ship in /public:
 *   - og-image.png        (1200×630 social card)
 *   - favicon-32.png
 *   - apple-touch-icon.png
 *   - images/joy.jpg      (placeholder profile photo — REPLACE with a real one)
 *
 * The output is committed to the repo, so this script is optional and never
 * runs during `npm run build`. Re-run it with: npm run assets
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const pub = path.join(root, 'public');
const FONT = "DejaVu Sans, Segoe UI, Inter, Arial, sans-serif";

const GRADIENT = `
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#34d399"/>
    <stop offset="1" stop-color="#22d3ee"/>
  </linearGradient>`;

async function png(svg, file, width) {
  const buf = Buffer.from(svg);
  await sharp(buf).resize(width).png({ compressionLevel: 9 }).toFile(path.join(pub, file));
  console.log('✓', file);
}

/* --- Social card --------------------------------------------------------- */
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    ${GRADIENT}
    <radialGradient id="glow1" cx="0.12" cy="0.05" r="0.7">
      <stop offset="0" stop-color="#34d399" stop-opacity="0.30"/>
      <stop offset="1" stop-color="#34d399" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.92" cy="0.1" r="0.6">
      <stop offset="0" stop-color="#22d3ee" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#050a08"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>
  <rect x="0.5" y="0.5" width="1199" height="629" fill="none" stroke="#1b2a25"/>

  <!-- mark -->
  <rect x="88" y="72" width="56" height="56" rx="14" fill="url(#g)"/>
  <path d="M124 88v18a10 10 0 0 1-20 0" fill="none" stroke="#04140e" stroke-width="4.5" stroke-linecap="round"/>
  <text x="164" y="110" font-family="${FONT}" font-size="30" font-weight="700" fill="#edf6f1">Joy Datta</text>

  <text x="88" y="238" font-family="${FONT}" font-size="20" font-weight="600" fill="#34d399" letter-spacing="2.5">WORDPRESS DEVELOPER · ELEMENTOR PRO · SEO</text>
  <text x="88" y="322" font-family="${FONT}" font-size="62" font-weight="700" fill="#edf6f1">Fast, SEO-ready websites</text>
  <text x="88" y="396" font-family="${FONT}" font-size="62" font-weight="700" fill="#34d399">that grow your business.</text>
  <text x="88" y="470" font-family="${FONT}" font-size="26" fill="#9db0a9">100+ projects delivered worldwide · 5+ years · Level 2 Seller on Fiverr</text>

  <g font-family="${FONT}" font-size="20" font-weight="600" fill="#edf6f1">
    <rect x="88" y="514" width="186" height="46" rx="23" fill="#0a1210" stroke="#1b2a25"/>
    <text x="112" y="544" fill="#34d399">★</text>
    <text x="138" y="544">5.0 · 90 reviews</text>

    <rect x="292" y="514" width="200" height="46" rx="23" fill="#0a1210" stroke="#1b2a25"/>
    <text x="316" y="544">100+ projects</text>

    <rect x="510" y="514" width="196" height="46" rx="23" fill="#0a1210" stroke="#1b2a25"/>
    <text x="534" y="544">AI automation</text>
  </g>

  <text x="1112" y="544" text-anchor="end" font-family="${FONT}" font-size="20" fill="#9db0a9">joydatta.github.io</text>
</svg>`;

/* --- Favicon ------------------------------------------------------------- */
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>${GRADIENT}</defs>
  <rect width="64" height="64" rx="16" fill="url(#g)"/>
  <path d="M38 18v17a10 10 0 0 1-20 0" fill="none" stroke="#04140e" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="44" cy="46" r="3.6" fill="#04140e"/>
</svg>`;

/* --- Profile photo placeholder ------------------------------------------- */
const avatar = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900">
  <defs>
    ${GRADIENT}
    <radialGradient id="bg" cx="0.3" cy="0.2" r="0.9">
      <stop offset="0" stop-color="#0e1915"/>
      <stop offset="1" stop-color="#050a08"/>
    </radialGradient>
  </defs>
  <rect width="900" height="900" fill="url(#bg)"/>
  <circle cx="450" cy="450" r="330" fill="none" stroke="url(#g)" stroke-width="3" stroke-opacity="0.5"/>
  <circle cx="450" cy="450" r="270" fill="none" stroke="#1b2a25" stroke-width="2"/>
  <text x="450" y="470" text-anchor="middle" font-family="${FONT}" font-size="200" font-weight="700" fill="url(#g)" letter-spacing="-6">JD</text>
  <text x="450" y="560" text-anchor="middle" font-family="${FONT}" font-size="26" fill="#9db0a9" letter-spacing="4">JOY DATTA</text>
</svg>`;

await mkdir(path.join(pub, 'images'), { recursive: true });

await png(og, 'og-image.png', 1200);
await png(favicon, 'favicon-32.png', 32);
await png(favicon, 'apple-touch-icon.png', 180);

// favicon.svg is hand-written (vector, used first by browsers)
await writeFile(path.join(pub, 'favicon.svg'), favicon.replace(/\n\s*/g, ''), 'utf8');
console.log('✓', 'favicon.svg');

await sharp(Buffer.from(avatar))
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(pub, 'images', 'joy.jpg'));
console.log('✓', 'images/joy.jpg');

// .nojekyll keeps GitHub Pages from running Jekyll over the build output.
await writeFile(path.join(pub, '.nojekyll'), '', 'utf8');
console.log('✓', '.nojekyll');