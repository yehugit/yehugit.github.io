import { papers } from '../data/papers.js';
import { site } from '../data/site.js';
export function GET() {
  const paths = ['/', '/research/', '/teaching/', '/books/', '/conjoint/', '/games/', '/games/sight-unseen/', '/games/can-you-tell/', '/about/', ...papers.map((p) => `/research/${p.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
