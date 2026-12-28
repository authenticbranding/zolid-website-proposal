/* Zolid website, version a: What we do in 3D.
   The dots spell "We listen to what you need", gather into an idea, and the idea becomes a product; then a line that makes it, then the space that shows it.
   Every beat of the sentence (WORK in data.js) has its own time, and picture and words read the same one: what is being said is what is being built. */
import * as T from './vendor/three.module.min.js';

const PI = Math.PI, cl = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const out = x => 1 - Math.pow(1 - cl(x), 3), back = x => { x = cl(x) - 1; return 1 + 2.2 * x * x * x + 1.2 * x * x; };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- materials ---------- */
const std = (color, metalness, roughness, o) => new T.MeshStandardMaterial({ color, metalness, roughness, ...o });
const M = {
  alu: std('#c4c6c9', 0.95, 0.3), steel: std('#8d9094', 0.95, 0.36), dark: std('#3a3c40', 0.7, 0.42), black: std('#1a1b1e', 0.35, 0.55), rubber: std('#1b1c1f', 0, 0.9),
  amber: std('#f0a21c', 0.62, 0.32), paint: std('#f2a51e', 0.12, 0.38), white: std('#e9e6df', 0.04, 0.5), old: std('#8b887f', 0.05, 0.78), gold: std('#f6bd55', 1, 0.28),
  glass: new T.MeshPhysicalMaterial({ color: '#0b0c0f', metalness: 0.1, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 }),
  wall: std('#5a5c61', 0.05, 0.82), floor: std('#34363a', 0.35, 0.42), skin: std('#efece6', 0, 0.62), seat: std('#26272b', 0.05, 0.7)
};
const glow = (i = 1) => new T.MeshStandardMaterial({ color: '#17130a', emissive: '#ffb52e', emissiveIntensity: i, roughness: 0.5 });

/* ---------- shapes ---------- */
const rr = (w, d, r, P = T.Shape) => { const s = new P(), x = w / 2, y = d / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5); return s; };
const up = (shape, h, b = 0.025, seg = 10) => { const g = new T.ExtrudeGeometry(shape, { depth: Math.max(0.001, h - 2 * b), bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 3, curveSegments: seg }); g.translate(0, 0, b); g.rotateX(-PI / 2); return g; };
const slab = (w, d, h, r = 0.06, b = 0.02) => up(rr(w, d, Math.min(r, w / 2.01, d / 2.01)), h, Math.min(b, h / 2.2));
const mesh = (g, m, x = 0, y = 0, z = 0, on) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; if (on) on.add(o); return o; };
const box = (on, m, w, h, d, x, y, z, r = 0.04) => mesh(slab(w, d, h, r, Math.min(0.02, h / 3)), m, x, y, z, on);
const cyl = (on, m, r, h, x, y, z, n = 40, r2 = r) => mesh(new T.CylinderGeometry(r2, r, h, n), m, x, y + h / 2, z, on);
const grp = (on, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); if (on) on.add(g); return g; };
const wheel = (r, n, h, m, on, x, y, z) => { // a gear with real teeth and its holes
  const s = new T.Shape(), q = 2 * PI / n, a = r / n * 2.1; for (let i = 0; i < n; i++) [[-0.27, -1.1], [-0.13, 1], [0.13, 1], [0.27, -1.1]].forEach(([o, k], j) => { const t = (i + o) * q, R = r + a * k, f = i || j ? 'lineTo' : 'moveTo'; s[f](Math.cos(t) * R, Math.sin(t) * R); });
  const hole = (x, y, R) => { const p = new T.Path(); p.absarc(x, y, R, 0, 2 * PI, true); s.holes.push(p); }; hole(0, 0, r * 0.16); if (r > 0.3) for (let i = 0; i < 5; i++) hole(Math.cos(i * 1.2566) * r * 0.56, Math.sin(i * 1.2566) * r * 0.56, r * 0.17);
  return mesh(up(s, h, 0.012, 14), m, x, y, z, on);
};
const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.x = x; return t; };
/* a lit screen: the picture is its light */
const screen = (w, h, tex) => { const m = new T.MeshStandardMaterial({ color: '#08090b', roughness: 0.18, metalness: 0.1, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0 }); return Object.assign(new T.Mesh(new T.PlaneGeometry(w, h), m), { receiveShadow: false }); };
const AM = '#f5af2b', INK = '#f3f1ec';
const ui = (x, w, h, t = 0, big = 0) => { // what the software shows: a reading, its curve and its levels
  x.fillStyle = '#0d0e11'; x.fillRect(0, 0, w, h); const u = w / 32; x.fillStyle = INK; x.fillRect(2 * u, 2 * u, 7 * u, 1.1 * u); x.fillStyle = '#6d6f75'; x.fillRect(2 * u, 4 * u, 11 * u, 0.7 * u);
  x.strokeStyle = '#25272c'; x.lineWidth = 1; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(2 * u, h * (0.38 + i * 0.12)); x.lineTo(w * 0.66, h * (0.38 + i * 0.12)); x.stroke(); }
  x.beginPath(); const f = i => h * (0.64 - 0.13 * Math.sin(i * 0.42 + t * 1.6) - 0.08 * Math.sin(i * 0.93 - t)); for (let i = 0; i <= 40; i++) x.lineTo(2 * u + i / 40 * (w * 0.66 - 2 * u), f(i * 0.5)); x.strokeStyle = AM; x.lineWidth = u * 0.62; x.lineJoin = 'round'; x.stroke();
  x.lineTo(w * 0.66, h * 0.88); x.lineTo(2 * u, h * 0.88); x.fillStyle = 'rgba(245,175,43,.16)'; x.fill();
  for (let i = 0; i < 4; i++) { const k = 0.25 + 0.6 * Math.abs(Math.sin(i * 1.7 + t * 0.7)); x.fillStyle = '#25272c'; x.fillRect(w * 0.73, h * (0.36 + i * 0.14), w * 0.21, h * 0.07); x.fillStyle = i === 1 ? AM : INK; x.fillRect(w * 0.73, h * (0.36 + i * 0.14), w * 0.21 * k, h * 0.07); }
};
const road = (x, w, h, t) => { // what the simulator shows
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#15171c'); g.addColorStop(0.5, '#5d4417'); g.addColorStop(0.501, '#101114'); g.addColorStop(1, '#1b1c20'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  const c = w / 2 + Math.sin(t * 0.7) * w * 0.05; x.fillStyle = '#2b2d32'; x.beginPath(); x.moveTo(c - 6, h * 0.5); x.lineTo(c + 6, h * 0.5); x.lineTo(w * 0.86, h); x.lineTo(w * 0.14, h); x.fill(); x.fillStyle = AM;
  for (let i = 0; i < 7; i++) { const k = ((i / 7 + t * 0.35) % 1) ** 2.2, k2 = Math.min(1, k + 0.05 * (k + 0.1) * 3), y = h * (0.5 + 0.5 * k), y2 = h * (0.5 + 0.5 * k2), m = mix(c, w / 2, k), s = 1 + k * w * 0.014; x.beginPath(); x.moveTo(m - s, y); x.lineTo(m + s, y); x.lineTo(m + s * 1.3, y2); x.lineTo(m - s * 1.3, y2); x.fill(); }
};
const wallpic = (x, w, h, t) => { x.fillStyle = '#0d0e11'; x.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) for (let j = 0; j < 12; j++) { const v = Math.sin(i * 0.42 + t) + Math.sin(j * 0.6 - t * 0.7 + i * 0.16), s = Math.max(0, v * 0.5 + 0.28) * w / 34; x.fillStyle = v > 1.05 ? AM : v > 0.2 ? '#cfa14a' : '#74613a'; x.fillRect((i + 0.5) * w / 26 - s / 2, (j + 0.5) * h / 12 - s / 2, s, s); } };
const beamMat = () => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 } },
  vertexShader: 'varying float h;varying vec3 n,v;void main(){h=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
  fragmentShader: 'uniform float k;varying float h;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(1.,.76,.36,1.)*k*e*(.05+.5*h*h);}' });
