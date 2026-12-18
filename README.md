# Joy Datta — Portfolio

A fast, SEO-optimised, mobile-first portfolio for **Joy Datta — Web Developer & WordPress Expert**.
Built with **Astro**, **Tailwind CSS v4** and **TypeScript**, fully static, and deployed to
**GitHub Pages** through GitHub Actions. No server, no database, no paid backend.

**Live demo:** `https://joydatta.github.io`

---

## Contents

1. [Quick start](#quick-start)
2. [Project structure](#project-structure)
3. [Editing content](#editing-content)
4. [Adding projects & screenshots](#adding-projects--screenshots)
5. [Optional features: health checker, intro video & before/after slider](#optional-features-health-checker-intro-video--beforeafter-slider)
6. [Enabling the contact form (Web3Forms)](#enabling-the-contact-form-web3forms)
7. [Deploying to GitHub Pages](#deploying-to-github-pages)
8. [Connecting a custom domain](#connecting-a-custom-domain)
9. [Configuration reference](#configuration-reference)
10. [Checklist before going live](#checklist-before-going-live)
11. [Troubleshooting](#troubleshooting)

---

## Quick start

Requires **Node.js 22+**.

```bash
npm install       # install dependencies
npm run dev       # start the dev server → http://localhost:4321
npm run build     # production build → ./dist
npm run preview   # preview the production build locally
npm run check     # TypeScript + Astro template diagnostics
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run assets` | Regenerates `og-image.png`, favicons and the placeholder profile photo. Only needed if you change the artwork in `scripts/generate-assets.mjs`. |
| `node scripts/verify-build.mjs` | Checks that every root-relative link in `dist/` resolves to a real file. |
| `node scripts/verify-build.mjs /my-repo` | Same check for a build deployed under a sub-path. |

---

## Project structure

```
├─ .github/workflows/deploy.yml   # build + deploy to GitHub Pages on push to main
├─ astro.config.mjs               # site/base come from src/config.ts
├─ scripts/
│  ├─ generate-assets.mjs         # optional: regenerates OG image, favicons, avatar
│  └─ verify-build.mjs            # post-build link checker
├─ public/
│  ├─ .nojekyll                   # stops GitHub Pages from running Jekyll
│  ├─ favicon.svg, favicon-32.png, apple-touch-icon.png
│  ├─ og-image.png                # social share card
│  ├─ site.webmanifest
│  ├─ images/joy.jpg              # ← TODO: replace with your photo
│  ├─ projects/                   # ← drop real project screenshots here
│  └─ before-after/               # ← optional before/after slider images
└─ src/
   ├─ config.ts                   # ★ all personal data, links, keys and SEO defaults
   ├─ data/
   │  ├─ about.ts                 # intro, bio, quick facts
   │  ├─ site.ts                  # nav, stats, skills, process, FAQ, socials
   │  ├─ services.ts              # service cards
   │  ├─ projects.ts              # portfolio grid
   │  ├─ pricing.ts              # Fiverr tiers + hourly option
   │  ├─ testimonials.ts          # verified Fiverr reviews
   │  ├─ healthcheck.ts           # website health checker copy
   │  ├─ onboarding.ts            # onboarding checklist copy + items
   │  ├─ automation.ts            # illustrative AI automation workflow steps
   │  └─ beforeAfter.ts           # before/after slider entries (empty by default)
   ├─ components/                 # one component per section + shared bits
   ├─ layouts/BaseLayout.astro    # <head>, SEO tags, theme bootstrap, skip link
   ├─ pages/
   │  ├─ index.astro              # the single-page site
   │  ├─ onboarding.astro         # printable client onboarding checklist
   │  ├─ 404.astro                # custom 404
   │  └─ robots.txt.ts            # robots.txt generated from config
   ├─ scripts/
   │  ├─ main.ts                  # theme, menu, reveal, counters, nav state
   │  └─ healthcheck.ts           # lazily-loaded PageSpeed checker module
   └─ styles/global.css           # Tailwind v4 theme tokens + component classes
```

**Rule of thumb:** text lives in `src/data/*.ts` and links/personal details live in `src/config.ts`.
You should not need to touch a component to change copy.

---

## Editing content

| What you want to change | File |
| --- | --- |
| Name, title, email, phone, WhatsApp | `src/config.ts` |
| Fiverr / GitHub / Facebook / X / Instagram / LinkedIn links | `src/config.ts` |
| Page title, meta description, OG defaults | `src/config.ts` (`seoTitle`, `seoDescription`) |
| Bio and "About" facts | `src/data/about.ts` |
| Nav links, stats, skills, process, FAQ, socials | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Portfolio projects | `src/data/projects.ts` |
| Fiverr packages and hourly rate | `src/data/pricing.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Website health checker copy | `src/data/healthcheck.ts` |
| Onboarding checklist groups & items | `src/data/onboarding.ts` |
| AI automation workflow steps | `src/data/automation.ts` |
| Before/after slider entries | `src/data/beforeAfter.ts` |

Colours and fonts are defined once as CSS custom properties in `src/styles/global.css`
(`:root` = light theme, `.dark` = dark theme). Change `--accent` and `--accent-2` to
recolour the whole site.

---

## Adding projects & screenshots

1. **Add a screenshot** to `public/projects/` in WebP format, 16:10 crop (e.g. `1200×750`, under ~120 KB), named in kebab-case (e.g. `public/projects/biats-institute.webp`).
2. **Edit `src/data/projects.ts`** and add an entry matching the format below. Use the `image` field for your screenshot path (e.g. `/projects/biats-institute.webp`), or omit it for generated gradient artwork.

```ts
{
  slug: 'biats-institute',             // unique, used as the modal id
  title: 'BIATS Institute of Technology',
  category: 'WordPress',               // filter tab: WordPress, Business, Portfolio
  tags: ['WordPress', 'Business'],     // secondary categories (optional)
  description: 'WordPress website for NDT and professional training institute in Kerala, India, with courses, faculties, course booking, careers, and blog.',
  scope: 'WordPress site with course management, faculty pages, booking system, and blog.',
  tech: ['WordPress'],
  liveUrl: 'https://biatsinstitute.com/', // your project's live URL
  image: '/projects/biats-institute.webp', // ← your screenshot (optional, gradient fallback if omitted)
  palette: ['#0f766e', '#0ea5e9'],    // only used if `image` is omitted
  art: 'business',                     // fallback artwork style
  // demo: true,                        // ← remove this for real client work
}
```

Projects **without** `image` automatically get generated gradient artwork, so the grid never shows a broken image.

3. **Update filter categories**: the site currently supports these filter tabs: `All`, `WordPress`, `Business`, `Portfolio`. If you add new projects with those categories, extend the `ProjectCategory` type and `categories` array at the top of `projects.ts`.

4. **Replacing the profile photo**: overwrite `public/images/joy.jpg` with a real square photo (at least `800×800`). Keep the filename, or update the path in `src/components/Hero.astro`.

5. **Categories available for filtering**: `WordPress`, `Business`, `Portfolio`. To add a new one, extend the `ProjectCategory` type and the `categories` array at the top of `projects.ts`.

---

## Optional features: health checker, intro video & before/after slider

### Website health checker (Google PageSpeed Insights)

The "Free website health check" section runs a live Lighthouse test in the visitor's browser
through the public PageSpeed Insights API. It needs **no backend** and **no API key** to work,
but Google's anonymous quota is shared and low.

- To raise the limit, create an API key in **Google Cloud Console** with the **PageSpeed
  Insights API** enabled and paste it into `pagespeedApiKey` in `src/config.ts`.
- A key placed in browser code is **public** — restrict it to your site's HTTP referrer(s)
  (and set a quota cap) so it cannot be abused on other sites.
- The checker loads its JavaScript only when the section nears the viewport or the visitor
  interacts with it, so it does not affect initial page speed.
- When Google returns a quota/network error, visitors see a friendly message plus a fallback
  link to PageSpeed Insights and a WhatsApp link. Nothing is stored by the site.

### Intro video (YouTube)

The intro video section is **hidden by default**. To show it:

1. Upload your video to YouTube (public or unlisted).
2. Copy the 11-character ID from `https://www.youtube.com/watch?v=<ID>` or
   `https://youtu.be/<ID>`.
3. Set it in `src/config.ts`:

```ts
export const introVideo = {
  youtubeId: 'YOUR_VIDEO_ID', // e.g. 'dQw4w9WgXcQ'
  title: 'Meet Joy: WordPress, SEO and AI automation',
};
```

The thumbnail loads from YouTube, and the video itself only loads (in privacy-enhanced
`youtube-nocookie.com` mode) after the visitor clicks play. When `youtubeId` is empty, the
section and its `VideoObject` structured data are omitted entirely.

### Before/after slider

Also **off by default** (`beforeAfter` is an empty array). To enable it:

1. Put matched pairs of screenshots in `public/before-after/` — same dimensions, ideally
   16:10 (e.g. `1200×750`), WebP, under ~150 KB each.
2. Add entries to `src/data/beforeAfter.ts`:

```ts
export const beforeAfter: BeforeAfterItem[] = [
  {
    title: 'Homepage refresh',
    beforeImage: '/before-after/homepage-before.webp',
    afterImage: '/before-after/homepage-after.webp',
    caption: 'Short factual caption about what changed.',
  },
];
```

The section appears after the portfolio grid as soon as at least one entry exists. The slider
is a native range input, so it works with keyboard, mouse and touch (drag horizontally).

---

## Enabling the contact form (Web3Forms)

The form posts to [Web3Forms](https://web3forms.com), which emails submissions to you
without any backend. The free tier is enough for a portfolio.

1. Go to [web3forms.com](https://web3forms.com) and enter the email address where you want
   to receive enquiries (`djoy982@gmail.com`).
2. Copy the **Access Key** from the confirmation email.
3. Open `src/config.ts` and replace:

```ts
export const web3formsKey = 'YOUR_WEB3FORMS_ACCESS_KEY'; // TODO: REPLACE
```

Until the key is set, production builds disable the submit button, show a clear
email/WhatsApp fallback inside the form, and never display developer setup notes. While
running `npm run dev`, an on-page reminder shows where to add the key.

The form already includes client-side validation, a honeypot field (`botcheck`), disabled
state while sending, and success/error messages.

---

## Deploying to GitHub Pages

### 1. Set your URL and base path

Open `src/config.ts`:

```ts
// Your site origin, no trailing slash
export const siteUrl = 'https://joydatta.github.io';

// Root site (joydatta.github.io) or custom domain  → ''
// Project repo (joydatta.github.io/REPO-NAME)      → '/REPO-NAME'
export const basePath = '';
```

> **Which `basePath` do I need?**
> If the repository is named **`joydatta.github.io`**, the site is served from the
> domain root → `basePath = ''`.
> If the repository has **any other name** (e.g. `portfolio`), the site lives at
> `https://joydatta.github.io/portfolio/` → `basePath = '/portfolio'`.

The repository name must be exactly `<username>.github.io` in lowercase for a root site. If you use a different repo name, set `basePath` to `'/<repo-name>'` in `src/config.ts`.

All internal links and assets go through a `withBase()` helper, so both cases work.

### 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Joydatta/joydatta.github.io.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
   *(Do not choose "Deploy from a branch" — the workflow handles publishing.)*
4. Push to `main` (or run the workflow manually from the **Actions** tab). The workflow
   `.github/workflows/deploy.yml` installs dependencies, type-checks, builds, verifies
   links and deploys `dist/`.
5. When the run finishes, the URL appears in the Actions summary and under Settings → Pages.

The workflow runs on every push to `main` and can also be triggered manually with
**Run workflow**.

### 4. Verify

- Open your site URL.
- Check a deep link like `https://…/#services` still works.
- Confirm `https://…/robots.txt` and `https://…/sitemap-index.xml` load.

---

## Connecting a custom domain

1. Buy a domain (Namecheap, Cloudflare, GoDaddy, …).
2. **Add the domain to GitHub:** repo → **Settings → Pages → Custom domain**, enter
   `yourdomain.com` and save. GitHub commits a `CNAME` file to the branch it deploys from —
   with Actions-based deploys, add `public/CNAME` to this repo instead:

   ```
   yourdomain.com
   ```

   Put that file at `public/CNAME` and Astro will copy it into `dist/`.

3. **Configure DNS** with your registrar:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `joydatta.github.io` |

4. Wait for DNS propagation (minutes to a few hours), then enable **Enforce HTTPS** in
   Settings → Pages.
5. **Update `src/config.ts`:**

```ts
export const siteUrl = 'https://yourdomain.com';
export const basePath = '';   // custom domains are always served from the root
```

6. Push. Canonical URLs, the sitemap and Open Graph tags all follow `siteUrl` automatically.

---

## Configuration reference

Everything lives in `src/config.ts`:

| Export | Purpose |
| --- | --- |
| `siteUrl` | Production origin — used for canonical URLs, sitemap and OG tags. |
| `basePath` | Sub-path for project repos (`'/repo-name'`) or `''` for root/custom domain. |
| `name`, `title` | Identity used across the site and in structured data. |
| `email`, `phone`, `whatsappUrl` | Contact details. |
| `bookingUrl` | "Book a call" link (Cal.com, Calendly, …). |
| `fiverrProfileUrl`, `fiverrGigUrl` | Fiverr links used by every CTA. |
| `githubUrl`, `facebookUrl`, `xUrl`, `instagramUrl`, `linkedinUrl` | Footer social links and JSON-LD `sameAs`. |
| `web3formsKey` | Enables the contact form. |
| `analyticsId` | Optional GA4 measurement ID. **`''` = analytics off.** |
| `pagespeedApiKey` | Optional PageSpeed Insights API key (public in browser — restrict by HTTP referrer). Empty = keyless, lower rate limit. |
| `introVideo` | `{ youtubeId, title }` for the optional intro video. Empty `youtubeId` hides the section. |
| `seoTitle`, `seoDescription` | Default `<title>` and meta description. |
| `reviewStats` | Rating + review count used by the badge and JSON-LD. |

---

## Checklist before going live

- [ ] **Profile photo** → replace `public/images/joy.jpg` (square, ≥ 800×800).
- [ ] **`siteUrl`** → your real domain in `src/config.ts`.
- [ ] **`basePath`** → `''` for root/custom domain, `'/repo-name'` for a project repo.
- [ ] **Fiverr gig URL** → `fiverrGigUrl` (currently a placeholder).
- [ ] **Fiverr profile URL** → `fiverrProfileUrl`.
- [ ] **Social links** → GitHub (`https://github.com/Joydatta`) and LinkedIn (`https://www.linkedin.com/in/joy-chandra-datta/`) are set in `src/config.ts`.
- [ ] **Booking link** → `bookingUrl` (currently `https://cal.com/your-handle`).
- [ ] **Web3Forms key** → `web3formsKey`.
- [ ] **Standard & Premium pricing** → fill in price, delivery and features in
      `src/data/pricing.ts`, then remove `placeholder: true` from each tier.
- [ ] **Project screenshots** → add images to `public/projects/` and reference them in
      `src/data/projects.ts`; remove `demo: true` for real work.
- [ ] *(optional)* **Intro video** → set `introVideo.youtubeId` in `src/config.ts`.
- [ ] *(optional)* **PageSpeed API key** → set `pagespeedApiKey` (restricted by HTTP referrer).
- [ ] *(optional)* **Before/after slider** → add images to `public/before-after/` and list
      them in `src/data/beforeAfter.ts`.
- [ ] **OG image** → `public/og-image.png` embeds `joydatta.github.io`; regenerate it with
      `npm run assets` if you change `siteUrl` to a custom domain.
- [ ] **GitHub Pages** → Source = **GitHub Actions** in repo settings.
- [ ] *(optional)* **`public/CNAME`** → only if using a custom domain.

---

## Troubleshooting

**Blank areas / content missing on first load**
Reveal animations only run when JavaScript is available. Without JS, all content is
visible. If sections stay invisible in a normal browser, check the console for a script
error — the reveal flag is toggled by `src/scripts/main.ts`.

**Assets 404 after deploying to a project repo**
`basePath` is wrong. It must match the repository name exactly, e.g. `/portfolio`, and
must not end with a slash.

**Contact form returns an error**
Confirm `web3formsKey` is correct and that the email address on Web3Forms is verified.
Web3Forms also rate-limits free keys.

**Health checker says Google PageSpeed is busy**
The keyless PageSpeed API has a low shared quota; try again in a few minutes or add your own
`pagespeedApiKey`. Visitors always get fallback links to PageSpeed Insights and WhatsApp.

**Fonts look different in CI**
Fonts are self-hosted via `@fontsource-variable/*` and bundled by Astro — no external
requests and no Google Fonts dependency.

**Sitemap points at the wrong URL**
Update `siteUrl` in `src/config.ts` (currently `https://joydatta.github.io`) and rebuild.

**Windows note:** if you run `node scripts/verify-build.mjs /my-repo` in Git Bash and the
path gets rewritten to `C:/Program Files/Git/…`, prefix the command with
`MSYS_NO_PATHCONV=1`.

---

## License & credits

Site code: free to reuse for your own portfolio. Written copy, client reviews and personal
details belong to Joy Datta. Icons by [Lucide](https://lucide.dev) (ISC). Fonts:
Inter and Plus Jakarta Sans (SIL Open Font License).