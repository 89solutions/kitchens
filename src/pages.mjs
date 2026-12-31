import cfg from '../site.config.mjs';
import { kitchen, bathroom } from './art.mjs';
import { doors, options, base, vars } from './palette.mjs';
import { estimate, pounds } from '../assets/estimate.js';
import { layout, provider, abs, e, cta, vial } from './layout.mjs';
import services from './services.mjs';
import guides, { updated } from './guides.mjs';
import days from './days.mjs';

const T = cfg.town, C = cfg.county, P = cfg.pricing;
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
const img = (name, alt, attrs = 'loading="lazy"') => `<img src="/assets/art/${name}.svg" alt="${e(alt)}" width="900" height="600" ${attrs}>`;
const hero = 'fetchpriority="high"';

const radios = (name, items, checked, cls = 'pills') => `<div class="${cls}">${items.map(([id, label, hint]) => `<label><input type="radio" name="${name}" id="${name}-${id}" value="${id}"${id === checked ? ' checked' : ''}><span>${label}${hint ? `<small>${hint}</small>` : ''}</span></label>`).join('')}</div>`;
const swatches = (name, items, checked) => `<div class="swatches">${items.map(([id, label, hex, wall]) => `<label style="--c:${hex}"><input type="radio" name="${name}" id="${name}-${id}" value="${id}" data-hex="${hex}"${wall ? ` data-wall="${wall}"` : ''}${id === checked ? ' checked' : ''}><span>${label}</span></label>`).join('')}</div>`;
const doorItems = doors.map((d) => [d.id, d.name, d.hex, d.wall]);

/* Day by day ------------------------------------------------------------- */
const planner = (first = 'kitchen') => `<div class="planner" data-planner>
<div class="plan-head">${radios('plan-room', Object.entries(days).map(([k, v]) => [k, v.label]), first)}</div>
${Object.entries(days).map(([k, v]) => `<div data-room="${k}"${k === first ? '' : ' class="later"'}>
<p class="scrub"><label for="day-${k}">Drag through the job, or use the arrow keys</label><input type="range" id="day-${k}" min="1" max="${v.days.length}" value="1" step="1"></p>
<ol class="days">${v.days.map(([t, d, ...f], i) => `<li${i ? '' : ' class="on"'}><b class="n">Day ${i + 1}</b><div><h3>${t}</h3><p>${d}</p></div><ul class="lights">${v.lights.map((l, j) => `<li class="${f[j] ? 'yes' : 'no'}">${l}<span>${f[j] ? 'Yes' : 'Not today'}</span></li>`).join('')}</ul></li>`).join('')}</ol></div>`).join('')}
<p class="small">A typical running order for a medium ${first === 'kitchen' ? 'kitchen or family bathroom' : 'family bathroom or kitchen'}. Your own schedule comes with your quote.</p></div>`;

/* Before and after ------------------------------------------------------- */
const oldVars = vars({ door: '#a9713f', wall: '#e6d9b8', top: '#8d8a80', tile: '#e2cf9f', floor: '#9c8b6e', metal: '#8a8071' });
const compare = `<div class="compare" data-compare style="--cut:50%">
<div class="pane" style="${vars({ door: '#1f4d3a', wall: '#f6c9c4', floor: '#d3a670', tile: '#fbfaf6' })}">${kitchen('af', 'After: the same kitchen with bottle green units, white worktops, an island and pendant lights', { vb: '40 0 1120 700', attrs: 'preserveAspectRatio="xMidYMid slice"' })}</div>
<div class="pane was" style="${oldVars}">${kitchen('be', 'Before: a dated kitchen with orange pine doors, beige tiles and a strip light', { vb: '40 0 1120 700', attrs: 'preserveAspectRatio="xMidYMid slice"', old: true })}</div>
<span class="tag l">Before</span><span class="tag r">After</span>
<input type="range" min="0" max="100" value="50" aria-label="Slide between before and after"><span class="grip" aria-hidden="true">${vial()}</span></div>`;

