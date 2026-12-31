/* scene1.js — the schoolyard on a Monday morning. She walks in, is given her notebook, looks at the tree, the stone
   and the path, and opens the notebook at the first page. The camera follows her walk, so she is framed whatever the
   walk covers. */
'use strict';
const PRE1 = 1.0;   // seconds of picture before the first word

function scene1(p, D, m) {
  const cam = paperCam(p, 'yard');
  const GY = 830;                                   // the ground of his schoolyard, in world px
  const open = m('intro.open');                     // "Nour looked at the big tree…" — the notebook opens
  // 8 steps of .42 s carry her in from the left; the camera keeps her at the same place in the frame
  const W = walker(240, .85, { period: .84, A: 20 }, 1, 8);
  const gx = q => W(Math.max(0, q - .4)).x;
  const SHOT = (s, size, yFeet, sx) => { const z = size / (400 * s); return { z, y: GY - (yFeet - 450) / z, x: nourClampX(q => gx(q) - (sx - 800) / z, z) }; };
  cam.cut(SHOT(.85, 330, 820, 760), 0).to(SHOT(.85, 348, 824, 760), 0, 5.2);
  cam.cut(SHOT(1.1, 700, 980, 650), 5.2).to(SHOT(1.1, 730, 986, 650), 5.2, 5.4);
  cam.cut(SHOT(1.15, 880, 1080, 700), 10.6).to(SHOT(1.15, 915, 1088, 700), 10.6, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const book = nourBook(cam.stage, { w: 84, h: 56 });      // shut, at her side
  const pages = nourBook(cam.stage, { w: 158, h: 100 });   // open, in her hands at the mark
  vis(pages, false);
  const STEP_END = .4 + 8 * .42;

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const wide = q < 5.2, closer = q >= 10.6;
    const s = closer ? 1.15 : wide ? .85 : 1.1;
    const w = W(Math.max(0, q - .4)), x = gx(q);
    const walking = q > .4 && q < STEP_END;
    const look = wide ? (walking ? .5 : tween(q, STEP_END, .7, .5, -.35))
      : closer ? tween(q, open, .5, .1, .5) : tween(q, 5.6, 1.4, .35, -.55);
    girl.pose({ x, y: hipOn(GY, s) + w.drop * s, s,
      near: wide ? w.near : 0, far: wide ? w.far : 0, kNear: wide ? w.kNear : 0, kFar: wide ? w.kFar : 0,
      look, brow: 0,
      headR: wide ? 0 : closer ? tween(q, open, .6, 0, 5) : 2 * Math.sin(q * .7),
      nod: closer ? tween(q, open, .7, 0, 9) : 0,
      lean: wide ? 0 : 1.5 * Math.sin(q * .6),
      ua: wide ? 6 + (walking ? 10 * Math.sin(q * 7) : 0)
        : closer ? tween(q, open, .55, 0, -54) : tween(q, 6.2, .6, 0, -16) + tween(q, 7.6, .6, 0, 16),
      fa: wide ? -6 : closer ? -68 : -26,
      rua: wide ? 6 : closer ? -30 : -6, rfa: -4,
      shut: blinking(q, [2.3, 6.5, 9.2, 13.4, 17.1]), mouth: 'X' }, f);
    // the notebook: shut in her hand in the medium shot, open in both hands from the mark
    const inHand = !wide && q < open + .45;
    vis(book, inHand);
    tf(book, `translate(${(x + 34 * s).toFixed(1)},${(hipOn(GY, s) + 62 * s).toFixed(1)}) rotate(-8) scale(${s})`);
    const po = span(q, open + .2, open + .8);
    vis(pages, po > .01);
    if (po > .01) {
      pages.setAttribute('opacity', po.toFixed(3));
      tf(pages, `translate(${(x - 10 * s).toFixed(1)},${(hipOn(GY, s) - 92 * s).toFixed(1)}) rotate(-6) scale(${(s * (.9 + .1 * po)).toFixed(3)})`);
    }
    sh.put(x, GY + 3, s * .95);
  });
}
