/**
 * Post-build verification: checks that every root-relative reference in the
 * built HTML resolves to a real file in dist/, and reports asset weight.
 * Also checks for forbidden placeholder text.
 * Run: node scripts/verify-build.mjs
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
// Base path is passed as an argument so it can be checked before/after a build:
const base = (process.argv[2] ?? process.env.BASE_PATH ?? '').replace(/\/+$/, '');

const pages = ['index.html', 'onboarding/index.html', '404.html'];
let failures = 0;

// Forbidden phrases that must not appear in the built HTML
const forbiddenPhrases = [
  'TODO',
  'TBD',
  'YOUR_',
  'your-username',
  'your-handle',
  'yourname.github.io',
  'Sample layout',
  '&amp;amp;',
  'Setup note',
];
const forbiddenRegex = new RegExp(forbiddenPhrases.join('|'), 'i');
// Wrong domain / placeholder username strings that must not appear anywhere in
// dist/ (HTML, XML sitemaps, robots.txt, manifest, scripts, …). The valid email
// djoy982@gmail.com does not match any of these patterns.
const forbiddenDistStrings = [
  'djoy982.github.io',
  'yourname.github.io',
  'your-username',
];
const forbiddenDistRegex = new RegExp(
  forbiddenDistStrings.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'i'
);
// Double-escaped uppercase entity (`&AMP;`) must not leak into copy.
const uppercaseEntity = /&AMP;/;
// Emoji flags are replaced by inline SVG flags.
const emojiFlag = /[\u{1F1E6}-\u{1F1FF}]/u;
// Stray semicolons after self-closing tags or SVG (e.g. `</svg>;`)
const straySemicolon = /(?:<\/svg>|\/>);/;

const exists = async (p) => {
  try {
    const s = await stat(path.join(dist, p));
    return s.isFile();
  } catch {
    return false;
  }
};

for (const page of pages) {
  const html = await readFile(path.join(dist, page), 'utf8');

  // Check for forbidden phrases
  if (forbiddenRegex.test(html)) {
    const matches = html.match(forbiddenRegex);
    const uniqueMatches = [...new Set(matches || [])];
    console.log(`✗ ${page}: forbidden placeholder text found: ${uniqueMatches.join(', ')}`);
    failures++;
  }

  if (uppercaseEntity.test(html)) {
    console.log(`✗ ${page}: double-escaped uppercase entity "&AMP;" found`);
    failures++;
  }

  if (emojiFlag.test(html)) {
    console.log(`✗ ${page}: emoji flag found (use the Flag component instead)`);
    failures++;
  }

  if (straySemicolon.test(html)) {
    console.log(`✗ ${page}: stray semicolon after a self-closing or SVG tag`);
    failures++;
  }

  // Inline links must not touch surrounding words (missing whitespace).
  const visibleHtml = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  const gluedBefore = visibleHtml.match(/[\p{L}\p{N}]<a\s/gu);
  const gluedAfter = visibleHtml.match(/<\/a>[\p{L}\p{N}]/gu);
  if (gluedBefore || gluedAfter) {
    const snippets = [...(gluedBefore || []), ...(gluedAfter || [])].slice(0, 5);
    console.log(`✗ ${page}: text touches an inline link without a space: ${snippets.join(', ')}`);
    failures++;
  }

  // Collect href/src values that point at the site root.
  const refs = new Set();
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const url = m[1];
    if (url.startsWith('//')) continue;
    refs.add(decodeURI(url.split('#')[0].split('?')[0]));
  }

  for (const ref of refs) {
    let rel = ref;
    if (base && rel.startsWith(base + '/')) rel = rel.slice(base.length);
    if (rel === '/' || rel === '' || rel.endsWith('/')) rel = `${rel}index.html`.replace(/^\//, '');

    const target = rel.replace(/^\//, '');
    const ok = (await exists(target)) || (await exists(`${target}/index.html`));
    if (!ok) {
      console.log(`✗ ${page}: broken reference ${ref}`);
      failures++;
    }
  }
  console.log(`✓ ${page}: ${refs.size} root-relative references checked`);
}

// Scan every file in dist/ for forbidden domain/username strings.
async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

for (const file of await walk(dist)) {
  const text = await readFile(file, 'utf8');
  if (forbiddenDistRegex.test(text)) {
    const matches = text.match(forbiddenDistRegex);
    const uniqueMatches = [...new Set(matches || [])];
    console.log(
      `✗ ${path.relative(dist, file)}: forbidden domain/username found: ${uniqueMatches.join(', ')}`
    );
    failures++;
  }
}

// Weight report
const sizes = {};
for (const entry of await readdir(path.join(dist, '_astro'))) {
  const s = await stat(path.join(dist, '_astro', entry));
  const ext = path.extname(entry);
  sizes[ext] = (sizes[ext] ?? 0) + s.size;
}
for (const [ext, bytes] of Object.entries(sizes)) {
  console.log(`  ${ext.padEnd(6)} ${(bytes / 1024).toFixed(1)} KB`);
}

if (failures) {
  console.error(`\n${failures} broken reference(s) or forbidden phrases found.`);
  process.exit(1);
}
console.log('\nAll references resolve. No forbidden placeholder text found.');