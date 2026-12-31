// Illustrated rooms. Colours come from CSS variables, so the same drawing serves
// the hero, the colour studio, the before/after slider and the static images.
export const artCss = `
.a-door{fill:var(--door)}.a-doorD{fill:color-mix(in srgb,var(--door),#000 26%)}.a-doorL{fill:color-mix(in srgb,var(--door),#fff 13%)}
.a-wall{fill:var(--wall)}.a-wallD{fill:color-mix(in srgb,var(--wall),#7a4a30 16%)}
.a-top{fill:var(--top)}.a-topD{fill:color-mix(in srgb,var(--top),#000 20%)}
.a-tile{fill:var(--tile)}.a-floor{fill:var(--floor)}.a-floorD{fill:color-mix(in srgb,var(--floor),#000 20%)}
.a-floorS{stroke:color-mix(in srgb,var(--floor),#000 16%);stroke-width:3;fill:none}
.a-metal{fill:var(--metal)}.a-metalD{fill:color-mix(in srgb,var(--metal),#000 28%)}.a-metalS{stroke:var(--metal);fill:none;stroke-linecap:round}
.a-grout{stroke:color-mix(in srgb,var(--tile),#4a4038 24%);stroke-width:2;fill:none}`;

const r = (x, y, w, h, c, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} ${c[0] === '#' ? `fill="${c}"` : `class="${c}"`}/>`;
const shade = (x, y, w, h, o = 0.14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c0d08" opacity="${o}"/>`;

// A cabinet front: light top edge, shaker frame, handle.
const front = (x, y, w, h, side = 'r') => {
  const drawer = h < 75, m = drawer ? 12 : 17;
  const hx = side === 'r' ? x + w - 12 : x + 7;
  const handle = drawer ? r(x + w / 2 - 20, y + h / 2 - 3, 40, 6, 'a-metal', 3) : r(hx, side === 'l' || side === 'r' ? (y > 300 ? y + 18 : y + h - 60) : y, 5, 42, 'a-metal', 2.5);
  return `<g>${r(x + 2, y + 2, w - 4, h - 4, 'a-door', 2)}<g class="a-shaker">${r(x + m, y + m, w - 2 * m, h - 2 * m, 'a-doorD')}${r(x + m + 4, y + m + 5, w - 2 * m - 4, h - 2 * m - 5, 'a-door')}</g>${r(x + 2, y + 2, w - 4, 3, 'a-doorL')}${handle}</g>`;
};
const tiles = (id, w, h, brick = true) => `<pattern id="${id}" width="${w}" height="${brick ? h * 2 : h}" patternUnits="userSpaceOnUse">${r(0, 0, w, h * 2, 'a-tile')}<path class="a-grout" d="M0 ${h}H${w}M0 0H${w}M0 0V${h}${brick ? `M${w / 2} ${h}V${h * 2}M0 ${h * 2}H${w}` : ''}"/></pattern>`;
const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-8-40-40-46-48-70C-20-70-2-50 0-10C-2-60-14-84 2-112C18-84 8-50 4-10C12-50 30-66 54-66C46-40 14-36 6 0Z" fill="#3c7a4c"/><path d="M2-10C8-50 18-84 2-112C10-76 0-50 2-10ZM6 0C14-36 46-40 54-66C40-48 14-40 4-10Z" fill="#2c5f3a"/><path d="M-24-4H30L24 40H-18Z" fill="#f3efe6"/><path d="M8-4H30L24 40H8Z" fill="#d9d2c4"/></g>`;
const floor = (y) => {
  let l = '';
  for (let i = -14; i <= 14; i++) l += `M${600 + i * 95} ${y + 5}L${600 + i * 190} 720`;
  return r(-3000, y, 7200, 400, 'a-floor') + `<path class="a-floorS" d="${l}M-3000 ${y + 42}H4200M-3000 ${y + 104}H4200"/>` + r(-3000, y, 7200, 7, 'a-floorD');
};
const wrap = (body, title, vb = '0 0 1200 700', extra = '') => `<svg viewBox="${vb}" role="img" aria-label="${title}" ${extra}>${body}</svg>`;

