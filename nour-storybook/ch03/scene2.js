/* scene2.js — out of the green and into the sand: the sun, one acacia standing alone, and the roots that go down to
   water no one can see. Two sets: his river-and-desert picture for the drive out, his cross-section for the tree. */
'use strict';
const PRE2 = 1.0;

function scene2(p, D, m) {
  const camOut = paperCam(p, 'places');            // the whole diptych, for "they drove out of the green"
  const camTree = paperCam(p, 'acacia');           // the tree and its roots, cut open
  const GY1 = 830, GY2 = 664;
  const sand = m('desert.sand'), sun = m('desert.sun'), acacia = m('desert.acacia'), roots = m('desert.roots');
  camOut.cut(nourView({ x: 800, y: 450, z: 1.0 }), 0).to(nourView({ x: 860, y: 448, z: 1.05 }), 0, 8.4);
  camTree.cut(nourView({ x: 800, y: 450, z: 1.02 }), 8.4).to(nourView({ x: 800, y: 470, z: 1.10 }), 8.4, 9.0);
  camTree.cut(nourView({ x: 800, y: 520, z: 1.20 }), 17.4).to(nourView({ x: 800, y: 530, z: 1.26 }), 17.4, D);

  const shA = nourShadow(camOut.stage), shB = nourShadow(camTree.stage);
  const girlA = figurePuppet(camOut.stage, NOUR);
  const girlB = figurePuppet(camTree.stage, NOUR);
  const sunTag = nourTag(camOut.stage, 'the sun', { size: 30 });
  const acaciaTag = nourTag(camTree.stage, 'acacia', { size: 34 });
  const rootsTag = nourTag(camTree.stage, 'roots', { size: 30 });
  for (const t of [sunTag, acaciaTag, rootsTag]) vis(t.g, false);
  // two steps to the right across the sand
  const W = walker(980, .65, { period: .84, A: 20 }, 1, 3);

  stopClock(D, (q, f) => {
    const out = q < 8.4;
    vis(camOut.root, out); vis(camTree.root, !out);
    if (out) camOut.apply(q, f); else camTree.apply(q, f);
    if (out) {
      const w = W(Math.max(0, q - .6));
      girlA.pose({ x: w.x, y: hipOn(GY1, .65) + w.drop * .65, s: .65, turn: 1,
        near: w.near, far: w.far, kNear: w.kNear, kFar: w.kFar,
        look: .6, brow: .2 * span(q, sand, sand + .6),
        shut: blinking(q, [3.1, 6.4]), mouth: 'X' }, f);
      shA.put(w.x, GY1 + 3, .62);
      const su = span(q, sun, sun + .5);
      vis(sunTag.g, su > .01);
      if (su > .01) { sunTag.g.setAttribute('opacity', su.toFixed(3)); tf(sunTag.g, `translate(1180,${(300 + 12 * (1 - su)).toFixed(1)}) scale(${(.9 + .1 * su).toFixed(3)})`); }
    } else {
      const look = .35 - .5 * span(q, roots, roots + .8);
      girlB.pose({ x: 940, y: hipOn(GY2, .85), s: .85, turn: -1,
        look, brow: .25 * span(q, acacia, acacia + .8) - .2 * span(q, roots, roots + 1),
        headR: 3 * span(q, roots, roots + .8), nod: 5 * span(q, roots, roots + .9),
        ua: -30 * span(q, roots, roots + .7) + 6, fa: -60 * span(q, roots, roots + .7) - 6,
        rua: 6, rfa: -4,
        shut: blinking(q, [10.2, 15.6, 20.4]), mouth: 'X' }, f);
      shB.put(940, GY2 + 3, .85 * .95);
      const au = span(q, acacia, acacia + .6), ru = span(q, roots, roots + .6);
      vis(acaciaTag.g, au > .01); vis(rootsTag.g, ru > .01);
      if (au > .01) { acaciaTag.g.setAttribute('opacity', au.toFixed(3)); tf(acaciaTag.g, `translate(1104,${(202 + 12 * (1 - au)).toFixed(1)}) scale(${(.9 + .1 * au).toFixed(3)})`); }
      if (ru > .01) { rootsTag.g.setAttribute('opacity', ru.toFixed(3)); tf(rootsTag.g, `translate(700,${(700 + 12 * (1 - ru)).toFixed(1)}) scale(${(.9 + .1 * ru).toFixed(3)})`); }
    }
  });
}
