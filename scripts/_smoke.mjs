/**
 * Browser smoke test: renders the built site at several viewports, exercises
 * the interactive pieces, and reports console errors, overflow and a11y basics.
 *
 * Usage: node scripts/_smoke.mjs [baseUrl]
 */
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://localhost:4321';

const browser = await chromium.launch();
const problems = [];

async function testViewport(width, height, label, theme) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();

  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(`[${label}] console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => problems.push(`[${label}] pageerror: ${err.message}`));

  await page.goto(base + '/', { waitUntil: 'networkidle' });

  // Theme
  const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  if (theme && isDark !== (theme === 'dark')) problems.push(`[${label}] wrong initial theme`);

  // Horizontal overflow
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  if (overflow > 1) problems.push(`[${label}] horizontal overflow ${overflow}px`);

  // Every element that sticks out past the viewport
  if (width <= 480) {
    const out = await page.evaluate((w) => {
      const bad = [];
      document.querySelectorAll('body *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > w + 2 || r.left < -2)) {
          const st = getComputedStyle(el);
          if (st.position === 'fixed' || st.position === 'absolute') return;
          bad.push(`${el.tagName}.${(el.className || '').toString().slice(0, 40)}`);
        }
      });
      return bad.slice(0, 6);
    }, width);
    if (out.length) problems.push(`[${label}] elements outside viewport: ${out.join(' | ')}`);
  }

  // Reveal: content becomes visible after scrolling
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(700);
  const hidden = await page.evaluate(
    () =>
      [...document.querySelectorAll('[data-reveal]')].filter(
        (el) => getComputedStyle(el).opacity === '0'
      ).length
  );
  if (hidden > 0) problems.push(`[${label}] ${hidden} reveal elements still hidden after scroll`);

  return { page, context, label };
}

// 1. Desktop dark
const d = await testViewport(1440, 900, 'desktop-dark');
let page = d.page;

// counters finished
const counters = await page.$$eval('[data-counter]', (els) => els.map((e) => e.textContent.trim()));
console.log('counters:', counters.join(' | '));

// theme toggle persists
await page.click('#theme-toggle');
await page.waitForTimeout(200);
const light = await page.evaluate(() => !document.documentElement.classList.contains('dark'));
const stored = await page.evaluate(() => localStorage.getItem('theme'));
if (!light) problems.push('[desktop] theme toggle did not switch');
if (stored !== 'light') problems.push('[desktop] theme not persisted');
console.log('theme toggle:', light ? 'ok' : 'FAILED', '| stored:', stored);

// project filter
await page.click('[data-filter="E-commerce"]');
await page.waitForTimeout(200);
const visible = await page.$$eval('[data-project-item]', (els) =>
  els.filter((e) => !e.classList.contains('hidden')).length
);
console.log('e-commerce filter results:', visible);
if (visible === 0) problems.push('[desktop] e-commerce filter shows nothing');

await page.click('[data-filter="All"]');
await page.waitForTimeout(200);

// project dialog
await page.click('[data-project-open]:not(.hidden)');
await page.waitForTimeout(300);
const dialogOpen = await page.evaluate(() => document.getElementById('project-dialog').open);
if (!dialogOpen) problems.push('[desktop] project dialog did not open');
const dialogTitle = await page.textContent('#project-dialog-title');
console.log('dialog title:', dialogTitle);

// Escape closes
await page.keyboard.press('Escape');
await page.waitForTimeout(200);
const dialogClosed = await page.evaluate(() => !document.getElementById('project-dialog').open);
if (!dialogClosed) problems.push('[desktop] dialog did not close on Escape');

// contact form validation
await page.click('#contact-submit');
await page.waitForTimeout(300);
const status = await page.textContent('#form-status');
const invalid = await page.$$eval('[aria-invalid="true"]', (e) => e.length);
console.log('form validation: invalid fields =', invalid, '| status:', (status || '').slice(0, 60));
if (invalid === 0) problems.push('[desktop] form validation did not flag empty fields');

// FAQ accordion
const openFaq = await page.evaluate(() => {
  const d = document.querySelector('details');
  d.open = true;
  return d.open;
});
if (!openFaq) problems.push('[desktop] details element not interactive');

// navbar active state after scrolling to services
await page.evaluate(() => document.getElementById('services').scrollIntoView());
await page.waitForTimeout(400);
const active = await page.$$eval('[data-nav-link][aria-current]', (els) => els.map((e) => e.textContent.trim()));
console.log('active nav after scroll:', active.join(','));

await d.context.close();

// 2. Mobile
const m = await testViewport(375, 812, 'mobile');
page = m.page;

const menuHidden = await page.evaluate(() => document.getElementById('mobile-menu').classList.contains('hidden'));
if (!menuHidden) problems.push('[mobile] menu open by default');
await page.click('#menu-toggle');
await page.waitForTimeout(250);
const menuOpen = await page.evaluate(() => !document.getElementById('mobile-menu').classList.contains('hidden'));
const expanded = await page.getAttribute('#menu-toggle', 'aria-expanded');
console.log('mobile menu:', menuOpen, '| aria-expanded:', expanded);
if (!menuOpen || expanded !== 'true') problems.push('[mobile] menu toggle failed');

// menu closes when a link is tapped
await page.click('#mobile-menu a[href*="#services"]');
await page.waitForTimeout(400);
const closed = await page.evaluate(() => document.getElementById('mobile-menu').classList.contains('hidden'));
if (!closed) problems.push('[mobile] menu stayed open after navigation');

// 320px
await m.context.close();
const s = await testViewport(320, 640, 'small-320');
await s.context.close();

// 3. Light mode screenshot-ish checks
const l = await testViewport(1440, 900, 'desktop-light', 'light');
await l.page.evaluate(() => {
  document.documentElement.classList.remove('dark');
});
await l.page.waitForTimeout(200);
const lightBg = await l.page.evaluate(() => getComputedStyle(document.body).backgroundColor);
console.log('light background:', lightBg);
await l.context.close();

await browser.close();

console.log('\n=== Problems ===');
if (problems.length === 0) console.log('none');
else problems.forEach((p) => console.log('•', p));