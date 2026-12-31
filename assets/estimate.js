// Shared by the browser calculator, the static price table and the tests.
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const round = (n) => Math.round(n / 50) * 50;

export function estimate(pricing, { room, size, scope, tier, type, extras = [] }) {
  const r = pricing[room], s = r.sizes[size], t = r.types[type];
  const supply = scope === 'supply';
  const rows = [{ label: 'Fitting labour', range: s.labour }];
  if (supply) rows.push({ label: r.supplyLabel, range: add([0, 0], r.tiers[tier].cost, s.scale) });
  // Worktops are materials, so they drop out of a fit-only price.
  if ((supply || !t.supply) && t.add[1]) rows.push({ label: t.label, range: add([0, 0], t.add, s.scale) });
  // Appliances are goods too.
  const chosen = extras.filter((x) => r.extras[x] && (supply || x !== 'appliances'));
  for (const x of chosen) rows.push({ label: r.extras[x].label, range: r.extras[x].cost });
  for (const row of rows) row.range = row.range.map(round);
  const total = rows.reduce((sum, row) => add(sum, row.range), [0, 0]);
  const days = s.days + (supply || !t.supply ? t.days : 0) + chosen.reduce((n, x) => n + r.extras[x].days, 0);
  return { rows, total, days };
}

export const pounds = (n) => '£' + n.toLocaleString('en-GB');
