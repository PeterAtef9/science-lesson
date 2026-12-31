/* scene4.js — the circle closes: back in the schoolyard, the three bodies that fit their places, the word for it, and
   the leaf it all began with. */
'use strict';
const PRE4 = 1.0;

function scene4(p, D, m) {
  const cam = paperCam(p, 'yard');
  const GY = 830, S = 1.0, X = 700;
  const same = m('fit.same'), adapt = m('fit.adapt'), name = m('fit.name'), end = m('fit.end');
  // wide on the schoolyard she started in, then closer for the three bodies, then back out and down to the leaf
  cam.cut(nourView({ x: 800, y: 470, z: 1.0 }), 0).to(nourView({ x: 806, y: 468, z: 1.04 }), 0, 10.5);
  cam.cut(nourShot(X, GY, S, 620, 950, 640), 10.5).to(nourShot(X, GY, S, 645, 956, 640), 10.5, 8.4);
  cam.cut(nourShot(X, GY, S, 560, 920, 660), 18.9).to(nourView({ x: 800, y: 470, z: 1.02 }), 18.9, 5.2);
  cam.cut(nourShot(820, GY, S, 520, 900, 640), 24.1).to(nourShot(820, GY, S, 545, 906, 640), 24.1, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const leaf = nourLeaf(cam.stage, { L: 120, ink: '#b0762f' });
  tf(leaf, 'translate(700,838) rotate(-12)');
  // the three bodies, as a short list beside her: what the words name, not labels on the picture
  const FITS = [['wet skin', 11.3], ['big ears', 13.4], ['long legs', 15.4]]
    .map(([w, t0], i) => { const g = nourTag(cam.stage, w, { size: 32 }); vis(g.g, false); return { ...g, x: 1020, y: 430 + 96 * i, t0 }; });
  const word = nourTag(cam.stage, 'adaptation', { size: 48, paper: '#fdf0c8' });
  vis(word.g, false);
  const endCard1 = endCard(p, D - 1.6, translate('theEnd'), { y: 196 });   // in the sky, clear of her head
  const endG = p.lastElementChild;   // the card's own group: endCard returns a poser, so the fade is set here

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    endCard1(q);
    endG.setAttribute('opacity', Math.max(0, Math.min(1, (q - (D - 1.6)) / .55)).toFixed(3));   // fade in, not a pop
    const back = q >= 24.1;
    girl.pose({ x: back ? 820 : X, y: hipOn(GY, S), s: S, turn: 1,
      look: back ? .1 : .2 + .3 * span(q, adapt, adapt + 1),
      brow: .15 * span(q, adapt, adapt + 1),
      headR: 2 * Math.sin(q * .6),
      nod: back ? tween(q, 24.4, .8, 0, 8) : 0,
      crouch: back ? .55 * span(q, 24.3, 25.2) : 0,
      ua: back ? -40 * span(q, 24.3, 25.2) + 6 : 8, fa: back ? -50 * span(q, 24.3, 25.2) - 6 : -6,
      rua: 6, rfa: -4,
      shut: blinking(q, [3.2, 9.1, 16.6, 22.4, 27.2]), mouth: 'X' }, f);
    sh.put(back ? 820 : X, GY + 3, S * .95 * (1 - .1 * (back ? span(q, 24.3, 25.2) : 0)));
    vis(leaf, back);
    for (const t of FITS) {
      const u = span(q, t.t0, t.t0 + .5), out = span(q, 18.7, 19.2);
      const o = u * (1 - out);
      vis(t.g, o > .01);
      if (o > .01) { t.g.setAttribute('opacity', o.toFixed(3)); tf(t.g, `translate(${(t.x + 30 * (1 - u)).toFixed(1)},${t.y}) scale(${(.9 + .1 * u).toFixed(3)})`); }
    }
    const wu = span(q, name, name + .8), wout = span(q, 24.2, 24.7);
    const wo = wu * (1 - wout);
    vis(word.g, wo > .01);
    if (wo > .01) { word.g.setAttribute('opacity', wo.toFixed(3)); tf(word.g, `translate(700,${(430 - 14 * (1 - wu)).toFixed(1)}) scale(${(.9 + .1 * wu).toFixed(3)})`); }
  });
}