/* Calculator ------------------------------------------------------------- */
const defaults = { room: 'kitchen', size: 'medium', scope: 'supply', tier: 'mid', type: 'laminate', extras: ['ripout', 'tiling'] };
const bars = (est) => { const max = Math.max(...est.rows.map((r) => r.range[1])); return est.rows.map((r) => `<div><span>${e(r.label)}</span><i style="width:${(r.range[1] / max) * 100}%"></i><b>${pounds(r.range[0])} to ${pounds(r.range[1])}</b></div>`).join(''); };
const d0 = estimate(P, defaults);
const cash = ([a, b]) => `${pounds(a)} to ${pounds(b)}`;
const opts = (o) => Object.entries(o).map(([k, v]) => [k, v.label, v.hint]);
const calculator = `<form class="calc" data-calc>
<div class="calc-in">
<fieldset><legend>Which room?</legend>${radios('room', opts(P), 'kitchen')}</fieldset>
${Object.entries(P).map(([k, r]) => `<div data-room="${k}"${k === 'kitchen' ? '' : ' hidden'}>
<fieldset><legend>How big is it?</legend>${radios(`${k}-size`, opts(r.sizes), 'medium')}</fieldset>
<fieldset><legend>Who buys the ${k === 'kitchen' ? 'units and worktops' : 'suite and materials'}?</legend>${radios(`${k}-scope`, [['supply', 'You supply and fit'], ['fit', 'I buy, you fit']], 'supply')}</fieldset>
<fieldset data-supply><legend>What standard?</legend>${radios(`${k}-tier`, opts(r.tiers), 'mid')}</fieldset>
<fieldset${k === 'kitchen' ? ' data-supply' : ''}><legend>${k === 'kitchen' ? 'Which worktop?' : 'Bath, shower or wet room?'}</legend>${radios(`${k}-type`, opts(r.types), Object.keys(r.types)[0])}</fieldset>
<fieldset><legend>What else is in the job?</legend><div class="checks">${Object.entries(r.extras).map(([x, v]) => `<label${x === 'appliances' ? ' data-supply' : ''}><input type="checkbox" name="${k}-extra" id="${k}-x-${x}" value="${x}"${v.on ? ' checked' : ''}><span>${v.label}</span></label>`).join('')}</div></fieldset></div>`).join('')}
</div>
<div class="calc-out"><h2>Your guide price</h2><p class="sum" data-total aria-live="polite">${cash(d0.total)}</p><p data-days>About ${d0.days} working days on site</p>
<div class="bars" data-bars>${bars(d0)}</div>
<a class="btn" href="/contact/" data-brief="calc">Use this in a quote request</a>
<p class="small">${cfg.pricesAreSample ? 'Sample figures based on published UK averages, not on our own rates. ' : ''}A guide only. Your written quote gives the exact price and shows VAT.</p></div></form>`;
const priceTable = (k) => `<div class="scroll" tabindex="0" role="region" aria-label="${P[k].label} guide prices"><table><thead><tr><th scope="col">${P[k].label}</th>${Object.values(P[k].tiers).map((t) => `<th scope="col">${t.label}</th>`).join('')}<th scope="col">Fitting only</th></tr></thead><tbody>${Object.entries(P[k].sizes).map(([s, v]) => `<tr><th scope="row">${v.label}<small>${v.hint}</small></th>${[...Object.keys(P[k].tiers), null].map((tier) => `<td>${cash(estimate(P, { room: k, size: s, scope: tier ? 'supply' : 'fit', tier, type: Object.keys(P[k].types)[0], extras: ['ripout'] }).total)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const guideCards = (gs = guides) => `<div class="cards three">${gs.map((g) => `<a class="card" href="${g.path}">${img(g.img, '')}<h3>${g.h1}</h3></a>`).join('')}</div>`;
const reviews = cfg.reviews.length ? `<section class="band"><div class="wrap"><h2>What customers say</h2><div class="cards three">${cfg.reviews.map((r) => `<figure><blockquote>${e(r.text)}</blockquote><figcaption>${e(r.name)}, ${e(r.place)}</figcaption></figure>`).join('')}</div></div></section>` : '';
const creds = cfg.credentials.length ? `<ul class="creds">${cfg.credentials.map((c) => `<li>${e(c)}</li>`).join('')}</ul>` : '';

const pages = [];
const add = (p) => pages.push(p);

add({
  path: '/', title: `Kitchen & Bathroom Fitters in ${T} | D.S`,
  desc: `${cfg.name} designs, supplies and fits kitchens and bathrooms across ${T} and ${C}. Try colours, price your room and get a quote.`,
  body: `<section class="hero" data-paint>
<div class="wrap hero-copy"><h1>Kitchens and bathrooms, fitted in ${T}</h1><div><p>${e(cfg.name)} handles the whole job, from measuring up to the last handle, in ${T} and across ${C}.</p><p class="acts"><a class="btn" href="/contact/">Request a quote</a><a class="tel" href="/cost-calculator/">Price your room</a></p></div></div>
<div class="scene" style="--door:var(--brand);--wall:var(--field);${vars().split(';').filter((v) => !/door|wall/.test(v)).join(';')}">${kitchen('h', 'Illustrated kitchen with shaker units, a range cooker, an island and pendant lights', { attrs: 'preserveAspectRatio="xMidYMax meet"' })}</div>
<form class="paintbar" aria-label="Kitchen colour"><fieldset><legend>Paint this kitchen</legend>${swatches('paint', doorItems, 'oxblood')}</fieldset><a href="/colour-studio/">More colours</a></form></section>
<section class="band"><div class="wrap"><h2>What do you need fitted?</h2><div class="cards four">${services.map((s) => `<a class="card" href="${s.path}">${img(s.img, '')}<h3>${s.name}</h3><p>${{ '/kitchens/': 'Designed, supplied and fitted, with every trade included.', '/kitchen-fitting/': 'You have bought the units. We install them.', '/bathrooms/': 'Family bathrooms, en suites and downstairs toilets.', '/wet-rooms/': 'Level floors, walk-in showers and easier access.' }[s.path]}</p></a>`).join('')}</div>${creds}</div></section>
<section class="band brand"><div class="wrap split"><div><h2>Same room, new kitchen</h2><p>Drag the slider. The window, sink and cooker have not moved, which keeps the plumbing cost down. New doors, worktops, lighting and an island do the rest.</p><p class="small">Illustration, not a customer’s home.</p></div>${compare}</div></section>
<section class="band"><div class="wrap"><h2>What happens each day</h2><p class="lead">See what gets done, and when you get your sink, cooker or toilet back.</p>${planner()}</div></section>
<section class="band field"><div class="wrap split"><div><h2>What will it cost?</h2><p>Pick the room, size and finish to see a guide range and where the money goes. It takes about a minute and you don’t need to leave your details.</p><p class="acts"><a class="btn" href="/cost-calculator/">Open the calculator</a></p></div>
<div class="panel"><p>Example: medium kitchen, mid-range units, laminate worktop</p><p class="sum">${cash(d0.total)}</p><div class="bars">${bars(d0)}</div>${cfg.pricesAreSample ? '<p class="small">Sample figures based on published UK averages.</p>' : ''}</div></div></section>
${reviews}
<section class="band"><div class="wrap"><h2>Read before you buy</h2>${guideCards()}</div></section>
<section class="band areas"><div class="wrap split"><h2>Fitting across ${C}</h2><div><p>We are based in ${T} and work in ${list(cfg.areas.filter((a) => a !== T))}.</p><p><a href="/areas/">Check the areas we cover</a></p></div></div></section>
${cta('Tell us about your room', 'Send the room, the rough size and what you want to change.')}`,
});

for (const s of services) {
  const rel = s.rel.map((p) => services.find((x) => x.path === p) || guides.find((x) => x.path === p) || { path: p, name: { '/cost-calculator/': 'Cost calculator', '/how-it-works/': 'How it works, day by day' }[p] });
  add({
    ...s, crumbs: [...(s.parent ? [s.parent] : []), [s.path, s.crumb]],
    schema: [{ '@type': 'Service', '@id': abs(s.path + '#service'), name: s.name, serviceType: s.name, description: s.desc, url: abs(s.path), provider, areaServed: cfg.areas.map((name) => ({ '@type': 'City', name })) }],
    body: `<section class="wrap split intro"><div><h1>${s.h1}</h1><p class="lead">${s.intro}</p><p class="acts"><a class="btn" href="/contact/">Request a quote</a><a class="tel" href="/cost-calculator/">See guide prices</a></p></div>${img(s.img, s.alt, hero)}</section>
<section class="band"><div class="wrap"><h2>What’s included</h2><dl class="inc">${s.inc.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></section>
<section class="band field"><div class="wrap split"><h2>${s.choose[0]}</h2><ul class="tips">${s.choose[1].map(([t, d]) => `<li><b>${t}</b> ${d}</li>`).join('')}</ul></div></section>
${s.path === '/bathrooms/' ? `<section class="band"><div class="wrap"><h2>What happens each day</h2>${planner('bathroom')}</div></section>` : ''}
<section class="band"><div class="wrap split"><h2>Common questions</h2><div class="faq">${s.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="wrap related"><h2>Next, you could look at</h2><ul>${rel.map((r) => `<li><a href="${r.path}">${r.name || r.h1}</a></li>`).join('')}</ul></section>
${cta('Tell us about your room', 'Send the room, the rough size and what you want to change.')}`,
  });
}

add({
  path: '/colour-studio/', crumbs: [['/colour-studio/', 'Colour studio']], title: 'Kitchen & Bathroom Colour Planner | D.S',
  desc: 'Try kitchen and bathroom colours online. Change doors, walls, worktops, tiles, floors and taps, then share the result or add it to a quote request.',
  body: `<section class="studio" data-studio data-paint>
<div class="wrap"><h1>Kitchen and bathroom colour studio</h1><p class="lead">Change anything and see it in the room.</p></div>
<div class="stage"><div class="room" data-room="kitchen" style="${vars()}">${kitchen('sk', 'Your kitchen in the colours you have picked', { attrs: 'preserveAspectRatio="xMidYMax meet"' })}</div><div class="room" data-room="bathroom" hidden style="${vars()}">${bathroom('sb', 'Your bathroom in the colours you have picked', { bathing: 'both', attrs: 'preserveAspectRatio="xMidYMax meet"' })}</div></div>
<form class="wrap controls">
<fieldset><legend>Room</legend>${radios('s-room', [['kitchen', 'Kitchen'], ['bathroom', 'Bathroom']], 'kitchen')}</fieldset>
<fieldset><legend>Door style</legend>${radios('s-style', [['shaker', 'Shaker'], ['slab', 'Slab']], 'shaker')}</fieldset>
<fieldset data-only="bathroom" hidden><legend>Bathing</legend>${radios('s-bathing', [['bath', 'Bath'], ['shower', 'Walk-in shower']], 'bath')}</fieldset>
<fieldset><legend>Doors and panels</legend>${swatches('s-door', doorItems.map((d) => d.slice(0, 3)).concat([['chalk', 'Chalk', '#ece7db'], ['sage', 'Sage', '#93a58c']]), 'oxblood')}</fieldset>
${Object.entries(options).map(([k, o]) => `<fieldset><legend>${o.label}</legend>${swatches(`s-${k}`, o.items, o.items.find((i) => i[2] === base[k])[0])}</fieldset>`).join('')}
<div class="studio-acts"><button type="button" class="btn" data-shuffle>Surprise me</button><button type="button" class="btn line" data-share>Copy link to this design</button><a class="btn line" href="/contact/" data-brief="studio">Use this in a quote request</a><p role="status" data-msg></p></div></form>
<p class="wrap small">Screens show colour differently. Always look at a painted sample in your own room, in daylight and at night.</p></section>
${cta('Found a combination you like?', 'Send it with your quote request and we will work from it.')}`,
});

add({
  path: '/cost-calculator/', crumbs: [['/cost-calculator/', 'Cost calculator']], title: 'Kitchen & Bathroom Cost Calculator | D.S', data: { pricing: P },
  preload: '<link rel="modulepreload" href="/assets/estimate.js">\n',
  desc: 'Work out a guide price for a new kitchen, bathroom or wet room in about a minute. Choose the size, finish and extras to see where the money goes.',
  body: `<section class="wrap"><h1>Kitchen and bathroom cost calculator</h1><p class="lead">Choose the room and what you want done. The price updates as you go.</p>${calculator}</section>
<section class="band"><div class="wrap"><h2>Guide prices by size</h2><p>These include removing the old room. Kitchens assume a laminate worktop, and bathrooms a bath with a shower over it.</p>${priceTable('kitchen')}${priceTable('bathroom')}
<p>For where these costs come from, read <a href="/guides/kitchen-cost/">how much a new kitchen costs</a>.</p></div></section>
${cta('Get an exact price', 'A quote is based on your room, not on an average.')}`,
});

add({
  path: '/how-it-works/', crumbs: [['/how-it-works/', 'How it works']], title: `How a Kitchen or Bathroom Refit Works | D.S`,
  desc: 'What happens from first call to handover when you have a new kitchen or bathroom fitted, with a day-by-day plan and how to get your home ready.',
  body: `<section class="wrap split intro"><div><h1>How a refit works, from first call to handover</h1><p class="lead">Most of the worry in a refit comes from not knowing what happens next. Here is the whole job in order.</p></div>${img('kitchen-oxblood', 'Illustration of an oxblood red kitchen with butter yellow walls', hero)}</section>
<section class="band"><div class="wrap"><h2>Before we start</h2><ol class="steps">${[['You get in touch', 'Tell us the room, the rough size and what you want to change. Photos help.'], ['We visit and measure', 'We look at the pipes, cables, walls and floor, and talk through what is possible.'], ['You get a written quote', 'It lists what is included, what is not, and what could change the price.'], ['We agree dates', 'Long-lead items such as units and stone are ordered first. Fitting is booked around their delivery.']].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="band field"><div class="wrap"><h2>While we work</h2>${planner()}</div></section>
<section class="band"><div class="wrap split"><h2>Getting your home ready</h2><ul class="tips"><li><b>Set up a spare kitchen.</b> A kettle, microwave, fridge and washing-up bowl in another room will see you through.</li><li><b>Clear the route.</b> Move furniture and pictures between the front door and the room.</li><li><b>Plan for dust.</b> We cover what we can, but close the doors to rooms you want to keep clean.</li><li><b>Sort parking.</b> A skip on a public road needs a permit from the council.</li></ul></div></section>
${cta('Ready to start?', 'The first step is a short message about your room.')}`,
});

add({
  path: '/guides/', crumbs: [['/guides/', 'Guides']], title: 'Kitchen & Bathroom Guides | D.S',
  desc: 'Plain guides to planning a kitchen or bathroom: what it costs, when you need building regulations approval, and how to choose a bath, shower or wet room.',
  body: `<section class="wrap"><h1>Guides to planning your kitchen or bathroom</h1><p class="lead">Read these before you sign anything, whoever you use.</p>${guideCards().replaceAll('h3>', 'h2>').replaceAll('loading="lazy"', '')}</section>${cta('Have a question we have not covered?', 'Ask us about your own room.')}`,
});
for (const g of guides) add({
  ...g, type: 'article', crumbs: [['/guides/', 'Guides'], [g.path, g.crumb]],
  schema: [{ '@type': 'Article', headline: g.h1, description: g.desc, image: abs('/assets/og.png'), datePublished: updated, dateModified: updated, inLanguage: 'en-GB', author: provider, publisher: provider, mainEntityOfPage: abs(g.path) }],
  body: `<article class="wrap prose"><h1>${g.h1}</h1><p class="small">By ${e(cfg.name)}. Updated <time datetime="${updated}">${new Date(updated + 'T12:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time></p>${img(g.img, g.alt, hero)}${g.body}</article>
<section class="wrap related"><h2>More guides</h2><ul>${guides.filter((x) => x !== g).map((x) => `<li><a href="${x.path}">${x.h1}</a></li>`).join('')}</ul></section>${cta('Planning a project?', 'Send us the details and we will come back to you.')}`,
});

add({
  path: '/areas/', crumbs: [['/areas/', 'Areas we cover']], title: `Areas We Cover in ${C} | D.S`,
  desc: `Kitchen and bathroom fitting in ${list(cfg.areas.slice(0, 5))} and nearby parts of ${C}. Check whether we cover your home.`,
  body: `<section class="wrap split intro"><div><h1>Kitchen and bathroom fitting across ${C}</h1><p class="lead">We are based in ${T}. These are the main places we work, along with the villages between them.</p><p>Just outside the list? <a href="/contact/">Send us your postcode</a> and we will tell you.</p></div><ul class="places">${cfg.areas.map((a) => `<li>${e(a)}</li>`).join('')}</ul></section>
<section class="band field"><div class="wrap split"><h2>Older and rural homes</h2><ul class="tips"><li><b>Stone walls are rarely flat.</b> Units and tiles need battens or boarding first, so allow time for it in the plan.</li><li><b>Listed homes need consent for some work.</b> Speak to Northumberland County Council before you change walls, floors or windows.</li><li><b>Off mains gas?</b> An induction hob needs its own circuit. Check your supply before you choose one.</li><li><b>Septic tank or private water?</b> Tell us early, because it can affect drainage and the kind of shower that suits you.</li></ul></div></section>
${cta('Tell us where you are', 'Include your postcode and we can confirm the visit.')}`,
});

const field = (id, label, attrs, hint = '') => `<p class="f"><label for="${id}">${label}</label>${hint ? `<small id="${id}-h">${hint}</small>` : ''}<input id="${id}" name="${id}" ${attrs}${hint ? ` aria-describedby="${id}-h"` : ''}><span class="err" id="${id}-e"></span></p>`;
add({
  path: '/contact/', crumbs: [['/contact/', 'Contact']], title: `Contact ${cfg.name}, ${T}`, data: { email: cfg.email, endpoint: cfg.formEndpoint, name: cfg.name },
  desc: `Request a kitchen or bathroom quote in ${T} and ${C}. Send your room details online, or call or email ${cfg.name}.`,
  schema: [{ '@type': 'ContactPage', url: abs('/contact/'), name: `Contact ${cfg.name}`, about: provider }],
  body: `<section class="wrap split contact"><div><h1>Request a quote</h1><p class="lead">Three short steps. You can also call or email if you would rather talk it through.</p>
<dl class="how"><div><dt>Phone</dt><dd><a href="tel:${cfg.phoneIntl}">${e(cfg.phone)}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${e(cfg.email)}">${e(cfg.email)}</a></dd></div>${cfg.hours.map((h) => `<div><dt>${h.label}</dt><dd>${h.opens} to ${h.closes}</dd></div>`).join('')}</dl></div>
<form class="quote" data-quote novalidate method="post" action="${e(cfg.formEndpoint) || '#'}">
<noscript><p>${cfg.formEndpoint ? '' : 'This form needs JavaScript. Please call or email us instead.'}</p></noscript>
<div class="prog">${vial('level')}<p data-step-label aria-live="polite">Step 1 of 3</p></div>
<fieldset data-step><legend tabindex="-1">Your project</legend>
<div class="f"><p id="rooms-l">What do you want fitted?</p><div class="checks" role="group" aria-labelledby="rooms-l" aria-describedby="rooms-e">${['Kitchen', 'Kitchen fitting only', 'Bathroom', 'Wet room or shower'].map((r, i) => `<label><input type="checkbox" name="rooms" id="rooms-${i}" value="${r}"><span>${r}</span></label>`).join('')}</div><span class="err" id="rooms-e"></span></div>
<p class="f"><label for="when">When would you like it done?</label><select id="when" name="when"><option>As soon as possible</option><option>In the next three months</option><option>In three to six months</option><option>Just planning for now</option></select></p>
${field('postcode', 'Postcode', 'autocomplete="postal-code" required pattern="[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}" data-msg="Enter a full UK postcode"')}</fieldset>
<fieldset data-step><legend tabindex="-1">The details</legend>
<p class="f"><label for="message">What would you like to change?</label><small id="message-h">Rough size, what is there now, and anything that must stay.</small><textarea id="message" name="message" rows="6" aria-describedby="message-h"></textarea></p>
<div class="briefs" data-briefs></div></fieldset>
<fieldset data-step><legend tabindex="-1">How to reach you</legend>
${field('name', 'Name', 'autocomplete="name" required data-msg="Enter your name"')}
${field('email', 'Email', 'type="email" autocomplete="email" required data-msg="Enter an email address like name@example.com"')}
${field('phone', 'Phone (optional)', 'type="tel" autocomplete="tel" pattern="[0-9+ \\(\\)]{10,17}" data-msg="Enter a phone number, or leave this empty"')}
<p class="hp" aria-hidden="true"><label for="website">Leave this empty</label><input id="website" name="website" tabindex="-1" autocomplete="off"></p>
<p class="small">We use these details only to reply to you. See our <a href="/privacy/">privacy notice</a>.</p></fieldset>
<div class="acts"><button type="button" class="btn line" data-back hidden>Back</button><button type="submit" class="btn" data-next>${cfg.formEndpoint ? 'Send request' : 'Write the email'}</button></div>
<div class="done" data-done role="status"></div></form></section>`,
});

add({
  path: '/privacy/', crumbs: [['/privacy/', 'Privacy']], title: `Privacy Notice | ${cfg.name}`,
  desc: `How ${cfg.name} uses the details you send in a quote request, how long we keep them, and the rights you have over your personal data.`,
  body: `<article class="wrap prose"><h1>Privacy notice</h1><p class="lead">${e(cfg.name)} uses your details to answer you and carry out work you ask for. We do not sell them.</p>
<h2>What we collect</h2><p>Your name, contact details, postcode and whatever you tell us about your project when you call, email or send the quote form.</p>
<h2>Why we use it</h2><p>To reply, prepare a quote and do the work. Our legal basis is taking steps you have asked for before a contract, and then the contract itself. We keep invoices because tax law requires it.</p>
<h2>How long we keep it</h2><p>If you do not go ahead, we delete your enquiry within 12 months. If you do, we keep job records for six years after the end of the tax year.</p>
<h2>Cookies and saved choices</h2><p>This site sets no cookies and has no tracking. Your colour and calculator choices are saved in your own browser so they are there when you come back. They reach us only if you include them in a quote request.</p>
<h2>Your rights</h2><p>You can ask to see, correct or delete your data by emailing <a href="mailto:${e(cfg.email)}">${e(cfg.email)}</a>. If you are unhappy with our answer, you can complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p></article>`,
});

add({
  path: '/404.html', index: false, title: `Page Not Found | ${cfg.name}`, desc: `This page does not exist. Go back to the ${cfg.name} home page, or browse our kitchen, bathroom and wet room services.`,
  body: `<section class="wrap split intro"><div><h1>This page isn’t here</h1><p class="lead">The link may be old, or mistyped.</p><p class="acts"><a class="btn" href="/">Go to the home page</a><a class="tel" href="/contact/">Contact us</a></p></div>${img('kitchen-cobalt', 'Illustration of a cobalt blue kitchen', hero)}</section>`,
});

export const artFiles = [
  ['kitchen-oxblood', 'k', {}, '150 0 900 600'],
  ['kitchen-cobalt', 'k', { door: '#22427c', wall: '#ffd9b0', floor: '#d3a670', tile: '#fbfaf6' }, '330 60 870 580'],
  ['kitchen-bottle', 'k', { door: '#1f4d3a', wall: '#f6c9c4', top: '#c98f55', floor: '#cfc8ba' }, '30 40 840 560'],
  ['bathroom-clay', 'bath', { door: '#a2452b', wall: '#cfe5ea', tile: '#fbfaf6', floor: '#cfc8ba' }, '30 20 870 580'],
  ['bathroom-bottle', 'bath', { door: '#1f4d3a', wall: '#f6c9c4', tile: '#fbfaf6', floor: '#d3a670' }, '330 20 870 580'],
  ['wetroom-graphite', 'shower', { door: '#33363b', wall: '#ddd6f0', tile: '#8cc7c4', floor: '#54565a', metal: '#c99a3c' }, '30 20 870 580'],
];
export { pages, updated, layout };
