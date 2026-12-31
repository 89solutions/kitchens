// `wall` pairs each door colour with the page's field colour. Every door hex
// passes 4.5:1 against white, because it is also used behind button text.
export const doors = [
  { id: 'oxblood', name: 'Oxblood', hex: '#6a1b2b', wall: '#f7d774' },
  { id: 'bottle', name: 'Bottle green', hex: '#1f4d3a', wall: '#f6c9c4' },
  { id: 'cobalt', name: 'Cobalt', hex: '#22427c', wall: '#ffd9b0' },
  { id: 'clay', name: 'Clay', hex: '#a2452b', wall: '#cfe5ea' },
  { id: 'graphite', name: 'Graphite', hex: '#33363b', wall: '#ddd6f0' },
];
export const options = {
  wall: { label: 'Walls', items: [['butter', 'Butter', '#f7d774'], ['pink', 'Plaster pink', '#f6c9c4'], ['peach', 'Peach', '#ffd9b0'], ['sky', 'Sky', '#cfe5ea'], ['lilac', 'Lilac', '#ddd6f0'], ['white', 'White', '#f7f6f2']] },
  top: { label: 'Worktop', items: [['quartz', 'White quartz', '#f4f3ef'], ['oak', 'Oak', '#c98f55'], ['slate', 'Slate', '#4c545b'], ['black', 'Black granite', '#1e2023']] },
  tile: { label: 'Tiles', items: [['gloss', 'Gloss white', '#fbfaf6'], ['aqua', 'Aqua', '#8cc7c4'], ['rose', 'Rose', '#e39a94'], ['navy', 'Navy', '#2c4468'], ['sand', 'Sand', '#dcc7a2']] },
  floor: { label: 'Floor', items: [['terracotta', 'Terracotta', '#cf7d56'], ['oak', 'Oak', '#d3a670'], ['stone', 'Limestone', '#cfc8ba'], ['charcoal', 'Charcoal', '#54565a']] },
  metal: { label: 'Handles and taps', items: [['brass', 'Brass', '#c99a3c'], ['steel', 'Brushed steel', '#aab1b5'], ['black', 'Matt black', '#26282b']] },
};
export const base = { door: '#6a1b2b', wall: '#f7d774', top: '#f4f3ef', tile: '#fbfaf6', floor: '#cf7d56', metal: '#c99a3c' };
export const vars = (o = {}) => Object.entries({ ...base, ...o }).map(([k, v]) => `--${k}:${v}`).join(';');
