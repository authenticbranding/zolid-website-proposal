/* Zolid website, version a: the first screen. The retractable screen mount Zolid built for a bank, from its first sketch to the room where it works.
   The page opens by itself with the sketch, traced line by line (trace.js, img/hero-lines.json: taken from this very model, so both coincide), and the sketch
   becomes the metal prototype. The scroll does the rest, without a cut: the screen covers the front, the housing closes over the screw, the rails, the shafts
   and the motor, the wall closes around it until the screen is one with the wood, and then the screen comes out of the wall, down to the people, and lights up.
   The arms are solved: the carriage goes where its struts take it. */
import { PI, std, M, glow, slab, mesh, cyl, grp, canvas, ground, join, cl, ss, mix, rnd, common, breath, warmUp, isDisc, T } from './kit3d.js?v=42';

const H = 5.1, AY = 2.42, UPR = 0.62, AZ = 0.56, CZ = 0.5, L = 1.5, SM = 0.7, SL = 0.92, SW = 4.2, SH = 2.36, NX = 4, NY = 3, FY = 0.14, CW = 0.98, CH = 6.06, CF = 0.5;
const own = (m, o) => Object.assign(m.clone(), o || {});

const bx = (on, m, w, h, d, x, y, z, r = 0.03) => mesh(slab(w, d, h, r, Math.min(0.018, h / 3, w / 3, d / 3)), m, x, y, z, on);
const rod = (on, m, r, h, x, y, z, r2 = r, n = 32) => cyl(on, m, r, h, x, y, z, n, r2);
const pin = (on, m, r, w, x, y, z) => { const o = rod(on, m, r, w, 0, 0, 0); o.rotation.z = PI / 2; o.position.set(x, y, z); return o; }; // a cylinder across, centred on x
const limb = (on, m, len, r1, r2, w, x, holes = 0) => { const mk = P => { const s = new P(); s.absarc(0, 0, r1, PI / 2, PI * 1.5); s.absarc(len, 0, r2, -PI / 2, PI / 2); s.closePath(); return s; }, s = mk(T.Shape); for (let i = 0; i < holes; i++) { const p = new T.Path(), a = len * (0.17 + i * 0.66 / holes), b = a + len * 0.46 / holes, r = Math.min(r1, r2) * 0.46; p.absarc(a, 0, r, PI / 2, PI * 1.5); p.absarc(b, 0, r, -PI / 2, PI / 2); p.closePath(); s.holes.push(p); }
  const g = new T.ExtrudeGeometry(s, { depth: w - 0.028, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 3, curveSegments: 16 }); g.translate(0, 0, 0.014 - w / 2); g.rotateY(-PI / 2); return mesh(g, m, x, 0, 0, on); };

/* what the screen shows: it wakes up cell by cell, then the mark over a slow wave of light */
const TW = 1024, TH = 576; let logo; const loadLogo = () => new Promise(r => { const i = new Image(); i.onload = () => { logo = i; r(); }; i.onerror = () => r(); i.src = IMG + 'logo-white.png'; });
const CELL = 32, order = [...Array(TW / CELL * TH / CELL)].map(() => rnd());
const picture = (x, on, t) => {
  x.globalAlpha = 1; x.fillStyle = '#0b0c0e'; x.fillRect(0, 0, TW, TH); if (on <= 0) return;
  for (let i = 0; i < 64; i++) for (let j = 0; j < 36; j++) { const h = 0.3 + 0.14 * Math.sin(i * 0.13 + t * 0.5) + 0.09 * Math.sin(i * 0.29 - t * 0.35), y = 1 - j / 36, k = cl((h - y) * 5.5 + 0.25 * Math.sin(i * 0.5 + j * 0.7 + t)); const s = 13 * k; if (s < 1.5) continue; x.fillStyle = y < h * 0.45 ? '#ffb52e' : y < h * 0.8 ? '#dd9620' : '#96651a'; x.fillRect(i * 16 + 8 - s / 2, j * 16 + 8 - s / 2, s, s); }
  if (logo) { const w = 500, h = w * logo.height / logo.width; x.globalAlpha = ss(0.55, 0.95, on); x.drawImage(logo, (TW - w) / 2, TH * 0.36 - h / 2, w, h); x.globalAlpha = 1; }
  if (on < 1) order.forEach((o, n) => { const i = n % (TW / CELL), j = Math.floor(n / (TW / CELL)), k = (on * 1.75 - (i / 32 * 0.55 + o * 0.42)) / 0.3; if (k >= 1) return; x.fillStyle = k <= 0 ? '#0b0c0e' : `rgba(255,190,70,${(1 - k).toFixed(2)})`; x.fillRect(i * CELL, j * CELL, CELL, CELL); });
  x.fillStyle = 'rgba(0,0,0,.34)'; for (let i = 0; i <= 128; i++) x.fillRect(i * 8, 0, 1.6, TH); for (let j = 0; j <= 72; j++) x.fillRect(0, j * 8, TW, 1.6);
};

