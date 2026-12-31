const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const data = JSON.parse($('#data')?.textContent || '{}');
const root = document.documentElement;
const picked = (name, r = document) => $(`input[name="${name}"]:checked`, r);
const labelOf = (input) => input.nextElementSibling.firstChild.textContent;
const check = (id) => { const i = document.getElementById(id); if (i) i.checked = true; return i; };

/* Menu */
const burger = $('.burger'), menu = $('#nav');
const toggle = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => toggle(!menu.classList.contains('open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); burger.focus(); } });

/* Hero: painting the kitchen repaints the site */
const bar = $('.paintbar');
if (bar) {
  const saved = store.get('paint');
  if (saved) check('paint-' + saved.id);
  bar.addEventListener('change', (e) => {
    const { hex: door, wall } = e.target.dataset;
    root.style.setProperty('--brand', door); root.style.setProperty('--field', wall);
    store.set('paint', { id: e.target.value, door, wall });
  });
}

/* Before and after */
for (const box of $$('[data-compare]')) {
  const input = $('input', box), bubble = $('.vial i', box);
  input.addEventListener('input', () => {
    box.style.setProperty('--cut', input.value + '%');
    bubble.style.left = `calc(50% - 13px + ${(input.value - 50) * 0.4}px)`;
  });
}

/* Day by day */
for (const plan of $$('[data-planner]')) {
  for (const pane of $$('[data-room]', plan)) {
    const range = $('input[type=range]', pane), items = $$('.days > li', pane);
    const show = () => { items.forEach((li, i) => li.classList.toggle('on', i === range.value - 1)); range.setAttribute('aria-valuetext', `Day ${range.value}: ${$('h3', items[range.value - 1]).textContent}`); };
    range.addEventListener('input', show); show();
  }
  const swap = () => $$('[data-room]', plan).forEach((p) => p.classList.toggle('later', p.dataset.room !== picked('plan-room', plan).value));
  plan.addEventListener('change', (e) => e.target.name === 'plan-room' && swap()); swap();
}

/* Colour studio. The design lives in the URL, so a copied link reopens it. */
const studio = $('[data-studio]');
if (studio) {
  const form = $('form', studio), msg = $('[data-msg]', studio);
  const parts = ['room', 'style', 'bathing', 'door', 'wall', 'top', 'tile', 'floor', 'metal'];
  const state = () => Object.fromEntries(parts.map((p) => [p, picked('s-' + p).value]));
  const draw = (save) => {
    const s = state();
    for (const room of $$('.room', studio)) {
      room.hidden = room.dataset.room !== s.room;
      room.classList.toggle('slab', s.style === 'slab');
      for (const p of parts.slice(3)) room.style.setProperty('--' + p, picked('s-' + p).dataset.hex);
    }
    $('.a-bath', studio).toggleAttribute('hidden', s.bathing !== 'bath');
    $('.a-shower', studio).toggleAttribute('hidden', s.bathing !== 'shower');
    $('[data-only]', studio).hidden = s.room !== 'bathroom';
    root.style.setProperty('--field', picked('s-wall').dataset.hex);
    if (save) store.set('studio', s);
  };
  const load = (s) => s && parts.forEach((p) => /^[a-z]+$/.test(s[p]) && check(`s-${p}-${s[p]}`));
  const url = Object.fromEntries(new URLSearchParams(location.search));
  load(url.door ? url : store.get('studio')); draw();
  form.addEventListener('change', () => { msg.textContent = ''; draw(true); });
  form.addEventListener('submit', (e) => e.preventDefault());
  $('[data-shuffle]').addEventListener('click', () => {
    for (const p of parts.slice(3)) { const all = $$(`input[name="s-${p}"]`); all[Math.floor(Math.random() * all.length)].checked = true; }
    draw(true);
  });
  $('[data-share]').addEventListener('click', async () => {
    const link = `${location.origin}${location.pathname}?${new URLSearchParams(state())}`;
    try { await navigator.clipboard.writeText(link); msg.textContent = 'Link copied.'; } catch { msg.textContent = link; }
  });
  $('[data-brief]', studio).addEventListener('click', () => {
    const s = state(), l = (p) => labelOf(picked('s-' + p)).toLowerCase();
    store.set('brief-studio', `${labelOf(picked('s-room'))}: ${l('style')} doors in ${l('door')}, ${l('wall')} walls, ${l('top')} worktop, ${l('tile')} tiles, ${l('floor')} floor, ${l('metal')} handles and taps${s.room === 'bathroom' ? `, ${l('bathing')}` : ''}`);
  });
}

/* Calculator */
const calc = $('[data-calc]');
if (calc) {
  const { estimate, pounds } = await import('./estimate.js');
  let brief = '';
  const run = () => {
    const room = picked('room', calc).value, pane = $(`[data-room="${room}"]`, calc), v = (n) => picked(`${room}-${n}`, pane);
    $$('[data-room]', calc).forEach((p) => { p.hidden = p !== pane; });
    const fit = v('scope').value === 'fit';
    $$('[data-supply]', pane).forEach((x) => { x.hidden = fit; });
    const est = estimate(data.pricing, { room, size: v('size').value, scope: v('scope').value, tier: v('tier').value, type: v('type').value, extras: $$('input[type=checkbox]:checked', pane).map((x) => x.value) });
    const cash = ([a, b]) => `${pounds(a)} to ${pounds(b)}`;
    $('[data-total]').textContent = cash(est.total);
    $('[data-days]').textContent = `About ${est.days} working days on site`;
    const max = Math.max(...est.rows.map((r) => r.range[1]));
    $('[data-bars]').replaceChildren(...est.rows.map((r) => {
      const row = document.createElement('div'), [s, i, b] = ['span', 'i', 'b'].map((t) => document.createElement(t));
      s.textContent = r.label; i.style.width = (r.range[1] / max) * 100 + '%'; b.textContent = cash(r.range);
      row.append(s, i, b); return row;
    }));
    brief = `${labelOf(picked('room', calc))}, ${labelOf(v('size')).toLowerCase()}, ${fit ? 'fitting only' : 'supply and fit, ' + labelOf(v('tier')).toLowerCase()}. Includes: ${est.rows.map((r) => r.label.toLowerCase()).join(', ')}. Guide price ${cash(est.total)}`;
  };
  const saved = store.get('calc');
  if (Array.isArray(saved)) $$('input', calc).forEach((i) => { i.checked = saved.includes(i.id); });
  // A half-restored state would leave a question unanswered, so fall back.
  if ($$('fieldset', calc).some((f) => $('input[type=radio]', f) && !$('input:checked', f))) calc.reset();
  run();
  calc.addEventListener('change', () => { run(); store.set('calc', $$('input:checked', calc).map((i) => i.id)); });
  calc.addEventListener('submit', (e) => e.preventDefault());
  $('[data-brief]', calc).addEventListener('click', () => store.set('brief-calc', brief));
}

/* Quote form */
const quote = $('[data-quote]');
if (quote) {
  const steps = $$('[data-step]', quote), back = $('[data-back]'), next = $('[data-next]'), done = $('[data-done]');
  const sendLabel = next.textContent; let at = 0;
  const fields = ['message', 'postcode', 'name', 'email', 'phone', 'when'];
  const go = (n, focus) => {
    at = n; steps.forEach((s, i) => s.classList.toggle('on', i === n));
    back.hidden = !n; next.textContent = n < 2 ? 'Next' : sendLabel; done.replaceChildren();
    $('[data-step-label]').textContent = `Step ${n + 1} of 3`;
    $('.level i').style.left = ['10%', '26%', 'calc(50% - 13px)'][n]; // the bubble settles level at the end
    if (focus) $('legend', steps[n]).focus();
  };
  const mark = (el, bad) => { $(`#${el.id}-e`).textContent = bad ? el.dataset.msg : ''; el.setAttribute('aria-invalid', !!bad); el.setAttribute('aria-errormessage', el.id + '-e'); };
  const valid = () => {
    const bad = $$('input[data-msg]', steps[at]).filter((el) => { el.value = el.value.trim(); const b = !el.checkValidity(); mark(el, b); return b; });
    if (at === 0) { const none = !$('input[name=rooms]:checked'); $('#rooms-e').textContent = none ? 'Choose at least one' : ''; if (none) bad.unshift($('#rooms-0')); }
    bad[0]?.focus(); return !bad.length;
  };
  const briefs = $('[data-briefs]');
  const drawBriefs = () => briefs.replaceChildren(...[['brief-calc', 'From the calculator'], ['brief-studio', 'From the colour studio']].filter(([k]) => typeof store.get(k) === 'string').map(([k, l]) => {
    const p = document.createElement('p'), s = document.createElement('span'), b = document.createElement('button');
    s.textContent = `${l}: ${store.get(k)}`; b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', 'Remove: ' + l.toLowerCase());
    b.addEventListener('click', () => { store.set(k, null); drawBriefs(); $('#message').focus(); }); p.append(s, b); return p;
  }));
  const text = () => {
    const f = new FormData(quote);
    return [['Project', f.getAll('rooms').join(', ')], ['Timing', f.get('when')], ['Postcode', f.get('postcode')], ['Details', f.get('message')], ['Calculator', store.get('brief-calc')], ['Colours', store.get('brief-studio')], ['Name', f.get('name')], ['Email', f.get('email')], ['Phone', f.get('phone')]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  };
  const say = (...n) => done.replaceChildren(...n.map((x) => { if (x instanceof Node) return x; const p = document.createElement('p'); p.textContent = x; return p; }));
  const send = async () => {
    if ($('#website').value) return;
    if (!data.endpoint) {
      const area = Object.assign(document.createElement('textarea'), { value: text(), rows: 8, readOnly: true });
      area.setAttribute('aria-label', 'Your quote request');
      say(`Your email app should open with this message. Press send there to finish. If nothing opened, copy the text below and email it to ${data.email}.`, area);
      location.href = `mailto:${data.email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(text())}`;
      return;
    }
    next.disabled = true; next.textContent = 'Sending';
    try {
      const body = new FormData(quote); body.delete('website'); body.append('summary', text());
      const r = await fetch(data.endpoint, { method: 'POST', body, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      ['draft', 'brief-calc', 'brief-studio'].forEach((k) => store.set(k, null));
      steps.forEach((s) => s.remove()); $('.acts', quote).remove(); $('.prog', quote).remove();
      say('Your request has been sent. We will reply to the email address you gave.');
    } catch { say(`That did not send. Your answers are still here, so you can try again, or email ${data.email}.`); }
    next.disabled = false; next.textContent = sendLabel;
  };
  const draft = store.get('draft');
  if (draft) { fields.forEach((id) => { if (draft[id]) $('#' + id).value = draft[id]; }); $$('input[name=rooms]').forEach((c) => { c.checked = !!draft.rooms?.includes(c.value); }); }
  quote.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') mark(e.target, !e.target.checkValidity());
    if (e.target.name === 'rooms') $('#rooms-e').textContent = '';
    store.set('draft', { ...Object.fromEntries(fields.map((id) => [id, $('#' + id).value])), rooms: $$('input[name=rooms]:checked').map((c) => c.value) });
  });
  quote.addEventListener('submit', (e) => { e.preventDefault(); if (valid()) at < 2 ? go(at + 1, true) : send(); });
  back.addEventListener('click', () => go(at - 1, true));
  drawBriefs(); go(0);
}
