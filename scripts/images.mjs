// Renders the social image and PNG icons. Run after a rebrand:
//   npm run build && node scripts/images.mjs   (needs Playwright)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import cfg from '../site.config.mjs';
import { kitchen, artCss } from '../src/art.mjs';
import { vars } from '../src/palette.mjs';
let pw; try { pw = await import('playwright'); } catch { pw = createRequire('/')('playwright'); }
const b = await (pw.chromium || pw.default.chromium).launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
const font = readFileSync('assets/fonts/gabarito.woff2').toString('base64');
await p.setContent(`<style>${artCss}@font-face{font-family:G;src:url(data:font/woff2;base64,${font});font-weight:400 900}body{margin:0;background:#f7d774;overflow:hidden;${vars()}}h1{font:600 62px/1 G;color:#26171a;margin:38px 0 0;text-align:center}p{font:500 30px G;text-align:center;margin:10px 0 0;color:#26171a}svg{position:absolute;bottom:0;left:130px;width:940px;height:480px;overflow:visible;z-index:-1}</style><h1>${cfg.name}</h1><p>Designed, supplied and fitted in ${cfg.town}, ${cfg.county}</p>${kitchen('o', '', { attrs: 'preserveAspectRatio="xMidYMax meet"' })}`);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'assets/og.png' });
for (const s of [180, 512]) {
  await p.setViewportSize({ width: s, height: s });
  await p.setContent(`<style>body{margin:0;background:#6a1b2b}svg{display:block;width:${s}px;height:${s}px}</style>${readFileSync('assets/icon.svg', 'utf8')}`);
  await p.screenshot({ path: `assets/icon-${s}.png` });
}
await b.close();
