/* scene3.js — the fennec and the jerboa as his close-ups show them (no puppet beside a giant animal), then the desert
   at night, where both of them are small enough to stand with her. */
'use strict';
const PRE3 = 1.0;

function scene3(p, D, m) {
  const camNight = paperCam(p, 'night');
  const fennec = m('animals.fennec'), ears = m('animals.ears'), jerboa = m('animals.jerboa'),
    burrow = m('animals.burrow'), night = m('animals.night');
  camNight.cut(nourView({ x: 780, y: 470, z: 1.08 }), 18.7).to(nourView({ x: 800, y: 468, z: 1.16 }), 18.7, D);

  // his two close-ups, laid in the frame: at this size the animals are the picture, not a puppet's neighbour
  const shotFox = mk('g', {}, p);
  mk('image', { href: '../img/sets/fennec/back.webp', x: 0, y: 0, width: 1600, height: 900 }, shotFox);
  const shotHop = mk('g', {}, p);
  mk('image', { href: '../img/sets/jerboa/back.webp', x: 0, y: 0, width: 1600, height: 900 }, shotHop);
  vis(shotFox, false); vis(shotHop, false);
  const earTag = nourTag(p, 'ears', { size: 34 });
  const burrowTag = nourTag(p, 'burrow', { size: 32 });
  vis(earTag.g, false); vis(burrowTag.g, false);

  const sh = nourShadow(camNight.stage);
  const girl = figurePuppet(camNight.stage, NOUR);
  const GY = 706, S = .95, X = 800;   // on the open sand between the burrow and the fennec, not in the hole

  stopClock(D, (q, f) => {
    const onFox = q < 8.7, onHop = q >= 8.7 && q < 18.7;
    vis(shotFox, onFox); vis(shotHop, onHop);
    vis(camNight.root, q >= 18.7);
    if (q >= 18.7) camNight.apply(q, f);
    const eu = span(q, ears, ears + .6), bu = span(q, burrow, burrow + .6);
    vis(earTag.g, onFox && eu > .01); vis(burrowTag.g, onHop && bu > .01);
    // the fennec's ears fill the top of his picture; the jerboa's feet stand low and centre
    if (eu > .01 && onFox) { earTag.g.setAttribute('opacity', eu.toFixed(3)); tf(earTag.g, `translate(445,${(238 + 12 * (1 - eu)).toFixed(1)}) scale(${(.9 + .1 * eu).toFixed(3)})`); }
    if (bu > .01 && onHop) { burrowTag.g.setAttribute('opacity', bu.toFixed(3)); tf(burrowTag.g, `translate(560,${(760 + 10 * (1 - bu)).toFixed(1)}) scale(${(.9 + .1 * bu).toFixed(3)})`); }
    if (q >= 18.7) {
      girl.pose({ x: X, y: hipOn(GY, S), s: S, turn: 1,
        look: -.1 + .35 * span(q, night, night + .9), brow: .2, headR: -2 + 2 * Math.sin(q * .7),
        ua: 8 + 14 * span(q, night, night + 1), fa: -10,
        rua: 8, rfa: -4,
        shut: blinking(q, [19.9, 21.6]), mouth: 'X' }, f);
      sh.put(X, GY + 3, S * .95);
    }
  });
}
