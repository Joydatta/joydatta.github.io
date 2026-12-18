import type { APIRoute } from 'astro';
import { siteUrl, withBase } from '../config';

/**
 * robots.txt is generated at build time so the Sitemap URL always matches
 * the `site` + `base` values in src/config.ts.
 */
export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

Sitemap: ${siteUrl}${withBase('/sitemap-index.xml')}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};