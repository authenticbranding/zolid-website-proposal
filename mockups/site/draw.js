/* Zolid website: line drawings, built in code. Five plates for "What we do" (one per ability) and five for the version with stages (one per stage,
   the same object from first sketch to finished piece): each one plays with the scroll (--q, 0 to 1).
   Four simple shapes for "How we work", which the page shows through a grid of pixels, as part of the ground. */
const ISO = (() => {
  const C = 0.8660254, r1 = n => Math.round(n * 10) / 10;
  const at = (x, y, z = 0) => `${r1((x - y) * C)} ${r1((x + y) / 2 - z)}`;
  const path = (d, cls = 'l') => `<path class="${cls}" pathLength="1" d="${d}"/>`;
  const line = (a, b, cls = 'l') => path(`M${at(...a)}L${at(...b)}`, cls);
  /* a flat drawing laid on a horizontal plane at height z, or standing on the two visible sides */
  const flat = (z, inner, x = 0, y = 0) => `<g transform="matrix(${C} .5 ${-C} .5 ${at(x, y, z).replace(' ', ' ')})">${inner}</g>`;
  /* extrude an outline: the sides that face us, then the top */
  const prism = (pts, z, h, cls = '') => {
    let s = '';
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; if ((b[1] - a[1]) - (b[0] - a[0]) > 0.01 && h) s += path(`M${at(...a, z)}L${at(...b, z)}L${at(...b, z + h)}L${at(...a, z + h)}Z`, `f ${b[1] - a[1] > Math.abs(b[0] - a[0]) ? 'fr' : 'fl'} ${cls}`); });
    return s + path(pts.map((p, i) => (i ? 'L' : 'M') + at(...p, z + h)).join('') + 'Z', `f ft ${cls}`);
  };
  const plate = (w, d, c, z, h, cls) => { const x = w / 2, y = d / 2; return prism([[-x + c, -y], [x - c, -y], [x, -y + c], [x, y - c], [x - c, y], [-x + c, y], [-x, y - c], [-x, -y + c]], z, h, cls); };
  const ell = (x, y, z, r, cls = 'l') => { const [X, Y] = at(x, y, z).split(' '); return `<ellipse class="${cls}" pathLength="1" cx="${X}" cy="${Y}" rx="${r1(r * 1.2247)}" ry="${r1(r * 0.7071)}"/>`; };
  const cyl = (x, y, z, r, h, cls = '') => { const [X, Y] = at(x, y, z).split(' ').map(Number), a = r1(r * 1.2247), b = r1(r * 0.7071); return path(`M${X - a} ${Y - h}V${Y}A${a} ${b} 0 0 0 ${X + a} ${Y}V${Y - h}`, `f fr ${cls}`) + ell(x, y, z + h, r, `f ft ${cls}`); };
  return { at, path, line, flat, prism, plate, ell, cyl };
})();