function mount3d(scene) {
  const G = grp(scene), O = grp(G), m = { alu: own(M.alu, { roughness: 0.34 }), steel: own(M.steel, { roughness: 0.4 }), dark: own(M.dark, { metalness: 0.78, roughness: 0.4 }), black: own(M.black), amber: own(M.amber), gold: own(M.paint) }; m.alu.color.set('#d6d8db'); m.steel.color.set('#a5a8ac'); m.dark.color.set('#5a5d63'); m.black.color.set('#25262a');
  const floor = ground(G, 4.4, 0.12); floor.a.scale.setScalar(0.52);
  /* the mast */
  const mast = grp(O); bx(mast, m.black, 1.7, 0.12, 0.62, 0, 0, 0.04, 0.05); bx(mast, m.dark, 1.36, H, 0.16, 0, 0.12, -0.1, 0.05); [-0.6, 0.6].forEach(x => bx(mast, m.alu, 0.13, H - 0.1, 0.24, x, 0.12, 0.08, 0.02)); [-0.31, 0.31].forEach(x => { bx(mast, m.black, 0.16, 2.75, 0.06, x, 2.45, 0.0, 0.02); bx(mast, m.steel, 0.09, 2.7, 0.12, x, 2.48, 0.05, 0.02); });
  for (let i = 0; i < 6; i++) [-0.6, 0.6].forEach(x => pinz(mast, m.steel, x, 0.45 + i * 0.86, 0.2));
  const thread = canvas(32, 32, x => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, 32, 32); x.fillStyle = '#55575c'; for (let i = -1; i < 2; i++) { x.beginPath(); x.moveTo(0, i * 32 + 14); x.lineTo(32, i * 32 + 30); x.lineTo(32, i * 32 + 44); x.lineTo(0, i * 32 + 28); x.fill(); } }); thread.wrapS = thread.wrapT = T.RepeatWrapping; thread.repeat.set(1, 30);
  const sm = own(M.alu); sm.map = thread; const screw = rod(mast, sm, 0.062, 2.75, 0, 2.45, 0.2); [2.3, 5.0].forEach(y => bx(mast, m.alu, 0.86, 0.2, 0.32, 0, y, 0.12, 0.04));
  /* the motor on top, and its coupling */
  const mot = grp(mast, 0, 5.2, 0.2); bx(mot, m.dark, 0.5, 0.16, 0.44, 0, 0, 0, 0.05); rod(mot, m.amber, 0.215, 0.44, 0, 0.16, 0, 0.215, 48); [0.24, 0.34, 0.44].forEach(y => rod(mot, m.black, 0.225, 0.035, 0, y, 0, 0.225, 48)); rod(mot, m.black, 0.18, 0.1, 0, 0.6, 0, 0.16, 48);
  /* the control box, with its light */
  const lamp = glow(0.2); const ctl = grp(mast, 0.25, 0.9, 0.06); bx(ctl, m.black, 0.5, 0.9, 0.24, 0, 0, 0.05, 0.03); mesh(slab(0.05, 0.02, 0.5, 0.008, 0.004), lamp, 0.15, 0.2, 0.17, ctl);
  /* the bracket the arms turn on */
  const foot = grp(mast, 0, AY, 0); [-0.47, 0.47].forEach(x => bx(foot, m.dark, 0.1, UPR + 0.46, 0.66, x, -0.23, 0.34, 0.06)); bx(foot, m.dark, 0.9, 0.14, 0.1, 0, -0.2, 0.12, 0.02); [0, UPR].forEach(y => { pin(foot, m.steel, 0.07, 1.08, 0, y, AZ); [-0.535, 0.535].forEach(x => pin(foot, m.gold, 0.105, 0.03, x, y, AZ)); });
  /* the carriage and its struts */
  const car = grp(O); bx(car, m.alu, 0.82, 0.52, 0.09, 0, -0.26, 0.24, 0.05); [-0.31, 0.31].forEach(x => [-0.22, 0.04].forEach(y => bx(car, m.dark, 0.2, 0.18, 0.13, x, y, 0.14, 0.03))); [-0.2, 0.2].forEach(x => bx(car, m.dark, 0.07, 0.26, 0.32, x, -0.13, CZ - 0.06, 0.03)); pin(car, m.steel, 0.055, 0.56, 0, 0, CZ); [-0.285, 0.285].forEach(x => pin(car, m.gold, 0.085, 0.03, x, 0, CZ));
  const strut = grp(O); [-0.11, 0.11].forEach(x => { const a = rod(strut, m.black, 0.068, SL * 0.62, 0, 0, 0); a.rotation.x = PI / 2; a.position.set(x, 0, SL * 0.37); const b = rod(strut, m.steel, 0.036, SL * 0.4, 0, 0, 0); b.rotation.x = PI / 2; b.position.set(x, 0, SL * 0.8); const c = rod(strut, m.amber, 0.076, 0.07, 0, 0, 0); c.rotation.x = PI / 2; c.position.set(x, 0, SL * 0.66); limb(strut, m.steel, 0.02, 0.09, 0.09, 0.08, x); });
  /* two pairs of parallel arms */
  const arms = [0, UPR].map((y, i) => { const g = grp(O, 0, AY + y, AZ); [-0.35, 0.35].forEach(x => limb(g, m.alu, L, 0.135, 0.115, 0.085, x, 4)); pin(g, m.steel, 0.045, 0.7, 0, 0, L * 0.5); if (i) { pin(g, m.steel, 0.05, 0.7, 0, 0, SM); [-0.11, 0.11].forEach(x => pin(g, m.dark, 0.1, 0.1, x, 0, SM)); } return g; });
  /* the head: it stays upright because the arms are parallel, and turns the screen */
  const head = grp(O); [-0.47, 0.47].forEach(x => bx(head, m.dark, 0.09, UPR + 0.4, 0.34, x, -0.2, 0.05, 0.05)); bx(head, m.dark, 1.02, UPR + 0.4, 0.06, 0, -0.2, 0.19, 0.03); [0, UPR].forEach(y => { pin(head, m.steel, 0.06, 1.05, 0, y, 0); [-0.525, 0.525].forEach(x => pin(head, m.gold, 0.095, 0.03, x, y, 0)); });
  const pan = grp(head, 0, UPR / 2, 0.1); bx(pan, m.dark, 0.9, 0.7, 0.06, 0, -0.35, 0.16, 0.04);
  /* the frame */
  const fr = grp(pan, 0, 0, 0.26), hw = SW / 2, hh = SH / 2; [-1, -0.34, 0.34, 1].forEach(k => bx(fr, m.alu, 0.08, SH - 0.1, 0.09, k * (hw - 0.09), -hh + 0.05, 0, 0.015)); [-1, -0.33, 0.33, 1].forEach(k => bx(fr, m.alu, SW - 0.1, 0.075, 0.07, 0, k * (hh - 0.09) - 0.037, 0.05, 0.015)); [-1, 1].forEach(a => [-1, 1].forEach(b => bx(fr, m.dark, 0.24, 0.24, 0.03, a * (hw - 0.15), b * (hh - 0.15) - 0.12, 0.09, 0.03)));
  /* the LED modules */
  const tex = canvas(TW, TH, x => picture(x, 0, 0)); tex.anisotropy = 8; const lit = new T.MeshStandardMaterial({ color: '#0a0b0d', roughness: 0.34, metalness: 0.1, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 1.35 }), cw = SW / NX, ch = SH / NY;
  const mods = [...Array(NX * NY)].map((_, n) => { const i = n % NX, j = Math.floor(n / NX), g = grp(fr, (i + 0.5) * cw - hw, (j + 0.5) * ch - hh, 0.1); g.at = g.position.clone(); const b = mesh(slab(cw - 0.004, ch - 0.004, 0.1, 0.006, 0.003), M.black, 0, 0, 0, g); b.rotation.x = PI / 2; const bk = mesh(slab(cw * 0.5, ch * 0.4, 0.05, 0.03, 0.01), M.alu, 0, 0, -0.045, g); bk.rotation.x = PI / 2; const pg = new T.PlaneGeometry(cw - 0.008, ch - 0.008), uv = pg.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (i + uv.getX(k)) / NX, (j + uv.getY(k)) / NY); const f = new T.Mesh(pg, lit); f.position.z = 0.102; f.receiveShadow = true; g.add(f); g.k = (NX - 1 - i) + (NY - 1 - j) * 0.6; return g; });
  /* the cable chain */
  const NL = 40, chain = new T.InstancedMesh(slab(0.2, 0.085, 0.05, 0.014, 0.008), m.black, NL), q4 = new T.Matrix4(), LC = 2.5, RC = 0.14, X0 = 0.72, Y0 = 3.3; chain.castShadow = true; chain.frustumCulled = false; O.add(chain); const arm = grp(car); bx(arm, m.dark, 0.7, 0.07, 0.06, 0.72, -0.03, 0.27, 0.01);
  /* the finish: a dark frame around the screen, and a housing that closes over the mechanics from the floor up. What goes through it is the arms: between its two halves a pleated band opens only where the carriage is. */
  const coat = new T.MeshStandardMaterial({ color: '#33322f', metalness: 0.15, roughness: 0.6 }), pleat = new T.MeshStandardMaterial({ color: '#1f1e1d', metalness: 0, roughness: 0.9 }), NC = 7, ch1 = CH / NC, half = x => { const g = new T.Shape(); [[0.6, CF], [CW, CF], [CW, -0.27], [0, -0.27], [0, -0.22], [CW - 0.05, -0.22], [CW - 0.05, CF - 0.05], [0.6, CF - 0.05]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a * x, -b)); g.closePath(); const e = new T.ExtrudeGeometry(g, { depth: ch1 - 0.001, bevelEnabled: false }); e.rotateX(-PI / 2); return e; };
  const halves = [-1, 1].map(x => ({ x, g: half(x) })), shells = [...Array(NC)].flatMap((_, j) => halves.map(({ x, g }) => { const p = grp(O, 0, j * ch1, 0); mesh(g, coat, 0, 0, 0, p); if (j === NC - 1) bx(p, coat, CW, 0.03, CF + 0.27, x * CW / 2, ch1 - 0.03, (CF - 0.27) / 2, 0.01); p.x = x; p.k = j / NC; return p; }));
  const NP = 90, ph = CH / NP * 1.06, fold = new T.CylinderGeometry(ph / 2, ph / 2, 1.2, 10).rotateZ(PI / 2).scale(1, 1, 0.04 / ph).translate(0, ph / 2, 0), pleats = new T.InstancedMesh(fold, pleat, NP), pm = new T.Matrix4(); pleats.frustumCulled = false; pleats.castShadow = pleats.receiveShadow = true; O.add(pleats);
  const rim = grp(fr), rs = new T.Shape(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => rs[i ? 'lineTo' : 'moveTo'](a * (hw + 0.045), b * (hh + 0.045))); rs.closePath(); const rh = new T.Path(); [[-1, -1], [-1, 1], [1, 1], [1, -1]].forEach(([a, b], i) => rh[i ? 'lineTo' : 'moveTo'](a * (hw + 0.004), b * (hh + 0.004))); rh.closePath(); rs.holes.push(rh); mesh(new T.ExtrudeGeometry(rs, { depth: 0.27, bevelEnabled: false }), coat, 0, 0, -0.06, rim); const back = mesh(slab(SW, SH, 0.03, 0.02, 0.005), coat, 0, 0, -0.06, rim); back.rotation.x = PI / 2; const edge = glow(0); bx(rim, edge, SW - 0.2, 0.02, 0.06, 0, -hh - 0.062, 0.04, 0.008);
  const room = meeting(O);
  join(O);
  const TH0 = 86, TH1 = -12;
  let last = -1, wasOn = -1; const bare = ['alu', 'steel', 'dark', 'amber', 'gold'].map(k => ({ m: m[k], c: m[k].color.clone(), me: m[k].metalness, r: m[k].roughness })), paint = new T.Color('#26282c'); let coated = -1;
  /* i: it lets go, by itself; s: what the scroll has done; t: seconds */
  return { G, O, set(i, s, t) {
    const e = 0.06 * ss(0, 1, i) * (1 - ss(0.1, 0.3, s)) + ss(0.5, 0.74, s), a = mix(TH0, TH1, e) * PI / 180, c = Math.cos(a), n = Math.sin(a);
    arms.forEach(g => g.rotation.x = -a); head.position.set(0, AY + n * L, AZ + c * L); const py = AY + UPR + n * SM, pz = AZ + c * SM, yc = py + Math.sqrt(SL * SL - (pz - CZ) ** 2); car.position.y = yc; strut.position.set(0, yc, CZ); strut.rotation.x = Math.atan2(yc - py, pz - CZ); thread.offset.y = -yc * 11; lamp.emissiveIntensity = 0.5 + 1.6 * (0.5 + 0.5 * Math.sin(t * 4));
    O.rotation.y = mix(mix(-0.98, -0.8, ss(0, 0.45, s)), -0.5, ss(0.42, 0.95, s));
    mods.forEach(g => { const k = ss(0, 1, (s - 0.01 - g.k * 0.02) / 0.08); g.visible = k > 0; g.position.set(g.at.x + (1 - k) * 0.25, g.at.y + (1 - k) * 0.3, g.at.z + (1 - k) * 0.95); g.scale.setScalar(Math.max(0.001, ss(0, 0.35, k))); });
    const rk = ss(0.17, 0.24, s); rim.visible = rk > 0; rim.position.z = (1 - rk) * 0.8; rim.scale.set(mix(1.08, 1, rk), mix(1.08, 1, rk), 1);
    shells.forEach(p => { const k = ss(0, 1, (s - 0.14 - p.k * 0.11) / 0.07); p.visible = k > 0; p.position.x = p.x * (1 - k) * 0.9; p.scale.setScalar(Math.max(0.001, ss(0, 0.45, k))); });
    pleats.visible = s > 0.17; if (pleats.visible) { for (let k = 0; k < NP; k++) { const y = (k + 0.5) / NP * CH, d = Math.abs(y - yc) - 0.36, q = ss(0, 1, (s - 0.16 - k / NP * 0.11) / 0.05) * ss(0, 0.1, d); pm.makeScale(Math.max(0.001, q), 1, 1).setPosition(0, y - CH / NP / 2, CF - 0.05); pleats.setMatrixAt(k, pm); } pleats.instanceMatrix.needsUpdate = true; }
    const ck = Math.round(ss(0.18, 0.32, s) * 50) / 50; if (ck !== coated) { coated = ck; bare.forEach(o => { o.m.color.copy(o.c).lerp(paint, ck); o.m.metalness = mix(o.me, 0.35, ck); o.m.roughness = mix(o.r, 0.52, ck); }); }
    const yb = (Y0 + yc - LC + PI * RC) / 2 + RC, l1 = Math.max(0, Y0 - yb), l2 = PI * RC; for (let k = 0; k < NL; k++) { const d = (k + 0.5) / NL * (l1 + l2 + Math.max(0, yc - yb)); let x, y, r = 0; if (d < l1) { x = 0; y = Y0 - d; } else if (d < l1 + l2) { r = (d - l1) / RC; x = RC - Math.cos(r) * RC; y = yb - Math.sin(r) * RC; } else { x = 2 * RC; y = yb + d - l1 - l2; } q4.makeRotationZ(r); q4.setPosition(X0 + 0.08 + x, y, 0.27); chain.setMatrixAt(k, q4); } chain.instanceMatrix.needsUpdate = true; chain.visible = arm.visible = s < 0.31;
    const on = cl((s - 0.68) / 0.13); if (on !== wasOn || (on > 0 && t - last > 0.045)) { last = t; wasOn = on; picture(tex.x, on, t); tex.needsUpdate = true; } edge.emissiveIntensity = 1.5 * ss(0.5, 1, on);
    room.set(s, t);
  } };
}
/* where it works: a meeting room with the screen built into its wall. It is built around the product: the floor, the wall plank by plank from the centre, the table and its chairs. */
function meeting(O) {
  const g = grp(O), W2 = 3.35, D = 5.65, Y1 = 2.98, Y2 = 5.48, OX = 2.18, Z = 1.16, WH = CH + 0.12;
  const grain = canvas(256, 512, (x, w, h) => { x.fillStyle = '#ae8a66'; x.fillRect(0, 0, w, h); for (let i = 0; i < 210; i++) { const p = rnd() * w, a = 0.04 + rnd() * 0.1; x.strokeStyle = rnd() > 0.45 ? `rgba(120,78,38,${a})` : `rgba(255,231,196,${a})`; x.lineWidth = 0.6 + rnd() * 2.4; x.beginPath(); x.moveTo(p, 0); x.bezierCurveTo(p + rnd() * 10 - 5, h * 0.33, p + rnd() * 10 - 5, h * 0.66, p + rnd() * 8 - 4, h); x.stroke(); } }), terr = canvas(512, 512, (x, w, h) => { x.fillStyle = '#d6d1c7'; x.fillRect(0, 0, w, h); const C = ['#beb7aa', '#aaa294', '#cbc5b9', '#968e80', '#efebe3']; for (let i = 0; i < 900; i++) { x.fillStyle = C[i % 5]; x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 3.2, 1 + rnd() * 2, rnd() * 3, 0, 7); x.fill(); } });
  terr.wrapS = terr.wrapT = T.RepeatWrapping; terr.repeat.set(0.28, 0.28); const fm = new T.MeshStandardMaterial({ map: terr, roughness: 0.5, metalness: 0 }), side = new T.MeshStandardMaterial({ color: '#bdb6a9', roughness: 0.7 }), wood = new T.MeshStandardMaterial({ map: grain, roughness: 0.62 }), white = new T.MeshStandardMaterial({ color: '#f2f0eb', roughness: 0.42 }), leg = new T.MeshStandardMaterial({ color: '#2a2927', roughness: 0.5, metalness: 0.3 }), cloth = new T.MeshStandardMaterial({ color: '#5f6f70', roughness: 0.88 }), leaf = new T.MeshStandardMaterial({ color: '#5d7358', roughness: 0.75, side: T.DoubleSide });
  const fl = grp(g, 0, 0, D / 2 - 0.15), fg = slab(W2 * 2, D, FY, 0.16, 0.02); mesh(fg, fm, 0, 0, 0, fl);
  /* the wall: planks from the product outwards, in front of its housing, with an opening of the size of the screen: when the screen is up, both are one surface. Below it, a door gives way to the arms */
  const plank = (x, w, y, h, z, d, k) => { const p = grp(g, x, y, z), b = slab(w - 0.01, d, h - 0.008, 0.006, 0.004), u = b.attributes.uv, q = b.attributes.position, o = rnd(); for (let i = 0; i < u.count; i++) u.setXY(i, q.getX(i) / 1.1 + q.getZ(i) + o, q.getY(i) / 2.6 + o); mesh(b, wood, 0, 0, 0, p); p.k = k; return p; };
  const pw = (W2 - OX) / 2, cw = (OX - 0.62) / 3, zb = -0.28, planks = [-1, 1].flatMap(x => [plank(x * 0.31, 0.62, Y2, WH - Y2, (CF + Z) / 2, Z - CF, 0.1), ...[0, 1, 2].flatMap(i => [plank(x * (0.62 + (i + 0.5) * cw), cw, FY, Y1 - FY, (CF + Z) / 2, Z - CF, i * 0.16), plank(x * (0.62 + (i + 0.5) * cw), cw, Y2, WH - Y2, (CF + Z) / 2, Z - CF, 0.2 + i * 0.16)]), ...[0, 1].map(i => plank(x * (OX + (i + 0.5) * pw), pw, FY, WH - FY, (zb + Z) / 2, Z - zb, 0.5 + i * 0.16))]);
  const roof = plank(0, W2 * 2, WH - 0.05, 0.05, (zb + Z) / 2, Z - zb, 0); roof.k = -1;
  const door = [-1, 1].map(x => plank(x * 0.31, 0.62, FY, Y1 - FY, Z - 0.06, 0.1, 0)), shade = new T.MeshStandardMaterial({ color: '#1d1c1b', roughness: 0.9 }); [-1, 1].forEach(x => { const p = grp(g, x * (CW + OX) / 2, Y1 - 0.02, 0); bx(p, shade, OX - CW, Y2 - Y1 + 0.04, 0.05, 0, 0, CF - 0.05, 0.004); p.k = 0.4; planks.push(p); }); grain.wrapS = grain.wrapT = T.RepeatWrapping;
  const cove = glow(0); const line = bx(g, cove, W2 * 2 - 0.1, 0.03, 0.05, 0, WH + 0.01, Z - 0.1, 0.01);
  /* the control next to it, with its stop button */
  const pad = grp(g, 2.72, FY + 1.28, Z + 0.01); const pl = mesh(slab(0.2, 0.52, 0.03, 0.03, 0.008), M.alu, 0, 0, 0, pad); pl.rotation.x = PI / 2; const red = new T.MeshStandardMaterial({ color: '#c5271f', roughness: 0.4 }), kn = (mt, r, h, y) => { const c = rod(pad, mt, r, h, 0, 0, 0); c.rotation.x = PI / 2; c.position.set(0, y, 0.03 + h / 2); }; kn(M.paint, 0.07, 0.012, 0.15); kn(red, 0.05, 0.05, 0.15); [0.02, -0.06, -0.14].forEach(y => kn(leg, 0.022, 0.02, y));
  /* the table, across the screen, and its chairs */
  const tb = grp(g, 0, FY, 4.35), top = mesh(slab(1.15, 2.05, 0.05, 0.14, 0.015), white, 0, 0.7, 0, tb); [-0.62, 0.62].forEach(z => { bx(tb, leg, 0.62, 0.03, 0.42, 0, 0, z, 0.02); rod(tb, leg, 0.05, 0.68, 0, 0.02, z); });
  const chairs = [-1, 1].flatMap(x => [-0.66, 0, 0.66].map((z, i) => { const c = grp(g, x * 0.92, FY, 4.35 + z); c.rotation.y = x * PI / 2; const seat = mesh(slab(0.46, 0.46, 0.07, 0.13, 0.025), cloth, 0, 0.42, 0, c), bk = mesh(slab(0.46, 0.4, 0.05, 0.13, 0.02), cloth, 0, 0.72, 0.23, c); bk.rotation.x = PI / 2 - 0.14; bk.position.set(0, 0.74, 0.2); rod(c, leg, 0.022, 0.4, 0, 0.02, 0); bx(c, leg, 0.4, 0.02, 0.05, 0, 0, 0, 0.01); bx(c, leg, 0.05, 0.02, 0.4, 0, 0, 0, 0.01); c.k = i * 0.1 + (x > 0 ? 0.1 : 0); c.x = x; return c; }));
  /* a plant in the corner */
  const pot = grp(g, -W2 + 0.5, FY, Z + 0.5); mesh(new T.CylinderGeometry(0.27, 0.21, 0.5, 40), white, 0, 0.25, 0, pot); const lg = new T.PlaneGeometry(0.16, 1, 2, 8), lp = lg.attributes.position; for (let i = 0; i < lp.count; i++) { const v = lp.getY(i) + 0.5, x = lp.getX(i); lp.setXYZ(i, x * Math.sin(Math.min(1, v * 0.96 + 0.08) * PI) * 1.1, v - v * v * 0.28, v * v * 0.55 + Math.abs(x) * 0.5); } lg.computeVertexNormals(); for (let i = 0; i < 17; i++) { const l = mesh(lg, leaf, 0, 0.46, 0, pot), s = 0.75 + rnd() * 0.6; l.rotation.set(0, i * 2.4, 0); l.scale.set(s * 1.25, s * (1.35 - (i % 4) * 0.2), s * (0.5 + (i % 4) * 0.35)); }
  /* people, as simple figures: one presents, the others follow */
  const skin = new T.MeshStandardMaterial({ color: '#f1ede5', roughness: 0.6 }), dress = ['#3b3d42', '#e0a02a', '#8f9a9a', '#4a4c52'].map(c => new T.MeshStandardMaterial({ color: c, roughness: 0.75 })), cap = (on, mt, r, l, x, y, z, rx = 0) => { const o = mesh(new T.CapsuleGeometry(r, l, 6, 16), mt, x, y, z, on); o.rotation.x = rx; return o; };
  const person = (x, z, ry, sit, mt, k) => { const p = grp(g, x, FY, z); p.rotation.y = ry; const b = grp(p, 0, sit ? -0.3 : 0), to = cap(b, mt, 0.15, 0.34, 0, 1.06, 0); to.scale.z = 0.72; cap(b, skin, 0.045, 0.05, 0, 1.38, 0); mesh(new T.SphereGeometry(0.115, 24, 18), skin, 0, 1.53, -0.01, b); const hip = cap(b, dress[0], 0.125, 0.08, 0, 0.8, 0); hip.scale.z = 0.85;
    [-0.085, 0.085].forEach(q => { if (sit) { cap(p, dress[0], 0.066, 0.3, q, 0.5, -0.2, PI / 2); cap(p, dress[0], 0.052, 0.3, q, 0.27, -0.4); } else { cap(p, dress[0], 0.066, 0.64, q, 0.4, 0); } const ft = cap(p, skin, 0.045, 0.1, q, 0.045, sit ? -0.44 : -0.05, PI / 2); ft.scale.y = 1; });
    const arm = [-1, 1].map(q => { const a = grp(b, q * 0.19, 1.24, 0); cap(a, mt, 0.045, 0.2, 0, -0.13, 0); const f = grp(a, 0, -0.27); cap(f, skin, 0.037, 0.2, 0, -0.12, 0); a.f = f; return a; }); arm.forEach((a, i) => { if (sit) { a.rotation.x = 0.55; a.f.rotation.x = 0.95; } else { a.rotation.x = i ? 0.15 : 1.1; a.rotation.z = i ? 0 : -0.5; a.f.rotation.x = i ? 0.9 : 0.35; } }); p.k = k; p.b = b; p.arm = arm; p.sit = sit; return p; };
  const people = [person(-1.75, 3.05, -2.2, 0, dress[1], 0), ...[[1, -0.66, 3], [-1, 0, 2], [1, 0.66, 0], [-1, 0.66, 3]].map(([x, z, m], i) => person(x * 0.9, 4.35 + z, x * PI / 2, 1, dress[m], 0.05 + i * 0.04))];
  return { g, set(s, t) {
    g.visible = s > 0.3; if (!g.visible) return; const q = (a, b) => ss(a, b, s), set = (o, k) => { o.visible = k > 0; o.scale.setScalar(Math.max(0.001, k)); }; const f = q(0.62, 0.8); fl.visible = f > 0; fl.scale.set(Math.max(0.001, f), 1, Math.max(0.001, f)); fl.position.z = mix(Z, D / 2 - 0.35, f);
    { const v = q(0.44, 0.52); roof.visible = v > 0; roof.scale.x = Math.max(0.001, v); }
    planks.concat(door).forEach(p => { const v = q(0.3 + p.k * 0.1, 0.4 + p.k * 0.1); p.visible = v > 0; p.scale.y = Math.max(0.001, v); }); const dr = q(0.47, 0.55); door.forEach(p => { p.position.y = FY - 0.01; if (dr > 0) { p.scale.y = Math.max(0.001, 1 - dr * 0.42); } });
    const w = q(0.84, 0.94); line.visible = w > 0; line.scale.x = Math.max(0.001, w); cove.emissiveIntensity = 1.3 * w; set(pad, q(0.8, 0.86)); set(tb, q(0.72, 0.82)); tb.position.y = FY + (1 - q(0.72, 0.82)) * 0.5;
    chairs.forEach(c => { const v = q(0.77 + c.k * 0.14, 0.85 + c.k * 0.14); set(c, ss(0, 0.6, v)); c.position.x = c.x * (0.92 + (1 - v) * 0.6); }); set(pot, q(0.8, 0.9));
    people.forEach((p, i) => { const v = q(0.83 + p.k * 0.5, 0.92 + p.k * 0.5); set(p, v); p.b.rotation.z = Math.sin(t * 0.7 + i * 2) * 0.02; p.b.rotation.y = Math.sin(t * 0.5 + i) * 0.08; if (!p.sit) p.arm[0].f.rotation.x = 0.35 + 0.18 * Math.sin(t * 1.4); });
  } };
}
function pinz(on, m, x, y, z) { const o = rod(on, m, 0.045, 0.03, 0, 0, 0, 0.045, 6); o.rotation.x = PI / 2; o.position.set(x, y, z + 0.015); return o; }

