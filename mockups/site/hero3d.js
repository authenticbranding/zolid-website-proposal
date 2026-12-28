/* Zolid website, version a: the first screen. A screen mount like the one Zolid built for a bank: a mast, a carriage on a screw, two pairs of
   parallel arms, a frame and twelve LED modules. It opens as a drawing, turns into metal and lets go; the scroll does the rest: the arms bring the
   frame down and out, the modules go in one by one, the screen turns to the visitor and lights up. The arms are solved, not drawn: the carriage
   goes where its struts take it. */
import { PI, std, M, glow, rr, up, slab, mesh, cyl, grp, canvas, ground, join, cl, ss, mix, back, rnd, engine, breath, warmUp, isDisc, studio, T } from './kit3d.js?v=39';

const H = 5.1, AY = 1.72, UPR = 0.62, AZ = 0.56, CZ = 0.5, L = 2.25, SM = 0.95, SL = 1.18, SW = 4.2, SH = 2.36, NX = 4, NY = 3;
const CUT = new T.Plane(new T.Vector3(0, 1, 0), 0), ANTI = new T.Plane(new T.Vector3(0, -1, 0), 0);
const own = (m, o) => { const c = m.clone(); Object.assign(c, o || {}); c.clippingPlanes = [CUT]; return c; };
const LINE = new T.LineBasicMaterial({ color: '#d9d6cf', transparent: true, toneMapped: false, clippingPlanes: [ANTI] }), FILL = new T.MeshBasicMaterial({ color: '#0d0d0f', toneMapped: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, clippingPlanes: [ANTI] });

