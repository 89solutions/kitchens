import { cpSync, mkdirSync, rmSync, writeFileSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname, posix } from 'node:path';
import cfg from './site.config.mjs';
import { pages, artFiles, updated, layout } from './src/pages.mjs';
import { kitchen, bathroom, artCss, standalone } from './src/art.mjs';
import { vars } from './src/palette.mjs';

const preview = process.argv.includes('--preview'); // links name index.html, so it opens without a server
const out = preview ? 'preview' : 'dist';

// Never let invented details reach Google.
const left = [
  [/example\.com/.test(cfg.url), 'url'], [/example\.com/.test(cfg.email), 'email'], [/01632/.test(cfg.phone), 'phone'],
  [!cfg.address.street || !cfg.address.postcode, 'address'], [cfg.pricesAreSample, 'pricing (then set pricesAreSample: false)'],
  [!cfg.formEndpoint, 'formEndpoint'],
].filter(([bad]) => bad).map(([, n]) => n);
if (cfg.launched && left.length) { console.error('Cannot launch. Still to set in site.config.mjs: ' + left.join(', ')); process.exit(1); }

rmSync(out, { recursive: true, force: true });
const put = (p, s) => { const f = join(out, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
cpSync('assets', join(out, 'assets'), { recursive: true });
put('assets/style.css', readFileSync('assets/style.css', 'utf8') + artCss);

for (const [name, kind, colours, vb] of artFiles) {
  const svg = kind === 'k' ? kitchen('a', name, { vb }) : bathroom('a', name, { vb, bathing: kind });
  put(`assets/art/${name}.svg`, standalone(svg, vars(colours), 900, 600));
}

// Every link is relative, so the site works at a domain root, a subdomain or a subfolder.
const relative = (html, path) => {
  const from = path.endsWith('/') ? path : posix.dirname(path) + '/';
  return html.replace(/(href|src)="(\/[^"]*)"/g, (_, a, to) => {
    const [p, hash = ''] = to.split('#');
    const dir = p.endsWith('/');
    let rel = posix.relative(from, dir && preview ? p + 'index.html' : p);
    if (dir && !preview) rel = rel ? rel + '/' : './';
    return `${a}="${rel}${hash && '#' + hash}"`;
  });
};
for (const p of pages) {
  let html = layout(p);
  if (preview && p.path === '/') html = html.replace('</title>', '</title>\n<meta name="claude:search" content="Draft website for a kitchen and bathroom fitting company in Morpeth. Visitors repaint an illustrated kitchen, try colours, estimate costs, follow a refit day by day and request a quote. Bright flat illustration, oxblood and butter yellow.">');
  put(p.path.endsWith('/') ? p.path + 'index.html' : p.path,
    // The server can show 404.html at any depth, where relative links would miss.
    p.path === '/404.html' && !preview ? html : relative(html, p.path));
}

const listed = pages.filter((p) => p.index !== false);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `<url><loc>${cfg.url}${p.path}</loc><lastmod>${updated}</lastmod></url>`).join('\n')}\n</urlset>\n`);
put('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${cfg.url}/sitemap.xml\n`);
put('site.webmanifest', JSON.stringify({ name: cfg.name, short_name: cfg.shortName, start_url: './', display: 'browser', background_color: '#ffffff', theme_color: '#6a1b2b', icons: [{ src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png' }] }));

const size = (d) => readdirSync(d, { withFileTypes: true }).reduce((n, f) => n + (f.isDirectory() ? size(join(d, f.name)) : statSync(join(d, f.name)).size), 0);
console.log(`Built ${pages.length} pages into ${out}/ (${Math.round(size(out) / 1024)} KB)`);
if (left.length) console.log('Before launch, set in site.config.mjs: ' + left.join(', '));