/* ---------- the stage ---------- */
let R, sh, scene, cam, rig, making, host; const FOV = 18, V = [[0, -0.35, 3.0, 6.3, 6.9, 0.17], [0.3, -0.45, 3.04, 6.3, 6.9, 0.17], [0.48, -0.25, 2.95, 8.3, 7.5, 0.17], [0.7, -0.35, 2.9, 8.3, 7.5, 0.18], [1, -0.92, 2.0, 10.5, 9.6, 0.28]]; // s, where it looks (x, y), the width and the height that must fit, how high it stands
async function build() {
  const e = await common(), pic = loadLogo(); R = e.R; sh = e; scene = new T.Scene(); cam = new T.PerspectiveCamera(FOV, 1.12, 4, 80); scene.environment = e.env; scene.environmentIntensity = 1.45; await pic; await breath();
  const key = new T.DirectionalLight('#fff4e2', 2.6); key.position.set(-6, 13, 11); key.castShadow = true; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03; key.shadow.radius = 4; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 7, bottom: -4, near: 2, far: 40 }); key.target.position.set(-1, 2, 0); scene.add(key, key.target); const front = new T.DirectionalLight('#ffffff', 1.0); front.position.set(2, 3, 14); scene.add(front); const side = new T.DirectionalLight('#eef2ff', 1.15); side.position.set(12, 5, 5); scene.add(side); const rim = new T.DirectionalLight('#ffb84d', 1.6); rim.position.set(9, 6, -9); scene.add(rim);
  rig = mount3d(scene); rig.set(0, 0, 0); look(0); await breath(); await warmUp(R, scene, cam, undefined, 2);
  R.domElement.addEventListener('webglcontextlost', () => { const h = host; host = null; making = null; h && h.fail(); });
}
/* the camera goes with the screen, and steps back when the room appears */
const look = s => { let n = 1; while (n < V.length - 1 && V[n][0] < s) n++; const A = V[n - 1], B = V[n], k = ss(A[0], B[0], s), [, x, y, w, h, e] = A.map((a, j) => mix(a, B[j], k)), d = Math.max(h, w / cam.aspect) / (2 * Math.tan(FOV * PI / 360)); cam.position.set(x, y + Math.sin(e) * d, Math.cos(e) * d); cam.lookAt(x, y, 0); };
/* it lets go in SOFT seconds; then the scroll leads, never faster than PACE lengths of the scroll per second, so nothing appears at once.
   Where the section cannot hold, it all plays by itself in ALONE seconds. */