const { stepArt, stackArt } = (() => {
/* ---------- how we work: 240 x 160. s1, s2, s3: light, middle and dark side; w: a thick line ---------- */
const box = (x, y, w, d, h) => { const p = (a, b, c) => `${(x + (a - b) * 0.866).toFixed(1)} ${(y + (a + b) / 2 - c).toFixed(1)}`;
  return `<path class="s2" d="M${p(-w, d, h)}L${p(w, d, h)}L${p(w, d, 0)}L${p(-w, d, 0)}Z"/><path class="s3" d="M${p(w, d, h)}L${p(w, -d, h)}L${p(w, -d, 0)}L${p(w, d, 0)}Z"/><path class="s1" d="M${p(-w, -d, h)}L${p(w, -d, h)}L${p(w, d, h)}L${p(-w, d, h)}Z"/>`; };
const STEP_ART = [
  /* the place, marked on its floor */
  () => '<path class="w s3" d="M120 78L212 118L120 156L28 118Z"/><path class="s1 up" d="M120 120C98 90 80 72 80 44A40 40 0 0 1 160 44C160 72 142 90 120 120ZM120 60A15 15 0 1 0 120 30A15 15 0 1 0 120 60Z" fill-rule="evenodd"/>',
  /* the parts, one above the other */
  () => box(120, 116, 44, 44, 22) + box(120, 78, 44, 44, 8) + box(120, 44, 44, 44, 8),
  /* a test result between its limits */
  () => '<path class="w s3" d="M14 26H226M14 134H226"/><path class="w s1" d="M14 80C30 20 52 20 68 80S106 140 122 80S158 34 174 80S208 104 226 76"/>',
  /* the finished piece on its way */
  () => '<path class="s2" d="M22 30H146V116H22Z"/><path class="s1" d="M152 58H188L214 88V116H152Z"/><path class="s1" d="M44 134A17 17 0 1 0 78 134A17 17 0 1 0 44 134ZM162 134A17 17 0 1 0 196 134A17 17 0 1 0 162 134Z"/>'
];
const stepArt = i => `<svg class="art" viewBox="0 0 240 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${STEP_ART[i]()}</svg>`;

/* ---------- what we do: five plates, from the top of the object to its base. Contents play with --q. ---------- */
const qp = (d, a, t, c = 'q') => `<path class="${c}" pathLength="1" style="--a:${a};--d:${t}" d="${d}"/>`;
const gear = (r, n, turn = 0) => { let d = ''; for (let i = 0; i < n; i++) [[-0.17, 4.5], [0.17, 4.5], [0.31, -4.5], [0.69, -4.5]].forEach(([o, h], j) => { const a = ((i + o + turn) / n) * Math.PI * 2; d += `${i || j ? 'L' : 'M'}${(Math.cos(a) * (r + h)).toFixed(1)} ${(Math.sin(a) * (r + h)).toFixed(1)}`; }); return d + 'Z'; };
const wheel = (x, r, n, turn, to, hub) => [0, 2, 4, 6, 8, 10, 12, 14].map((z, i, all) => ISO.flat(10 + z, `<g class="turn" style="--to:${to}deg"><path class="${i === all.length - 1 ? 'f ft' : 'f side'}" d="${gear(r, n, turn)}"/>${i === all.length - 1 ? `<circle class="l" r="${r * 0.68}"/><path class="l" d="M${-r * 0.68} 0H${-hub}M${hub} 0H${r * 0.68}M0 ${-r * 0.68}V${-hub}M0 ${hub}V${r * 0.68}"/><circle class="f hubf" r="${hub}"/>` : ''}</g>`, x, 0)).join('');
/* side view of a cabin, the line the pencil follows */
const SKETCH = 'M-84 42V14C-82 2 -56 -6 -34 -10L2 -50H60C76 -48 84 -18 84 12V42H70A17 17 0 0 0 36 42H-32A17 17 0 0 0 -66 42H-84';
const TRACES = ['M34 -20H62L78 -36V-84', 'M34 0H92', 'M34 20H56L76 40V84', 'M-34 -20H-60L-78 -38V-84', 'M-34 0H-92', 'M-34 20H-56L-76 40V84', 'M0 -34V-92', 'M0 34V92'];
const LAMPS = [[78, -84], [92, 0], [76, 84], [-78, -84], [-92, 0], [-76, 84], [0, -92], [0, 92]];
const LAYER_ART = {
  form: () => ISO.flat(10, `<path class="grid" d="${[-72, -36, 0, 36, 72].map(v => `M-92 ${v}H92M${v} -92V92`).join('')}"/><path class="q" id="sketch" pathLength="1" style="--a:0;--d:.74" d="${SKETCH}"/>${qp('M-49 25A17 17 0 1 1 -49.1 25M53 25A17 17 0 1 1 52.9 25', 0.74, 0.12)}${qp('M8 -42H52L58 -14H-16Z', 0.8, 0.12, 'q ink')}${qp('M-84 74H84M-84 66V82M84 66V82', 0.88, 0.12, 'q ink')}`)
    + `<g class="pen"><g transform="rotate(24)"><path class="f fr" d="M-7 -20V-98A7 4 0 0 1 7 -98V-20Z"/><path class="f ft" d="M-7 -20L0 0L7 -20Z"/><path class="lead" d="M-2.4 -7L0 0L2.4 -7Z"/><path class="l" d="M-7 -88H7M-2 -20V-88"/></g></g>`,
  code: () => ISO.flat(10, `<rect class="screen" x="-92" y="-84" width="184" height="168" rx="10"/><path class="l" d="M-92 -58H92"/><circle class="bit" cx="-78" cy="-71" r="4"/><circle class="bit" cx="-65" cy="-71" r="4"/><circle class="bit" cx="-52" cy="-71" r="4"/>
    ${[['M-76 -38H-40', 1], ['M-28 -38H26', 0], ['M-56 -18H-12', 0], ['M0 -18H62', 0], ['M-36 2H-8', 1], ['M4 2H46', 0], ['M-36 22H34', 0], ['M-56 42H-24', 1], ['M-12 42H40', 0], ['M-76 62H-48', 0]].map(([d, am], i) => qp(d, (i * 0.09).toFixed(2), 0.085, `q code${am ? '' : ' ink'}`)).join('')}<path class="caret" d="M-36 54V70"/>`),
  elec: () => ISO.flat(10, `${TRACES.map(d => `<path class="tr" d="${d}"/>`).join('')}${TRACES.map((d, i) => qp(d, 0.08 + (i % 4) * 0.09, 0.42, 'q wide')).join('')}${LAMPS.map(([x, y]) => `<circle class="f" cx="${x}" cy="${y}" r="7"/>`).join('')}${LAMPS.map(([x, y], i) => `<circle class="on-lamp" style="--a:${(0.5 + (i % 4) * 0.09).toFixed(2)}" cx="${x}" cy="${y}" r="7"/>`).join('')}`)
    + ISO.prism([[-34, -34], [34, -34], [34, 34], [-34, 34]], 10, 14, 'chip') + ISO.flat(24, '<rect class="l" x="-22" y="-22" width="44" height="44" rx="4"/><circle class="bit" cx="-13" cy="-13" r="3"/>'),
  mech: () => wheel(-39, 60, 16, 0, 90, 13) + wheel(58.5, 37.5, 10, 0.5, -144, 9),
  make: ghost => { const post = x => ISO.prism([[x - 6, -6], [x + 6, -6], [x + 6, 6], [x - 6, 6]], 10, 112);
    return post(-96) + ISO.flat(10, '<rect class="l" x="-66" y="-66" width="132" height="132" rx="8"/>') + (ghost ? `<g class="ghost">${ISO.plate(108, 108, 16, 10, 21)}${ISO.cyl(0, 0, 31, 31, 42)}</g>` : '')
    + [0, 1, 2].map(i => `<g class="lay" style="--a:${(0.02 + i * 0.09).toFixed(2)}">${ISO.plate(108, 108, 16, 10 + i * 7, 7, 'made')}</g>`).join('') + [0, 1, 2, 3, 4, 5].map(i => `<g class="lay" style="--a:${(0.3 + i * 0.1).toFixed(2)}">${ISO.cyl(0, 0, 31 + i * 7, 30, 7, `made${i === 5 ? ' top' : ''}`)}</g>`).join('')
    + `<g class="gan">${ISO.prism([[-96, -5], [96, -5], [96, 5], [-96, 5]], 48, 9)}<g class="car">${ISO.prism([[-13, -13], [13, -13], [13, 13], [-13, 13]], 36, 30, 'head')}<path class="f noz" d="M-9 -30L0 -16L9 -30Z"/></g></g>` + post(96); },
  /* the stages: one object, a base with a round top, from the idea to the finished piece */
  idea: () => ISO.flat(10, `<path class="grid" d="${[-72, -36, 0, 36, 72].map(v => `M-92 ${v}H92M${v} -92V92`).join('')}"/>${qp('M-20 62H80A12 12 0 0 0 92 50V-72A12 12 0 0 0 80 -84H-80A12 12 0 0 0 -92 -72V50A12 12 0 0 0 -80 62H-52L-56 90Z', 0, 0.26, 'q ink')}<path class="q" id="sketch" pathLength="1" style="--a:0;--d:.74" d="M-58 40V14H-32V-46C-32 -62 32 -62 32 -46V14H58V40H-58"/>${qp('M-32 -46C-32 -34 32 -34 32 -46', 0.74, 0.1)}${qp('M-32 14H32M-46 27H-30', 0.82, 0.1, 'q ink')}`)
    + `<g class="pen"><g transform="rotate(24)"><path class="f fr" d="M-7 -20V-98A7 4 0 0 1 7 -98V-20Z"/><path class="f ft" d="M-7 -20L0 0L7 -20Z"/><path class="lead" d="M-2.4 -7L0 0L2.4 -7Z"/><path class="l" d="M-7 -88H7M-2 -20V-88"/></g></g>`,
  meas: () => ISO.flat(10, `<path class="grid" d="${[-72, -36, 0, 36, 72].map(v => `M-92 ${v}H92M${v} -92V92`).join('')}"/>${qp('M-54 74H54M-54 66V82M54 66V82', 0.06, 0.22)}${qp('M74 -54V54M66 -54H82M66 54H82', 0.26, 0.22)}`)
    + ISO.plate(108, 108, 16, 10, 21) + ISO.cyl(0, 0, 31, 31, 42)
    + qp(`M${ISO.at(66, -66, 10)}V${ISO.at(66, -66, 73).split(' ')[1]}M${ISO.at(60, -72, 73)}L${ISO.at(72, -60, 73)}`, 0.46, 0.2) + qp(`M${ISO.at(-22, 22, 73)}L${ISO.at(22, -22, 73)}`, 0.64, 0.14)
    + `<g class="ruler">${ISO.prism([[-88, 92], [88, 92], [88, 106], [-88, 106]], 10, 4)}${ISO.flat(14, `<path class="l" d="${[...Array(17)].map((_, i) => `M${-80 + i * 10} 92v${i % 4 ? 5 : 9}`).join('')}"/>`)}</g>`,
  proto: () => LAYER_ART.make(1),
  parts: () => `<g class="blow">${bits('')}</g>`,
  done: () => `<g class="join">${bits('made')}</g>` + qp((([x, y]) => `M${x - 26} ${y}A26 15 0 1 0 ${x + 26} ${y}A26 15 0 1 0 ${x - 26} ${y}`)(ISO.at(0, 0, 73).split(' ').map(Number)), 0.74, 0.2, 'q ring')
};
/* the pieces of the object, from its base to its top; --e: how far each one travels when it opens */
const bits = m => { const w = (e, x) => `<g class="bitx" style="--e:${e}">${x}</g>`;
  return w(0, ISO.plate(108, 108, 16, 10, 8, m)) + w(34, ISO.plate(88, 88, 8, 18, 3) + ISO.flat(21, `${['M16 -10H26L34 -18V-38', 'M16 10H38', 'M-16 -10H-38', 'M-16 10H-26L-34 18V38', 'M0 16V38'].map((d, i) => qp(d, 0.4 + i * 0.05, 0.25, 'q wide')).join('')}`) + ISO.prism([[-16, -16], [16, -16], [16, 16], [-16, 16]], 21, 5, 'chip'))
    + w(70, [22, 24, 26].map((z, i) => ISO.flat(z, `<g class="turn" style="--to:120deg"><path class="${i > 1 ? 'f ft' : 'f side'}" d="${gear(32, 12)}"/>${i > 1 ? '<circle class="f hubf" r="8"/>' : ''}</g>`)).join('')) + w(112, ISO.plate(108, 108, 16, 21, 10, m)) + w(146, ISO.cyl(0, 0, 31, 31, 42, m ? 'made top' : '')); };
const stackArt = acts => `<svg class="stack" viewBox="-215 -190 430 330" role="img" aria-label="Five layers of one object: ${acts.map(a => a[0]).join(', ')}. They close into a single object.">${acts.map((a, i) => [a, i]).reverse().map(([a, i]) => `<g class="ly" data-ly="${i}">${ISO.plate(220, 220, 20, 0, 10, 'base')}<g class="in">${LAYER_ART[a[2]]()}</g></g>`).join('')}</svg>`;
return { stepArt, stackArt };
})();
