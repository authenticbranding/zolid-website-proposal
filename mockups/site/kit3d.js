/* Zolid website, version a: what the 3D scenes share. Materials, shapes, screens, cables, the light of the studio.
   Used by hero3d.js (first screen), what3d.js (What we do) and how3d.js (How we work). */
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
let DISC; const ground = (on, r, k = 0.13) => { DISC = DISC || discTex();
  const a = new T.Mesh(new T.PlaneGeometry(r * 2.4, r * 2.4), new T.MeshBasicMaterial({ map: DISC, color: '#c9c4ba', transparent: true, opacity: k, depthWrite: false })); a.rotation.x = -PI / 2; a.position.y = -0.012; a.renderOrder = -2; on.add(a);
  const b = new T.Mesh(new T.CircleGeometry(r, 48), new T.ShadowMaterial({ opacity: 0.55, depthWrite: false })); b.rotation.x = -PI / 2; b.position.y = -0.006; b.receiveShadow = true; b.renderOrder = -1; on.add(b); return { a, b };
};

/* parts of one group with one material become one mesh: the same picture with far fewer orders to the graphics card */
const join = root => { const all = []; root.traverse(g => { if (g.isGroup) all.push(g); }); all.forEach(g => { const by = new Map(); g.children.forEach(c => { if (c.isMesh && !c.isInstancedMesh && c.visible && !c.children.length && c.castShadow) by.set(c.material, [...(by.get(c.material) || []), c]); });
  by.forEach((ms, mat) => { if (ms.length < 2) return; const parts = ms.map(m => { m.updateMatrix(); const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); return q.applyMatrix4(m.matrix); }), G = new T.BufferGeometry(); [['position', 3], ['normal', 3], ['uv', 2]].forEach(([k, n]) => { const a = new Float32Array(parts.reduce((s, p) => s + p.attributes[k].array.length, 0)); let i = 0; parts.forEach(p => { a.set(p.attributes[k].array, i); i += p.attributes[k].array.length; }); G.setAttribute(k, new T.BufferAttribute(a, n)); }); ms.forEach(m => g.remove(m)); mesh(G, mat, 0, 0, 0, g); }); }); };

/* words and light: a renderer, its camera's look and its lights are the same in the three scenes */
const engine = () => { const cv = document.createElement('canvas'), R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); R.localClippingEnabled = true; R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.debug.checkShaderErrors = false; R.setClearColor(0, 0); return R; };
/* a breath between two heavy steps, so that whatever moves on the page keeps moving */
const breath = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
/* a scene is prepared before it is needed: its materials in the background, then a few objects per frame (their shapes and pictures go to the graphics card), on one point in the corner, so that whoever has the canvas is not disturbed */
const warmUp = async (R, scene, cam, again = () => { }, n = 3) => {
  const all = f => { const hid = []; scene.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } }); const r = f(); hid.forEach(o => o.visible = false); return r; }, list = [], vp = new T.Vector4(); scene.traverse(o => { if (o.material && o.geometry) list.push(o); }); const mask = list.map(o => o.layers.mask), done = all(() => R.compileAsync(scene, cam)); again(); await done;
  for (let i = 0; i < list.length; i += n) { await breath(); list.forEach((o, k) => o.layers.mask = k >= i && k < i + n ? 1 : 0); R.getViewport(vp); R.setScissor(0, 0, 1, 1); R.setScissorTest(true); R.setViewport(0, 0, 1, 1); all(() => R.render(scene, cam)); R.setScissorTest(false); R.setViewport(vp); list.forEach((o, k) => o.layers.mask = mask[k]); again(); }
};
const isDisc = m => m && m.map === DISC;

