/* Zolid website: line drawings, built in code. Five plates, one per discipline, for "What we do": each one plays with the scroll (--q, 0 to 1).
   Seven plain drawings for "How we work": one object, a cube, goes from an idea in a conversation to a finished piece that is looked after. */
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
/* ---------- how we work: 240 x 160, front view. l line, f filled shape, a amber, m quiet detail ---------- */
const L = (d, c = 'l') => `<path class="${/lim|idea/.test(c) ? c : 'p ' + c}" pathLength="1" d="${d}"/>`;
const cube = (x, y, r, c = '') => { const L = (d, k) => `<path class="${c === 'idea' ? '' : 'p '}${k}" pathLength="1" d="${d}"/>`; const a = +(r * 0.866).toFixed(1), b = r / 2;
  return `<g class="cube ${c}">${L(`M${x - a} ${y - b}L${x} ${y}V${y + r}L${x - a} ${y + b}Z`, 'f c1')}${L(`M${x + a} ${y - b}L${x} ${y}V${y + r}L${x + a} ${y + b}Z`, 'f c2')}${L(`M${x} ${y - r}L${x + a} ${y - b}L${x} ${y}L${x - a} ${y - b}Z`, 'f c3')}</g>`; };
const pin = (x, y, r) => L(`M${x} ${y}C${x - r * 0.5} ${y - r} ${x - r} ${y - r * 1.4} ${x - r} ${y - r * 2}A${r} ${r} 0 0 1 ${x + r} ${y - r * 2}C${x + r} ${y - r * 1.4} ${x + r * 0.5} ${y - r} ${x} ${y}Z`, 'f af') + `<circle class="dot" cx="${x}" cy="${y - r * 2}" r="${r * 0.36}"/>`;
const tick = (x, y) => L(`M${x} ${y}l4 4 8-9`, 'a last');
const STEP_ART = [
  /* a conversation: the idea in one bubble, the answer in the other */
  () => L('M22 10H138a10 10 0 0 1 10 10V92a10 10 0 0 1-10 10H52L34 120V102H22a10 10 0 0 1-10-10V20a10 10 0 0 1 10-10Z', 'f') + cube(80, 56, 32, 'idea') + L('M130 78H218a10 10 0 0 1 10 10V126a10 10 0 0 1-10 10H212V152L194 136H130a10 10 0 0 1-10-10V88a10 10 0 0 1 10-10Z', 'f') + L('M138 98H210M138 114H184', 'm'),
  /* the plan of the place, its measures, the spot, and what has been checked */
  () => L('M12 12H156V128H112M88 128H12V12', 'l wall') + L('M88 128V104A24 24 0 0 1 112 128', 'm') + L('M12 60H52M76 60H92V12', 'l') + L('M112 28H144V52H112Z', 'm') + L('M12 144H156M12 139V149M156 139V149', 'm') + pin(84, 104, 15) + [32, 66, 100].map(y => tick(176, y) + L(`M198 ${y}H228`, 'm')).join(''),
  /* the document: scope, deliverables, timeline, cost */
  () => L('M76 14H188V154', 'm') + L('M52 6H148L172 30V146H52Z', 'f') + L('M148 6V30H172', 'l') + L('M66 26H112', 'l big') + tick(66, 47) + L('M86 47H152', 'm') + tick(66, 65) + L('M86 65H140', 'm') + L('M66 84H100', 'bar') + L('M88 95H128', 'bar') + L('M116 106H158', 'bar') + L('M66 120H158', 'm') + L('M66 133H104', 'm') + '<text class="eur" x="158" y="139" text-anchor="end">€</text>',
  /* the parts, one above the other on the axis that joins them */
  () => `<g transform="translate(104 104) scale(.62)">${ISO.line([0, 0, -8], [0, 0, 150], 'axis')}${ISO.prism([[-50, -50], [50, -50], [50, 50], [-50, 50]], -34, 40)}${ISO.flat(6, '<rect class="f hole" pathLength="1" x="-36" y="-36" width="72" height="72"/>')}${ISO.cyl(0, 0, 44, 25, 24, 'amb')}${ISO.prism([[-50, -50], [50, -50], [50, 50], [-50, 50]], 98, 10)}${[[-38, -38], [38, -38], [38, 38], [-38, 38]].map(([x, y]) => ISO.ell(x, y, 108, 4)).join('')}</g>` + [[156, 30], [132, 76], [158, 112]].map(([x, y]) => `<circle class="dot2" cx="${x}" cy="${y}" r="2.6"/>` + L(`M${x} ${y}H190`, 'm') + L(`M198 ${y - 4}H228M198 ${y + 5}H218`, 'm')).join(''),
  /* the prototype wired to a test, its curve inside the limits */
  () => L('M8 140H232', 'l') + cube(48, 104, 34, 'proto') + L('M78 116H96V78H112', 'a wire') + L('M118 20H226a6 6 0 0 1 6 6V108a6 6 0 0 1-6 6H118a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6Z', 'f') + L('M172 114V140M150 140H194', 'l') + L('M124 44H220M124 90H220', 'lim') + L('M124 68C132 40 140 44 148 66S164 92 173 68S188 52 196 66S210 74 220 67', 'a last'),
  /* the finished piece on its way to where it will work */
  () => L('M4 134H236', 'l') + L('M14 28H140V120H14Z', 'f') + cube(77, 76, 32, 'done') + L('M140 54H172L196 84V120H140Z', 'f') + L('M150 64H168L184 84H150Z', 'm') + '<g>' + [44, 164].map(x => `<circle class="p f" pathLength="1" cx="${x}" cy="120" r="14"/><circle class="p l" pathLength="1" cx="${x}" cy="120" r="5"/>`).join('') + '</g>' + pin(220, 128, 11),
  /* the piece, with someone who answers for it */
  () => cube(120, 88, 32, 'done') + L('M58 92V74A62 62 0 0 1 182 74V92', 'l big') + L('M50 76H60a6 6 0 0 1 6 6V108a6 6 0 0 1-6 6H50a8 8 0 0 1-8-8V84a8 8 0 0 1 8-8Z', 'f') + L('M180 76H190a8 8 0 0 1 8 8V106a8 8 0 0 1-8 8H180a6 6 0 0 1-6-6V82a6 6 0 0 1 6-6Z', 'f') + L('M186 114V126A16 16 0 0 1 170 142H140', 'a') + L('M126 136H138a6 6 0 0 1 0 12H126a6 6 0 0 1 0-12Z', 'f af')
];
const stepArt = i => `<svg class="art" viewBox="0 0 240 160" aria-hidden="true">${STEP_ART[i]()}</svg>`;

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
  make: () => { const post = x => ISO.prism([[x - 6, -6], [x + 6, -6], [x + 6, 6], [x - 6, 6]], 10, 112);
    return post(-96) + ISO.flat(10, '<rect class="l" x="-66" y="-66" width="132" height="132" rx="8"/>')
    + [0, 1, 2].map(i => `<g class="lay" style="--a:${(0.02 + i * 0.09).toFixed(2)}">${ISO.plate(108, 108, 16, 10 + i * 7, 7, 'made')}</g>`).join('') + [0, 1, 2, 3, 4, 5].map(i => `<g class="lay" style="--a:${(0.3 + i * 0.1).toFixed(2)}">${ISO.cyl(0, 0, 31 + i * 7, 30, 7, `made${i === 5 ? ' top' : ''}`)}</g>`).join('')
    + `<g class="gan">${ISO.prism([[-96, -5], [96, -5], [96, 5], [-96, 5]], 48, 9)}<g class="car">${ISO.prism([[-13, -13], [13, -13], [13, 13], [-13, 13]], 36, 30, 'head')}<path class="f noz" d="M-9 -30L0 -16L9 -30Z"/></g></g>` + post(96); }
};
const stackArt = acts => `<svg class="stack" viewBox="-215 -190 430 330" role="img" aria-label="Five plates, one for each discipline: ${acts.map(a => a[0]).join(', ')}. They close into a single object.">${acts.map((a, i) => [a, i]).reverse().map(([a, i]) => `<g class="ly" data-ly="${i}">${ISO.plate(220, 220, 20, 0, 10, 'base')}<g class="in">${LAYER_ART[a[2]]()}</g></g>`).join('')}</svg>`;
return { stepArt, stackArt };
})();
