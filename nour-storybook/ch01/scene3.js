/* scene3.js — the tree, the grass, the stone: why each animal lives where it does, and the word for that place. */
'use strict';
const PRE3 = 1.0;

function scene3(p, D, m) {
  const cam = paperCam(p, 'habitat');
  const GY = 800;
  cam.cut(nourShot(420, GY, 1.3, 520, 800, 520), 0).to(nourShot(420, GY, 1.3, 545, 804, 520), 0, 3.8);
  cam.cut(nourView({ x: 700, y: 480, z: 1.25 }), 3.8).to({ x: 720, y: 478, z: 1.30 }, 3.8, 4.3);
  cam.cut(nourShot(420, GY, 1.3, 780, 980, 560), 8.1).to(nourShot(420, GY, 1.3, 805, 986, 560), 8.1, 4.8);
  cam.cut(nourView({ x: 560, y: 470, z: 1.10 }), 12.9).to({ x: 860, y: 468, z: 1.15 }, 12.9, 8.3);
  cam.cut(nourShot(420, GY, 1.3, 620, 840, 470), 21.2).to(nourShot(420, GY, 1.3, 640, 844, 470), 21.2, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const why = m('habitat.why'), needs = m('habitat.needs'), name = m('habitat.name2'), grass = m('habitat.grass'), ants = m('habitat.ants');
  // the three things every living thing needs, one paper tag each
  const NEEDS = ['food', 'water', 'shelter'].map((w, i) => {
    const t = nourTag(cam.stage, w, { size: 36 });
    vis(t.g, false);
    return { ...t, x: 880, y: 372 + 104 * i, t0: needs + .15 + .35 * i };
  });
  const hab = nourTag(cam.stage, 'habitat', { size: 46, paper: '#fdf0c8' });
  tf(hab.g, 'translate(900,470)');
  vis(hab.g, false);
  const W = walker(300, 1.3, { period: .84, A: 20 }, 1, 3);   // three steps to the roots
  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const s = 1.3, walking = q < 1.9;
    const w = W(Math.max(0, q));
    const think = span(q, why, why + .5) - span(q, needs, needs + .6);
    const open = span(q, needs, needs + .7) - span(q, needs + 2.6, needs + 3.2);
    girl.pose({ x: w.x, y: hipOn(GY, s) + w.drop * s, s,
      near: w.near, far: w.far, kNear: w.kNear, kFar: w.kFar,
      look: .45 + .5 * span(q, grass, grass + .5) - .3 * span(q, ants, ants + .6) + .4 * open,
      brow: -.45 * think + .2 * span(q, name, name + .8),
      headR: -4 * think + 2 * span(q, grass, grass + .5),
      nod: tween(q, name, .8, 0, 6),
      ua: -58 * think - 74 * open + (walking ? 8 : 4), fa: -76 * think - 16 * open - 6,
      rua: 6 + 4 * think, rfa: -4,
      shut: blinking(q, [2.6, 5.9, 10.4, 16.2, 23.4]), mouth: 'X' }, f);
    sh.put(w.x, GY + 3, s * .95);
    for (const t of NEEDS) {
      const u = span(q, t.t0, t.t0 + .6), out = span(q, 12.6, 13.2);
      const o = u * (1 - out);
      vis(t.g, o > .01);
      if (o > .01) { t.g.setAttribute('opacity', o.toFixed(3)); tf(t.g, `translate(${(t.x + 40 * (1 - u)).toFixed(1)},${t.y}) scale(${(.9 + .1 * u).toFixed(3)})`); }
    }
    const hu = span(q, name, name + .8);
    vis(hab.g, hu > .01);
    if (hu > .01) { hab.g.setAttribute('opacity', hu.toFixed(3)); tf(hab.g, `translate(900,${(470 + 16 * (1 - hu)).toFixed(1)}) scale(${(.9 + .1 * hu).toFixed(3)})`); }
  });
}
