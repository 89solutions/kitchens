import cfg from '../site.config.mjs';
import { doors } from './palette.mjs';

export const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const abs = (p) => cfg.url + p;
const bizId = abs('/#business');

export const nav = [
  ['/kitchens/', 'Kitchens'], ['/bathrooms/', 'Bathrooms'], ['/colour-studio/', 'Colour studio'],
  ['/cost-calculator/', 'Costs'], ['/how-it-works/', 'How it works'], ['/guides/', 'Guides'],
];

export const business = () => {
  const a = cfg.address;
  return {
    '@type': 'HomeAndConstructionBusiness', '@id': bizId, name: cfg.name, url: abs('/'),
    image: abs('/assets/og.png'), logo: abs('/assets/icon-512.png'), telephone: cfg.phoneIntl, email: cfg.email,
    address: {
      '@type': 'PostalAddress', ...(a.street && { streetAddress: a.street }), addressLocality: a.town,
      addressRegion: a.county, ...(a.postcode && { postalCode: a.postcode }), addressCountry: 'GB',
    },
    ...(cfg.geo && { geo: { '@type': 'GeoCoordinates', latitude: cfg.geo.lat, longitude: cfg.geo.lng } }),
    openingHoursSpecification: cfg.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    areaServed: cfg.areas.map((name) => ({ '@type': 'City', name })),
    ...(cfg.social.length && { sameAs: cfg.social }),
  };
};
export const provider = { '@id': bizId };

export const vial = (cls = '') => `<span class="vial ${cls}" aria-hidden="true"><i></i></span>`;
export const cta = (h, p) => `<section class="band cta"><div class="wrap"><div><h2>${h}</h2><p>${p}</p></div><p class="acts"><a class="btn inv" href="/contact/">Request a quote</a><a class="tel" href="tel:${cfg.phoneIntl}">Call ${e(cfg.phone)}</a></p></div></section>`;

export function layout(page) {
  const { path, title, desc, body, crumbs = [], schema = [], index = true, type = 'website', preload = '', data } = page;
  const trail = [['/', 'Home'], ...crumbs];
  const graph = [business(), { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: cfg.name, inLanguage: 'en-GB', publisher: provider }, ...schema];
  if (crumbs.length) graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([p, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(p) })) });
  const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
  const robots = cfg.launched && index ? 'index, follow, max-image-preview:large' : 'noindex, follow';
  const inNav = (p) => path.startsWith(p) || (p === '/kitchens/' && path === '/kitchen-fitting/') || (p === '/bathrooms/' && path === '/wet-rooms/');

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>${e(title)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${e(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${abs(path)}">
<meta name="theme-color" content="${doors[0].hex}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${e(cfg.name)}">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:image" content="${abs('/assets/og.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Illustration of a fitted kitchen with the words ${e(cfg.name)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
${preload}<script>document.documentElement.classList.add('js');try{var p=JSON.parse(localStorage.getItem('paint'));if(p&&/^#[0-9a-f]{6}$/.test(p.door)&&/^#[0-9a-f]{6}$/.test(p.wall)){var s=document.documentElement.style;s.setProperty('--brand',p.door);s.setProperty('--field',p.wall)}}catch(e){}</script>
<script type="module" src="/assets/app.js"></script>
<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${cfg.launched ? '' : '<aside class="sample" aria-label="Draft notice">Draft site. The phone number, email, opening hours, areas and guide prices are samples.</aside>'}
<header class="top"><div class="wrap">
<a class="logo" href="/"><b>${e(cfg.shortName)}</b><span>Bathrooms <br>and Kitchens</span></a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav.map(([p, n]) => `<a href="${p}"${inNav(p) ? ' aria-current="page"' : ''}>${n}</a>`).join('')}<a class="btn" href="/contact/">Request a quote</a></nav>
</div></header>
<main id="main">
${crumbs.length ? `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${trail.map(([p, n], i) => `<li>${i < trail.length - 1 ? `<a href="${p}">${n}</a>` : `<span aria-current="page">${n}</span>`}</li>`).join('')}</ol></nav>` : ''}
${body}
</main>
<footer class="foot"><div class="wrap">
<div><p class="logo"><b>${e(cfg.shortName)}</b><span>Bathrooms <br>and Kitchens</span></p>
<address>${[cfg.address.street, cfg.address.town, cfg.address.county, cfg.address.postcode].filter(Boolean).map(e).join(', ')}<br><a href="tel:${cfg.phoneIntl}">${e(cfg.phone)}</a><br><a href="mailto:${e(cfg.email)}">${e(cfg.email)}</a></address></div>
<div><h2>Services</h2><ul><li><a href="/kitchens/">New kitchens</a></li><li><a href="/kitchen-fitting/">Kitchen fitting only</a></li><li><a href="/bathrooms/">New bathrooms</a></li><li><a href="/wet-rooms/">Wet rooms and showers</a></li></ul></div>
<div><h2>Plan</h2><ul><li><a href="/colour-studio/">Colour studio</a></li><li><a href="/cost-calculator/">Cost calculator</a></li><li><a href="/how-it-works/">How it works</a></li><li><a href="/guides/">Guides</a></li></ul></div>
<div><h2>Company</h2><ul><li><a href="/areas/">Areas we cover</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy</a></li></ul></div>
<div><h2>Open</h2><ul>${cfg.hours.map((h) => `<li>${h.label}<br>${h.opens} to ${h.closes}</li>`).join('')}</ul></div>
</div><p class="wrap small">© ${new Date().getFullYear()} ${e(cfg.name)}</p></footer>
${data ? `<script type="application/json" id="data">${json(data)}</script>` : ''}
</body>
</html>`;
}
