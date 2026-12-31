import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import cfg from '../site.config.mjs';
import { pages } from '../src/pages.mjs';
import { doors } from '../src/palette.mjs';
import { estimate } from '../assets/estimate.js';

const file = (p) => 'dist' + (p.endsWith('/') ? p + 'index.html' : p);
const html = Object.fromEntries(pages.map((p) => [p.path, readFileSync(file(p.path), 'utf8')]));
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const decode = (s) => s.replace(/&amp;/g, '&');

test('titles and descriptions are unique and a sensible length', () => {
  const t = Object.values(html).map((h) => decode(all(h, /<title>(.*?)<\/title>/g)[0]));
  const d = Object.values(html).map((h) => decode(all(h, /name="description" content="(.*?)"/g)[0]));
  assert.equal(new Set(t).size, t.length); assert.equal(new Set(d).size, d.length);
  t.forEach((x) => assert.ok(x.length >= 20 && x.length <= 60, `${x.length}: ${x}`));
  d.forEach((x) => assert.ok(x.length >= 100 && x.length <= 160, `${x.length}: ${x}`));
});
for (const [path, h] of Object.entries(html)) test(`page ${path}`, () => {
  assert.equal(all(h, /<(h1)[ >]/g).length, 1, 'one h1');
  assert.equal(all(h, /rel="canonical" href="(.*?)"/g)[0], cfg.url + path);
  const levels = all(h, /<h([1-6])[ >]/g).map(Number);
  levels.reduce((a, b) => { assert.ok(b <= a + 1, `heading jumps h${a} to h${b}`); return b; }, 0);
  all(h, /(<img[^>]*>)/g).forEach((i) => assert.match(i, /alt=".*width="\d+" height="\d+"/));
  const ids = all(h, / id="([^"]*)"/g); assert.equal(new Set(ids).size, ids.length, 'duplicate id: ' + ids.filter((x, i) => ids.indexOf(x) !== i));
  for (const l of all(h, /(?:href|src)="(?![a-z]+:|#)([^"#]+)/g)) {
    if (path !== '/404.html') assert.ok(!l.startsWith('/'), 'not relative: ' + l);
    assert.ok(existsSync(file(new URL(l, 'http://x' + path).pathname)), 'broken link ' + l);
  }
  const graph = JSON.parse(all(h, /ld\+json">(.*?)<\/script>/gs)[0])['@graph'];
  assert.ok(graph.some((x) => x['@type'] === 'HomeAndConstructionBusiness' && x.name && x.address));
  if (!cfg.launched) assert.match(h, /name="robots" content="noindex/);
});
test('sitemap lists every indexable page', () => {
  const locs = all(readFileSync('dist/sitemap.xml', 'utf8'), /<loc>(.*?)<\/loc>/g);
  assert.deepEqual(locs, pages.filter((p) => p.index !== false).map((p) => cfg.url + p.path));
});
test('door colours are readable behind white text', () => {
  for (const { hex, name } of doors) {
    const [r, g, b] = hex.match(/\w\w/g).map((x) => parseInt(x, 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    assert.ok(1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) >= 4.5, name);
  }
});
test('estimates add up, and fit-only leaves out goods', () => {
  const o = { room: 'kitchen', size: 'medium', scope: 'supply', tier: 'mid', type: 'quartz', extras: ['ripout', 'appliances'] };
  const full = estimate(cfg.pricing, o), fit = estimate(cfg.pricing, { ...o, scope: 'fit' });
  for (const x of [full, fit]) assert.deepEqual(x.total, [0, 1].map((i) => x.rows.reduce((n, r) => n + r.range[i], 0)));
  assert.deepEqual(fit.rows.map((r) => r.label), ['Fitting labour', 'Remove the old kitchen']);
  assert.ok(full.total[0] > fit.total[0]);
});
