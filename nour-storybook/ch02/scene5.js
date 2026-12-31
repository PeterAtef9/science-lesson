/* scene5.js — a leaf on the path. She walks to it, crouches, picks it up, smells it, and finds she cannot see it
   properly from where she stands. */
'use strict';
const PRE5 = 1.0;

function scene5(p, D, m) {
  const cam = paperCam(p, 'yard');
  const GY = 830;
  const leafAt = m('explore.leaf'), bookAt = m('explore.notebook'), want = m('explore.want');
  // she comes in from the right, four steps, and stops beside the leaf
  const W = walker(1250, 1.0, { period: .84, A: 20 }, -1, 4);
  const gx = q => W(Math.max(0, q - .3)).x;
  const SHOT = (s, size, yFeet, sx) => { const z = size / (400 * s); return { z, y: GY - (yFeet - 450) / z, x: nourClampX(q => gx(q) - (sx - 800) / z, z) }; };
  cam.cut(SHOT(1.0, 430, 850, 620), 0).to(SHOT(1.0, 450, 854, 620), 0, 3.4);
  cam.cut(SHOT(1.0, 700, 990, 620), 3.4).to(SHOT(1.0, 730, 996, 620), 3.4, 4.9);
  cam.cut(SHOT(1.1, 760, 1010, 640), 8.3).to(SHOT(1.1, 790, 1016, 640), 8.3, 2.4);
  cam.cut(SHOT(1.1, 900, 1120, 660), 10.7).to(SHOT(1.1, 940, 1128, 660), 10.7, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const ground = nourLeaf(cam.stage, { L: 120, ink: '#b0762f' });          // the leaf where it lies on the path
  const held = nourLeaf(cam.stage, { L: 96, ink: '#b0762f' });            // the same leaf in her hand
  vis(held, false);
  const book = nourBook(cam.stage, { w: 84, h: 56 });
  vis(book, false);
  const LEAF_X = 700, LEAF_Y = 838;
  tf(ground, `translate(${LEAF_X},${LEAF_Y}) rotate(-12)`);

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const wide = q < 3.4, close = q >= 10.7;
    const s = close || q >= 8.3 ? 1.1 : 1.0;
    const w = W(Math.max(0, q - .3)), x = gx(q);
    const walking = q > .3 && q < .3 + 4 * .42;
    const down = span(q, leafAt, leafAt + .9) * (1 - span(q, leafAt + 1.6, leafAt + 2.4));
    const take = span(q, leafAt + 1.5, leafAt + 2.2);
    const nb = span(q, bookAt, bookAt + .6);
    girl.pose({ x, y: hipOn(GY, s) + w.drop * s, s,
      turn: -1, near: w.near, far: w.far, kNear: w.kNear, kFar: w.kFar,
      crouch: .82 * down, lean: 24 * down,
      look: -.2 - .55 * down + .5 * nb,
      brow: .3 * span(q, want, want + .8),
      headR: -3 * down + 2 * nb, nod: 4 * down + 6 * nb,
      ua: -58 * down - 20 * take * (1 - down) + 8, fa: -30 * down - 40 * take,
      rua: 8 - 6 * down, rfa: -4,
      shut: blinking(q, [2.2, 6.1, 9.4, 13.2]), mouth: 'X' }, f);
    // the leaf: on the path until she takes it, then in her near hand
    vis(ground, take < .5);
    vis(held, take > .5);
    if (take > .5) tf(held, `translate(${(x - 44 * s).toFixed(1)},${(hipOn(GY, s) - 6 * s).toFixed(1)}) rotate(-24) scale(${s})`);
    vis(book, nb > .5);
    tf(book, `translate(${(x + 30 * s).toFixed(1)},${(hipOn(GY, s) + 50 * s).toFixed(1)}) rotate(-8) scale(${s})`);
    sh.put(x, GY + 3, s * .95 * (1 - .12 * down));
  });
}