const spot = (on, x, y, z, r, len) => { const m = beamMat(), o = new T.Mesh(new T.ConeGeometry(r, len, 40, 1, true), m); o.position.set(x, y - len / 2, z); o.renderOrder = 5; on.add(o); return m.uniforms.k; };
/* cables: the light runs along them */
const cable = (on, pts, r = 0.035) => { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), false, 'catmullrom', 0.08), m = new T.ShaderMaterial({ uniforms: { k: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform float k,t;varying float u;void main(){if(u>k)discard;float p=pow(.5+.5*sin((u*3.-t)*6.2832),6.);gl_FragColor=vec4(mix(vec3(.55,.36,.07),vec3(1.,.8,.38),p),1.);}' }); const o = new T.Mesh(new T.TubeGeometry(c, 90, r, 8), m); on.add(o); return m.uniforms; };
/* the ground under each object: its shadow and a soft light */
const discTex = () => canvas(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
let DISC; const ground = (on, r, k = 0.13) => {
  const a = new T.Mesh(new T.PlaneGeometry(r * 2.4, r * 2.4), new T.MeshBasicMaterial({ map: DISC, color: '#c9c4ba', transparent: true, opacity: k, depthWrite: false })); a.rotation.x = -PI / 2; a.position.y = -0.012; a.renderOrder = -2; on.add(a);
  const b = new T.Mesh(new T.CircleGeometry(r, 48), new T.ShadowMaterial({ opacity: 0.55, depthWrite: false })); b.rotation.x = -PI / 2; b.position.y = -0.006; b.receiveShadow = true; b.renderOrder = -1; on.add(b); return { a, b };
};

/* parts of one group with one material become one mesh: the same picture with far fewer orders to the graphics card */
const join = root => { const all = []; root.traverse(g => { if (g.isGroup) all.push(g); }); all.forEach(g => { const by = new Map(); g.children.forEach(c => { if (c.isMesh && !c.isInstancedMesh && c.visible && !c.children.length && c.castShadow) by.set(c.material, [...(by.get(c.material) || []), c]); });
  by.forEach((ms, mat) => { if (ms.length < 2) return; const parts = ms.map(m => { m.updateMatrix(); const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); return q.applyMatrix4(m.matrix); }), G = new T.BufferGeometry(); [['position', 3], ['normal', 3], ['uv', 2]].forEach(([k, n]) => { const a = new Float32Array(parts.reduce((s, p) => s + p.attributes[k].array.length, 0)); let i = 0; parts.forEach(p => { a.set(p.attributes[k].array, i); i += p.attributes[k].array.length; }); G.setAttribute(k, new T.BufferAttribute(a, n)); }); ms.forEach(m => g.remove(m)); mesh(G, mat, 0, 0, 0, g); }); }); };

/* ---------- 1. a product: opened, filled with what it needs, closed ---------- */
function product(scene) {
  const G = grp(scene), O = grp(G), floor = ground(G, 3.4), W = 3.4, D = 2.3, R = 0.36, clip = new T.Plane(new T.Vector3(0, -1, 0), 0);
  const base = grp(O); box(base, M.dark, W, 0.16, D, 0, 0, 0, R); mesh(up(rr(W - 0.36, D - 0.36, 0.24), 0.03, 0.01), M.steel, 0, 0.16, 0, base);
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => cyl(base, M.gold, 0.06, 0.42, a * 1.34, 0.17, b * 0.8, 6));
  const mech = grp(base, 0, 0.19), N = [26, 15, 11], mod = 0.0258, rad = N.map(n => n * mod), ang = [0, -0.42, 0.55], gears = []; let gx = -0.72, gz = 0.06;
  N.forEach((n, i) => { if (i) { const d = rad[i - 1] + rad[i]; gx += Math.cos(ang[i]) * d; gz -= Math.sin(ang[i]) * d; } const g = grp(mech, gx, 0, gz); wheel(rad[i], n, 0.13, i === 1 ? M.amber : M.alu, g, 0, 0.04, 0); cyl(g, M.steel, 0.075, 0.27, 0, 0, 0, 24); gears.push(g); });
  const motor = grp(mech, 1.08, 0.02, -0.42); const mb = cyl(motor, M.black, 0.23, 0.52, 0, 0, 0); mb.rotation.x = PI / 2; mb.position.set(0, 0.23, 0); const mc = cyl(motor, M.alu, 0.235, 0.07, 0, 0, 0); mc.rotation.x = PI / 2; mc.position.set(0, 0.23, 0.29);
  const turn = a => { let A = a; gears.forEach((g, i) => { if (i) { const t = ang[i]; A = t + PI - (2 * PI / N[i]) * (0.5 - (t - A) * N[i - 1] / (2 * PI)); } g.rotation.y = A; }); };
  /* the circuit */
  const lanes = [[[-0.3, -0.18], [-0.85, -0.18], [-1.12, -0.5]], [[-0.3, 0], [-1.2, 0]], [[-0.3, 0.18], [-0.7, 0.18], [-1.02, 0.52]], [[0.3, -0.12], [0.62, -0.12], [0.98, -0.52]], [[0.3, 0.06], [1.2, 0.06]], [[0.3, 0.2], [0.55, 0.2], [0.86, 0.55]], [[-0.1, 0.3], [-0.1, 0.52], [-0.38, 0.76]], [[0.1, 0.3], [0.1, 0.5], [0.4, 0.78]], [[-0.08, -0.3], [-0.08, -0.56], [-0.34, -0.8]], [[0.1, -0.3], [0.1, -0.54], [0.38, -0.8]]];
  const trace = (on) => canvas(768, 512, (x, w, h) => { x.fillStyle = on ? '#000' : '#15201d'; x.fillRect(0, 0, w, h); const P = ([a, b]) => [w / 2 + a / 3.04 * w, h / 2 + b / 1.94 * h]; x.lineCap = x.lineJoin = 'round'; lanes.forEach(l => { [-9, 0, 9].forEach(o => { x.strokeStyle = on ? '#ffb52e' : '#a37a2e'; x.lineWidth = on ? 4 : 3.4; x.beginPath(); l.forEach((p, i) => { const [a, b] = P(p); x[i ? 'lineTo' : 'moveTo'](a + o * (Math.abs(l[0][0]) < 0.2 ? 1 : 0), b + o * (Math.abs(l[0][0]) < 0.2 ? 0 : 1)); }); x.stroke(); }); const [a, b] = P(l[l.length - 1]); x.fillStyle = on ? '#ffd27a' : '#d9a74a'; x.beginPath(); x.arc(a, b, 12, 0, 7); x.fill(); }); });
  const pcb = grp(O); box(pcb, std('#15201d', 0.2, 0.5), 3.04, 0.06, 1.94, 0, 0, 0, 0.12); const tr = std('#ffffff', 0.35, 0.42, { map: trace(0), emissive: '#ffffff', emissiveMap: trace(1), emissiveIntensity: 0 }), face = mesh(new T.PlaneGeometry(2.98, 1.88), tr, 0, 0.063, 0, pcb); face.rotation.x = -PI / 2; face.castShadow = false;
  box(pcb, M.black, 0.56, 0.1, 0.56, 0, 0.065, 0, 0.03); const core = glow(0); box(pcb, core, 0.2, 0.02, 0.2, 0, 0.16, 0, 0.02);
  [[-1.18, 0, 0.3, 0.42], [1.2, 0.08, 0.26, 0.5], [-0.62, -0.66, 0.4, 0.18], [0.74, 0.66, 0.34, 0.2]].forEach(([x, z, w, d]) => box(pcb, M.black, w, 0.09, d, x, 0.065, z, 0.02)); [[-1.2, 0.68], [-0.98, 0.72], [1.14, -0.68], [0.9, -0.74], [0.68, -0.7]].forEach(([x, z]) => { cyl(pcb, M.alu, 0.085, 0.19, x, 0.06, z, 24); });
  for (let i = 0; i < 9; i++) box(pcb, M.gold, 0.035, 0.12, 0.035, -0.5 + i * 0.075, 0.06, 0.86, 0.005);
  /* the screen, its knob and its button */
  const top = grp(O), tex = canvas(512, 384, (x, w, h) => ui(x, w, h)); mesh(slab(W - 0.26, D - 0.26, 0.11, 0.25, 0.02), M.black, 0, 0, 0, top); mesh(slab(2.14, 1.66, 0.02, 0.08, 0.006), M.glass, -0.38, 0.105, 0, top);
  const sc = screen(1.96, 1.48, tex); sc.rotation.x = -PI / 2; sc.position.set(-0.38, 0.129, 0); top.add(sc); const knob = grp(top, 1.12, 0.1, -0.36), kn = new T.Shape(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 2 * PI, q = 0.31 + (i % 2) * 0.012; kn[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } mesh(up(kn, 0.26, 0.03), M.alu, 0, 0, 0, knob); const mark = glow(1); box(knob, mark, 0.05, 0.012, 0.16, 0, 0.26, -0.18, 0.02); const btn = glow(0); cyl(top, btn, 0.12, 0.06, 1.12, 0.1, 0.48, 32);
  /* the housing: what manufacturing adds */
  const hs = rr(W, D, R); hs.holes.push(rr(W - 0.22, D - 0.22, 0.27, T.Path)); const shell = grp(O); mesh(up(hs, 0.86, 0.045, 12), M.amber, 0, 0, 0, shell); [-0.5, -0.25, 0, 0.25, 0.5].forEach(x => box(shell, M.black, 0.1, 0.34, 0.02, x, 0.26, D / 2 - 0.005, 0.005));
  const screws = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const s = grp(O, a * 1.4, 0, b * 0.86); cyl(s, M.steel, 0.055, 0.05, 0, 0, 0, 24); cyl(s, M.steel, 0.028, 0.2, 0, -0.2, 0, 12); return s; });
  /* the product somebody already has */
  const om = M.old.clone(), od = M.black.clone(); [om, od].forEach(m => { m.clippingPlanes = [clip]; m.clipShadows = true; }); const old = grp(O); mesh(slab(W, D, 0.96, 0.2, 0.05), om, 0, 0, 0, old); mesh(slab(1.7, 1.2, 0.03, 0.04, 0.01), od, -0.4, 0.955, 0, old); cyl(old, od, 0.2, 0.14, 1.12, 0.95, -0.36); [0.2, 0.55].forEach(z => cyl(old, od, 0.09, 0.07, 1.12, 0.95, z)); const ringM = new T.MeshBasicMaterial({ color: '#f5af2b', transparent: true, depthWrite: false }), rs = rr(W + 0.12, D + 0.12, 0.26); rs.holes.push(rr(W + 0.04, D + 0.04, 0.22, T.Path)); const scan = new T.Mesh(new T.ShapeGeometry(rs), ringM); scan.rotation.x = -PI / 2; O.add(scan);
  /* the software goes up into the screen */
  const bits = new T.InstancedMesh(new T.BoxGeometry(0.045, 0.045, 0.045), new T.MeshBasicMaterial({ color: '#ffc04d' }), 90), bs = [...Array(90)].map(() => [(rnd() - 0.5) * 2.1 - 0.2, rnd(), (rnd() - 0.5) * 1.4, 0.5 + rnd()]), m4 = new T.Matrix4(), v = new T.Vector3(), n = new T.Vector3(); O.add(bits); bits.frustumCulled = false; let last = 0;
  /* the idea: the edges of the thing, for the dots */
  const idea = () => { const P = [], edge = (w, d, r, y, n) => { const p = rr(w, d, r).getSpacedPoints(n); p.forEach(q => P.push([q.x, y, -q.y])); }, ring = (x, z, r, y, n) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push([x + Math.cos(a) * r, y, z + Math.sin(a) * r]); } };
    edge(W, D, R, 0, 260); edge(W, D, R, 0.96, 330); edge(W - 0.26, D - 0.26, 0.25, 0.96, 230); edge(2.0, 1.5, 0.05, 0.97, 230); ring(1.12, -0.36, 0.31, 0.97, 70); ring(1.12, -0.36, 0.31, 1.22, 80); ring(1.12, 0.48, 0.12, 0.98, 34); for (let i = 0; i < 46; i++) { const x = -1.3 + i / 45 * 1.2; P.push([x, 0.97, 0.12 - 0.26 * Math.sin(i * 0.22)]); }
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { for (let i = 0; i < 26; i++) P.push([a * (W / 2 - R * 0.293), i / 26 * 0.96, b * (D / 2 - R * 0.293)]); }); for (let i = 0; i < 24; i++) for (let j = 0; j < 4; j++) { P.push([-1.25 + i / 23 * 2.5, 0.2 + j * 0.18, D / 2]); } return P; };
  return { G, O, w: 4.3, h: 4.1, idea, floor, set(b, q, t, idle) {
    const [, had, open, me, el, so, ma] = b, grow = ss(0, 0.75, had), gone = ss(0, 0.75, open), ex = ss(0.1, 0.9, open), shut = ss(0.08, 0.62, ma), gap = ex * (1 - shut);
    old.visible = had > 0 && gone < 1; scan.visible = old.visible && (grow < 1 || gone > 0); const lev = gone ? (1 - gone) * 1.15 : grow * 1.15; scan.position.y = lev; ringM.opacity = 0.9;
    n.set(0, -1, 0).transformDirection(O.matrixWorld); v.set(0, lev, 0).applyMatrix4(O.matrixWorld); clip.setFromNormalAndCoplanarPoint(n, v);
    base.visible = open > 0.02; base.scale.setScalar(Math.max(0.001, ss(0, 0.5, open))); mech.visible = me > 0; gears.forEach((g, i) => { const k = back((me - i * 0.14) / 0.42); g.position.y = (1 - k) * 1.7; g.scale.setScalar(Math.max(0.001, ss(0, 0.2, me - i * 0.14))); }); const mk = back((me - 0.4) / 0.4); motor.position.y = 0.02 + (1 - mk) * 1.6; motor.scale.setScalar(Math.max(0.001, ss(0.4, 0.55, me))); turn(ss(0.35, 1, me) * 1.4 + (me >= 1 ? idle * 0.5 : 0) + (el + so + ma) * 0.9);
    pcb.visible = el > 0; const p1 = back(el / 0.55); pcb.position.y = 0.62 + gap * 0.95 + (1 - p1) * 0.8; pcb.scale.setScalar(Math.max(0.001, ss(0, 0.25, el))); const lit = ss(0.4, 0.85, el); tr.emissiveIntensity = lit * (0.85 + 0.35 * Math.sin(t * 4)) * (1 - 0.5 * shut); core.emissiveIntensity = lit * 1.8;
    top.visible = so > 0; const p2 = back(so / 0.5); top.position.y = 0.85 + gap * 2.0 + (1 - p2) * 0.45; top.scale.setScalar(Math.max(0.001, ss(0, 0.25, so))); const on = ss(0.45, 0.8, so); sc.material.emissiveIntensity = on * 1.25; btn.emissiveIntensity = on * 1.2; knob.rotation.y = -ss(0.2, 1, ma) * 2.4; if (on && t - last > 0.06) { last = t; ui(tex.x, 512, 384, t); tex.needsUpdate = true; }
    const flow = ss(0.3, 0.5, so) * (1 - ss(0, 0.2, ma)); bits.visible = flow > 0.01; if (bits.visible) { const lo = pcb.position.y + 0.1, hi = top.position.y; bs.forEach(([x, y, z, s], i) => { const k = (y + t * 0.55 * s) % 1, c = flow * Math.sin(k * PI); m4.makeScale(c, c, c).setPosition(x, mix(lo, hi, k), z); bits.setMatrixAt(i, m4); }); bits.instanceMatrix.needsUpdate = true; }
    shell.visible = ma > 0; shell.position.y = 0.1 + (1 - ss(0, 0.6, ma)) * 2.5; shell.scale.setScalar(Math.max(0.001, ss(0, 0.14, ma))); screws.forEach((s, i) => { const k = ss(0.52 + i * 0.05, 0.7 + i * 0.05, ma); s.visible = k > 0; s.position.y = 0.965 + (1 - k) * 0.9; s.rotation.y = -k * 14; });
    const fin = ss(0.6, 1, ma); O.rotation.x = fin * 0.34; O.position.y = fin * 0.42; O.rotation.y = -0.62 + q * 0.95 + Math.sin(idle * 0.5) * 0.06 * fin; this.wn = 4.4; const e2 = ss(0, 0.25, el), e3 = ss(0, 0.22, so); this.hn = mix(mix(mix(2.9, 3.6, e2), 4.4, e3), 3.1, fin); this.cy = mix(mix(mix(0.62, 0.98, e2), 1.42, e3), 0.75, fin);
  } };
}

