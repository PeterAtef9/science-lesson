/* scene8.js — back in class: the children pin their pictures on the board, it looks like a mess, and then the living
   things go into groups by their features. His eight drawings are the pictures on the board. */
'use strict';
const PRE8 = 1.0;

function scene8(p, D, m) {
  const cam = paperCam(p, 'classroom');
  const GY = 800, S = .9, X = 1320;
  const board = m('classify.board'), mess = m('classify.mess'), sort = m('classify.sort'),
    wings = m('classify.wings'), legs = m('classify.legs'), green = m('classify.color'), shape = m('classify.shape'),
    name = m('classify.name3'), fins = m('classify.fins'), end = m('classify.end');
  cam.cut(nourView({ x: 800, y: 450, z: 1.0 }, [-100, 1700]), 0).to(nourView({ x: 800, y: 448, z: 1.05 }, [-100, 1700]), 0, 13.0);
  cam.cut(nourView({ x: 760, y: 440, z: 1.10 }, [-100, 1700]), 13.0).to(nourView({ x: 764, y: 438, z: 1.16 }, [-100, 1700]), 13.0, 13.0);
  cam.cut(nourView({ x: 800, y: 450, z: 1.02 }, [-100, 1700]), 26.0).to(nourView({ x: 800, y: 448, z: 1.08 }, [-100, 1700]), 26.0, 30.0);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  // [his drawing, where it flies in, where it sorts to, when]
  const ROWS = { wings: 210, legs: 340, green: 470, fins: 600 };
  const CARDS = [
    ['bird-sparrow', [300, 170], [430, ROWS.wings], 4.0], ['bird-eagle', [700, 150], [610, ROWS.wings], 5.1],
    ['lizard', [1000, 200], [430, ROWS.legs], 6.2], ['spider', [520, 330], [610, ROWS.legs], 7.2],
    ['fish', [880, 380], [430, ROWS.fins], 8.3], ['butterfly', [1150, 320], [790, ROWS.wings], 9.5],
    ['palm', [400, 500], [430, ROWS.green], 10.7], ['rose', [760, 540], [610, ROWS.green], 12.1],
  ].map(([n, from, to, t0]) => { const c = nourCard(cam.stage, n, { w: NOUR_CARD_SIZES.board[0], h: NOUR_CARD_SIZES.board[1] }); return { ...c, from, to, t0 }; });
  const LABELS = [['wings', ROWS.wings, wings], ['legs', ROWS.legs, legs], ['green', ROWS.green, green], ['fins', ROWS.fins, fins]]
    .map(([w, y, t0]) => { const g = nourTag(cam.stage, w, { size: 34 }); tf(g.g, `translate(230,${y})`); vis(g.g, false); return { ...g, y, t0 }; });
  const leafTag = nourTag(cam.stage, 'long, thin leaves', { size: 26 });
  vis(leafTag.g, false);
  const big = nourTag(cam.stage, 'classification', { size: 50, paper: '#fdf0c8' });
  tf(big.g, 'translate(800,110)');
  vis(big.g, false);

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const sorted = span(q, sort, sort + 2.2), jostle = span(q, mess, mess + 1.4);
    girl.pose({ x: X, y: hipOn(GY, S), s: S, turn: -1, look: -.7 + .3 * span(q, name, name + 1),
      brow: -.15 * jostle + .25 * span(q, name, name + 1), headR: 2 * span(q, sort, sort + 1),
      nod: tween(q, name, .8, 0, 5),
      ua: -70 * span(q, board, board + .8) + 6, fa: -34 * span(q, board, board + .8) - 6, rua: 6, rfa: -4,
      shut: blinking(q, [4.4, 11.2, 18.6, 27.4]), mouth: 'X' }, f);
    sh.put(X, GY + 3, S * .95);
    for (const c of CARDS) {
      const u = span(q, c.t0 - .45, c.t0), m2 = span(q, c.t0 + .6, c.t0 + 1.0) * 0;
      const wob = jostle * (1 - sorted) * 5 * Math.sin(q * 9 + c.t0 * 7);
      const x = c.from[0] + (c.to[0] - c.from[0]) * sorted + (1 - u) * 240 + wob;
      const y = c.from[1] + (c.to[1] - c.from[1]) * sorted + (1 - u) * 260 + wob * .6;
      const rot = (1 - u) * 18 + (1 - sorted) * 6 * Math.sin(c.t0) + wob;
      const o = Math.min(1, u * 2);
      vis(c.g, o > .01);
      if (o <= .01) continue;
      c.g.setAttribute('opacity', o.toFixed(3));
      tf(c.g, `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(.8 + .2 * u).toFixed(3)})`);
    }
    for (const L of LABELS) {
      const u = span(q, L.t0, L.t0 + .5);
      vis(L.g, u > .01);
      if (u > .01) { L.g.setAttribute('opacity', u.toFixed(3)); tf(L.g, `translate(${(230 - 24 * (1 - u)).toFixed(1)},${L.y}) scale(${(.9 + .1 * u).toFixed(3)})`); }
    }
    const lu = span(q, shape + .3, shape + 1);
    vis(leafTag.g, lu > .01);
    if (lu > .01) { leafTag.g.setAttribute('opacity', lu.toFixed(3)); tf(leafTag.g, `translate(850,${(ROWS.green - 6).toFixed(1)}) scale(${(.9 + .1 * lu).toFixed(3)})`); }
    const bu = span(q, name, name + .8);
    vis(big.g, bu > .01);
    if (bu > .01) { big.g.setAttribute('opacity', bu.toFixed(3)); tf(big.g, `translate(800,${(110 - 16 * (1 - bu)).toFixed(1)}) scale(${(.9 + .1 * bu).toFixed(3)})`); }
  });
}
