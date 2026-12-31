/* scene6.js — the magnifying glass. She holds it to her eye and brings the leaf near, and his own picture shows what
   she sees: the veins of the leaf, running from the middle out to the edge. */
'use strict';
const PRE6 = 1.0;

function scene6(p, D, m) {
  const cam = paperCam(p, 'yard');
  const GY = 830, S = 1.1, X = 760;
  const glass = m('magnifier.glass'), close = m('magnifier.close'), veins = m('magnifier.veins'), see = m('magnifier.see');
  cam.cut(nourShot(X, GY, S, 640, 960, 640), 0).to(nourShot(X, GY, S, 665, 966, 640), 0, 8.0);
  cam.cut(nourShot(X, GY, S, 940, 1140, 690), 14.9).to(nourShot(X, GY, S, 980, 1150, 690), 14.9, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const held = nourLeaf(cam.stage, { L: 96, ink: '#b0762f' });
  tf(held, `translate(${(X - 40 * S).toFixed(1)},${(hipOn(GY, S) - 30 * S).toFixed(1)}) rotate(-24) scale(${S})`);
  // his picture, laid in the frame for the shot through the glass; the lens is at (905, 400) of the 1600 x 900 frame
  const insert = mk('g', {}, p);
  mk('image', { href: '../img/inserts/glass.webp', x: 0, y: 0, width: 1600, height: 900 }, insert);
  vis(insert, false);
  const LENS = [905, 400];

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const up = span(q, close - .6, close + .6), lit = span(q, veins, veins + 1.2);
    girl.pose({ x: X, y: hipOn(GY, S), s: S, turn: 1, look: -.1 + .5 * span(q, glass, glass + .6),
      brow: .3 * lit, headR: 2 * lit, nod: 3 * up,
      ua: -118 * up + 8, fa: -74 * up - 6, rua: 8, rfa: -4,
      hold: q > glass + .1 ? 'glass' : null,
      shut: blinking(q, [3.2, 6.6, 16.4]), mouth: 'X' }, f);
    vis(held, q < close + .2);
    sh.put(X, GY + 3, S * .95);
    const on = q >= 8.0 && q < 14.9;
    vis(insert, on);
    if (on) { const z = 1 + 1.25 * span(q, veins - .3, 14.9); tf(insert, `translate(${LENS[0]},${LENS[1]}) scale(${z.toFixed(3)}) translate(${-LENS[0]},${-LENS[1]})`); }
  });
}
