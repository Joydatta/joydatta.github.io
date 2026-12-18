/**
 * Project Brief Builder copy and options.
 * The wizard builds a short plain-text brief and offers to send it via
 * WhatsApp, email, or clipboard. No prices are calculated and nothing is sent
 * automatically.
 */
export interface BriefOption {
  value: string;
  label: string;
}

export interface BriefStep {
  id: string;
  question: string;
  options: BriefOption[];
}

export const briefSteps: BriefStep[] = [
  {
    id: 'need',
    question: 'What do you need?',
    options: [
      { value: 'New WordPress site', label: 'New WordPress site' },
      { value: 'Redesign', label: 'Redesign' },
      { value: 'Online store', label: 'Online store' },
      { value: 'SEO', label: 'SEO' },
      { value: 'AI automation', label: 'AI automation' },
      { value: 'Maintenance / fixes', label: 'Maintenance / fixes' },
      { value: 'Not sure', label: 'Not sure yet' },
    ],
  },
  {
    id: 'size',
    question: 'How big is the project?',
    options: [
      { value: '1–5 pages', label: '1–5 pages' },
      { value: '6–10 pages', label: '6–10 pages' },
      { value: '10+ pages', label: '10+ pages' },
      { value: 'Online store', label: 'Online store' },
      { value: 'Not sure', label: 'Not sure' },
    ],
  },
  {
    id: 'timeline',
    question: 'When do you need it?',
    options: [
      { value: 'ASAP', label: 'ASAP' },
      { value: 'Within 2 weeks', label: 'Within 2 weeks' },
      { value: 'Within a month', label: 'Within a month' },
      { value: 'Flexible', label: 'Flexible' },
    ],
  },
  {
    id: 'budget',
    question: 'What is your budget?',
    options: [
      { value: 'Under $100', label: 'Under $100' },
      { value: '$100–$300', label: '$100–$300' },
      { value: '$300–$1000', label: '$300–$1000' },
      { value: '$1000+', label: '$1000+' },
      { value: 'Not sure', label: 'Not sure' },
    ],
  },
];

export const briefCopy = {
  eyebrow: 'Project brief',
  title: 'Start your project in 60 seconds',
  body: 'Answer four quick questions and the summary is ready to send on WhatsApp or by email. You can also copy it into the contact form below.',
  stepWord: 'Step',
  ofWord: 'of',
  summaryTitle: 'Your brief is ready',
  summaryEmpty: 'Not answered',
  nextLabel: 'Next',
  backLabel: 'Back',
  finishLabel: 'Review brief',
  optionalTitle: 'Optional details',
  nameLabel: 'Your name',
  namePlaceholder: 'Jane Cooper',
  emailLabel: 'Email',
  emailPlaceholder: 'jane@company.com',
  noteLabel: 'Anything else?',
  notePlaceholder: 'A short note about your project, examples you like, or questions.',
  sendWhatsApp: 'Send via WhatsApp',
  sendEmail: 'Send via Email',
  copyBrief: 'Copy brief',
  copiedMessage: 'Brief copied to clipboard.',
  copyFallback: 'Copy is not available in this browser — please select and copy the summary manually.',
  choosePrompt: 'Please choose an option to continue.',
  labels: {
    need: 'What I need',
    size: 'Project size',
    timeline: 'Timeline',
    budget: 'Budget',
    name: 'Name',
    email: 'Email',
    note: 'Note',
  },
  introLine: 'New project brief',
};
