/* scene4.js — she stands still and looks at the whole schoolyard: everything together is her environment, and inside
   it each animal keeps its own small place. */
'use strict';
const PRE4 = 1.0;

function scene4(p, D, m) {
  const cam = paperCam(p, 'whole');
  const GY = 830;
  cam.cut(nourShot(700, GY, 1.0, 560, 900, 700), 0).to(nourShot(700, GY, 1.0, 585, 906, 700), 0, 3.8);
  cam.cut(nourView({ x: 800, y: 419, z: .95 }), 3.8).to({ x: 806, y: 417, z: .98 }, 3.8, 5.4);
  cam.cut(nourView({ x: 806, y: 417, z: .98 }), 9.2).to({ x: 812, y: 415, z: 1.02 }, 9.2, 5.2);
  cam.cut(nourView({ x: 740, y: 592, z: 1.30 }), 14.4).to({ x: 752, y: 590, z: 1.36 }, 14.4, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const all = m('environment.all'), env = m('environment.env'), hab2 = m('environment.hab2');
  // the five things she sees, each tagged where it stands in his picture
  const THINGS = [['tree', 300, 420], ['stone', 1360, 620], ['pool', 1150, 748], ['grass', 960, 620], ['ants', 452, 762]]
    .map(([w, x, y], i) => { const t = nourTag(cam.stage, w, { size: 34 }); vis(t.g, false); return { ...t, x, y, t0: all + .1 + .55 * i }; });
  const envTag = nourTag(cam.stage, 'environment', { size: 52, paper: '#fdf0c8' });
  vis(envTag.g, false);
  const habTag = nourTag(cam.stage, 'habitat', { size: 38, paper: '#fdf0c8' });
  vis(habTag.g, false);
  const frame = mk('rect', { x: 20, y: 20, width: 1560, height: 860, rx: 4, fill: 'none', stroke: '#fdf6e4', 'stroke-width': 30, filter: 'url(#paper)' }, p);
  vis(frame, false);

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const s = 1.0;
    const look = tween(q, .2, 3.4, -.85, .85) * (1 - span(q, 3.8, 4.4)) + .1 * span(q, 4.4, 6);
    girl.pose({ x: 700, y: hipOn(GY, s), s,
      look, headR: 3 * Math.sin(q * .8) * (q < 3.8 ? 1 : .2),
      ua: 6 + 4 * span(q, env, env + 1) - 30 * span(q, hab2, hab2 + .8), fa: -6 - 20 * span(q, hab2, hab2 + .8),
      rua: 6, rfa: -4, brow: .15 * span(q, env, env + 1),
      shut: blinking(q, [2.1, 7.3, 12.8, 17.6]), mouth: 'X' }, f);
    sh.put(700, GY + 3, s * .95);
    for (const t of THINGS) {
      const u = span(q, t.t0, t.t0 + .5), out = span(q, 14.2, 14.9);
      const o = u * (1 - out);
      vis(t.g, o > .01);
      if (o > .01) { t.g.setAttribute('opacity', o.toFixed(3)); tf(t.g, `translate(${t.x},${(t.y + 10 * (1 - u)).toFixed(1)}) scale(${(.92 + .08 * u).toFixed(3)})`); }
    }
    const eu = span(q, env, env + .8), eo = eu * (1 - span(q, 14.2, 14.9));
    vis(envTag.g, eo > .01); vis(frame, eo > .01);
    if (eo > .01) {
      envTag.g.setAttribute('opacity', eo.toFixed(3)); frame.setAttribute('opacity', (eo * .85).toFixed(3));
      tf(envTag.g, `translate(800,${(250 + 18 * (1 - eu)).toFixed(1)}) scale(${(.88 + .12 * eu).toFixed(3)})`);
    }
    const hu = span(q, hab2 + .2, hab2 + .9);
    vis(habTag.g, hu > .01);
    if (hu > .01) { habTag.g.setAttribute('opacity', hu.toFixed(3)); tf(habTag.g, `translate(940,730) scale(${(.9 + .1 * hu).toFixed(3)})`); }
  });
}