/* ---------- 2. equipment: a line that does one job ---------- */
function equipment(scene) {
  const G = grp(scene), O = grp(G); ground(G, 4.9); const top = 1.0, S1 = -0.85, S2 = 1.0, PX = 1.85, L1 = 1.3, L2 = 1.2;
  /* nothing does the job yet: a part that waits, and the outline of what is missing */
  const miss = grp(O), dash = new T.MeshBasicMaterial({ color: '#f5af2b', transparent: true }); const D2 = (x, z, w, d) => { const o = new T.Mesh(new T.BoxGeometry(w, 0.02, d), dash); o.position.set(x, 0.012, z); miss.add(o); }; for (let i = 0; i < 20; i++) [-1.15, 1.15].forEach(z => D2(-3.42 + i * 0.36, z, 0.2, 0.035)); for (let i = 0; i < 6; i++) [-3.6, 3.6].forEach(x => D2(x, -0.95 + i * 0.38, 0.035, 0.2));
  /* the frame and the belt */
  const frame = grp(O), legs = [-3.1, -1.05, 1.05, 3.1].map(x => { const g = grp(frame, x); [-0.62, 0.62].forEach(z => { box(g, M.alu, 0.12, 0.82, 0.12, 0, 0, z, 0.02); cyl(g, M.black, 0.12, 0.05, 0, 0, z, 24); }); box(g, M.alu, 0.08, 0.08, 1.2, 0, 0.3, 0, 0.02); return g; });
  const bed = grp(frame); [-0.7, 0.7].forEach(z => { box(bed, M.alu, 7.2, 0.2, 0.1, 0, 0.8, z, 0.03); box(bed, M.dark, 7.2, 0.05, 0.03, 0, 0.875, z + Math.sign(z) * 0.045, 0.01); }); const bt = canvas(64, 64, (x) => { x.fillStyle = '#2a2b2f'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#4b4d53'; x.fillRect(0, 0, 7, 64); }); bt.wrapS = T.RepeatWrapping; bt.repeat.set(20, 1); mesh(slab(7.1, 1.24, 0.13, 0.05, 0.02), M.rubber, 0, 0.85, 0, bed); const belt = mesh(new T.PlaneGeometry(7.06, 1.2), std('#ffffff', 0, 0.8, { map: bt }), 0, 0.982, 0, bed); belt.rotation.x = -PI / 2; belt.castShadow = false; [-3.55, 3.55].forEach(x => { const r = cyl(bed, M.steel, 0.085, 1.3, x, 0, 0, 24); r.rotation.x = PI / 2; r.position.set(x, 0.905, 0); });
  /* the arm */
  const arm = grp(O, S1, 0, -1.62); cyl(arm, M.dark, 0.46, 0.14, 0, 0, 0, 48); cyl(arm, M.black, 0.3, 0.72, 0, 0.12, 0, 48, 0.26); const yaw = grp(arm, 0, 0.84); cyl(yaw, M.paint, 0.33, 0.3, 0, 0, 0, 48); box(yaw, M.paint, 0.2, 0.5, 0.42, -0.2, 0.18, 0, 0.1); box(yaw, M.paint, 0.2, 0.5, 0.42, 0.2, 0.18, 0, 0.1);
  const joint = (on, r, w, m, y = 0, z = 0) => { const c = cyl(on, m, r, w, 0, 0, 0, 40); c.rotation.z = PI / 2; c.position.set(0, y, z); return c; }, limb = (on, len, r1, r2, w, m) => { const s = new T.Shape(); s.absarc(0, 0, r1, PI * 0.5, PI * 1.5); s.absarc(len, 0, r2, -PI / 2, PI / 2); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: w - 0.06, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 20 }); g.translate(0, 0, -w / 2 + 0.03); g.rotateY(-PI / 2); return mesh(g, m, 0, 0, 0, on); };
  const j1 = grp(yaw, 0, 0.52); joint(j1, 0.24, 0.66, M.dark); limb(j1, L1, 0.2, 0.15, 0.22, M.paint); const j2 = grp(j1, 0, 0, L1); joint(j2, 0.19, 0.42, M.dark); limb(j2, L2, 0.15, 0.1, 0.18, M.paint); const j3 = grp(j2, 0, 0, L2); joint(j3, 0.13, 0.3, M.dark); const hand = grp(j3); cyl(hand, M.steel, 0.075, 0.24, 0, -0.26, 0, 24); box(hand, M.black, 0.42, 0.07, 0.3, 0, -0.32, 0, 0.03); [-0.13, 0.13].forEach(x => cyl(hand, M.rubber, 0.05, 0.08, x, -0.4, 0, 20, 0.03));
  const held = grp(hand, 0, -0.62); /* what it puts in place: the housing */
  const small = (on) => { const s = rr(0.94, 0.7, 0.12); s.holes.push(rr(0.82, 0.58, 0.08, T.Path)); return mesh(up(s, 0.24, 0.02), M.amber, 0, 0, 0, on); }; small(held); mesh(slab(0.84, 0.6, 0.04, 0.08, 0.01), M.black, 0, 0.18, 0, held);
  const feed = grp(O, S1 - 1.5, 0, -1.62); box(feed, M.dark, 1.2, 0.1, 0.9, 0, 0.72, 0, 0.05); [-0.5, 0.5].forEach(x => [-0.34, 0.34].forEach(z => box(feed, M.alu, 0.07, 0.72, 0.07, x, 0, z, 0.01))); const pile = [0, 1, 2].map(i => { const g = grp(feed, 0, 0.83 + i * 0.25); small(g); mesh(slab(0.84, 0.6, 0.04, 0.08, 0.01), M.black, 0, 0.18, 0, g); return g; });
  /* the station that finishes and checks it */
  const gate = grp(O, S2); box(gate, M.dark, 0.46, 2.3, 0.34, 0, 0, -1.05, 0.06); box(gate, M.black, 0.8, 0.06, 0.7, 0, 0, -1.05, 0.06); box(gate, M.dark, 0.5, 0.34, 1.72, 0, 2.2, -0.36, 0.1); box(gate, M.paint, 0.52, 0.08, 1.2, 0, 2.27, -0.3, 0.03); const head = grp(gate, 0, 1.72); box(head, M.alu, 0.62, 0.2, 0.9, 0, 0.14, 0, 0.05); cyl(head, M.steel, 0.06, 0.4, 0, 0.32, 0, 20); const bar = glow(0); box(head, bar, 0.5, 0.04, 0.76, 0, 0.105, 0, 0.02); const sheet = beamMat(); const sh = new T.Mesh(new T.CylinderGeometry(0.3, 0.46, 0.72, 4, 1, true), sheet); sh.rotation.y = PI / 4; sh.position.y = -0.24; sh.renderOrder = 5; head.add(sh); const lamp = [glow(0), glow(0)]; cyl(gate, M.black, 0.05, 0.1, 0, 2.54, -0.95, 16); cyl(gate, lamp[0], 0.075, 0.15, 0, 2.64, -0.95, 24); cyl(gate, M.black, 0.078, 0.03, 0, 2.79, -0.95, 24); cyl(gate, lamp[1], 0.075, 0.15, 0, 2.82, -0.95, 24);
  /* electronics and software */
  const cab = grp(O, -2.35, 0, 1.72); box(cab, M.black, 0.7, 0.06, 0.5, 0, 0, 0, 0.05); box(cab, M.dark, 0.16, 1.05, 0.12, 0, 0.05, 0, 0.03); const pan = grp(cab, 0, 1.36); pan.rotation.x = -0.32; const pb = mesh(slab(1.3, 0.92, 0.1, 0.07, 0.02), M.dark, 0, 0, 0, pan); pb.rotation.x = PI / 2; pb.position.z = -0.05; const tex = canvas(384, 256, (x, w, h) => ui(x, w, h)), sc = screen(1.16, 0.78, tex); sc.position.z = 0.056; pan.add(sc);
  const wires = [cable(O, [[-2.35, 0.03, 1.6], [-2.35, 0.03, 1.25], [-1.6, 0.03, 1.1], [-0.3, 0.03, 1.1], [-0.2, 0.03, 0.4], [-0.2, 0.03, -1.0], [S1, 0.03, -1.2]]), cable(O, [[-2.25, 0.03, 1.75], [-1.4, 0.03, 1.5], [0.6, 0.03, 1.5], [S2 - 0.1, 0.03, 1.4], [S2, 0.03, 0.9], [S2, 0.03, -0.75]]), cable(O, [[S2 + 0.12, 0.05, -0.86], [S2 + 0.12, 1.2, -0.86], [S2 + 0.12, 2.18, -0.86]], 0.025)];
  /* the pieces on the belt: a bare tray, then its housing, then finished with its screen on */
  const pieces = [...Array(6)].map(() => { const g = grp(O); mesh(slab(0.94, 0.7, 0.12, 0.12, 0.02), M.steel, 0, 0, 0, g); const a = grp(g, 0, 0.12); small(a); mesh(slab(0.84, 0.6, 0.04, 0.08, 0.01), M.black, 0, 0.18, 0, a); const m = new T.MeshStandardMaterial({ color: '#08090b', emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 1.2 }), f = new T.Mesh(new T.PlaneGeometry(0.5, 0.42), m); f.rotation.x = -PI / 2; f.position.set(-0.11, 0.342, 0); g.add(f); const kb = cyl(g, M.alu, 0.075, 0.07, 0.29, 0.33, -0.08, 24); return { g, a, f, kb, m }; });
  const reach = (x, y, z) => { const r = Math.hypot(x, z), a = Math.atan2(x, z), Y = y + 0.42 - 1.36, d = Math.min(L1 + L2 - 0.02, Math.hypot(r, Y)), e = Math.atan2(Y, r), A = Math.acos(cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d) * 0.5 + 0.5) * 2 - 1), B = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2)))); yaw.rotation.y = a; j1.rotation.x = -(e + A); j2.rotation.x = PI - B; j3.rotation.x = -(j1.rotation.x + j2.rotation.x); };
  const K = [[0, 0, 1.75, 1.3], [0.2, -1.5, 1.9, 0.1], [0.32, -1.5, 1.6, 0], [0.42, -1.5, 2.0, 0.1], [0.6, 0, 1.75, 1.62], [0.72, 0, top + 0.14, 1.62], [0.8, 0, top + 0.14, 1.62], [0.92, 0, 1.75, 1.62], [1, 0, 1.75, 1.3]]; let last = 0;
  return { G, O, w: 8.0, h: 5.3, set(b, q, t, idle) {
    const [no, mk, eq, ele, sw, run] = b; miss.visible = mk < 1; dash.opacity = ss(0.25, 0.6, no) * (0.55 + 0.45 * Math.sin(t * 5)) * (1 - ss(0.2, 0.8, mk));
    legs.forEach((g, i) => { const k = back((mk - i * 0.07) / 0.35); g.visible = mk > i * 0.07; g.scale.y = Math.max(0.001, k); }); const bk = ss(0.22, 0.62, mk); bed.visible = bk > 0; bed.position.x = (1 - bk) * -2.2; bed.scale.x = Math.max(0.001, bk); bed.position.y = (1 - bk) * 0.5;
    const ga = back((mk - 0.55) / 0.42); gate.visible = mk > 0.55; gate.position.y = (1 - ga) * 2.6; gate.scale.setScalar(Math.max(0.001, ss(0.55, 0.68, mk)));
    const a1 = out(eq / 0.4); arm.visible = eq > 0; arm.scale.setScalar(Math.max(0.001, a1)); feed.visible = eq > 0.1; feed.scale.setScalar(Math.max(0.001, out((eq - 0.1) / 0.4)));
    const c1 = back((ele) / 0.4); cab.visible = ele > 0; cab.position.y = 0; cab.scale.setScalar(Math.max(0.001, c1)); wires.forEach((w, i) => { w.k.value = [ss(0.25, 0.9, ele), ss(0.25, 0.8, ele), ss(0.8, 1, ele)][i] * 1.01; w.t.value = t * 0.8; }); lamp[0].emissiveIntensity = ss(0.85, 1, ele) * 1.6; lamp[1].emissiveIntensity = ss(0.6, 0.9, sw) * (1.2 + Math.sin(t * 6) * 0.6);
    const on = ss(0.1, 0.5, sw); sc.material.emissiveIntensity = on * 1.3; if ((on || run) && t - last > 0.08) { last = t; ui(tex.x, 384, 256, t); tex.needsUpdate = true; }
    /* one work cycle: the belt moves one place, the arm puts the housing on, the station finishes the next one */
    const u = run * 2.9 + (run >= 1 ? idle * 0.32 : 0), n = Math.floor(u), f = u - n, mv = ss(0, 0.42, f), live = run > 0; bt.offset.x = -((n + mv) * PX / 7.06 * 20) % 1;
    pieces.forEach((p, i) => { const x = S1 + (i - 2 + mv) * PX, first = i === 2 && n === 0 ? 1 : 0; let X = x, Y = top, s = 1; if (!live) { p.g.visible = i === 1; const go = ss(0, 0.62, mk); X = mix(-0.6, S1 - PX, go); Y = mix(0.02, top, ss(0, 0.4, mk)) + Math.sin(go * PI) * 0.7; } else { s = ss(-3.75, -3.3, x) * (1 - ss(3.15, 3.6, x)); const from = i - n; p.g.visible = s > 0.01 && from <= 1; }
      p.g.position.set(X, Y, 0); p.g.rotation.y = live ? 0 : (1 - ss(0, 0.62, mk)) * (0.5 + 0.25 * Math.sin(t * 0.6)); p.g.scale.setScalar(Math.max(0.001, s) * (live ? 1 : 1 + 0.5 * (1 - ss(0, 0.5, mk)))); const at1 = Math.abs(x - S1) < 0.02, at2 = Math.abs(x - S2) < 0.02; const has = live && (x > S1 + 0.02 || (at1 && f > 0.75)), done = live && (x > S2 + 0.02 || (at2 && f > 0.82)); p.a.visible = has; p.f.visible = p.kb.visible = done; });
    let i = 1; while (i < K.length - 1 && K[i][0] < f) i++; const A = K[i - 1], B = K[i], k = ss(A[0], B[0], f), rest = ss(0.4, 1, eq); reach(mix(A[1], B[1], k), mix(A[2], B[2], k) + (1 - rest) * 0.4, mix(A[3], B[3], k)); held.visible = live && f > 0.32 && f < 0.75; pile[2].visible = !(live && f > 0.32 && f < 0.95);
    const wk = live ? ss(0.45, 0.55, f) * (1 - ss(0.86, 0.96, f)) : 0; head.position.y = 1.72 - 0.16 * wk; bar.emissiveIntensity = Math.max(on * 0.4, wk * 3); sheet.uniforms.k.value = wk * 1.5;
    O.rotation.y = mix(-0.62, -0.38, q) + Math.sin(idle * 0.3) * 0.03; const all = ss(0, 0.6, mk); const zm = mix(this.narrow ? 1 : 1.32, 1, all); this.wn = 8 / zm; this.hn = 5.3 / zm; this.cy = mix(0.2, 1.12, all);
  } };
}

