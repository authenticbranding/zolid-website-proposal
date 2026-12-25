/* Zolid website: technical line drawings, built in isometric projection. One part travels through the seven steps of "How we work",
   and five plates, one per discipline, make up the object in "What we do". Nothing here is a picture file. */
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

/* the part: a base plate with four holes, and a boss with a bore */
const HOLES = [[-34, -34], [34, -34], [34, 34], [-34, 34]];
const partBase = (z, cls = '') => ISO.plate(100, 100, 14, z, 12, cls) + HOLES.map(([x, y]) => ISO.ell(x, y, z + 12, 5, 'l')).join('');
const partBoss = (z, cls = '', top = '') => ISO.cyl(0, 0, z, 26, 34, cls) + ISO.ell(0, 0, z + 34, 26, `f ft ${top}`) + ISO.ell(0, 0, z + 34, 14, 'f fb');
const partDone = (z = 0) => partBase(z, 'solid') + partBoss(z + 12, 'solid', 'lit');

const FLOOR = ISO.flat(0, '<path class="g" d="M-90 -90H90M-90 -45H90M-90 0H90M-90 45H90M-90 90H90M-90 -90V90M-45 -90V90M0 -90V90M45 -90V90M90 -90V90"/>');
const dim = (a, b, o) => { const A = a.map((v, i) => v + o[i]), B = b.map((v, i) => v + o[i]); return ISO.line(a, A, 'l t') + ISO.line(b, B, 'l t') + ISO.line(A, B, 'a'); };
const STEP_ART = [
  /* 1: an idea, still dashed, and the talk around it */
  () => `<g class="ghost">${partBase(0)}${partBoss(12)}</g>${[46, 66, 86].map((r, i) => `<g class="wave" style="--w:${i}">${ISO.ell(0, 0, 0, r, 'a')}</g>`).join('')}`,
  /* 2: the part measured, and a plane that reads it */
  () => `${partBase(0)}${partBoss(12)}${dim([-50, 50, 0], [50, 50, 0], [0, 26, 0])}${dim([50, -50, 0], [50, 50, 0], [26, 0, 0])}${dim([-50, 50, 0], [-50, 50, 46], [-20, 6, 0])}<g class="sweep">${ISO.plate(124, 124, 0, 0, 0, 'glass')}</g>`,
  /* 3: the written proposal, with the part on it */
  () => [0, 8, 16].map(z => ISO.prism([[-52, -70], [52, -70], [52, 70], [-52, 70]], z, 0)).join('') + ISO.flat(16, `<rect class="l" pathLength="1" x="-42" y="-60" width="50" height="50"/><circle class="l" pathLength="1" cx="-17" cy="-35" r="15"/><circle class="l" pathLength="1" cx="-17" cy="-35" r="7"/><path class="l" pathLength="1" d="M18 -58H42M18 -48H42M18 -38H34"/><path class="write" pathLength="1" d="M-42 6H42M-42 18H42M-42 30H20"/><path class="l" pathLength="1" d="M-42 48H-8M10 48H42"/><path class="tick" pathLength="1" d="M14 44L22 54L40 36"/>`),
  /* 4: the parts apart, on one axis */
  () => `${ISO.line([0, 0, 0], [0, 0, 128], 'd')}${partBase(-8)}<g class="lift" style="--l:-14px">${ISO.cyl(0, 0, 14, 32, 5)}${ISO.ell(0, 0, 19, 20, 'f fb')}</g><g class="lift" style="--l:-30px">${partBoss(28)}</g><g class="lift" style="--l:-46px">${HOLES.map(([x, y]) => ISO.line([x, y, 8], [x, y, 34], 'd') + ISO.cyl(x, y, 34, 5, 14, 'amb')).join('')}</g>`,
  /* 5: the prototype growing layer by layer under the tool */
  () => `${ISO.plate(140, 140, 6, -8, 6)}${partBase(0)}<g class="layers">${[0, 1, 2, 3, 4, 5].map(i => `<g style="--w:${i}">${ISO.cyl(0, 0, 12 + i * 5, 26, 5)}</g>`).join('')}</g><g class="tool">${ISO.line([-70, 0, 92], [70, 0, 92], 'l')}${ISO.line([-70, 0, 97], [70, 0, 97], 'l')}<g class="head">${ISO.prism([[-11, -11], [11, -11], [11, 11], [-11, 11]], 74, 26)}${ISO.path(`M${ISO.at(-5, 5, 74)}L${ISO.at(0, 0, 60)}L${ISO.at(5, -5, 74)}`, 'a')}</g></g>`,
  /* 6: the finished part, set down in its place */
  () => `${ISO.plate(150, 150, 10, -12, 10)}${ISO.plate(108, 108, 16, -2, 0, 'seat')}<g class="land">${HOLES.map(([x, y]) => ISO.line([x * 1.4, y * 1.4, 0], [x * 1.4, y * 1.4, 30], 'd')).join('')}${partDone()}</g>`,
  /* 7: the part in use, and the ring that keeps coming back to it */
  () => `${ISO.flat(0, '<g class="spin"><circle class="d" r="84"/><path class="arc" d="M84 0A84 84 0 0 1 0 84"/><path class="arc" d="M-84 0A84 84 0 0 1 0 -84"/><path class="arc" d="M10 74L0 84L10 94M-10 -74L0 -84L-10 -94"/></g>')}${partDone()}`
];
const stepArt = i => `<svg class="art art-${i + 1}" viewBox="-122 -134 244 216" aria-hidden="true">${FLOOR}${STEP_ART[i]()}</svg>`;