/* every part knows its own outline, for the drawing */
const E = (g, a = 40) => new T.EdgesGeometry(g, a), drawn = (o, g) => { o.userData.e = g; return o; };
const bx = (on, m, w, h, d, x, y, z, r = 0.03) => { const e = E(new T.BoxGeometry(w, h, d)); e.translate(0, h / 2, 0); return drawn(mesh(slab(w, d, h, r, Math.min(0.018, h / 3, w / 3, d / 3)), m, x, y, z, on), e); };
const tube = (r, h, r2 = r) => { const p = [...E(new T.CylinderGeometry(r2, r, h, 28), 50).attributes.position.array]; for (let i = 0; i < 4; i++) { const a = i * PI / 2 + 0.6; p.push(Math.cos(a) * r, -h / 2, Math.sin(a) * r, Math.cos(a) * r2, h / 2, Math.sin(a) * r2); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); return g; };
const rod = (on, m, r, h, x, y, z, r2 = r, n = 32) => drawn(cyl(on, m, r, h, x, y, z, n, r2), tube(r, h, r2));
const pin = (on, m, r, w, x, y, z) => { const o = rod(on, m, r, w, 0, 0, 0); o.rotation.z = PI / 2; o.position.set(x, y, z); return o; }; // a cylinder across, centred on x
const limb = (on, m, len, r1, r2, w, x, holes = 0) => { const mk = P => { const s = new P(); s.absarc(0, 0, r1, PI / 2, PI * 1.5); s.absarc(len, 0, r2, -PI / 2, PI / 2); s.closePath(); return s; }, s = mk(T.Shape); for (let i = 0; i < holes; i++) { const p = new T.Path(), a = len * (0.17 + i * 0.66 / holes), b = a + len * 0.46 / holes, r = Math.min(r1, r2) * 0.46; p.absarc(a, 0, r, PI / 2, PI * 1.5); p.absarc(b, 0, r, -PI / 2, PI / 2); p.closePath(); s.holes.push(p); }
  const f = (b, d) => { const g = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 16 }); g.translate(0, 0, b - d / 2); g.rotateY(-PI / 2); return g; }; return drawn(mesh(f(0.014, w), m, x, 0, 0, on), E(f(0, w), 50)); };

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
  const mast = grp(O); bx(mast, m.black, 2.1, 0.12, 2.0, 0, 0, 0.2, 0.12); bx(mast, m.dark, 1.36, H, 0.16, 0, 0.12, -0.1, 0.05); [-0.6, 0.6].forEach(x => bx(mast, m.alu, 0.13, H - 0.1, 0.24, x, 0.12, 0.08, 0.02)); [-0.31, 0.31].forEach(x => { bx(mast, m.black, 0.16, 2.75, 0.06, x, 2.45, 0.0, 0.02); bx(mast, m.steel, 0.09, 2.7, 0.12, x, 2.48, 0.05, 0.02); });
  [[-1, 0.12], [1, 0.12]].forEach(([s]) => { const g = new T.Shape(); g.moveTo(0, 0); g.lineTo(0.62, 0); g.lineTo(0, 1.15); g.closePath(); const f = new T.ExtrudeGeometry(g, { depth: 0.06, bevelEnabled: false }); f.rotateY(-PI / 2); drawn(mesh(f, m.dark, s * 0.64 + 0.03, 0.12, 0.16, mast), E(f)); }); // the two feet that brace it
  for (let i = 0; i < 6; i++) [-0.6, 0.6].forEach(x => pinz(mast, m.steel, x, 0.45 + i * 0.86, 0.2));
  const thread = canvas(32, 32, x => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, 32, 32); x.fillStyle = '#55575c'; for (let i = -1; i < 2; i++) { x.beginPath(); x.moveTo(0, i * 32 + 14); x.lineTo(32, i * 32 + 30); x.lineTo(32, i * 32 + 44); x.lineTo(0, i * 32 + 28); x.fill(); } }); thread.wrapS = thread.wrapT = T.RepeatWrapping; thread.repeat.set(1, 30);
  const sm = own(M.alu); sm.map = thread; const screw = rod(mast, sm, 0.062, 2.75, 0, 2.45, 0.2); [2.3, 5.0].forEach(y => bx(mast, m.alu, 0.86, 0.2, 0.32, 0, y, 0.12, 0.04));
  /* the motor on top, and its coupling */
  const mot = grp(mast, 0, 5.2, 0.2); bx(mot, m.dark, 0.5, 0.16, 0.44, 0, 0, 0, 0.05); rod(mot, m.amber, 0.215, 0.44, 0, 0.16, 0, 0.215, 48); [0.24, 0.34, 0.44].forEach(y => rod(mot, m.black, 0.225, 0.035, 0, y, 0, 0.225, 48)); rod(mot, m.black, 0.18, 0.1, 0, 0.6, 0, 0.16, 48);
  /* the control box, with its light */
  const lamp = glow(0.2); lamp.clippingPlanes = [CUT]; const ctl = grp(mast, 0.79, 0.95, 0.04); bx(ctl, m.black, 0.24, 0.86, 0.42, 0, 0, 0, 0.04); mesh(slab(0.02, 0.05, 0.5, 0.008, 0.004), lamp, 0.125, 0.18, 0.1, ctl);
  /* the bracket the arms turn on */
  const foot = grp(mast, 0, AY, 0); [-0.47, 0.47].forEach(x => bx(foot, m.dark, 0.1, UPR + 0.46, 0.66, x, -0.23, 0.34, 0.06)); bx(foot, m.dark, 0.9, 0.14, 0.1, 0, -0.2, 0.12, 0.02); [0, UPR].forEach(y => { pin(foot, m.steel, 0.07, 1.08, 0, y, AZ); [-0.535, 0.535].forEach(x => pin(foot, m.gold, 0.105, 0.03, x, y, AZ)); });
  /* the carriage and its struts */
  const car = grp(O); bx(car, m.alu, 0.82, 0.52, 0.09, 0, -0.26, 0.24, 0.05); [-0.31, 0.31].forEach(x => [-0.22, 0.04].forEach(y => bx(car, m.dark, 0.2, 0.18, 0.13, x, y, 0.14, 0.03))); [-0.2, 0.2].forEach(x => bx(car, m.dark, 0.07, 0.26, 0.32, x, -0.13, CZ - 0.06, 0.03)); pin(car, m.steel, 0.055, 0.56, 0, 0, CZ); [-0.285, 0.285].forEach(x => pin(car, m.gold, 0.085, 0.03, x, 0, CZ));
  const strut = grp(O); [-0.11, 0.11].forEach(x => { const a = rod(strut, m.black, 0.068, SL * 0.62, 0, 0, 0); a.rotation.x = PI / 2; a.position.set(x, 0, SL * 0.37); const b = rod(strut, m.steel, 0.036, SL * 0.4, 0, 0, 0); b.rotation.x = PI / 2; b.position.set(x, 0, SL * 0.8); const c = rod(strut, m.amber, 0.076, 0.07, 0, 0, 0); c.rotation.x = PI / 2; c.position.set(x, 0, SL * 0.66); limb(strut, m.steel, 0.02, 0.09, 0.09, 0.08, x); });
  /* two pairs of parallel arms */
  const arms = [0, UPR].map((y, i) => { const g = grp(O, 0, AY + y, AZ); [-0.35, 0.35].forEach(x => limb(g, m.alu, L, 0.135, 0.115, 0.085, x, 4)); pin(g, m.steel, 0.045, 0.7, 0, 0, L * 0.5); if (i) { pin(g, m.steel, 0.05, 0.7, 0, 0, SM); [-0.11, 0.11].forEach(x => pin(g, m.dark, 0.1, 0.1, x, 0, SM)); } return g; });
  /* the head: it stays upright because the arms are parallel, and turns the screen */
  const head = grp(O); [-0.47, 0.47].forEach(x => bx(head, m.dark, 0.09, UPR + 0.4, 0.34, x, -0.2, 0.05, 0.05)); bx(head, m.dark, 1.02, UPR + 0.4, 0.08, 0, -0.2, 0.24, 0.03); [0, UPR].forEach(y => { pin(head, m.steel, 0.06, 1.05, 0, y, 0); [-0.525, 0.525].forEach(x => pin(head, m.gold, 0.095, 0.03, x, y, 0)); }); [-0.1, UPR - 0.06].forEach(y => bx(head, m.dark, 0.36, 0.14, 0.3, 0, y, 0.4, 0.05));
  const pan = grp(head, 0, UPR / 2, 0.44); rod(pan, m.steel, 0.1, 1.0, 0, -0.5, 0); rod(pan, m.amber, 0.135, 0.16, 0, -0.08, 0, 0.135, 40); bx(pan, m.dark, 0.9, 0.7, 0.08, 0, -0.35, 0.16, 0.04);
  /* the frame */
  const fr = grp(pan, 0, 0, 0.26), hw = SW / 2, hh = SH / 2; [-1, -0.34, 0.34, 1].forEach(k => bx(fr, m.alu, 0.08, SH - 0.1, 0.09, k * (hw - 0.09), -hh + 0.05, 0, 0.015)); [-1, -0.33, 0.33, 1].forEach(k => bx(fr, m.alu, SW - 0.1, 0.075, 0.07, 0, k * (hh - 0.09) - 0.037, 0.05, 0.015)); [-1, 1].forEach(a => [-1, 1].forEach(b => bx(fr, m.dark, 0.24, 0.24, 0.03, a * (hw - 0.15), b * (hh - 0.15) - 0.12, 0.09, 0.03)));
  /* the LED modules */
  const tex = canvas(TW, TH, x => picture(x, 0, 0)); tex.anisotropy = 8; const lit = new T.MeshStandardMaterial({ color: '#0a0b0d', roughness: 0.34, metalness: 0.1, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 1.35 }), cw = SW / NX, ch = SH / NY;
  const mods = [...Array(NX * NY)].map((_, n) => { const i = n % NX, j = Math.floor(n / NX), g = grp(fr, (i + 0.5) * cw - hw, (j + 0.5) * ch - hh, 0.1); g.at = g.position.clone(); const b = mesh(slab(cw - 0.004, ch - 0.004, 0.1, 0.006, 0.003), M.black, 0, 0, 0, g); b.rotation.x = PI / 2; const bk = mesh(slab(cw * 0.5, ch * 0.4, 0.05, 0.03, 0.01), M.alu, 0, 0, -0.045, g); bk.rotation.x = PI / 2; const pg = new T.PlaneGeometry(cw - 0.008, ch - 0.008), uv = pg.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (i + uv.getX(k)) / NX, (j + uv.getY(k)) / NY); const f = new T.Mesh(pg, lit); f.position.z = 0.102; f.receiveShadow = true; g.add(f); g.k = (NX - 1 - i) + (NY - 1 - j) * 0.6; return g; });
  /* the cable chain */
  const NL = 40, chain = new T.InstancedMesh(slab(0.2, 0.085, 0.05, 0.014, 0.008), m.black, NL), q4 = new T.Matrix4(), LC = 2.5, RC = 0.14, X0 = 0.72, Y0 = 3.3; chain.castShadow = true; chain.frustumCulled = false; O.add(chain); const arm = grp(car); bx(arm, m.dark, 0.7, 0.07, 0.06, 0.72, -0.03, 0.27, 0.01);
  /* drawing: outlines, hidden faces and measurements */
  const lines = new T.Group(), fills = [], sets = []; O.traverse(g => { if (g.isGroup) sets.push(g); }); sets.forEach(g => { const P = [], v = new T.Vector3(); g.children.forEach(c => { if (!c.userData.e) return; c.updateMatrix(); const a = c.userData.e.attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(c.matrix); P.push(v.x, v.y, v.z); } }); if (P.length) { const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const l = new T.LineSegments(b, LINE); l.line = true; g.add(l); } });
  join(O); O.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.castShadow && !mods.includes(o.parent)) fills.push(o); }); fills.forEach(o => { const f = new T.Mesh(o.geometry, FILL); f.fill = true; f.position.copy(o.position); f.rotation.copy(o.rotation); o.parent.add(f); }); const only = []; O.traverse(o => { if (o.line || o.fill) only.push(o); });
  const dims = new T.LineBasicMaterial({ color: '#f5af2b', transparent: true, toneMapped: false }), D = [], ln = (...a) => D.push(...a); ln(1.55, 0, 0, 1.55, H + 0.12, 0); [0, 1.3, 2.6, 3.9, H + 0.12].forEach(y => ln(1.45, y, 0, 1.65, y, 0)); const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.Float32BufferAttribute(D, 3)); O.add(new T.LineSegments(dg, dims));
  const way = new T.LineBasicMaterial({ color: '#f5af2b', transparent: true, toneMapped: false }), wp = [], TH0 = 80, TH1 = 13, R1 = L; for (let i = 0; i < 34; i++) [i, i + 0.55].forEach(k => { const a = mix(TH0 + 2, TH1 - 4, k / 34) * PI / 180; wp.push(0, AY + UPR / 2 + Math.sin(a) * R1, AZ + 0.7 + Math.cos(a) * R1); }); const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(wp, 3)); O.add(new T.LineSegments(wg, way));
  const rs = rr(5.2, 4.6, 0.2); rs.holes.push(rr(5.14, 4.54, 0.18, T.Path)); const scanM = new T.MeshBasicMaterial({ color: '#f5af2b', transparent: true, depthWrite: false, toneMapped: false }), scan = new T.Mesh(new T.ShapeGeometry(rs, 8), scanM); scan.rotation.x = -PI / 2; scan.position.z = 0.9; O.add(scan);
  let last = -1, wasOn = -1; const w0 = new T.Vector3();
  return { G, O, floor, lit, set(i, s, t) {
    const e = 0.2 * ss(0.68, 1, i) + 0.8 * ss(0.02, 0.6, s), a = mix(TH0, TH1, e) * PI / 180, c = Math.cos(a), n = Math.sin(a);
    arms.forEach(g => g.rotation.x = -a); head.position.set(0, AY + n * L, AZ + c * L); const py = AY + UPR + n * SM, pz = AZ + c * SM, yc = py + Math.sqrt(SL * SL - (pz - CZ) ** 2); car.position.y = yc; strut.position.set(0, yc, CZ); strut.rotation.x = Math.atan2(yc - py, pz - CZ); thread.offset.y = -yc * 11; lamp.emissiveIntensity = 0.5 + 1.6 * (s > 0.9 ? 1 : 0.5 + 0.5 * Math.sin(t * 4));
    pan.rotation.y = 0.46 * ss(0.4, 0.84, s); O.rotation.y = mix(-0.98, -0.76, ss(0.2, 0.9, s));
    mods.forEach(g => { const k = ss(0, 1, (s - 0.24 - g.k * 0.055) / 0.17); g.visible = k > 0; g.position.set(g.at.x + (1 - k) * 0.25, g.at.y + (1 - k) * 0.45, g.at.z + (1 - k) * 0.95); g.scale.setScalar(Math.max(0.001, ss(0, 0.35, k))); });
    const yb = (Y0 + yc - LC + PI * RC) / 2 + RC, l1 = Math.max(0, Y0 - yb), l2 = PI * RC; for (let k = 0; k < NL; k++) { const d = (k + 0.5) / NL * (l1 + l2 + Math.max(0, yc - yb)); let x, y, r = 0; if (d < l1) { x = 0; y = Y0 - d; } else if (d < l1 + l2) { r = (d - l1) / RC; x = RC - Math.cos(r) * RC; y = yb - Math.sin(r) * RC; } else { x = 2 * RC; y = yb + d - l1 - l2; } q4.makeRotationZ(r); q4.setPosition(X0 + 0.08 + x, y, 0.27); chain.setMatrixAt(k, q4); } chain.instanceMatrix.needsUpdate = true;
    /* from drawing to metal: a line of light goes down, and what is above it is real */
    const lv = mix(6.2, -0.15, ss(0.12, 0.72, i)), draw = i < 0.74; O.getWorldPosition(w0); const S = G.scale.x, wy = w0.y + lv * S; CUT.constant = draw ? -wy : 1e3; ANTI.constant = wy; only.forEach(o => o.visible = draw); chain.visible = i > 0.12; scan.visible = i > 0.12 && draw; scan.position.y = lv; scanM.opacity = 0.9 * ss(0.12, 0.2, i) * (1 - ss(0.66, 0.74, i)); dims.opacity = 0.8 * (1 - ss(0.5, 0.75, i)); way.opacity = (0.75 - 0.4 * ss(0.6, 0.9, i)) * (1 - ss(0.35, 0.62, s)); floor.a.material.opacity = 0.12 * ss(0.3, 0.8, i); floor.b.material.opacity = 0.55 * ss(0.5, 0.8, i);
    const on = cl((s - 0.8) / 0.15); if (on !== wasOn || (on > 0 && t - last > 0.045)) { last = t; wasOn = on; picture(tex.x, on, t); tex.needsUpdate = true; }
  } };
}
function pinz(on, m, x, y, z) { const o = rod(on, m, 0.045, 0.03, 0, 0, 0, 0.045, 6); o.rotation.x = PI / 2; o.position.set(x, y, z + 0.015); return o; }

