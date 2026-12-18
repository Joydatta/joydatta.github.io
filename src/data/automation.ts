/**
 * Illustrative AI automation workflow shown under the Services grid.
 * This is an example flow only — not a client project, and it includes no
 * numbers, results or promises.
 */
export interface WorkflowStep {
  id: string;
  title: string;
  caption: string;
  icon: string;
}

export const automationFlow = {
  eyebrow: 'AI automation',
  heading: 'From website enquiry to',
  headingAccent: 'follow-up',
  label: 'Example workflow (illustrative). Built with tools like n8n, Make or Zapier.',
  cta: "Want something like this for your business? Let's talk.",
  steps: [
    {
      id: 'form',
      title: 'Website form',
      caption: 'A visitor sends an enquiry through your website form.',
      icon: 'mail',
    },
    {
      id: 'qualify',
      title: 'AI qualifies the lead',
      caption: 'The AI reads the message and checks whether the enquiry fits what you offer.',
      icon: 'sparkles',
    },
    {
      id: 'save',
      title: 'Added to CRM / Sheet',
      caption: 'The lead details are saved to your CRM or a spreadsheet.',
      icon: 'database',
    },
    {
      id: 'follow-up',
      title: 'Instant follow-up email',
      caption: 'A reply goes out right away with the next step for the visitor.',
      icon: 'mail-check',
    },
    {
      id: 'notify',
      title: 'You get notified',
      caption: 'You receive a short alert so you can take it from there.',
      icon: 'bell',
    },
  ] satisfies WorkflowStep[],
};