/* ---------- 3. a space that answers to people ---------- */
function space(scene) {
  const G = grp(scene), O = grp(G); ground(G, 5.2, 0.1); const W = 6, D = 4.8, H = 3;
  const fl = grp(O); box(fl, M.floor, W, 0.14, D, 0, 0, 0, 0.05); box(fl, M.black, W + 0.1, 0.05, D + 0.1, 0, -0.01, 0, 0.05); const Y = 0.14; const wb = grp(O, 0, Y), wl = grp(O, 0, Y); box(wb, M.wall, W, H, 0.12, 0, 0, -D / 2 + 0.06, 0.01); box(wl, M.wall, 0.12, H, D - 0.12, -W / 2 + 0.06, 0, 0.06, 0.01); const cove = glow(0); box(wb, cove, W - 0.3, 0.035, 0.03, 0.05, H - 0.16, -D / 2 + 0.14, 0.01); box(wl, cove, 0.03, 0.035, D - 0.4, -W / 2 + 0.14, H - 0.16, 0.05, 0.01);
  /* the display: a turntable with the product on it, and the screen on the wall */
  const dis = grp(O, -1.35, Y, -0.55); cyl(dis, M.black, 0.98, 0.1, 0, 0, 0, 64); const ringG = glow(0); cyl(dis, ringG, 0.93, 0.05, 0, 0.09, 0, 64); const lift = grp(dis); cyl(lift, M.white, 0.86, 0.5, 0, 0.08, 0, 64); const show = grp(lift, 0, 0.6), sw = 1.12; const S = rr(sw, sw * 0.68, 0.12); S.holes.push(rr(sw - 0.1, sw * 0.68 - 0.1, 0.08, T.Path)); const item = grp(show, 0, 0.3); item.rotation.x = 0.5; mesh(slab(sw, sw * 0.68, 0.06, 0.12, 0.02), M.dark, 0, 0, 0, item); mesh(up(S, 0.3, 0.02), M.amber, 0, 0.05, 0, item); mesh(slab(sw - 0.1, sw * 0.68 - 0.1, 0.05, 0.08, 0.01), M.black, 0, 0.28, 0, item); const pt = canvas(384, 256, (x, w, h) => ui(x, w, h)), ps = screen(0.64, 0.5, pt); ps.rotation.x = -PI / 2; ps.position.set(-0.13, 0.335, 0); item.add(ps); cyl(item, M.alu, 0.1, 0.09, 0.36, 0.32, -0.1, 32); box(show, M.steel, 0.12, 0.34, 0.12, 0, 0, 0, 0.02);
  const wt = canvas(780, 360, (x, w, h) => wallpic(x, w, h, 0)), wall = grp(O, 0.55, Y + 0.95, -D / 2 + 0.14); box(wall, M.black, 3.5, 1.66, 0.08, 0, 0, 0.03, 0.03); const ws = screen(3.38, 1.54, wt); ws.position.set(0, 0.83, 0.075); wall.add(ws);
  /* the simulator */
  const sim = grp(O, 1.55, Y, 0.15); box(sim, M.black, 1.7, 0.08, 1.9, 0, 0, 0, 0.12); const tilt = grp(sim, 0, 0.2); [[-0.55, -0.6], [0.55, -0.6], [-0.55, 0.6], [0.55, 0.6]].forEach(([x, z]) => cyl(sim, M.steel, 0.05, 0.26, x, 0.06, z, 16)); box(tilt, M.dark, 1.45, 0.1, 1.7, 0, 0, 0, 0.12); const seat = grp(tilt, 0, 0.1, 0.42); box(seat, M.seat, 0.58, 0.2, 0.58, 0, 0.1, 0, 0.1); const bk = box(seat, M.seat, 0.56, 0.86, 0.16, 0, 0.24, 0.27, 0.07); bk.rotation.x = 0.2; const hd = box(seat, M.paint, 0.3, 0.2, 0.12, 0, 1.05, 0.44, 0.05); hd.rotation.x = 0.2; const col = cyl(tilt, M.steel, 0.04, 0.62, 0, 0, -0.32, 16); col.rotation.x = -0.5; col.position.set(0, 0.5, -0.38); const wh = grp(tilt, 0, 0.78, -0.2); wh.rotation.x = -0.5; const spin = grp(wh); mesh(new T.TorusGeometry(0.21, 0.032, 12, 40), M.black, 0, 0, 0, spin); box(spin, M.alu, 0.38, 0.05, 0.03, 0, -0.025, 0, 0.01); const rt = canvas(640, 220, (x, w, h) => road(x, w, h, 0)); rt.wrapS = T.RepeatWrapping; rt.repeat.x = -1; const cm = new T.MeshStandardMaterial({ color: '#08090b', emissive: '#ffffff', emissiveMap: rt, emissiveIntensity: 0, side: T.BackSide, roughness: 0.3 }), arc = [PI - 1.02, 2.04]; const cs = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 0.72, 40, 1, true, ...arc), cm); cs.position.set(0, 0.95, 0.12); tilt.add(cs); const cb = mesh(new T.CylinderGeometry(1.03, 1.03, 0.8, 40, 1, true, ...arc), M.dark.clone(), 0, 0.95, 0.12, tilt); cb.material.side = T.DoubleSide; cb.material.color.set('#2b2c30'); box(tilt, M.steel, 0.1, 0.6, 0.08, 0, 0.05, -0.9, 0.02);
  /* the panel, and the light that carries its orders */
  const kio = grp(O, -0.25, Y, 1.35); box(kio, M.black, 0.52, 0.05, 0.4, 0, 0, 0, 0.05); box(kio, M.white, 0.2, 0.92, 0.14, 0, 0.04, 0, 0.04); const kp = grp(kio, 0, 1.0); kp.rotation.x = 0.5; mesh(slab(0.66, 0.46, 0.06, 0.05, 0.015), M.black, 0, 0, 0, kp); const kt = canvas(192, 128, (x, w, h) => { x.fillStyle = '#14151a'; x.fillRect(0, 0, w, h); [[16, 16], [104, 16], [16, 70], [104, 70]].forEach(([a, b], i) => { x.fillStyle = i ? '#cfcac0' : AM; x.fillRect(a, b, 72, 42); }); }), ks = screen(0.58, 0.38, kt); ks.rotation.x = -PI / 2; ks.position.y = 0.063; kp.add(ks);
  const y = Y + 0.02, wires = [cable(O, [[-0.25, y, 1.2], [-0.25, y, 0.9], [-0.25, y, -1.4], [0.2, y, -2.1], [0.2, y, -2.24], [0.2, Y + 0.95, -2.24]]), cable(O, [[-0.4, y, 1.3], [-0.9, y, 1.25], [-1.35, y, 0.9], [-1.35, y, 0.4]]), cable(O, [[-0.1, y, 1.3], [0.4, y, 1.3], [0.66, y, 0.9], [0.72, y, 0.6]]), cable(O, [[-0.4, y, 1.42], [-1.2, y, 1.6], [-2.6, y, 1.6], [-2.84, y, 1.5], [-2.86, Y + 1.4, 1.5], [-2.86, Y + H - 0.2, 1.5]])];
  /* the lights */
  const rig = grp(O, 0, Y + H - 0.12); [[-1.35, -0.55, 1.5], [1.55, 0.2, 1.5]].forEach(([x, z, w]) => box(rig, M.black, w, 0.05, 0.05, x, 0.02, z, 0.01)); const bulbs = glow(0), beams = [[-1.35, -0.55, 0.95], [1.55, 0.2, 0.95]].map(([x, z, r]) => { cyl(rig, M.black, 0.13, 0.22, x, -0.22, z, 24, 0.09); cyl(rig, bulbs, 0.1, 0.02, x, -0.235, z, 24); return spot(rig, x, -0.2, z, r, 2.5); });
  const pl = [[-1.35, -0.55], [1.55, 0.35], [-0.25, 1.3]].map(([x, z]) => { const l = new T.PointLight('#ffcf85', 0, 0, 2); l.at = new T.Vector3(x, Y + 2.5, z); scene.add(l); return l; });
  /* the person */
  const per = grp(O, 0, Y); const cap = (on, r, l, x, y0, z) => mesh(new T.CapsuleGeometry(r, l, 8, 20), M.skin, x, y0, z, on); const body = grp(per); const to = cap(body, 0.155, 0.36, 0, 1.0, 0); to.scale.z = 0.72; const hp = cap(body, 0.13, 0.08, 0, 0.76, 0); hp.scale.z = 0.8; mesh(new T.SphereGeometry(0.125, 28, 20), M.skin, 0, 1.5, 0, body); cap(body, 0.045, 0.06, 0, 1.36, 0); const leg = [-0.08, 0.08].map(x => { const g = grp(per, x, 0.76); cap(g, 0.068, 0.24, 0, -0.19, 0); const kn = grp(g, 0, -0.36); cap(kn, 0.054, 0.26, 0, -0.17, 0); const ft = cap(kn, 0.05, 0.1, 0, -0.35, -0.05); ft.rotation.x = PI / 2; g.kn = kn; return g; }), hands = [-0.2, 0.2].map(x => { const g = grp(body, x, 1.2); cap(g, 0.048, 0.2, 0, -0.14, 0); const f = grp(g, 0, -0.28); cap(f, 0.04, 0.2, 0, -0.13, 0); g.f = f; return g; });
  let last = 0;
  return { G, O, w: 7.9, h: 6.0, k2: 1, off() { pl.forEach(l => l.intensity = 0); }, set(b, q, t, idle) {
    const [ro, di, si, el, pe, sc, li, mo] = b; const f = out(ro / 0.4); fl.scale.set(Math.max(0.001, f), 1, Math.max(0.001, f)); const w1 = ss(0.25, 0.75, ro), w2 = ss(0.4, 0.95, ro); wb.visible = w1 > 0; wb.scale.y = Math.max(0.001, w1); wl.visible = w2 > 0; wl.scale.y = Math.max(0.001, w2);
    const d1 = back(di / 0.6); dis.visible = di > 0; dis.scale.setScalar(Math.max(0.001, d1)); const d2 = ss(0.3, 0.9, di); wall.visible = d2 > 0; wall.scale.set(Math.max(0.001, d2), Math.max(0.001, d2), 1); const s1 = back(si / 0.7); sim.visible = si > 0; sim.scale.setScalar(Math.max(0.001, ss(0, 0.4, si))); sim.position.x = 1.55 + (1 - s1) * 2.2;
    const k1 = back(el / 0.35); kio.visible = el > 0; kio.scale.setScalar(Math.max(0.001, k1)); ks.material.emissiveIntensity = ss(0.25, 0.45, el) * 1.1; wires.forEach((w, i) => { w.k.value = ss(0.25, 0.7 + i * 0.08, el) * 1.01; w.t.value = t * 0.7; }); const r1 = ss(0.4, 0.8, el); rig.visible = r1 > 0; rig.position.y = Y + H - 0.12 + (1 - r1) * 1.1; rig.scale.setScalar(Math.max(0.001, r1));
    const go = cl(pe / 0.72), wk = go < 1 && go > 0 ? 1 : 0, e = go; per.visible = pe > 0; const a = [1.2, 3.1], z = [-0.25, 1.92], c = 1 - e; const px = z[0] + (a[0] - z[0]) * c, pz = z[1] + (a[1] - z[1]) * c * 0.9 - Math.sin(c * PI) * 0.12; per.position.set(px, Y, pz); per.scale.setScalar(Math.max(0.001, ss(0, 0.12, pe)) * 1.06); per.rotation.y = mix(0, 0.88, ss(0, 0.25, c)); const st = go * 4 * PI, sw = ss(0, 0.1, go) * (1 - ss(0.88, 1, go)); leg.forEach((g, i) => { const h = st + i * PI; g.rotation.x = Math.sin(h) * 0.5 * sw; g.kn.rotation.x = -Math.max(0, Math.cos(h)) * 0.8 * sw; }); body.position.y = Math.abs(Math.cos(st)) * 0.025 * sw;
    const tc = ss(0.74, 0.96, pe), tap = Math.max(...[sc, li, mo].map(x => Math.sin(cl(x / 0.3) * PI))); hands.forEach((g, i) => { g.rotation.x = -Math.sin(st + i * PI) * 0.45 * sw + (i ? tc * (1.02 + 0.12 * tap) : 0.06); g.f.rotation.x = 0.15 + (i ? tc * 0.42 : 0); }); per.rotation.y += tc * 0.12;
    const on = ss(0.1, 0.5, sc); ws.material.emissiveIntensity = on * 1.05; cm.emissiveIntensity = on * 1.3; ps.material.emissiveIntensity = on * 1.1; if (on && t - last > 0.05) { last = t; wallpic(wt.x, 780, 360, t); road(rt.x, 640, 220, t); ui(pt.x, 384, 256, t); wt.needsUpdate = rt.needsUpdate = pt.needsUpdate = true; }
    const lg = ss(0.1, 0.55, li); bulbs.emissiveIntensity = lg * 4; beams.forEach((k, i) => k.value = ss(0.08 + i * 0.12, 0.4 + i * 0.12, li) * 1.25); pl.forEach((l, i) => l.intensity = ss(0.08 + i * 0.12, 0.4 + i * 0.12, li) * [11, 9, 4][i] * this.k2 * (this.G.visible ? 1 : 0)); pl.forEach(l => l.position.copy(l.at).applyMatrix4(O.matrixWorld)); cove.emissiveIntensity = lg * 1.5; ringG.emissiveIntensity = lg * 1.5;
    const mv = ss(0.05, 0.6, mo); lift.position.y = mv * 0.34; show.rotation.y = -0.1 + ss(0, 1, mo) * 2 * PI + Math.sin(idle * 0.45) * 0.55; const wv = mv * 1, tt = mo * 5 + idle * 0.9; tilt.rotation.set(Math.sin(tt) * 0.07 * wv, 0, Math.sin(tt * 1.3 + 1) * 0.09 * wv); tilt.position.y = 0.2 + 0.07 * wv; spin.rotation.z = Math.sin(tt * 1.3 + 1) * 0.7 * wv;
    O.rotation.y = mix(-0.98, -0.66, q) + Math.sin(idle * 0.3) * 0.025; this.wn = 7.9; this.hn = 6.5; this.cy = 1.5;
  } };
}

