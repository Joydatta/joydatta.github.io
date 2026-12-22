/**
 * Site-wide content: navigation, trust signals, stats, skills, process, FAQ.
 * Edit copy here — no component changes needed.
 */

import {
  email,
  githubUrl,
  facebookUrl,
  xUrl,
  instagramUrl,
  linkedinUrl,
  fiverrProfileUrl,
  whatsappUrl,
} from '../config';
import { clientCountryList } from './countries';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Brief', href: '#brief' },
  { label: 'Contact', href: '#contact' },
];

export const trustBadges = [
  { label: 'Level 2 Seller', detail: 'on Fiverr' },
  { label: '5.0 rating', detail: '90 reviews' },
  { label: '100+ projects', detail: 'delivered' },
  { label: '5+ years', detail: 'freelancing' },
];

export const stats = [
  { value: 100, suffix: '+', label: 'Projects delivered', note: 'for clients worldwide' },
  { value: 5.0, suffix: '', decimals: 1, label: 'Fiverr rating', note: 'across 90 reviews' },
  { value: 90, suffix: '', label: 'Verified reviews', note: 'on Fiverr' },
  { value: 5, suffix: '+', label: 'Years experience', note: 'remote & long-term' },
  { value: 1, suffix: 'h', label: 'Avg. response time', note: 'during working hours' },
];

export const whyChooseMe = [
  {
    title: 'Quick replies, on-time delivery',
    body: 'You get clear updates and a realistic timeline before work starts — and the site lands on schedule.',
  },
  {
    title: 'Reviewed with you until it fits',
    body: 'Every project is reviewed with you until the result matches the brief, not just the template.',
  },
  {
    title: 'Support after delivery',
    body: 'I stay reachable after handover for questions, small fixes and the next round of improvements.',
  },
];

export const languages = ['English', 'Hindi', 'Bengali'];

export const availabilityNote = 'Available for new projects.';

/** Skills grouped for the tech-stack section. */
export const skillGroups = [
  {
    title: 'WordPress & builders',
    icon: 'layout-template',
    items: ['WordPress', 'Elementor Pro', 'WooCommerce', 'Theme customisation', 'Plugin setup', 'Migrations'],
  },
  {
    title: 'Front-end',
    icon: 'code',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Responsive design', 'PHP basics'],
  },
  {
    title: 'SEO & analytics',
    icon: 'search',
    items: ['On-page SEO', 'Technical SEO', 'Core Web Vitals', 'Schema markup', 'Search Console', 'GA4', 'Yoast / Rank Math', 'Semrush & Ahrefs basics'],
  },
  {
    title: 'AI & automation',
    icon: 'workflow',
    items: ['OpenAI / ChatGPT', 'n8n', 'Make', 'Zapier', 'AI chatbots', 'Lead-capture flows', 'Email & CRM automation'],
  },
  {
    title: 'Design & delivery',
    icon: 'palette',
    items: ['Figma basics', 'UI layout & hierarchy', 'Image optimisation', 'Cross-browser QA', 'Accessibility basics'],
  },
];

export const processSteps = [
  {
    title: 'Discuss',
    body: 'We clarify your goals, audience and must-have pages, then agree on scope and timeline.',
    icon: 'message-circle',
  },
  {
    title: 'Plan',
    body: 'I map the page structure, content needs and any SEO or automation requirements up front.',
    icon: 'file-text',
  },
  {
    title: 'Design',
    body: 'You see the layout direction early — hierarchy, spacing and brand alignment come first.',
    icon: 'pen-tool',
  },
  {
    title: 'Build',
    body: 'The site is built in Elementor Pro with clean structure, responsive breakpoints and fast assets.',
    icon: 'code',
  },
  {
    title: 'Deliver',
    body: 'Testing across devices, SEO basics, analytics setup and a walkthrough before handover.',
    icon: 'rocket',
  },
  {
    title: 'Support',
    body: 'Post-delivery help for fixes and questions, plus ongoing maintenance if you need it.',
    icon: 'shield-check',
  },
];

export interface Faq {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

export const faqs: Faq[] = [
  {
    q: 'How long does a WordPress project take?',
    a: 'The Basic package is delivered in 2 days. Larger projects are scoped individually and I give you a clear timeline before we start.',
  },
  {
    q: 'How many revisions are included?',
    a: 'The Starter package includes 2 revisions. Larger projects include additional rounds depending on scope. My goal is that you are happy with the result — revisions within the agreed scope are always discussed openly before we begin.',
  },
  {
    q: 'Can I pay through Fiverr?',
    a: 'Yes. Ordering through Fiverr gives you the marketplace\'s buyer protection and a clear paper trail. For hourly work I can send an hourly offer through Fiverr with weekly payments, which suits long-term projects.',
  },
  {
    q: 'Do you provide support after delivery?',
    a: 'Yes. I stay available after handover for questions and small fixes, and I offer ongoing maintenance for sites that need regular updates. You are never left with a website and no one to ask.',
  },
  {
    q: 'Is SEO included in the build?',
    a: 'The Basic package includes basic on-page SEO. Advanced technical SEO, Core Web Vitals work, schema, and Google Search Console/Analytics setup are available as an add-on or in a custom quote. No one can honestly guarantee rankings.',
  },
  {
    q: 'Can you help with hosting and a domain name?',
    a: 'Absolutely. I can recommend a suitable host for your traffic and budget, help you register or transfer a domain, and set up SSL, email and DNS. Hosting and domain fees are paid directly to the provider.',
  },
  {
    q: 'What does AI automation cover?',
    a: 'It is a growing part of my work: AI chat assistants trained on your content, lead-capture and follow-up flows, and workflow automation with n8n, Make or Zapier connected to email and CRM tools. Every automation is scoped around a real task your business repeats — and I will always tell you honestly when a simpler solution is better.',
  },
  {
    q: 'How do we communicate across time zones?',
    a: `I work from Bangladesh (GMT+6) and collaborate with clients in ${clientCountryList}. Async messages usually get a reply within about an hour during my working day, and I am happy to schedule calls at a time that suits you.`,
  },
  {
    q: 'What do you need from me to start?',
    a: 'A short checklist of business basics, brand assets, content, access details and goals is usually enough to get going. You do not need everything at once — anything missing can be collected as we go.',
    link: { label: 'Open the onboarding checklist', href: '/onboarding' },
  },
];

export const socials = [
  { label: 'Fiverr', href: fiverrProfileUrl, icon: 'star', external: true },
  { label: 'WhatsApp', href: whatsappUrl, icon: 'message-circle', external: true },
  { label: 'Email', href: `mailto:${email}`, icon: 'mail', external: false },
  /* Social profiles: hidden when href is empty or a placeholder. */
  {
    label: 'GitHub',
    href: githubUrl,
    icon: 'github',
    external: true,
    conditional: true,
  },
  {
    label: 'Facebook',
    href: facebookUrl,
    icon: 'facebook',
    external: true,
    conditional: true,
  },
  {
    label: 'X',
    href: xUrl,
    icon: 'x',
    external: true,
    conditional: true,
  },
  {
    label: 'Instagram',
    href: instagramUrl,
    icon: 'instagram',
    external: true,
    conditional: true,
  },
  {
    label: 'LinkedIn',
    href: linkedinUrl,
    icon: 'linkedin',
    external: true,
    conditional: true,
  },
];