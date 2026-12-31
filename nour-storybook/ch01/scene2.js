/* scene2.js — the stone, the water, the air; then the sparrow, the ant and the plant. His six drawings come in as paper
   cards as she finds each one, and the three that are not alive sag when she says no. */
'use strict';
const PRE2 = 1.0;

function scene2(p, D, m) {
  const cam = paperCam(p, 'yard');
  const GY = 830, S = .95, X = 560;
  cam.cut(nourShot(X, GY, S, 475, 830, 420), 0).to(nourShot(X, GY, S, 495, 834, 420), 0, 12.5);
  cam.cut(nourView({ x: 950, y: 620, z: 1.50 }), 12.5).to({ x: 956, y: 618, z: 1.56 }, 12.5, 6.9);
  cam.cut(nourView({ x: 950, y: 640, z: 1.35 }), 19.4).to({ x: 956, y: 638, z: 1.40 }, 19.4, 7.0);
  cam.cut(nourView({ x: 950, y: 650, z: 1.40 }), 26.4).to({ x: 954, y: 648, z: 1.46 }, 26.4, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const no = m('alive.no'), yes = m('alive.yes'), name = m('alive.name');
  // [card, column, row, when she finds it]
  const CARDS = [
    ['stone', 0, 0, m('alive.rock')], ['water', 1, 0, m('alive.water')], ['air', 2, 0, m('alive.air')],
    ['sparrow', 0, 1, m('alive.sparrow')], ['ant', 1, 1, m('alive.ant')], ['plant', 2, 1, m('alive.plant')],
  ].map(([n, cx, ry, t0]) => {
    const c = nourCard(cam.stage, n, { w: NOUR_CARD_SIZES.card[0], h: NOUR_CARD_SIZES.card[1] });
    return { ...c, name: n, tx: 800 + 170 * cx, ty: 560 + 180 * ry, t0, live: ry === 1 };
  });
  const tag = nourTag(cam.stage, 'living organisms', { size: 38 });
  vis(tag.g, false);

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    // she points at each card as it lands, then lets her hand down
    let point = 0;
    for (const c of CARDS) point = Math.max(point, span(q, c.t0 - .1, c.t0 + .25) - span(q, c.t0 + 1.5, c.t0 + 2.2));
    const dead = span(q, no, no + .9), alive = span(q, yes, yes + 1.0);
    girl.pose({ x: X, y: hipOn(GY, S), s: S, look: .55 + .25 * point - .5 * dead,
      brow: -.2 * point + .35 * dead - .15 * alive,
      headR: -2 * dead + 3 * alive, nod: 3 * dead + tween(q, yes, .6, 0, 5),
      ua: -95 * point + 8, fa: -30 * point - 6, rua: 8 - 6 * dead, rfa: -4,
      shut: blinking(q, [3.4, 8.1, 15.6, 22.4, 28.2]), mouth: 'X' }, f);
    sh.put(X, GY + 3, S * .95);
    for (const c of CARDS) {
      const u = span(q, c.t0 - .5, c.t0);
      let x = c.tx + (1 - u) * 480, y = c.ty + (1 - u) * 300 - Math.sin(u * Math.PI) * 60;
      let rot = 26 * (1 - u), sc = .72 + .28 * u, o = Math.min(1, u * 2.2);
      if (!c.live) { y += 40 * dead; rot += 7 * dead; o *= 1 - .35 * dead; sc *= 1 - .04 * dead; }
      else { y -= 26 * alive; sc *= 1 + .05 * alive; o = Math.min(1, o + .2 * alive); }
      vis(c.g, o > .01);
      if (o <= .01) continue;
      c.g.setAttribute('opacity', o.toFixed(3));
      tf(c.g, `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${sc.toFixed(3)})`);
    }
    const to = span(q, name, name + .7);
    vis(tag.g, to > .01);
    if (to > .01) { tag.g.setAttribute('opacity', to.toFixed(3)); tf(tag.g, `translate(970,${(870 + 14 * (1 - to)).toFixed(1)}) scale(${(.92 + .08 * to).toFixed(3)})`); }
  });
}
