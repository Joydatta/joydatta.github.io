/**
 * Verified Fiverr reviews — copied verbatim from the client's Fiverr profile.
 * Do not edit the quote text; only add new entries from real reviews.
 */
import type { CountryCode } from './countries';

export interface Testimonial {
  name: string;
  country: string;
  countryCode: CountryCode;
  when: string;
  quote: string;
  orderValue?: string;
  delivery?: string;
  ongoing?: boolean;
  hasFiles?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Riddhi Gaydhane',
    country: 'India',
    countryCode: 'IN',
    when: '2 months ago',
    quote:
      'Good experience with joy, would definitely work with him next time as well. Great job!',
    orderValue: 'US$50–US$100',
    delivery: '2 days',
  },
  {
    name: 'Martin H',
    country: 'Pakistan',
    countryCode: 'PK',
    when: '5 months ago',
    quote: 'Great developer!',
    orderValue: 'US$50',
    delivery: '1 day',
    hasFiles: true,
  },
  {
    name: 'andreasbind',
    country: 'Germany',
    countryCode: 'DE',
    when: '11 months ago',
    quote: 'Great work and fast delivery',
    orderValue: 'US$50',
    delivery: '1 day',
  },
  {
    name: 'Dimitris Z',
    country: 'Germany',
    countryCode: 'DE',
    when: '1 year ago',
    quote: 'Thank you very much once again for your excellent work and prompt delivery!',
    orderValue: 'US$50',
    delivery: '1 day',
    ongoing: true,
  },
  {
    name: 'apa420',
    country: 'Cameroon',
    countryCode: 'CM',
    when: '1 year ago',
    quote:
      'Very fast work and does great work you can depend on him for your home work I will definitely return',
    orderValue: 'US$50',
    delivery: '1 day',
  },
  {
    name: 'Koustav B',
    country: 'India',
    countryCode: 'IN',
    when: '1 year ago',
    quote: 'Great work again, thank you. Love to work with you again',
    orderValue: 'US$50',
    delivery: '2 days',
    ongoing: true,
  },
];