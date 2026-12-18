/**
 * Client countries shown in the Hero trust line, "Clients worldwide" strip,
 * Contact details, FAQ and Schema areaServed.
 *
 * Sources:
 *   - Fiverr reviews (src/data/testimonials.ts): India, Pakistan, Germany, Cameroon
 *   - Live project sites (src/data/projects.ts):
 *       BIATS Institute of Technology  → India (Palakkad, Kerala)
 *       Bose Design Services           → India (Mumbai)
 *       Trigona Digital                → India
 *       Jedox Couriers                 → United Kingdom (Scotland)
 *       Jedox Fleet Services           → United Kingdom (Scotland)
 *       CR Training Solutions          → United Kingdom (Edinburgh)
 *       Profi-Dusch                    → Germany
 *       Wonderwood Montessori          → Australia
 *   Skipped: Signorella (no country stated on the live site).
 */
export type CountryCode = 'IN' | 'PK' | 'DE' | 'CM' | 'GB' | 'AU';

export interface ClientCountry {
  name: string;
  code: CountryCode;
}

export const clientCountries: ClientCountry[] = [
  { name: 'India', code: 'IN' },
  { name: 'Pakistan', code: 'PK' },
  { name: 'Germany', code: 'DE' },
  { name: 'Cameroon', code: 'CM' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Australia', code: 'AU' },
];

export const clientCountryList =
  clientCountries.length > 1
    ? `${clientCountries
        .slice(0, -1)
        .map((country) => country.name)
        .join(', ')} & ${clientCountries[clientCountries.length - 1].name}`
    : clientCountries.map((country) => country.name).join('');
