import type { APIRoute } from 'astro';
import { ROUTES, SITE_URL, pathFor, type Lang, type RouteKey } from '../config';

const keys = Object.keys(ROUTES) as RouteKey[];
const langs: Lang[] = ['ms', 'en'];
const hreflang: Record<Lang, string> = { ms: 'ms-MY', en: 'en-MY' };
const lastmod = new Date().toISOString().split('T')[0];

const abs = (path: string) => new URL(path, SITE_URL).toString();

export const GET: APIRoute = () => {
  const urls = keys
    .flatMap((key) =>
      langs.map((lang) => {
        const loc = abs(pathFor(lang, key));
        const alternates = [
          ...langs.map(
            (l) =>
              `    <xhtml:link rel="alternate" hreflang="${hreflang[l]}" href="${abs(pathFor(l, key))}"/>`
          ),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pathFor('ms', key))}"/>`,
        ].join('\n');

        return [
          '  <url>',
          `    <loc>${loc}</loc>`,
          `    <lastmod>${lastmod}</lastmod>`,
          `    <changefreq>${key === 'home' ? 'weekly' : 'monthly'}</changefreq>`,
          `    <priority>${key === 'home' ? '1.0' : key === 'privacy' ? '0.3' : '0.8'}</priority>`,
          alternates,
          '  </url>',
        ].join('\n');
      })
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
