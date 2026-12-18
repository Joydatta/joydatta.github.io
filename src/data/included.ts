/**
 * "What every project includes" — only facts already stated in the Basic
 * package and services data. Do not add new claims here.
 */
export interface IncludedItem {
  label: string;
  icon: string;
}

export const includedItems: IncludedItem[] = [
  { label: 'Responsive on mobile, tablet and desktop', icon: 'smartphone' },
  { label: 'Built with Elementor Pro', icon: 'layout-template' },
  { label: 'Basic on-page SEO', icon: 'search' },
  { label: 'Contact form setup', icon: 'mail' },
  { label: 'Post-delivery support', icon: 'shield-check' },
];
