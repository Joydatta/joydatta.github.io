/**
 * Featured Projects — live software products built and shipped by Joy.
 * ---------------------------------------------------------------------------
 * Every claim below was verified against the live applications and their
 * public source repositories:
 *   - https://joydatta.github.io/quoteping/  (github.com/Joydatta/quoteping)
 *   - https://joydatta.github.io/saas-suite/ (github.com/Joydatta/saas-suite)
 *   - https://joydatta.github.io/ai-content-image-studio/ (github.com/Joydatta/ai-content-image-studio)
 *
 * Screenshots in /public/projects/ are real captures of the live apps:
 * QuotePing pages were captured from the live GitHub Pages deployment; the
 * SaaS Suite shots come from the live Demo Mode build in its public repo;
 * the AI Content & Image Studio shot is the live GitHub Pages landing page.
 * ---------------------------------------------------------------------------
 */

export interface ProjectFeature {
  title: string;
  body: string;
}

export interface ProjectTool {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  accent: string;
  image: string;
  imageAlt: string;
}

export interface ProjectPreview {
  src: string;
  alt: string;
  label: string;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  category: string;
  type: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  audience: string;
  features: ProjectFeature[];
  tools?: ProjectTool[];
  tech: string[];
  role: string[];
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
  license?: string;
  preview: { src: string; alt: string; width: number; height: number };
  /** Optional gallery for projects whose tools do not already carry their own preview. */
  previews?: ProjectPreview[];
  accent: { from: string; to: string };
  facts: { label: string; value: string }[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'quoteping',
    name: 'QuotePing',
    category: 'Quotation & Follow-up CRM',
    type: 'Business Productivity Software',
    tagline: 'Never lose a customer after sending a quote.',
    description:
      'QuotePing is a local-first quotation and follow-up CRM for freelancers, agencies and small businesses. It brings customers, itemised quotations, follow-up reminders, multilingual message templates and performance analytics into one focused workspace — so every quote is tracked from draft to decision.',
    problem:
      'Service businesses send quotes and then rely on memory or scattered spreadsheets to chase them. Follow-ups get missed, expiring quotes slip through, and there is no clear view of pipeline value or acceptance rates.',
    solution:
      'QuotePing gives every quotation a status and a follow-up schedule, surfaces overdue and due-today reminders on the dashboard, and turns quote data into charts, reports and CSV exports. Everything runs in the browser with validated JSON backup and restore — no backend or account required.',
    audience:
      'Freelancers, agencies and small service businesses that send quotations regularly and need a lightweight CRM without a server or subscription.',
    features: [
      {
        title: 'Dashboard & pipeline KPIs',
        body: 'Total customers, quotations, follow-ups due, accepted value, quotation analytics, status breakdown, recent quotations, upcoming follow-ups and quick actions.',
      },
      {
        title: 'Customer CRM',
        body: 'Full create, edit, delete, search, sort and pagination, with a customer detail view showing contact info, quotations, follow-ups and an activity timeline.',
      },
      {
        title: 'Quotations with live totals',
        body: 'Dynamic line items, live subtotal/tax/grand-total calculations, draft/sent/accepted/rejected/expired statuses, duplication, search, filter, sort and pagination.',
      },
      {
        title: 'Print & PDF documents',
        body: 'A print-optimised quotation document plus jsPDF export with automatic page breaks and page numbers.',
      },
      {
        title: 'Follow-up scheduling',
        body: 'Schedule follow-ups from a quotation or the Follow-ups page; track overdue, today, upcoming and completed states; complete, reopen, reschedule (+3 days, +1 week) or delete; in-app notifications update automatically.',
      },
      {
        title: 'Multilingual message generator',
        body: 'Seven follow-up purposes and four tones (professional, friendly, formal, persuasive) in English, Bengali and Hindi. Copy a message, save it to history and reopen it later. Template-based, with no external AI or paid API calls.',
      },
      {
        title: 'Analytics & reports',
        body: '7/30/90-day, 12-month and custom ranges with KPI cards, value/status/outcome/acquisition/follow-up charts, report tables, CSV export and a documented formulas panel.',
      },
      {
        title: 'Settings & data control',
        body: 'Business profile and logo, currency/date-format/theme preferences, default tax and validity, reminder preferences, validated JSON backup import/export, demo data restore and clear-all.',
      },
    ],
    tech: [
      'React 18',
      'Vite 6',
      'Tailwind CSS 3',
      'React Router 6',
      'Recharts',
      'React Hook Form',
      'Zod',
      'date-fns',
      'jsPDF',
      'jspdf-autotable',
      'localStorage',
      'Vitest',
      'Testing Library',
      'ESLint',
    ],
    role: [
      'Product design and UI/UX — information architecture, dashboard layout, responsive mobile sidebar, light/dark themes, empty/error states and accessible focus states.',
      'Front-end architecture in React with lazy-loaded routes, an AppContext state layer and business logic kept in separate, testable services.',
      'Domain logic for quotation calculations and numbering, follow-up lifecycle, analytics metrics, message templates, PDF generation and validated backup import/export.',
      'Automated testing with Vitest and Testing Library covering services and full app flows, plus an ESLint setup with zero warnings allowed.',
    ],
    highlights: [
      'Local-first architecture: no backend, account system or paid API — data persists in localStorage and exports as a validated JSON backup.',
      'Print-ready quotation document and jsPDF export with automatic page breaks and page numbers.',
      'Template-based message generator in English, Bengali and Hindi, clearly labelled in-app as not an AI service.',
      'Seeded demo workspace with 15 customers, 25 quotations and 12 follow-ups so every screen is populated on first launch.',
      'Deployed to GitHub Pages through GitHub Actions with lint, test and build gates.',
    ],
    liveUrl: 'https://joydatta.github.io/quoteping/',
    repoUrl: 'https://github.com/Joydatta/quoteping',
    license: 'MIT',
    preview: {
      src: '/projects/quoteping-dashboard.webp',
      alt: 'QuotePing dashboard showing pipeline KPIs, quotation analytics chart, status breakdown and follow-up alerts',
      width: 1200,
      height: 750,
    },
    previews: [
      {
        src: '/projects/quoteping-dashboard.webp',
        alt: 'QuotePing dashboard with pipeline KPIs and quotation analytics',
        label: 'Dashboard — pipeline KPIs and follow-up alerts',
      },
      {
        src: '/projects/quoteping-quotations.webp',
        alt: 'QuotePing quotations list with statuses, issue dates, expiry dates and totals',
        label: 'Quotations — status, expiry and totals',
      },
      {
        src: '/projects/quoteping-followups.webp',
        alt: 'QuotePing follow-ups page showing overdue, due today and upcoming reminders',
        label: 'Follow-ups — overdue, today and upcoming',
      },
      {
        src: '/projects/quoteping-messages.webp',
        alt: 'QuotePing message generator with purpose, tone and language controls',
        label: 'Message generator — 7 purposes, 4 tones, 3 languages',
      },
      {
        src: '/projects/quoteping-analytics.webp',
        alt: 'QuotePing analytics page with KPI cards, reporting period controls and charts',
        label: 'Analytics — KPIs, charts and CSV reports',
      },
    ],
    accent: { from: '#635bff', to: '#8b5cf6' },
    facts: [
      { label: 'Message purposes', value: '7' },
      { label: 'Tones & languages', value: '4 tones · 3 languages' },
      { label: 'Reporting ranges', value: '7d – 12m + custom' },
      { label: 'Data model', value: 'Local-first' },
    ],
  },
  {
    slug: 'saas-suite',
    name: 'SaaS Suite',
    category: 'Multi-tool SaaS Platform',
    type: 'Client Workflow Tools',
    tagline: 'Premium client tools. Zero setup.',
    description:
      'SaaS Suite is a collection of five productivity apps for modern client work — ProposalPilot, BotForge, ReviewRadar, ChatOrder and RepurposeHub — brought together under one landing hub and a shared design system. Each app focuses on a distinct client workflow, runs entirely in Demo Mode on GitHub Pages, and is built with a production-ready architecture: typed React apps, pure tested domain logic, a swappable storage adapter and a mock-first AI provider that can optionally use your own OpenAI or Anthropic key.',
    problem:
      'Freelancers and agencies stitch together separate tools for proposals, support, reviews, chat orders and content repurposing. Each tool has its own login, data silo and interface, which adds cost and friction to everyday client work.',
    solution:
      'SaaS Suite packages five focused apps into one monorepo with a consistent UI, shared AI adapter and a single static deployment. Every workflow can be explored in Demo Mode with seeded data, and each app documents a clear production path — Supabase auth and Postgres, a serverless AI proxy, Stripe billing and real channel integrations.',
    audience:
      'Freelancers, agencies and small businesses — including clinics, restaurants and service brands — that want practical client-workflow tools without heavy setup.',
    features: [
      {
        title: 'One hub, five focused apps',
        body: 'A landing hub with app cards, feature overview, shared design-system demo, FAQ and links to every live app.',
      },
      {
        title: 'Shared design system',
        body: '@suite/ui provides Tailwind presets, shadcn-style components, marketing and app shells, theme switching, toasts and AI settings across all five apps.',
      },
      {
        title: 'Mock-first AI adapter',
        body: '@suite/ai returns deterministic, context-aware templates by default. An optional OpenAI or Anthropic provider uses a key stored only in the browser.',
      },
      {
        title: 'Demo Mode & persistence',
        body: 'Every app ships seeded data generated relative to today and persists in localStorage behind a swappable storage adapter.',
      },
      {
        title: 'Production-minded architecture',
        body: 'Pure domain logic in unit-tested lib/ modules, HashRouter for static hosting, per-app Vite base paths, route-level code splitting and documented paths to Supabase, serverless AI, Stripe and real messaging/payment APIs.',
      },
      {
        title: 'Quality gates in CI',
        body: '195 Vitest unit and RTL tests plus 13 Playwright end-to-end tests across smoke, responsive and multilingual flows run before every GitHub Pages deployment.',
      },
    ],
    tools: [
      {
        name: 'ProposalPilot',
        tagline: 'Proposals, invoices & contracts that close.',
        description:
          'Turns a client brief into a structured, scope-safe proposal, then carries the deal through a client portal, e-signature, invoices and contracts.',
        features: [
          'Brief-to-proposal generator with summary, scope, three milestones and three pricing tiers',
          'Scope Risk Scanner flags vague language and appends protective clauses in one click',
          'Win-probability scoring with prioritised improvement tips',
          'Shareable client portal with tier selection, comments and e-signature',
          'Invoice conversion with multi-currency totals (USD, EUR, GBP, BDT), reminders and paid tracking',
          'Fixed-scope, retainer and NDA contract templates plus PDF exports',
        ],
        accent: '#6366f1',
        image: '/projects/saas-proposalpilot.webp',
        imageAlt: 'ProposalPilot dashboard with pipeline, win score and revenue metrics',
      },
      {
        name: 'BotForge',
        tagline: 'Support chatbots for small businesses.',
        description:
          'Retrieval-grounded support bots for website, WhatsApp and Instagram that answer from your own knowledge base, show confidence and cite sources, and hand off to a human when needed.',
        features: [
          'Knowledge base with deterministic keyword retrieval and instant enable/disable toggles',
          'Grounded Playground with confidence scores, cited articles and fallback below 25% confidence',
          'English, Bangla and Banglish language detection with localized Demo Mode replies',
          'Human-handoff Inbox with transcripts, agent replies, status controls and ratings',
          'Per-bot embed snippet and dashboard analytics for volume, resolution rate and rating',
        ],
        accent: '#06b6d4',
        image: '/projects/saas-botforge.webp',
        imageAlt: 'BotForge playground showing a grounded support chatbot with handoff rules',
      },
      {
        name: 'ReviewRadar',
        tagline: 'Review & reputation management.',
        description:
          'Brings reviews from multiple locations into one inbox, drafts on-brand replies, spots negative spikes early and benchmarks competitors.',
        features: [
          'Unified review inbox with status, platform, location and search filters',
          'AI Reply Studio with four tones, negative-review empathy prompts and editable drafts',
          'Brand voice profile (signature, guidelines, banned words) applied to replies',
          'Crisis watch comparing negative reviews week over week with a response plan',
          'Review-request QR codes plus SMS, WhatsApp and email templates',
          'Competitor benchmark chart/table and print-ready weekly digest',
        ],
        accent: '#f59e0b',
        image: '/projects/saas-reviewradar.webp',
        imageAlt: 'ReviewRadar dashboard with rating metrics, crisis watch and review queue',
      },
      {
        name: 'ChatOrder',
        tagline: 'Chat-driven orders & bookings.',
        description:
          'Turns messy WhatsApp, Messenger and Instagram messages in English or Banglish into itemised orders, mock payments and confirmed bookings.',
        features: [
          'Banglish/English parser handling quantities, aliases, Bengali digits, schedules, delivery/pickup and Dhaka areas',
          'Chat simulator with WhatsApp/Messenger flow and draft confirmation',
          'Orders queue with kitchen statuses, timeline and COD/bKash/Nagad/Card payment tracking',
          'Bookings with real slot availability, buffers and capacity checks',
          'Menu and service catalog with parser aliases and availability toggles',
          'Six seeded automation flows with test runs and AI reminder drafts',
        ],
        accent: '#10b981',
        image: '/projects/saas-chatorder.webp',
        imageAlt: 'ChatOrder simulator showing a WhatsApp-style conversation with a Banglish order',
      },
      {
        name: 'RepurposeHub',
        tagline: 'Content repurposing studio.',
        description:
          'Turns one article, video or podcast transcript into eight platform-native assets, scored for hook strength, scheduled on a calendar and exported as PNG quote cards.',
        features: [
          'Eight native formats: LinkedIn post, X thread, Instagram caption, six-slide carousel, video script, newsletter, YouTube description and Facebook post',
          '100-point hook scorer across six signals with tips and a standalone Hook Lab',
          'Platform-native previews and per-piece editor with live hook scoring',
          'Regenerate with AI — mock by default, optional live OpenAI or Anthropic key',
          'Drag-and-drop Monday–Sunday publishing calendar with unscheduled tray',
          'Quote card studio with five palettes, three ratios and on-device PNG export at 1080px',
          'Brand voice settings and a searchable content library',
        ],
        accent: '#d946ef',
        image: '/projects/saas-repurposehub.webp',
        imageAlt: 'RepurposeHub studio with a source form and eight output formats',
      },
    ],
    tech: [
      'pnpm workspaces',
      'Vite',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Zustand',
      'Zod',
      'Recharts',
      'React Router',
      'html-to-image',
      'qrcode',
      '@suite/ai',
      'localStorage',
      'Vitest',
      'Playwright',
      'GitHub Actions',
    ],
    role: [
      'Designed and built the monorepo architecture, shared UI package and AI provider adapter that keep all five apps consistent.',
      'Developed all five applications end to end — product flows, dashboards, pure domain logic in lib/ modules and seeded Demo Mode data.',
      'Built the mock-first AI adapter with deterministic templates and optional bring-your-own-key OpenAI/Anthropic support.',
      'Set up the CI pipeline with Vitest, Playwright and GitHub Actions, and the static GitHub Pages bundle that serves the hub and each app.',
    ],
    highlights: [
      '195 unit/RTL tests and 13 Playwright end-to-end tests run in CI before deployment.',
      'Mock-first AI: no key required in Demo Mode; an optional user-supplied OpenAI or Anthropic key stays in the browser.',
      'Pure domain logic in unit-tested lib/ modules — parsers, scoring, pricing, availability, generators and calendar maths.',
      'Shared @suite/ui design system and @suite/ai provider adapter across five independent apps.',
      'Static deployment: hub at /saas-suite/ and each app at /saas-suite/<app>/ with HashRouter deep links.',
    ],
    liveUrl: 'https://joydatta.github.io/saas-suite/',
    repoUrl: 'https://github.com/Joydatta/saas-suite',
    preview: {
      src: '/projects/saas-suite-hub.webp',
      alt: 'SaaS Suite hub landing page with five app cards and an overview dashboard preview',
      width: 1200,
      height: 750,
    },
    accent: { from: '#06b6d4', to: '#6366f1' },
    facts: [
      { label: 'Focused apps', value: '5' },
      { label: 'Automated tests', value: '195 unit + 13 E2E' },
      { label: 'AI provider', value: 'Mock · OpenAI · Anthropic' },
      { label: 'Deployment', value: 'Static · Demo Mode' },
    ],
  },
  {
    slug: 'ai-content-image-studio',
    name: 'AI Content & Image Studio',
    category: 'AI Content & Image Workspace',
    type: 'AI Writing & Image Generation Web App',
    tagline: 'Research-grade drafts and stunning visuals — in minutes, not days.',
    description:
      'AI Content & Image Studio is a private, browser-first workspace that turns a short brief into structured long-form articles, complete SEO packages, social posts and on-brand AI images. It pairs a React 19 front end with a secure Cloudflare Worker backend, so provider API keys stay server-side while projects, history and the image gallery live privately in the browser.',
    problem:
      'Creators, marketers and small teams juggle separate chat tools, SEO checklists, image generators and editors — and often paste sensitive briefs into services where they cannot control which provider or model handles their content or where their data is stored.',
    solution:
      'One secure workspace handles the full content workflow: an AI writer for 18 content types with streaming and Continue Writing, a one-request SEO package writer, an AI image studio with styles and variations, a Markdown editor with AI actions, plus local projects, history and a gallery. A Cloudflare Worker keeps every provider key server-side, enforces rate limits and CORS, and lets admins switch between Gemini, OpenAI, OpenRouter, Groq, DeepSeek, Stability AI or custom endpoints from the dashboard.',
    audience:
      'Content creators, SEO specialists, marketers, bloggers and small agencies that want long-form writing and image generation in one controlled workspace — including teams that bring their own AI provider keys.',
    features: [
      {
        title: 'AI Content Writer',
        body: '18 content types, 50–10,000 word targets, tone/style/audience/language controls, streaming output and Continue Writing until the target length is reached.',
      },
      {
        title: 'SEO Writer',
        body: 'One request returns SEO title, meta description, URL slug, H1, outline, introduction, full article, FAQs, conclusion, internal-link ideas, image alt texts, a featured-image prompt and a computed on-page checklist.',
      },
      {
        title: 'AI Image Studio',
        body: '12 visual styles, 5 aspect ratios, standard/high quality, 1–4 variations, lighting/composition/palette controls, prompt enhancement, lightbox preview, PNG/JPG downloads and optional auto-save to the gallery.',
      },
      {
        title: 'Content Editor',
        body: 'Markdown toolbar, undo/redo, find & replace, live word count and reading time, draft autosave and AI actions (Rewrite, Expand, Shorten, Fix grammar, Change tone, Rewrite block, Custom instruction, Continue Writing) with replace, insert below or append options.',
      },
      {
        title: 'Projects, History & Gallery',
        body: 'Local project library with search, sort, open, duplicate, export and delete; automatic history of up to 200 articles, SEO packages, images and AI edits; and an image gallery with filters, preview, download and prompt reuse.',
      },
      {
        title: 'Exports & Settings',
        body: 'Export TXT, Markdown, styled HTML, JSON (content + SEO + metadata), PNG and JPG. Settings connect the Worker, unlock provider management with an admin token, test providers before saving, switch models, toggle themes and manage local storage.',
      },
      {
        title: 'Secure Worker backend',
        body: 'Cloudflare Worker routes for text, SEO and image generation with server-side keys, masked admin hints, per-IP rate limits, CORS allow-list, input validation and KV-backed provider settings.',
      },
      {
        title: 'Refined UX',
        body: 'Responsive layout with mobile navigation drawer, dark/light themes, toasts, confirm dialogs, keyboard shortcuts (Ctrl+S, Ctrl+B, Ctrl+I, Ctrl+F, Ctrl+Z, Ctrl+Y) and accessible focus states.',
      },
    ],
    tech: [
      'React 19',
      'Vite 8',
      'TypeScript 5.9',
      'Tailwind CSS 4',
      'React Router 7',
      'lucide-react',
      'Cloudflare Workers',
      'Workers KV',
      'Wrangler 4',
      'Server-Sent Events',
      'IndexedDB',
      'GitHub Actions',
      'GitHub Pages',
    ],
    role: [
      'Designed and built the full-stack application — product UI, content writer, SEO writer, image studio, Markdown editor, projects, history and gallery.',
      'Architected the Cloudflare Worker backend with provider adapters for Gemini, OpenAI, OpenRouter, Groq, DeepSeek, Stability AI and custom endpoints, plus KV settings, rate limiting and CORS.',
      'Implemented the browser-local data layer with IndexedDB storage, draft autosave, JSON backup/restore and multi-format exports.',
      'Built the security model that keeps provider keys server-side, masks key hints for admins and validates every request, plus automated Worker smoke tests and browser E2E coverage.',
    ],
    highlights: [
      'Browser never talks to AI providers directly and never receives provider API keys.',
      'Provider settings can live in Cloudflare KV or Worker secrets, switchable from the admin dashboard without exposing keys.',
      'All projects, history and gallery data stay in the browser via IndexedDB — no account or backend database required.',
      'Streaming text generation over SSE, one-request SEO packages and multi-variation image generation.',
      'Deployed to GitHub Pages with a Cloudflare Worker API and CI covering type-checks, 29 backend checks and 14 browser E2E flows.',
    ],
    liveUrl: 'https://joydatta.github.io/ai-content-image-studio/',
    repoUrl: 'https://github.com/Joydatta/ai-content-image-studio',
    license: 'MIT',
    preview: {
      src: '/projects/ai-content-image-studio.webp',
      alt: 'AI Content & Image Studio landing page with headline, workspace illustration and feature highlights',
      width: 1200,
      height: 750,
    },
    accent: { from: '#6366f1', to: '#22d3ee' },
    facts: [
      { label: 'Content types', value: '18' },
      { label: 'Image styles', value: '12' },
      { label: 'AI providers', value: '6 text · 4 image' },
      { label: 'Data model', value: 'Local-first · Secure worker' },
    ],
  },
];
