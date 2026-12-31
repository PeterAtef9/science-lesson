/* scene1.js — the Nile. Papyrus in the shallows, a lotus on the water, a frog on the bank, and water everywhere. */
'use strict';
const PRE1 = 1.0;

function scene1(p, D, m) {
  const cam = paperCam(p, 'places');
  const GY = 830, S = 1.0, X = 420;
  const bank = m('nile.bank'), lotus = m('nile.lotus'), frog = m('nile.frog');
  // his picture is the river on the left and the desert on the right: the river half fills the frame at this zoom
  cam.cut(nourView({ x: 440, y: 470, z: 1.60 }), 0).to(nourView({ x: 450, y: 468, z: 1.66 }), 0, 8.2);
  cam.cut(nourView({ x: 384, y: 610, z: 1.80 }), 8.2).to(nourView({ x: 392, y: 616, z: 1.88 }), 8.2, 2.1);   // down to the lotus
  cam.cut(nourView({ x: 430, y: 560, z: 1.95 }), 10.3).to(nourView({ x: 436, y: 566, z: 2.02 }), 10.3, D);   // the frog


  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  // where the lotus and the frog sit in his picture (world px), for the small tags that name them
  const lotusTag = nourTag(cam.stage, 'lotus', { size: 30 });
  const frogTag = nourTag(cam.stage, 'frog', { size: 30 });
  vis(lotusTag.g, false); vis(frogTag.g, false);

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const lu = span(q, lotus, lotus + .5), fu = span(q, frog, frog + .5);
    girl.pose({ x: X, y: hipOn(GY, S), s: S, turn: 1,
      look: .2 + .5 * span(q, bank, bank + .6) - .9 * lu,
      brow: .2 * fu, headR: -3 * lu + 3 * fu, nod: 2 * span(q, bank, bank + .8),
      ua: -78 * lu + 8 - 40 * fu, fa: -30 * lu - 40 * fu,
      rua: 8, rfa: -4,
      shut: blinking(q, [2.6, 7.1, 12.4, 16.9]), mouth: 'X' }, f);
    sh.put(X, GY + 3, S * .95);
    // the lotus label lives only while the camera is down on the flower; the frog's sits above the frog in both views
    const lo = q < 10.32 ? lu : 0;
    vis(lotusTag.g, lo > .01); vis(frogTag.g, fu > .01);
    if (lo > .01) { lotusTag.g.setAttribute('opacity', lo.toFixed(3)); tf(lotusTag.g, `translate(150,${(700 + 12 * (1 - lo)).toFixed(1)}) scale(${(.9 + .1 * lo).toFixed(3)})`); }
    if (fu > .01) { frogTag.g.setAttribute('opacity', fu.toFixed(3)); tf(frogTag.g, `translate(643,${(520 + 12 * (1 - fu)).toFixed(1)}) scale(${(.9 + .1 * fu).toFixed(3)})`); }
  });
}