/* ---------- the stage ---------- */
let R, scene, cam, rig, key, making, host; const FOV = 18, LOOK = [-0.95, 2.82, 0], WN = 6.9, HN = 6.6, EL = 0.17;
async function build() {
  R = engine(); scene = new T.Scene(); cam = new T.PerspectiveCamera(FOV, 1, 4, 80); const env = studio(R), pic = loadLogo(); await breath(); scene.environment = await env; scene.environmentIntensity = 1.45; await pic;
  key = new T.DirectionalLight('#fff4e2', 2.6); key.position.set(-6, 13, 11); key.castShadow = true; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03; key.shadow.radius = 4; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 7, bottom: -4, near: 2, far: 40 }); key.target.position.set(-1, 2, 0); scene.add(key, key.target); const front = new T.DirectionalLight('#ffffff', 1.0); front.position.set(2, 3, 14); scene.add(front); const side = new T.DirectionalLight('#eef2ff', 1.15); side.position.set(12, 5, 5); scene.add(side); const rim = new T.DirectionalLight('#ffb84d', 1.6); rim.position.set(9, 6, -9); scene.add(rim);
  await breath(); rig = mount3d(scene); rig.set(0, 0, 0); look(0); await breath(); R.setSize(64, 58, false); await warmUp(R, scene, cam, undefined, 1);
  R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); const h = host; host = null; making = null; h && h.fail(); });
}
const frame = (w, h, d) => { R.setPixelRatio(d); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
/* the camera goes with the screen as it comes out */
const look = s => { const k = ss(0.05, 0.8, s), x = LOOK[0] - 1.1 * k, y = LOOK[1] - 0.05 * k, d = Math.max(HN, WN / cam.aspect) / (2 * Math.tan(FOV * PI / 360)); cam.position.set(x, y + Math.sin(EL) * d, Math.cos(EL) * d); cam.lookAt(x, y, 0); };
/* the opening lasts INTRO seconds, by itself; the rest belongs to the scroll. Where the section cannot hold, it all plays by itself. */
const INTRO = 3.6, ALONE = 5.5;
export async function mount(sec, fail) {
  const box = sec.querySelector('.hx-box'), run = sec.querySelector('.run'), pinned = sec.querySelector('.pin'); await (making = making || build()); if (!sec.isConnected) return; const cv = R.domElement, me = host = { fail };
  let W = 0, q = 1, t0 = 0, p = -1, own = 0, last = 0, raf = 0, seen = true, slow = 0, busy = 0; const size = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; W = w; frame(w, h, Math.min(devicePixelRatio || 1, 2) * q); };
  const holds = () => run.offsetHeight - pinned.offsetHeight > 40;
  const draw = (t, dt) => { if (!t0) { t0 = t; if (scrollY > innerHeight * 0.4) t0 -= INTRO * 1000; } const s = (t - t0) / 1000, i = cl(s / INTRO); if (!holds() && i >= 1) own = cl(own + dt / 1000 / ALONE); const goal = holds() ? run.goal || 0 : own, was = p; p = p < 0 || Math.abs(goal - p) > 0.7 ? goal : p + (goal - p) * (1 - Math.exp(-dt / 220)); if (i < 1 || Math.abs(p - was) > 1e-4) busy = t + 300; rig.set(i, p * i, s); look(p * i); R.render(scene, cam); };
  const loop = t => { if (host !== me || !sec.isConnected) { raf = 0; return; } raf = seen ? requestAnimationFrame(loop) : 0; const dt = Math.min(100, t - (last || t)); last = t; draw(t, dt); if (t < busy && dt < 100) { slow = dt > 27 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 20 && q > 0.55) { slow = 0; q -= 0.2; size(); } } };
  size(); draw(performance.now(), 0); box.append(cv); box.classList.add('on'); sec.hx = { still(i, s, w, h) { host = null; frame(w, h, 1); for (let n = 0; n < 2; n++) { rig.set(i, s, 6); look(s); rig.O.traverse(o => { if (isDisc(o.material)) o.visible = false; }); R.render(scene, cam); } return cv.toDataURL('image/png'); }, info: R.info };
  new ResizeObserver(() => { if (host === me && box.clientWidth) { size(); draw(performance.now(), 0); } }).observe(box);
  new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen && !raf) { last = 0; raf = requestAnimationFrame(loop); } }).observe(box); if (!raf) raf = requestAnimationFrame(loop);
  return new Promise(r => setTimeout(r, INTRO * 1000));
}