/* ---------- the dots ---------- */
const PHRASE = ['We listen', 'to what you need'], PHRASE_S = ['We listen', 'to what', 'you need'];
function dots(scene, idea) {
  const N = 5200, g = new T.BufferGeometry(), A = n => new T.BufferAttribute(new Float32Array(N * n), n), a = { position: A(3), txt: A(3), sc: A(2), r: A(1) }; Object.entries(a).forEach(([k, v]) => g.setAttribute(k, v)); const P = idea(); for (let i = 0; i < N; i++) { const p = P[Math.floor(rnd() * P.length)]; a.position.setXYZ(i, ...p); a.r.setX(i, rnd()); }
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { form: { value: 0 }, morph: { value: 0 }, fade: { value: 1 }, t: { value: 0 }, u: { value: 0 }, px: { value: 1 }, cell: { value: 4 }, id: { value: 2 }, up: { value: new T.Vector3() }, o: { value: new T.Vector3() }, ob: { value: new T.Matrix4() } },
    vertexShader: `attribute vec3 txt;attribute vec2 sc;attribute float r;uniform float form,morph,fade,t,u,px,cell,id;uniform vec3 up,o;uniform mat4 ob;varying vec4 c;
      void main(){float has=step(.5,txt.z),f=smoothstep(r*.6,r*.6+.4,form),m=smoothstep(r*.55,r*.55+.45,morph);
      vec2 s=mix(sc,txt.xy,f*has);vec3 a=o+vec3(s.x*u,0.,0.)+up*s.y*u;vec3 b=(ob*vec4(position,1.)).xyz;float w=sin(m*3.1416);
      vec3 p=mix(a,b,m)+vec3(cos(r*40.+m*5.),0.,sin(r*40.+m*5.))*w*u*130.*(.3+r)+up*w*u*70.*(r-.35);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);float z=mix(cell,id,m);float tw=.75+.25*sin(t*3.+r*50.);
      gl_PointSize=z*px*(1.+w*.4);vec3 ink=mix(vec3(.95,.945,.925),vec3(.961,.686,.169),step(1.5,txt.z));
      vec3 am=vec3(1.,.74,.28);c=vec4(mix(ink,am,max(m,1.-f)),mix(mix(.2*tw*step(r,.3),1.,f*has)*mix(1.,.0,(1.-has)*f),tw,m)*fade);}`,
    fragmentShader: 'varying vec4 c;void main(){if(c.a<.01)discard;gl_FragColor=c;\n#include <colorspace_fragment>\n}'.replace('#include <colorspace_fragment>', '') });
  const pts = new T.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 9; scene.add(pts);
  const spell = (W, H, cx, cy, w, h) => { // the phrase, read off a canvas and laid out on the page's own grid of dots
    const lines = W < 700 ? PHRASE_S : PHRASE, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); x.font = '600 100px Montserrat, sans-serif'; const wide = Math.max(...lines.map(l => x.measureText(l).width)), fs = Math.min(w / wide * 100, h / (lines.length * 1.12), 150), cell = fs / 21, k = 4; c.width = Math.ceil(wide * fs / 100 / cell) * k + 8 * k; c.height = Math.ceil(lines.length * fs * 1.12 / cell) * k + 4 * k; x.font = `600 ${fs / cell * k}px Montserrat, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; lines.forEach((l, i) => x.fillText(l, c.width / 2, (i + 0.5) * fs * 1.12 / cell * k + 2 * k));
    const d = x.getImageData(0, 0, c.width, c.height).data, L = []; for (let j = 0; j < c.height / k; j++) for (let i = 0; i < c.width / k; i++) { let s = 0; for (let b = 0; b < k; b++) for (let a = 0; a < k; a++) s += d[((j * k + b) * c.width + i * k + a) * 4 + 3]; if (s / (k * k) > 118) L.push([(i + 0.5 - c.width / k / 2) * cell + cx - W / 2, H / 2 - cy - (j + 0.5 - c.height / k / 2) * cell, (j - 2) * cell < fs * 1.12 ? 2 : 1]); }
    for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } for (let i = 0; i < N; i++) { const p = L[i]; a.txt.setXYZ(i, p ? p[0] : 0, p ? p[1] : 0, p ? p[2] : 0); a.sc.setXY(i, (rnd() - 0.5) * W, (rnd() - 0.5) * H); } a.txt.needsUpdate = a.sc.needsUpdate = true; m.uniforms.cell.value = cell * 0.8; m.uniforms.id.value = W < 700 ? 1.7 : 2.3;
  };
  return { pts, u: m.uniforms, spell };
}

/* what the metal reflects: a small studio of soft boxes. Working it out takes a second, so it comes ready from img/studio.webp (light on top, its strength below); it is worked out only if the file fails. */
const softboxes = () => { const st = new T.Scene(), room = new T.Mesh(new T.SphereGeometry(20, 32, 16), new T.MeshBasicMaterial({ color: '#1c1d20', side: T.BackSide })); st.add(room); [[0, 12, 2, 12, 7, 9], [-13, 5, 4, 5, 11, 5], [13, 6, -3, 4, 10, 4], [0, 4, -14, 16, 3, 3], [5, 3, 15, 5, 3, 2.4]].forEach(([x, y, z, w, h, k], i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i === 2 ? '#ffd79a' : '#ffffff').multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); }); const pm = new T.PMREMGenerator(R), t = pm.fromScene(st, 0.03, 0.1, 100, { size: 128 }); pm.dispose(); return t; };
async function studio() {
  try {
    const b = await createImageBitmap(await (await fetch(IMG + 'studio.webp?v=1')).blob(), { colorSpaceConversion: 'none' }), w = b.width, h = b.height / 2, c = document.createElement('canvas'); c.width = w; c.height = h * 2; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); const d = x.getImageData(0, 0, w, h * 2).data, o = new Uint16Array(w * h * 4), one = T.DataUtils.toHalfFloat(1);
    for (let i = 0; i < w * h; i++) { const e = 2 ** (d[(w * h + i) * 4] / 8 - 24) / 255; for (let k = 0; k < 3; k++) o[i * 4 + k] = T.DataUtils.toHalfFloat(d[i * 4 + k] * e); o[i * 4 + 3] = one; }
    const t = new T.DataTexture(o, w, h, T.RGBAFormat, T.HalfFloatType, T.CubeUVReflectionMapping, T.ClampToEdgeWrapping, T.ClampToEdgeWrapping, T.LinearFilter, T.LinearFilter); t.colorSpace = T.LinearSRGBColorSpace; t.needsUpdate = true; return t;
  } catch (e) { return softboxes().texture; }
}
export const bake = () => { const t = softboxes(), w = t.width, h = t.height, o = new Uint16Array(w * h * 4); R.readRenderTargetPixels(t, 0, 0, w, h, o); return { w, h, d: [...o].map(v => +T.DataUtils.fromHalfFloat(v).toPrecision(5)) }; };

/* ---------- the stage ---------- */
let R, scene, cam, objs, pts, key, host, ready = false; const FOV = 20, FAR = 34, EL = 0.44, UP = new T.Vector3(0, Math.cos(EL), -Math.sin(EL));
/* a breath between two heavy steps, so that whatever moves on the page keeps moving */
const breath = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
async function build() {
  const cv = document.createElement('canvas'); R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.localClippingEnabled = true; R.debug.checkShaderErrors = false; R.setClearColor(0, 0);
  scene = new T.Scene(); cam = new T.PerspectiveCamera(FOV, 1, 5, 90); cam.position.set(0, Math.sin(EL) * FAR, Math.cos(EL) * FAR); cam.lookAt(0, 0, 0); DISC = discTex();
  await breath();
  scene.environment = await studio(); scene.environmentIntensity = 1.05;
  await breath();
  key = new T.DirectionalLight('#fff4e2', 2.5); key.position.set(-7, 15, 9); key.castShadow = true; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03; key.shadow.radius = 4; scene.add(key, key.target); const front = new T.DirectionalLight('#ffffff', 1.15); front.position.set(3, 4, 14); scene.add(front); const rim = new T.DirectionalLight('#ffb84d', 1.1); rim.position.set(9, 6, -10); scene.add(rim);
  objs = []; for (const f of [product, equipment, space]) { await breath(); const o = f(scene); join(o.O); objs.push(o); } pts = dots(scene, objs[0].idea);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; const s = host; host = null; s && s.fail && s.fail(); });
  ready = true;
}

/* words that appear as if typed: what is written, the block that writes, and the room for the rest */
const typed = el => { const s = el.dataset.t || (el.dataset.t = el.textContent); el.innerHTML = '<span></span><span class="cur"></span><span class="rest"></span>'; const [a, b, c] = el.children; let was = -1; return k => { const n = Math.round(k * s.length); if (n === was) return; was = n; const run = n > 0 && n < s.length; a.textContent = s.slice(0, n); b.textContent = run ? s[n] : ''; c.textContent = s.slice(run ? n + 1 : n); }; };

const INTRO = 1.55, LEN = [2.5, 2.2, 2.7], GAP = 0.5, JOIN = 0.7, REST = 0.45;
let making; export async function mount(sec, fail) {
  if (sec.busy) return; sec.busy = true; const near = () => { const b = sec.getBoundingClientRect(); return b.top < innerHeight * 1.15 && b.bottom > -innerHeight * 0.15; };
  if (!ready) await (making = making || build().finally(() => making = null)); if (!sec.isConnected) return; const $ = (q, r = sec) => r.querySelector(q), $$ = (q, r = sec) => [...r.querySelectorAll(q)], pin = $('.pin'), run = $('.run'), cv = R.domElement; $('.w3-cv').replaceChildren(cv); sec.fail = fail; host = sec;
  const lead = $$('.wd-lead [data-ty]').map(typed), nar = $$('.w3-nar'), names = nar.map(n => typed($('b', n))), says = nar.map(n => $$('p span', n).map(s => [typed(s), s])), hd = $('.wd-hd'), list = $('.w3-list'), W8 = WORK.map(w => { const t = w.s.reduce((a, x) => a + x[1], 0); let c = 0; return w.s.map(x => { const o = [c / t, (c + x[1]) / t]; c += x[1]; return o; }); });
  let W = 0, H = 0, D = 1, q = 1, k = 1, phone = false, stage, slots, S, tot, p = -1, born = 0, t0 = performance.now(), last = t0, idle = [0, 0, 0], slow = 0, raf = 0, seen = false, busy = 0;
  const px = r => { const b = pin.getBoundingClientRect(); return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, w: r.width, h: r.height, t: r.top - b.top }; };
  function size() {
    if (!pin.isConnected || !pin.clientWidth || !pin.clientHeight) return; const nw = pin.clientWidth, nh = pin.clientHeight; phone = matchMedia('(max-width: 48rem)').matches; W = nw; H = nh; D = Math.min(devicePixelRatio || 1, phone ? 2 : 1.75) * q; R.setPixelRatio(D); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); k = H / (2 * FAR * Math.tan(FOV * PI / 360));
    const ht = hd.style.transform; hd.style.transform = ''; stage = px($('.w3-stage').getBoundingClientRect()); const hb = px(hd.getBoundingClientRect()); hd.style.transform = ht; stage.top = hb.t; slots = $$('.w3-slot').map(s => px(s.getBoundingClientRect()));
    S = []; let c = INTRO; LEN.forEach((l, i) => { S.push(c); c += l + (i < 2 ? GAP : 0); }); tot = c + (phone ? 0.25 : JOIN + REST);
    const wx = W / k / 2 + 1.5, wy = H / k / 2 + 2, sc = key.shadow.camera; Object.assign(sc, { left: -Math.min(wx, 11), right: Math.min(wx, 11), top: wy, bottom: -wy, near: 2, far: 45 }); sc.updateProjectionMatrix(); const ms = phone ? 1024 : 2048; if (key.shadow.mapSize.x !== ms) { key.shadow.mapSize.set(ms, ms); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } }
    if (stage.h > 40) pts.spell(W, H, W / 2, stage.t + stage.h * 0.5 + (phone ? 30 : 40), Math.min(W * (phone ? 0.86 : 0.74), 1180), stage.h * 0.86);
  }
  const lay = (o, x, y, s) => { o.G.position.set((x - W / 2) / k, 0, 0).addScaledVector(UP, (H / 2 - y) / k); o.G.scale.setScalar(s / k); o.k2 = (s / k) ** 2; };
  function draw(t, dt) {
    const goal = run.goal === undefined ? 0 : run.goal, was = p; p = p < 0 || Math.abs(goal - p) > 0.5 ? goal : p + (goal - p) * (1 - Math.exp(-dt / 120)); const u = p * tot, time = (t - t0) / 1000; if (Math.abs(p - was) > 1e-5) busy = t + 400;
    if (seen && !born) born = t; const c = ss(S[0] + LEN[0], S[1], u) + ss(S[1] + LEN[1], S[2], u), e = phone ? 0 : ss(S[2] + LEN[2], S[2] + LEN[2] + JOIN, u);
    const L = cl((u - 0.75) / 0.62); lead[0](cl(L / 0.24)); lead[1](cl((L - 0.24) / 0.76)); hd.style.transform = phone ? `translateY(${(-Math.min(1, c) * H).toFixed(1)}px)` : '';
    const full = phone ? { t: stage.top, h: stage.t + stage.h - stage.top } : stage;
    objs.forEach((o, i) => {
      const w = (u - S[i] + (i ? 0.2 : 0)) / (LEN[i] + (i ? 0.2 : 0)), q = cl(w), far = i - c, near = Math.abs(far) < 0.98 && (i > 0 || u > 0.9) || e > 0, b = W8[i].map(([x, y]) => cl((q - x) / (y - x))); o.G.visible = near;
      const off = phone ? Math.abs(far) : Math.abs(far) * 2.6, vis = (1 - cl(off)) * (1 - cl(e * 3)); nar[i].style.opacity = phone ? (Math.abs(far) < 0.98 ? 1 : 0) : vis.toFixed(3); nar[i].style.transform = phone ? `translateY(${(far * H).toFixed(1)}px)` : ''; nar[i].style.visibility = vis > 0.004 ? 'visible' : 'hidden';
      names[i](cl((w + 0.05) / 0.07)); says[i].forEach(([f, el], j) => { f(cl(b[j] / 0.55)); const now = b[j] > 0 && b[j] < 1 || (j === b.length - 1 && b[j] === 1); if (el.now !== now) { el.now = now; el.classList.toggle('now', now); } });
      if (!near) { if (o.off) o.off(); return; } if (q >= 1) idle[i] += dt / 1000; o.narrow = phone; o.set(b, q, time, idle[i]);
      const st = phone && i ? full : stage, sy = st.t + st.h / 2, s0 = Math.min((st.w || stage.w) / o.wn, st.h / o.hn); const cyo = o.cy * Math.cos(EL);
      let x = W / 2 + (phone ? 0 : far * W * 1.02), y = sy + (phone ? far * H + (i ? Math.max(0, st.h - s0 * o.hn) * 0.12 : 0) : 0), s = s0; if (e > 0) { const z = slots[i], s1 = Math.min(z.w / o.wn, z.h / o.hn) * [0.86, 1.16, 1.1][i]; x = mix(x, z.x, e); y = mix(y, z.y + Math.max(0, z.h - s1 * o.hn) * 0.26, e); s = mix(s, s1, e); }
      lay(o, x, y + cyo * s, s); o.O.updateWorldMatrix(true, false);
    });
    list.style.opacity = e ? ss(0.55, 1, e).toFixed(3) : 0;
    const U = pts.u, mo = cl((u - 0.5) / 0.95); U.form.value = born ? cl((t - born) / 1700) : 0; U.morph.value = mo; U.t.value = time; U.u.value = 1 / k; U.px.value = D; U.up.value.copy(UP); U.ob.value.copy(objs[0].O.matrixWorld); const b0 = W8[0], a = cl((u - S[0]) / LEN[0]); U.fade.value = 1 - ss(b0[2][0], b0[2][1], a); pts.pts.visible = U.fade.value > 0 && u < S[0] + LEN[0]; if (mo > 0) { U.id.value = phone ? 1.7 : 2.3; }
    R.render(scene, cam);
  }
  /* everything is prepared once, before it is needed: the materials in the background, then one object per frame */
  async function warm() {
    if (scene.warm) return; scene.warm = 1; const again = () => { if (raf && host === sec) draw(performance.now(), 0); }, all = f => { const hid = []; scene.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } }); const r = f(); hid.forEach(o => o.visible = false); return r; };
    const list = []; scene.traverse(o => { if (o.material && o.geometry) list.push(o); }); const mask = list.map(o => o.layers.mask), done = all(() => R.compileAsync(scene, cam)); again(); await done;
    for (let i = 0; i < list.length; i += 3) { await breath(); list.forEach((o, k) => o.layers.mask = k >= i && k < i + 3 ? 1 : 0); all(() => R.render(scene, cam)); list.forEach((o, k) => o.layers.mask = mask[k]); again(); }
  }
  function loop(t) {
    if (host !== sec || !sec.isConnected) { raf = 0; return; } raf = seen ? requestAnimationFrame(loop) : 0; const dt = Math.min(100, t - last); last = t; draw(t, dt);
    if (t < busy && dt < 100) { slow = dt > 27 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 22 && q > 0.55) { slow = 0; q -= 0.2; size(); } }
  }
  size(); const early = near(); if (!early) await warm(); if (host !== sec || !sec.isConnected) return; size();
  new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, { threshold: 0 }).observe(pin);
  new ResizeObserver(() => { if (host === sec) { size(); draw(performance.now(), 16); } }).observe(pin); (document.fonts ? document.fonts.load('600 100px Montserrat') : Promise.resolve()).then(() => { if (host === sec) size(); }); draw(performance.now(), 16);
  if (early) warm(); // whoever is already here does not wait for it
  sec.w3 = { still(i, w, h) { objs.forEach((o, j) => o.G.visible = i === j); pts.pts.visible = false; const o = objs[i]; o.G.traverse(m => { if (m.material && m.material.map === DISC) m.visible = false; }); W = w; H = h; R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); k = h / (2 * FAR * Math.tan(FOV * PI / 360)); const b = W8[i].map(() => 1); for (let n = 0; n < 2; n++) { o.set(b, 1, 3, 2.4); const s = Math.min(w / o.wn, h / o.hn) * 0.86; lay(o, w / 2, h / 2 + o.cy * Math.cos(EL) * s, s); o.G.updateWorldMatrix(true, true); } R.render(scene, cam); return R.domElement.toDataURL('image/png'); }, stop() { host = null; }, info: R.info.render, all: R.info };
}
