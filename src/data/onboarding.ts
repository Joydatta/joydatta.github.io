/**
 * Client onboarding checklist copy. Generic, factual preparation items only.
 * Checkbox state is intentionally not persisted anywhere.
 */
export interface ChecklistItem {
  id: string;
  label: string;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  icon: string;
  items: ChecklistItem[];
}

export const onboardingCopy = {
  eyebrow: 'Onboarding',
  title: 'Project onboarding checklist',
  titleLead: 'Project onboarding',
  titleAccent: 'checklist',
  intro: 'What I need from you to start quickly.',
  introBody:
    'Gather what you can from the list below. You do not need everything at once — anything missing can be collected as we go.',
  checklistHeading: 'What to prepare',
  securityTitle: 'Security note',
  securityNote:
    'Share passwords only through a secure method, never in public messages. For Fiverr orders, use the order chat.',
  printLabel: 'Print / Save as PDF',
  copyLabel: 'Copy checklist as text',
  copiedLabel: 'Copied!',
  copyAnnounce: 'Checklist copied to clipboard.',
  copyFallback:
    'Copy is not available in this browser — please select the checklist text and copy it manually.',
  shareTitle: 'Send me your answers on WhatsApp or Email',
  shareBody:
    'Tick the items you have ready, then send the list across. I will reply with the next steps.',
  whatsApp: 'Send on WhatsApp',
  emailLabel: 'Send by Email',
  backLabel: 'Back to homepage',
  emailSubject: 'Project onboarding checklist',
  emptyMessage:
    "Hi Joy, I'd like to start a project. I'm going through your onboarding checklist and will share my answers shortly.",
  messageGreeting: "Hi Joy, I'm ready to start my project. Here is my onboarding checklist:",
};

export const checklistGroups: ChecklistGroup[] = [
  {
    id: 'business',
    title: 'Business basics',
    icon: 'building-2',
    items: [
      { id: 'business-name', label: 'Business name' },
      { id: 'business-description', label: 'Short description of what you do' },
      { id: 'target-audience', label: 'Target audience' },
      { id: 'competitors', label: 'Competitors or sites you like' },
    ],
  },
  {
    id: 'brand',
    title: 'Brand assets',
    icon: 'palette',
    items: [
      { id: 'logo', label: 'Logo' },
      { id: 'brand-colors', label: 'Brand colors' },
      { id: 'fonts', label: 'Fonts' },
      { id: 'photos-videos', label: 'Photos and videos' },
    ],
  },
  {
    id: 'content',
    title: 'Content',
    icon: 'file-text',
    items: [
      { id: 'page-list', label: 'Page list' },
      { id: 'page-text', label: 'Text for each page' },
      { id: 'services-products', label: 'Services or products list' },
      { id: 'contact-details', label: 'Contact details' },
    ],
  },
  {
    id: 'access',
    title: 'Technical access',
    icon: 'key-round',
    items: [
      { id: 'domain-access', label: 'Domain registrar access' },
      { id: 'hosting-access', label: 'Hosting access' },
      { id: 'wordpress-login', label: 'Existing WordPress admin login (if any)' },
      {
        id: 'analytics-access',
        label: 'Google Analytics and Search Console access (if any)',
      },
    ],
  },
  {
    id: 'goals',
    title: 'Goals',
    icon: 'target',
    items: [
      { id: 'main-goal', label: 'Main goal of the site' },
      { id: 'desired-actions', label: 'Desired actions from visitors' },
      { id: 'deadline', label: 'Deadline' },
    ],
  },
];