const SOFT = 1.2, WIPE = 1250, PACE = 0.42, ALONE = 11;
export async function mount(sec, fail, shown, sketch) {
  const box = sec.querySelector('.hx-box'), run = sec.querySelector('.run'), pinned = sec.querySelector('.pin'); await (making = making || build()); await shown; if (!sec.isConnected) return; const cv = R.domElement, me = host = { fail };
  let W = 0, H = 0, D = 1, q = 1, i = 0, p = 0, own = 0, last = 0, raf = 0, seen = false, slow = 0, busy = 0, w = 0; // w: how much of the sketch is metal already
  const size = () => { W = box.clientWidth; H = box.clientHeight; D = Math.min(devicePixelRatio || 1, 2) * q; }, holds = () => run.offsetHeight - pinned.offsetHeight > 40;
  /* the canvas is one for the page: it is here while this section can be seen */
  const claim = () => { sh.by = 'hero'; if (cv.parentNode !== box) box.append(cv); R.setPixelRatio(D); R.setSize(W, H, false); };
  const draw = (t, dt, jump) => {
    if (!W || box.getBoundingClientRect().bottom < 0) return; if (sh.by !== 'hero') claim(); if (w < 1) { w = jump ? 1 : cl(w + dt / WIPE); const e = mix(-0.06, 1.06, w * w * (3 - 2 * w)); sketch(e, w >= 1); cv.style.webkitMask = cv.style.mask = w < 1 ? `linear-gradient(0deg, #000 ${(e * 100 - 3).toFixed(2)}%, transparent ${(e * 100 + 3).toFixed(2)}%)` : ''; } i = jump ? 1 : w < 0.8 ? 0 : cl(i + dt / 1000 / SOFT); if (!holds() && i >= 1) own = cl(own + dt / 1000 / ALONE); const goal = holds() ? run.goal || 0 : own, was = p, d = (goal - p) * (1 - Math.exp(-dt / 160)), m = PACE * dt / 1000; p = jump ? goal : w < 1 ? 0 : p + Math.max(-m, Math.min(m, d)); if (i < 1 || Math.abs(p - was) > 1e-4) busy = t + 300;
    cam.aspect = W / H; cam.updateProjectionMatrix(); rig.set(i, p, t / 1000); look(p); R.render(scene, cam);
  };
  const loop = t => { if (host !== me || !sec.isConnected) { raf = 0; return; } raf = seen ? requestAnimationFrame(loop) : 0; const dt = Math.min(50, t - (last || t)); last = t; draw(t, dt); if (t < busy && dt < 50) { slow = dt > 27 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 20 && q > 0.55) { slow = 0; q -= 0.2; size(); claim(); } } };
  size(); let first = true; new ResizeObserver(() => { if (host !== me || !box.clientWidth) return; size(); if (sh.by === 'hero') { claim(); draw(performance.now(), 0); } }).observe(box);
  /* back from further down the page: it is where the scroll says, without playing again */
  new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen && !raf) { last = 0; draw(performance.now(), 0, !first); raf = requestAnimationFrame(loop); if (first) box.classList.add('on'); } first = first && !seen && scrollY < innerHeight; }).observe(box);
  sec.hx = { info: R.info, R, scene, cam, T, still(s, w, h) { host = null; W = w; H = h; D = 1; claim(); cam.aspect = w / h; cam.updateProjectionMatrix(); for (let n = 0; n < 2; n++) { rig.set(s ? 1 : 0, s, 6); look(s); rig.O.parent.traverse(o => { if (s && isDisc(o.material)) o.visible = false; }); R.render(scene, cam); } return cv.toDataURL('image/png'); } };
}