export function kitchen(id, title, { vb, attrs, old = false } = {}) {
  const lemon = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="14" fill="#f4c531"/><path d="M${x - 14} ${y + 7}A17 14 0 0 0 ${x + 17} ${y}Q${x + 6} ${y + 9} ${x - 14} ${y + 7}Z" fill="#d59f17"/>`;
  const pendant = (x, y) => `<path d="M${x} -900V${y}" stroke="#3a2a22" stroke-width="3"/>${r(x - 7, y - 8, 14, 12, 'a-metal')}<path class="a-door" d="M${x - 46} ${y + 48}C${x - 44} ${y + 10} ${x - 20} ${y + 2} ${x} ${y + 2}S${x + 44} ${y + 10} ${x + 46} ${y + 48}Z"/><path class="a-doorD" d="M${x + 12} ${y + 3}C${x + 30} ${y + 7} ${x + 45} ${y + 18} ${x + 46} ${y + 48}H${x + 22}C${x + 22} ${y + 26} ${x + 20} ${y + 12} ${x + 12} ${y + 3}Z"/><ellipse cx="${x}" cy="${y + 49}" rx="46" ry="6" fill="#fff1c0"/>`;
  const b = [
    `<defs>${tiles(id + 't', 62, 27)}<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fcbe6"/><stop offset="1" stop-color="#dff3ee"/></linearGradient><clipPath id="${id}w"><rect x="492" y="88" width="256" height="196"/></clipPath></defs>`,
    r(-3000, -900, 7200, 1500, 'a-wall'),
    r(210, 196, 930, 176, `#url`).replace('fill="#url"', `fill="url(#${id}t)"`), r(210, 190, 930, 7, 'a-topD'),
    // window
    r(478, 74, 284, 224, '#fffdf7'), `<g clip-path="url(#${id}w)">${r(492, 88, 256, 196, '#8fcbe6').replace('#8fcbe6', `url(#${id}s)`)}<circle cx="560" cy="134" r="22" fill="#fff6cf"/><path d="M480 250C540 200 600 222 650 206S740 196 770 214V300H480Z" fill="#8db986"/><path d="M480 268C560 236 620 262 770 244V300H480Z" fill="#5f9668"/><path d="M684 226V196M684 200c-22 0-24-46 0-50c24 4 22 50 0 50" fill="#4a7f57" stroke="#59402f" stroke-width="4"/></g>`,
    r(615, 88, 10, 196, '#fffdf7'), r(492, 176, 256, 8, '#fffdf7'), r(468, 294, 304, 13, '#fffdf7'), shade(478, 307, 284, 6, 0.12),
    // larder and wall units
    shade(210, 72, 12, 450, 0.16), r(56, 58, 154, 464, 'a-doorD'), front(58, 64, 150, 250, 'r'), front(58, 316, 150, 204, 'r'), r(50, 50, 166, 14, 'a-doorL'),
    shade(222, 226, 240, 14, 0.18), r(222, 66, 238, 160, 'a-doorD'), front(223, 68, 118, 156, 'r'), front(341, 68, 118, 156, 'l'), r(216, 58, 250, 11, 'a-doorL'),
    // hood
    r(836, -900, 58, 1010, 'a-door'), r(876, -900, 18, 1010, 'a-doorD'), `<path class="a-door" d="M836 108H894L956 196H774Z"/><path class="a-doorD" d="M876 108H894L956 196H904Z"/>`, r(768, 194, 194, 22, 'a-metal'), r(768, 212, 194, 5, 'a-metalD'), shade(780, 217, 170, 12, 0.14),
    // shelf
    r(984, 150, 156, 11, 'a-top'), r(984, 161, 156, 5, 'a-topD'), r(1000, 112, 34, 38, '#fffdf7', 5), r(1020, 112, 14, 38, '#ddd6c8', 5), r(1042, 98, 26, 52, 'a-metal', 6), r(1058, 98, 10, 52, 'a-metalD', 6), plant(1106, 114, 0.62).replace('scale(0.62)', 'scale(0.62 0.62)'),
    r(1000, 260, 0, 0, '#fff'),
    // base run
    r(210, 372, 930, 150, 'a-doorD'), front(212, 376, 134, 44), front(212, 422, 134, 98, 'r'), front(348, 376, 134, 144, 'l'), front(484, 376, 138, 144, 'r'), front(624, 376, 146, 144, 'l'),
    front(948, 376, 190, 44), front(948, 422, 190, 48), front(948, 472, 190, 48),
    r(214, 522, 924, 20, '#2b1a14'), r(62, 522, 146, 20, '#2b1a14'),
    // range cooker
    r(774, 362, 170, 162, '#f6f2e8'), r(916, 362, 28, 162, '#d8d1c2'), r(774, 362, 170, 34, '#2c2a2b'), [796, 822, 848, 874, 900, 926].map((x) => `<circle cx="${x}" cy="379" r="7" class="a-metal"/>`).join(''), r(790, 418, 136, 76, '#2c2a2b', 6), `<path d="M800 486L846 426H876L830 486Z" fill="#fff" opacity=".12"/>`, r(790, 404, 136, 7, 'a-metal', 3), r(782, 524, 154, 18, '#2b1a14'),
    // worktop
    r(204, 354, 570, 18, 'a-top'), r(944, 354, 202, 18, 'a-top'), r(204, 368, 570, 6, 'a-topD'), r(944, 368, 202, 6, 'a-topD'),
    // pan, tap, bits
    r(812, 330, 66, 32, 'a-metal', 6), r(858, 330, 20, 32, 'a-metalD', 6), `<path class="a-metalS" d="M878 340H916" stroke-width="7"/>`,
    `<path class="a-metalS" d="M640 354V296Q640 268 614 268T588 296V304" stroke-width="9"/><path class="a-metalS" d="M640 332H662" stroke-width="7"/>`,
    r(254, 298, 50, 56, '#c98f55', 5), r(274, 290, 48, 64, '#e0ae76', 5), `<circle cx="298" cy="304" r="4" fill="#a86f3a"/>`,
    r(374, 316, 28, 38, '#fffdf7', 4), `<path d="M380 318L372 276M388 318V268M396 318L406 280" stroke="#a86f3a" stroke-width="5" stroke-linecap="round"/>`,
    r(1000, 306, 62, 48, 'a-metal', 10), r(1040, 306, 22, 48, 'a-metalD', 10), `<path class="a-metalS" d="M1012 306Q1031 282 1050 306" stroke-width="5"/>`,
    floor(542),
    old ? '' : `<path d="M250 700L420 560H640L540 700Z" fill="#fff" opacity=".13"/>`,
    // island
    old ? '' : `<ellipse cx="620" cy="690" rx="350" ry="22" fill="#1c0d08" opacity=".2"/>` + r(342, 508, 536, 180, 'a-doorD') + [0, 1, 2, 3].map((i) => front(346 + i * 132, 512, 132, 176, i % 2 ? 'l' : 'r')).join('') + r(318, 484, 584, 20, 'a-top') + r(318, 500, 584, 8, 'a-topD') + shade(342, 508, 536, 10, 0.2),
    old ? '' : lemon(474, 452) + lemon(502, 446) + lemon(530, 453) + `<path d="M438 454H566Q560 484 502 484T438 454Z" fill="#fffdf7"/><path d="M526 454H566Q560 484 502 484Q528 478 526 454Z" fill="#ddd6c8"/>` + `<path d="M700 476H820Q826 484 818 484H702Q694 484 700 476Z" fill="#c98f55"/><path d="M716 476Q724 446 760 448T804 476Z" fill="#d99a4e"/><path d="M736 456l8 14M756 452l8 16M776 454l8 14" stroke="#a86726" stroke-width="4" stroke-linecap="round"/>`,
    old ? `<path d="M300 20H900" stroke="#fdfbe8" stroke-width="16" stroke-linecap="round"/><path d="M300 34H900" stroke="#c9bfa0" stroke-width="5"/>` : pendant(470, 128) + pendant(770, 128),
  ].join('');
  return wrap(b, title, vb, attrs);
}

