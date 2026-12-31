/* scene7.js — she sits on the grass and fills in the record card: the name, the date, the sketch, its colour, size,
   shape and place, and one line of notes. His own record card is the picture, laid in the frame. */
'use strict';
const PRE7 = 1.0;

function scene7(p, D, m) {
  const cam = paperCam(p, 'yard');
  const GY = 830, S = 1.0, X = 760;
  const card = m('record.card'), date = m('record.date'), sketch = m('record.sketch'), words = m('record.words'),
    notes = m('record.notes'), keep = m('record.keep');
  cam.cut(nourShot(X, GY, S, 560, 900, 660), 0).to(nourShot(X, GY, S, 585, 906, 660), 0, 1.9);
  cam.cut(nourShot(X, GY, S, 620, 920, 700), 19.6).to(nourShot(X, GY, S, 650, 926, 700), 19.6, D);

  const sh = nourShadow(cam.stage);
  const girl = figurePuppet(cam.stage, NOUR);
  const pen = nourPencil(cam.stage, { L: 120 });
  tf(pen, `translate(${(X + 26 * S).toFixed(1)},${(hipOn(GY, S) + 30 * S).toFixed(1)}) rotate(18) scale(${S})`);
  // his record card, laid in the frame with a paper edge
  const sheet = mk('g', {}, p);
  mk('rect', { x: -40, y: -34, width: 1680, height: 968, fill: '#efe8d6', filter: 'url(#paper)' }, sheet);
  mk('image', { href: '../img/inserts/card.webp', x: 30, y: 26, width: 1540, height: 866 }, sheet);
  vis(sheet, false);
  // the sketch, drawn on a plain card of her own
  const draw = mk('g', {}, p);
  mk('rect', { x: 300, y: 150, width: 1000, height: 620, rx: 4, fill: '#fdf8ea', filter: 'url(#paper)' }, draw);
  const ink = [];
  const stroke = d => { const e = mk('path', { d, fill: 'none', stroke: '#3b3128', 'stroke-width': 4, 'stroke-linecap': 'round' }, draw); e.setAttribute('stroke-dasharray', 1600); e.setAttribute('stroke-dashoffset', 1600); return e; };
  // the outline, then veins that start on the midrib and stop exactly on it: the curve's own points, not guessed
  const OUT = [[800, 230], [930, 350], [910, 570], [800, 710]];
  const bez = (a, b, c, d, u) => (1 - u) ** 3 * a + 3 * u * (1 - u) ** 2 * b + 3 * u * u * (1 - u) * c + u ** 3 * d;
  const at = u => [bez(OUT[0][0], OUT[1][0], OUT[2][0], OUT[3][0], u), bez(OUT[0][1], OUT[1][1], OUT[2][1], OUT[3][1], u)];
  ink.push(stroke(`M800,230 C930,350 910,570 800,710 C690,570 670,350 800,230 Z`));
  ink.push(stroke('M800,236 L800,706'));
  for (const u of [.16, .3, .44, .58, .72, .86]) {
    const [xr, yr] = at(u), xl = 1600 - xr;
    ink.push(stroke(`M800,${(yr - 8).toFixed(1)} L${xr.toFixed(1)},${yr.toFixed(1)}`));
    ink.push(stroke(`M800,${(yr + 10).toFixed(1)} L${xl.toFixed(1)},${(yr + 4).toFixed(1)}`));
  }
  ink.push(stroke('M800,706 L800,764'));
  vis(draw, false);
  // what the card holds, as a list down the left of the frame
  const LIST = [['name', card + .1], ['date', date], ['sketch', sketch], ['color', words], ['size', words + .5], ['shape', words + 1], ['place', words + 1.6], ['notes', notes]]
    .map(([w, t], i) => { const g = nourTag(p, w, { size: 30 }); tf(g.g, `translate(215,${200 + 66 * i})`); vis(g.g, false); return { ...g, t0: t }; });
  const keepTag = nourTag(p, 'her record', { size: 42, paper: '#fdf0c8' });
  tf(keepTag.g, 'translate(800,830)');
  vis(keepTag.g, false);

  stopClock(D, (q, f) => {
    cam.apply(q, f);
    const her = q < 1.9 || q >= 19.6;
    girl.pose({ x: X, y: hipOn(GY, S), s: S, sit: true, look: her ? .1 + .3 * span(q, keep, keep + 1) : 0,
      brow: .2 * span(q, keep, keep + .8), nod: her ? 6 : 0,
      ua: her ? -46 : -10, fa: her ? -58 : -40, rua: her ? -20 : 8, rfa: -4,
      shut: blinking(q, [3.6, 12.1, 21.4, 24.2]), mouth: 'X' }, f);
    vis(pen, q < 19.6);
    sh.put(X, GY + 3, S * 1.25);
    const onCard = q >= 1.9 && q < 6.0 || q >= 10.0 && q < 15.1;
    vis(sheet, onCard);
    const onDraw = q >= 6.0 && q < 10.0;
    vis(draw, onDraw);
    if (onDraw) { const u = span(q, sketch + .2, sketch + 2.6); ink.forEach((e, i) => e.setAttribute('stroke-dashoffset', (1600 * (1 - Math.min(1, Math.max(0, u * 1.4 - i * .06)))).toFixed(0))); }
    for (const t of LIST) {
      const u = span(q, t.t0, t.t0 + .4), out = span(q, 19.4, 19.9);
      const o = u * (1 - out);
      vis(t.g, o > .01);
      if (o > .01) { t.g.setAttribute('opacity', o.toFixed(3)); tf(t.g, `translate(${(215 - 20 * (1 - u)).toFixed(1)},${200 + 66 * LIST.indexOf(t)})`); }
    }
    const ku = span(q, keep, keep + .8);
    vis(keepTag.g, ku > .01);
    if (ku > .01) { keepTag.g.setAttribute('opacity', ku.toFixed(3)); tf(keepTag.g, `translate(800,${(830 - 14 * (1 - ku)).toFixed(1)}) scale(${(.9 + .1 * ku).toFixed(3)})`); }
  });
}