/* What we do: five plates, bottom to top. They start apart and close into one object. */
const gear = (r, n) => { let d = ''; for (let i = 0; i < n * 4; i++) { const a = (i / (n * 4)) * Math.PI * 2, R = i % 4 < 2 ? r : r - 7; d += `${i ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; } return d + 'Z'; };
const LAYER_ART = {
  make: () => ISO.plate(220, 220, 18, 0, 18) + ISO.flat(18, `${[92, 76, 60, 44, 28].map(r => `<rect class="l" pathLength="1" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="${r * 0.35}"/>`).join('')}<rect class="trace" pathLength="1" x="-76" y="-76" width="152" height="152" rx="26"/><rect class="trace two" pathLength="1" x="-44" y="-44" width="88" height="88" rx="15"/>`),
  mech: () => ISO.plate(220, 220, 18, 0, 8) + ISO.flat(8, `<g transform="translate(-34 -8)"><g class="spin"><path class="l" pathLength="1" d="${gear(52, 16)}"/><circle class="l" pathLength="1" r="34"/><circle class="a" pathLength="1" r="12"/><path class="l" pathLength="1" d="M-34 0H-12M12 0H34M0 -34V-12M0 12V34"/></g></g><g transform="translate(47 22)"><g class="spin back"><path class="l" pathLength="1" d="${gear(35, 10)}"/><circle class="a" pathLength="1" r="9"/></g></g>${[[-92, -92], [92, -92], [92, 92], [-92, 92]].map(([x, y]) => `<circle class="l" pathLength="1" cx="${x}" cy="${y}" r="7"/>`).join('')}`),
  elec: () => ISO.plate(220, 220, 18, 0, 5) + ISO.flat(5, `<path class="l" pathLength="1" d="M-92 -60H-44L-28 -44M-92 -36H-50L-34 -22M-92 60H-56L-28 34M28 -34L52 -60H92M34 0H92M28 34L46 52V92M0 34V92M-14 -34V-92M14 -34V-70L30 -92"/><path class="trace" pathLength="1" d="M-92 60H-56L-28 34"/><path class="trace two" pathLength="1" d="M34 0H92"/><path class="trace" pathLength="1" d="M-14 -34V-92"/>${[[-92, -60], [-92, -36], [-92, 60], [92, -60], [92, 0], [46, 92], [0, 92], [-14, -92], [30, -92]].map(([x, y]) => `<circle class="l" pathLength="1" cx="${x}" cy="${y}" r="4"/>`).join('')}`) + ISO.prism([[-34, -34], [34, -34], [34, 34], [-34, 34]], 5, 10, 'chip') + ISO.prism([[56, 56], [84, 56], [84, 84], [56, 84]], 5, 7) + ISO.cyl(-70, 14, 5, 9, 16) + ISO.cyl(68, -84, 5, 9, 16),
  code: () => ISO.plate(220, 220, 18, 0, 3) + ISO.flat(3, `<path class="l" pathLength="1" d="M-92 -78H-40M-28 -78H36"/><path class="l" pathLength="1" d="M-72 -54H-20M-8 -54H60M72 -54H88"/><path class="a" pathLength="1" d="M-52 -30H10M22 -30H50"/><path class="l" pathLength="1" d="M-52 -6H-22M-10 -6H76"/><path class="l" pathLength="1" d="M-72 18H4"/><path class="l" pathLength="1" d="M-92 42H-64"/><path class="l" pathLength="1" d="M-92 74H-52M-40 74H20"/><path class="blink" d="M32 64V84"/>`),
  form: () => ISO.plate(220, 220, 40, 0, 12) + ISO.flat(12, `<rect class="l" pathLength="1" x="-82" y="-82" width="164" height="100" rx="14"/><path class="a" pathLength="1" d="M-66 -6C-30 -6 -34 -62 4 -62S40 -20 66 -20"/><circle class="l" pathLength="1" cx="-66" cy="-6" r="4"/><circle class="l" pathLength="1" cx="66" cy="-20" r="4"/><path class="d" d="M4 -62H-40M4 -62H48"/><circle class="l" pathLength="1" cx="-50" cy="58" r="22"/><circle class="l" pathLength="1" cx="-50" cy="58" r="14"/><path class="a" pathLength="1" d="M-50 44V52"/><path class="l" pathLength="1" d="M4 50H82M4 68H60"/>`)
};
/* k of the plate at the top comes first in the list, so the plates are drawn from the last to the first */
const stackArt = acts => `<svg class="stack" viewBox="-205 -452 410 580" role="img" aria-label="Five plates, one for each discipline, that close into a single object"><g class="body"><path class="axis" d="M0 104V-440"/>${acts.map((a, i) => [a, i]).reverse().map(([a, i]) => `<g class="ly" data-ly="${i}" style="--k:${acts.length - 1 - i}">${LAYER_ART[a[2]]()}</g>`).join('')}</g></svg>`;