export function bathroom(id, title, { vb, attrs, bathing = 'bath' } = {}) {
  const both = bathing === 'both';
  const bath = `<g class="a-bath"${both ? '' : ''}>${`<path class="a-metalS" d="M96 414V250Q96 210 140 210" stroke-width="8"/>`}${r(126, 206, 74, 10, 'a-metal', 5)}<path d="M136 222V300M150 222V318M164 222V300M178 222V318M192 222V300" stroke="#fff" stroke-width="3" opacity=".55" stroke-dasharray="14 12"/>
  <ellipse cx="272" cy="552" rx="210" ry="14" fill="#1c0d08" opacity=".22"/><path class="a-door" d="M66 420H478C474 510 430 548 392 548H152C114 548 70 510 66 420Z"/><path class="a-doorD" d="M400 420H478C474 510 430 548 392 548H340C380 530 400 490 400 420Z"/>${r(48, 404, 448, 20, '#fffdf7', 10)}${r(56, 418, 432, 8, '#d9d2c4', 4)}<path class="a-metalS" d="M420 404V362Q420 344 402 344H388V356" stroke-width="8"/><path d="M150 404Q176 372 204 392Q226 366 252 390Q276 374 292 404Z" fill="#fff"/><path d="M204 392Q226 366 252 390Q240 384 226 404H200Z" fill="#e4eef0"/></g>`;
  const shower = `<g class="a-shower"${both ? ' hidden' : ''}>${r(300, 230, 110, 76, 'a-doorD')}${r(306, 236, 98, 70, 'a-door')}${r(322, 256, 18, 50, '#fffdf7', 4)}${r(348, 268, 22, 38, 'a-metal', 4)}<path class="a-metalS" d="M120 470V170Q120 140 156 140H206" stroke-width="9"/>${r(170, 140, 92, 10, 'a-metal', 5)}${r(104, 350, 34, 34, 'a-metal', 17)}<path d="M182 158V420M200 158V470M218 158V440M236 158V480M250 158V410" stroke="#fff" stroke-width="3" opacity=".6" stroke-dasharray="20 16"/>${r(56, 528, 424, 16, '#fffdf7', 4)}${r(56, 540, 424, 6, '#c9c2b4')}<rect x="286" y="96" width="192" height="434" fill="#bfe3e6" opacity=".3"/><path d="M306 420L440 130H470L306 484Z" fill="#fff" opacity=".22"/>${r(474, 90, 8, 442, 'a-metal')}${r(286, 90, 196, 7, 'a-metal')}</g>`;
  const b = [
    `<defs>${tiles(id + 't', 58, 58, false)}<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f3fbfa"/><stop offset="1" stop-color="#a9cfd3"/></linearGradient></defs>`,
    r(-3000, -900, 7200, 1500, 'a-wall'),
    `<rect x="-3016" y="116" width="7200" height="430" fill="url(#${id}t)"/>`, r(-3000, 106, 7200, 12, 'a-doorL'), r(-3000, 116, 7200, 5, 'a-doorD'),
    // mirror and lights
    `<circle cx="672" cy="218" r="106" fill="#1c0d08" opacity=".14"/><circle cx="666" cy="210" r="106" class="a-metal"/><circle cx="666" cy="210" r="97" fill="url(#${id}s)"/><path d="M596 262L690 118Q716 124 734 142L632 298Q610 286 596 262Z" fill="#fff" opacity=".4"/>`,
    [520, 812].map((x) => `${r(x - 5, 200, 10, 46, 'a-metal')}<circle cx="${x}" cy="184" r="27" fill="#fff3c9"/><path d="M${x + 8} 158A27 27 0 0 1 ${x + 8} 210A34 34 0 0 0 ${x + 8} 158Z" fill="#ecd691"/>`).join(''),
    floor(546),
    `<path d="M560 700L640 566H860L820 700Z" fill="#fff" opacity=".12"/>`,
    // vanity
    shade(530, 498, 280, 14, 0.16), r(522, 380, 292, 122, 'a-doorD'), front(524, 382, 144, 118, 'r'), front(668, 382, 144, 118, 'l'), r(512, 362, 312, 16, 'a-top'), r(512, 374, 312, 7, 'a-topD'),
    `<path d="M596 322H738Q732 362 700 362H634Q602 362 596 322Z" fill="#fffdf7"/><path d="M700 322H738Q732 362 700 362H670Q700 350 700 322Z" fill="#d9d2c4"/>`, r(590, 316, 154, 9, '#fff', 4), `<path class="a-metalS" d="M766 362V296Q766 282 750 282H722V296" stroke-width="8"/>`, r(540, 318, 26, 44, 'a-metal', 5), r(549, 306, 8, 14, 'a-metalD'),
    // toilet
    r(892, 270, 70, 42, 'a-metal', 6), `<circle cx="914" cy="291" r="11" class="a-metalD"/><circle cx="940" cy="291" r="11" class="a-metalD"/>`, shade(886, 500, 90, 8, 0.12), `<path d="M868 420H988Q984 492 940 500H908Q872 486 868 420Z" fill="#fffdf7"/><path d="M946 420H988Q984 492 940 500H916Q950 480 946 420Z" fill="#d9d2c4"/>`, r(860, 404, 136, 18, '#fff', 9), r(866, 418, 124, 5, '#c9c2b4'),
    // towel rail
    `<path class="a-metalS" d="M1050 170V500M1146 170V500M1050 190H1146M1050 236H1146M1050 282H1146M1050 420H1146M1050 466H1146" stroke-width="9"/>`, r(1062, 276, 72, 118, 'a-door', 4), r(1112, 276, 22, 118, 'a-doorD', 4), r(1062, 368, 72, 8, '#fffdf7'),
    // mat, stool, plant
    `<path d="M560 604H800L828 650H532Z" fill="#fffdf7"/><path d="M532 650H828V658H532Z" fill="#d9d2c4"/>`, plant(1000, 596, 1.15),
    bathing === 'shower' ? '' : bath, bathing === 'bath' ? '' : shower,
  ].join('');
  return wrap(b, title, vb, attrs);
}

export const standalone = (svg, style, w, h) => svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" style="${style}" `).replace('<defs>', `<style>${artCss}</style><defs>`);
