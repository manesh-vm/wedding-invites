// Builds one self-contained static site per variant into dist/<name>/ (each with CNAME + .nojekyll).
// Shared details live in configs/wedding.config.js; per-site differences in its `variants` block.
import { cpSync, rmSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const cfgSrc = readFileSync(join(root, 'configs', 'wedding.config.js'), 'utf8');
const base = new Function('window', cfgSrc + '; return window.WEDDING;')({});
const merge = (a, b) => {
  if (b === undefined) return a;
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    const o = { ...a }; for (const k of Object.keys(b)) o[k] = merge(a[k], b[k]); return o;
  }
  return b;
};
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

rmSync(join(root, 'dist'), { recursive: true, force: true });
for (const [name, v] of Object.entries(base.variants)) {
  const { domain, events: wanted, ...over } = v;
  const { variants, ...shared } = base;
  const W = merge(shared, over);
  W.variant = name;
  W.events = wanted.map((n) => base.events.find((e) => e.name === n));
  const labels = new Set(W.events.map((e) => e.venue));
  W.venues = base.venues.filter((x) => labels.has(x.label));

  const out = join(root, 'dist', name);
  mkdirSync(out, { recursive: true });
  cpSync(join(root, 'src'), out, { recursive: true });
  writeFileSync(join(out, 'config.js'), 'window.WEDDING = ' + JSON.stringify(W, null, 2) + ';\n');

  const url = `https://${domain}/`;
  const vars = {
    TITLE: esc(W.pageTitle), DESC: esc(W.seo.description), URL: url, OGIMAGE: W.seo.ogImage,
    ROBOTS: W.seo.index ? 'index, follow, max-image-preview:large' : 'noindex, nofollow',
  };
  const html = readFileSync(join(out, 'index.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k]);
  writeFileSync(join(out, 'index.html'), html);

  // Personal pages: keep out of search engines. Link-preview bots stay allowed so WhatsApp/Facebook cards work.
  const robots = W.seo.index
    ? `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`
    : ['facebookexternalhit', 'WhatsApp', 'Twitterbot', 'Facebot', 'LinkedInBot', 'TelegramBot', 'Slackbot']
        .map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n') + '\nUser-agent: *\nDisallow: /\n';
  writeFileSync(join(out, 'robots.txt'), robots);
  if (W.seo.index) writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`);
  writeFileSync(join(out, 'CNAME'), domain + '\n');
  writeFileSync(join(out, '.nojekyll'), '');
  console.log(`built dist/${name} -> ${domain}  (${W.events.map((e) => e.name).join(' + ')})`);
}