/* what the metal reflects: a small studio of soft boxes. Working it out takes a second, so it comes ready from img/studio.webp (light on top, its strength below); it is worked out only if the file fails. */
const softboxes = R => { const st = new T.Scene(), room = new T.Mesh(new T.SphereGeometry(20, 32, 16), new T.MeshBasicMaterial({ color: '#1c1d20', side: T.BackSide })); st.add(room); [[0, 12, 2, 12, 7, 9], [-13, 5, 4, 5, 11, 5], [13, 6, -3, 4, 10, 4], [0, 4, -14, 16, 3, 3], [5, 3, 15, 5, 3, 2.4]].forEach(([x, y, z, w, h, k], i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i === 2 ? '#ffd79a' : '#ffffff').multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); }); const pm = new T.PMREMGenerator(R), t = pm.fromScene(st, 0.03, 0.1, 100, { size: 128 }); pm.dispose(); return t; };
export async function studio(R) {
  try {
    const b = await createImageBitmap(await (await fetch(IMG + 'studio.webp?v=1')).blob(), { colorSpaceConversion: 'none' }), w = b.width, h = b.height / 2, c = document.createElement('canvas'); c.width = w; c.height = h * 2; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); const d = x.getImageData(0, 0, w, h * 2).data, o = new Uint16Array(w * h * 4), one = T.DataUtils.toHalfFloat(1);
    for (let i = 0; i < w * h; i++) { const e = 2 ** (d[(w * h + i) * 4] / 8 - 24) / 255; for (let k = 0; k < 3; k++) o[i * 4 + k] = T.DataUtils.toHalfFloat(d[i * 4 + k] * e); o[i * 4 + 3] = one; }
    const t = new T.DataTexture(o, w, h, T.RGBAFormat, T.HalfFloatType, T.CubeUVReflectionMapping, T.ClampToEdgeWrapping, T.ClampToEdgeWrapping, T.LinearFilter, T.LinearFilter); t.colorSpace = T.LinearSRGBColorSpace; t.needsUpdate = true; return t;
  } catch (e) { return softboxes(R).texture; }
}
export const bake = R => { const t = softboxes(R), w = t.width, h = t.height, o = new Uint16Array(w * h * 4); R.readRenderTargetPixels(t, 0, 0, w, h, o); return { w, h, d: [...o].map(v => +T.DataUtils.fromHalfFloat(v).toPrecision(5)) }; };

/* The three scenes are never on the screen together: they share one renderer, so the materials are prepared once. `by` says who has it; whoever comes back takes the canvas and sets its size again. */
let shared; const common = () => shared = shared || (async () => { const R = engine(); await breath(); return { R, env: await studio(R) }; })();


/* a person, as a simple figure that faces -z: the body, the legs and the arms can be moved */
function figure(on, x, y, z, ry, mt, size = 1.12) {
  const dress = std('#3b3d42', 0, 0.75), skin = std('#f1ede5', 0, 0.6), cap = (o, m, r, l, a, b, c, rx = 0) => { const q = mesh(new T.CapsuleGeometry(r, l, 6, 16), m, a, b, c, o); q.rotation.x = rx; return q; };
  const p = grp(on, x, y, z); p.rotation.y = ry; p.scale.setScalar(size); p.x = x; p.z = z; const b = grp(p), to = cap(b, mt, 0.15, 0.34, 0, 1.06, 0); to.scale.z = 0.72; const sk = mesh(new T.CylinderGeometry(0.15, 0.18, 0.34, 24), mt, 0, 0.78, 0, b); sk.scale.z = 0.8; cap(b, skin, 0.045, 0.05, 0, 1.38, 0); mesh(new T.SphereGeometry(0.115, 24, 18), skin, 0, 1.53, -0.01, b);
  const leg = [-0.085, 0.085].map(q => { const l = grp(p, q, 0.74); cap(l, dress, 0.066, 0.56, 0, -0.34, 0); cap(l, skin, 0.045, 0.1, 0, -0.695, -0.05, PI / 2); return l; }), arm = [-1, 1].map(q => { const a = grp(b, q * 0.19, 1.24, 0); cap(a, mt, 0.045, 0.2, 0, -0.13, 0); const f = grp(a, 0, -0.27); cap(f, skin, 0.037, 0.2, 0, -0.12, 0); a.f = f; return a; }); return Object.assign(p, { b, leg, arm });
}
export { figure, PI, out, std, M, glow, rr, up, slab, mesh, box, cyl, grp, wheel, canvas, screen, AM, ui, road, wallpic, beamMat, spot, cable, ground, join, cl, ss, mix, back, rnd, INK, engine, common, breath, warmUp, isDisc, T };
