/* props.js — Nour and the paper things she handles, shared by every scene of this book.
   She is figurePuppet (cast.js, kind 2): built at the feet, feet at y 170 in her own units, so hipOn(gy, s) puts her
   on the ground at gy. Her colours come from the picture she first stood in: a mustard coat, blue trousers, brown
   braids. Everything else here is paper: his own drawings cut into cards (img/props/cards/), tags with words on them,
   a notebook, a leaf and a magnifying glass. */
'use strict';
const NOUR = {
  skin: '#f6d2b5', coat: '#e0b23c', coatFar: '#c9972c', legs: '#4a6f9c', legsFar: '#3d5d85',
  shoe: '#f2ede1', hair: '#8a5a2b', braids: '#8a5a2b', band: '#c9972c', hat: null, cheek: '#ef9a8a', skirt: false,
  holds: { glass: `<g><circle r="26" fill="#cfe6f2" fill-opacity=".5" stroke="#5c4a33" stroke-width="5"/><rect x="15" y="15" width="8" height="32" rx="4" fill="#8a5a2b" transform="rotate(35 19 19)"/></g>` },
};
const NOUR_FEET = 170;
// Her height in her own units (feet to the top of the head), for framing a shot.
const NOUR_TALL = 400;   // feet at +170, top of the head at -230
// A soft contact shadow under her feet: two flat ellipses, the wider one fainter, so it reads without a blur filter.
function nourShadow(parent) {
  const g = mk('g', {}, parent);
  const a = mk('ellipse', { rx: 58, ry: 13, fill: '#2a1608', 'fill-opacity': .16 }, g);
  const b = mk('ellipse', { rx: 38, ry: 8, fill: '#2a1608', 'fill-opacity': .26 }, g);
  return { g, put(x, gy, k = 1) { tf(g, `translate(${x.toFixed(1)},${gy.toFixed(1)}) scale(${k.toFixed(2)},1)`); } };
}
// A card: a white sheet of paper with one of his drawings on it. w/h are the card's, the drawing is fitted inside.
const NOUR_CARDS = {
  stone: [378, 273], water: [540, 240], air: [485, 277], sparrow: [402, 352], ant: [387, 295], plant: [346, 366],
  'bird-sparrow': [241, 291], 'bird-eagle': [273, 395], lizard: [317, 252], spider: [205, 162], fish: [264, 257],
  butterfly: [222, 394], palm: [296, 498], rose: [177, 402],
};
// The sizes the scenes ask for, named once: the load-time warm bakes exactly these, so a cut finds the bitmap ready.
const NOUR_CARD_SIZES = { card: [220, 172], board: [150, 120] };
function nourCard(parent, name, { w = 190, h = 145, pad = 10 } = {}) {
  const g = mk('g', {}, parent);
  // a cut paper's shadow, drawn inside the piece so it bakes with it and is never clipped
  mk('rect', { x: -w / 2 + 5, y: -h / 2 + 8, width: w, height: h, rx: 3, fill: '#2a1608', 'fill-opacity': .30 }, g);
  mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 3, fill: '#f0e2bf', filter: 'url(#paper)' }, g);
  const [iw, ih] = NOUR_CARDS[name] || [4, 3], k = Math.min((w - 2 * pad) / iw, (h - 2 * pad) / ih);
  mk('image', { href: `../img/props/cards/${name}.webp`, x: -iw * k / 2, y: -ih * k / 2, width: iw * k, height: ih * k, preserveAspectRatio: 'xMidYMid meet' }, g);
  bakeAll(g);   // the paper filter runs once here, not on every frame of every card
  return { g, w, h };
}
// A paper tag with a word on it, centred on (0, 0). Width from the letters, so it is right before the font loads.
function nourTag(parent, text, { size = 34, ink = '#3c2a16', paper = '#fdf6e4', pad = 18, o = 1 } = {}) {
  const g = mk('g', {}, parent);
  const w = text.length * size * .53 + pad * 2, h = size * 1.42;
  mk('rect', { x: -w / 2 + 4, y: -h / 2 + 6, width: w, height: h, rx: 5, fill: '#2a1608', 'fill-opacity': .26 }, g);
  // no paper filter on a label: at this size the texture never showed, and the filter cost a rasterisation on the frame
  // its scene began, which is what made the cuts stutter. A crisp edge and a shadow read better at label size anyway.
  mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 5, fill: paper, stroke: '#d8c9a8', 'stroke-width': 1.5 }, g);
  const t = T(g, text, { x: 0, y: size * .36, size, fill: ink, anchor: 'middle' });
  vis(g, o > .01); if (o > .01) g.setAttribute('opacity', o);
  return { g, w, h, t };
}
// The open notebook: two pages and a spine, drawn in her units so it can be held or laid in the frame.
function nourBook(parent, { w = 210, h = 130 } = {}) {
  const g = mk('g', {}, parent);
  mk('g', { filter: 'url(#paper)' }, g).innerHTML = `<path d="M${-w / 2},0 Q0,-14 ${w / 2},0 L${w / 2},${h} Q0,${h + 14} ${-w / 2},${h} Z" fill="#fdf8ea"/>
    <path d="M0,-10 L0,${h + 6}" stroke="#ddd0b4" stroke-width="3"/>
    ${[0, 1, 2].map(i => `<path d="M${-w / 2 + 18},${26 + i * 22} h${w / 2 - 34}" stroke="#cfc3a8" stroke-width="2.6"/>`).join('')}
    ${[0, 1, 2].map(i => `<path d="M18,${26 + i * 22} h${w / 2 - 34}" stroke="#cfc3a8" stroke-width="2.6"/>`).join('')}`;
  return g;
}
// A leaf, drawn in ink: veins from the midrib out to the edge, as the story looks for them.
function nourLeaf(parent, { L = 220, ink = '#4c7a3a', o = 1 } = {}) {
  const g = mk('g', {}, parent);
  mk('g', { filter: 'url(#paper)' }, g).innerHTML = `<path d="M0,${-L / 2} C${L * .42},${-L * .18} ${L * .34},${L * .28} 0,${L / 2} C${-L * .34},${L * .28} ${-L * .42},${-L * .18} 0,${-L / 2} Z" fill="${ink}"/>
    <path d="M0,${-L / 2 + 6} L0,${L / 2 - 4}" stroke="#2f5a24" stroke-width="3"/>`;
  for (let i = 0; i < 5; i++) {
    const y = -L / 2 + L * (.22 + i * .13), s = (1 - i * .16);
    mk('path', { d: `M0,${y} L${L * .26 * s},${y - L * .13}`, stroke: '#2f5a24', 'stroke-width': 2.2, fill: 'none' }, g);
    mk('path', { d: `M0,${y + 6} L${-L * .26 * s},${y - L * .07}`, stroke: '#2f5a24', 'stroke-width': 2.2, fill: 'none' }, g);
  }
  vis(g, o > .01); if (o > .01) g.setAttribute('opacity', o);
  return g;
}
// The pencil she writes with, in her units, drawn from its point.
function nourPencil(parent, { L = 130 } = {}) {
  const g = mk('g', {}, parent);
  mk('g', { filter: 'url(#paper)' }, g).innerHTML = `<rect x="-7" y="${-L}" width="14" height="${L - 26}" fill="#e0b23c"/>
    <path d="M-7,${-L + 4} h14 l-7,-22 Z" fill="#f6d2b5"/><path d="M-2.6,${-L - 16} l2.6,-7 l2.6,7 Z" fill="#2a1a10"/>
    <rect x="-7" y="${-L + 22}" width="14" height="10" fill="#c9972c"/>`;
  return g;
}
// A shot's camera view that puts world point (x, y) at screen point (sx, sy) at zoom z.
const aimAt = (x, y, sx, sy, z) => ({ x: x - (sx - 800) / z, y: y - (sy - 450) / z, z });
// Her height on screen is NOUR_TALL * s * z (measured: about 306 units feet to head, so NOUR_TALL is the safe one).
// His pictures cover world x -60 … 1660; a view that shows past either edge leaves a black band, so every view is
// clamped to the picture.
const NOUR_X = [-60, 1660];
function nourClampX(x, z, [x0, x1] = NOUR_X) {
  const lo = x0 + 800 / z, hi = Math.max(lo, x1 - 800 / z);
  return typeof x === 'function' ? (q => Math.min(hi, Math.max(lo, x(q)))) : Math.min(hi, Math.max(lo, x));
}
const nourView = (v, b = NOUR_X) => ({ ...v, x: nourClampX(v.x, v.z, b) });
// The view that stands her at screen x, her feet at yFeet, her whole height at `size` px on screen.
const nourShot = (x, GY, s, size, yFeet, xScreen = 800) => {
  const z = size / (400 * s);
  return { x: nourClampX(x - (xScreen - 800) / z, z), y: GY - (yFeet - 450) / z, z };
};
// His pictures are big: a set the film has not used yet is fetched and decoded on the frame it is first shown, which is
// what the cut into that scene waits for. This asks the browser for every layer of the sets a chapter uses at load.
function nourPreloadSets(names) {
  for (const s of names) for (const L of (window.SETS?.[s] || [])) {
    const im = new Image();
    im.src = `../img/sets/${s}/${L.name}.webp`;
    if (L.soft !== false) { const sf = new Image(); sf.src = `../img/sets/${s}/${L.name}-soft.webp`; }
  }
}
// His pictures used full frame as inserts (the magnifying glass, the record card) are as heavy as a set: ask for them at
// load too, or the frame they first appear on waits for the decode.
function nourPreloadInserts(names) { for (const n of names) { const im = new Image(); im.src = `../img/inserts/${n}.webp`; } }
// Where a world point lands on screen under view v.
const onScreen = (v, x, y) => [800 + (x - v.x) * v.z, 450 + (y - v.y) * v.z];
