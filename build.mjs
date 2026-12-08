// Builds the static site into dist/<name>/ (with CNAME + .nojekyll).
import { cpSync, rmSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const targets = [
  { name: 'invite', domain: 'invite.weyem.in' },
];
rmSync(join(root, 'dist'), { recursive: true, force: true });
for (const t of targets) {
  const out = join(root, 'dist', t.name);
  mkdirSync(out, { recursive: true });
  cpSync(join(root, 'src'), out, { recursive: true });
  const cfgSrc = readFileSync(join(root, 'configs', `${t.name}.config.js`), 'utf8');
  writeFileSync(join(out, 'config.js'), cfgSrc);
  const W = new Function('window', cfgSrc + '; return window.WEDDING;')({});
  const url = `https://${t.domain}/`;
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const ld = {
    '@context': 'https://schema.org', '@type': 'Event', name: W.seo.eventName,
    description: W.seo.description, startDate: W.dateISO, url,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
    image: url + W.seo.ogImage,
    location: { '@type': 'Place', name: W.venue.name, address: W.venue.address.join(', ') },
  };
  const vars = {
    TITLE: esc(W.pageTitle), DESC: esc(W.seo.description), URL: url, OGIMAGE: W.seo.ogImage,
    ROBOTS: W.seo.index ? 'index, follow, max-image-preview:large' : 'noindex, nofollow',
    JSONLD: JSON.stringify(ld).replace(/</g, '\\u003c'),
  };
  let html = readFileSync(join(out, 'index.html'), 'utf8');
  html = html.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k]);
  writeFileSync(join(out, 'index.html'), html);
  writeFileSync(join(out, 'robots.txt'), W.seo.index ? `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
  writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url></urlset>\n`);
  writeFileSync(join(out, 'CNAME'), t.domain + '\n');
  writeFileSync(join(out, '.nojekyll'), '');
  console.log(`built dist/${t.name} -> ${t.domain}`);
}
