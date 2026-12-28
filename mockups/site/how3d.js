/* Zolid website, version a: How we work in 3D. The same piece in its four steps: measured, printed, taken apart and planned, finished and packed.
   One renderer (the one of What we do) draws the four, one after the other, each on the canvas of its card. They keep moving while the card is on the table. */
import { PI, std, M, glow, rr, up, slab, mesh, box, cyl, grp, wheel, canvas, screen, AM, INK, ground, join, cl, ss, mix, back, common, breath, warmUp, T } from './kit3d.js?v=39';

const cyc = (t, n) => (t % n) / n, dashed = (on, y0, y1) => { const P = []; for (let y = y0; y < y1; y += 0.16) P.push(0, y, 0, 0, Math.min(y1, y + 0.09), 0); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const m = new T.LineBasicMaterial({ color: '#f5af2b', transparent: true, toneMapped: false }); on.add(new T.LineSegments(g, m)); return m; };

/* 1. measured: a caliper closes on the piece, reads it, and a line of light goes over it */
function assess(scene) {
  const G = grp(scene), O = grp(G); ground(G, 2.9, 0.12); const pc = grp(O); mesh(slab(2.1, 2.1, 0.55, 0.36, 0.05), M.white, 0, 0, 0, pc); cyl(pc, M.white, 0.62, 0.95, 0, 0.55, 0, 64); cyl(pc, M.wall, 0.4, 0.02, 0, 1.49, 0, 64);
  const cal = grp(O, 0, 2.02, 0), tick = canvas(1024, 64, (x, w, h) => { x.fillStyle = '#d5d7da'; x.fillRect(0, 0, w, h); x.fillStyle = '#17181b'; for (let i = 0; i < 82; i++) x.fillRect(6 + i * 12.4, h - (i % 10 ? i % 5 ? 20 : 30 : 44), 3, 50); }), face = std('#ffffff', 0.6, 0.42, { map: tick });
  box(cal, M.alu, 3.9, 0.3, 0.08, 0.95, -0.15, 0, 0.02); const fc = mesh(new T.PlaneGeometry(3.86, 0.26), face, 0.95, 0, 0.0425, cal); fc.castShadow = false;
  const jaw = (on, s) => { const g = new T.Shape(); g.moveTo(0, 0.42); g.lineTo(s * 0.44, 0.15); g.lineTo(s * 0.44, -0.2); g.lineTo(s * 0.13, -1.05); g.lineTo(0, -1.05); g.closePath(); const e = new T.ExtrudeGeometry(g, { depth: 0.09, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); e.translate(0, 0, -0.045); return mesh(e, M.alu, 0, 0, 0, on); };
  const a = grp(cal, -0.635); jaw(a, -1); const b = grp(cal, 0.635); jaw(b, 1); box(b, M.black, 1.05, 0.5, 0.2, 0.62, -0.25, 0.03, 0.05); const num = canvas(256, 112, () => { }), sc = screen(0.74, 0.324, num); sc.material.emissiveIntensity = 1.25; sc.position.set(0.6, 0.02, 0.136); b.add(sc); const roll = cyl(b, M.amber, 0.13, 0.14, 0, 0, 0, 24); roll.rotation.x = PI / 2; roll.position.set(0.36, -0.29, 0.03);
  const rs = rr(2.3, 2.3, 0.42); rs.holes.push(rr(2.22, 2.22, 0.38, T.Path)); const lm = new T.MeshBasicMaterial({ color: '#f5af2b', transparent: true, depthWrite: false, toneMapped: false }), scan = new T.Mesh(new T.ShapeGeometry(rs), lm); scan.rotation.x = -PI / 2; O.add(scan); let was = '';
  return { G, O, wn: 4.9, hn: 3.9, cx: 0.5, cy: 1.2, set(t) {
    const c = cyc(t + 0.4, 5.2), op = 1 - ss(0.04, 0.3, c) + ss(0.84, 1, c), x = 0.635 + op * 0.95; b.position.x = x; roll.rotation.y = -x * 7; cal.position.y = 2.02 + op * 0.12; const s = (x * 2 - 0.03).toFixed(2).padStart(4, '0'); const shut = op < 0.02;
    if (s + shut !== was) { was = s + shut; const q = num.x; q.fillStyle = shut ? '#f5af2b' : '#d9dccf'; q.fillRect(0, 0, 256, 112); q.fillStyle = '#17181b'; q.font = '600 74px Montserrat, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText((x * 49.6 - 0.5).toFixed(1), 128, 60); num.needsUpdate = true; }
    const k = ss(0.32, 0.8, c); scan.position.y = mix(1.5, 0.02, k); scan.visible = k > 0 && k < 1; lm.opacity = Math.sin(k * PI) ** 0.4; O.rotation.y = -0.5 + Math.sin(t * 0.5) * 0.09;
  } };
}

/* 2. printed: the head goes back and forth and the piece grows layer by layer */
function proto(scene) {
  const G = grp(scene), O = grp(G); ground(G, 2.9, 0.12); const fr = grp(O); box(fr, M.black, 3.3, 0.2, 2.7, 0, 0, 0, 0.1); box(fr, M.steel, 2.5, 0.05, 2.4, 0, 0.2, 0, 0.06); [-1.5, 1.5].forEach(x => { box(fr, M.alu, 0.17, 3.0, 0.2, x, 0.2, -0.2, 0.02); box(fr, M.dark, 0.3, 0.16, 0.4, x, 0.2, -0.2, 0.03); }); box(fr, M.alu, 3.17, 0.17, 0.2, 0, 3.2, -0.2, 0.02);
  const spool = grp(O, 0, 3.72, -0.2); [-0.17, 0.17].forEach(x => { const d = cyl(spool, M.black, 0.36, 0.04, 0, 0, 0, 40); d.rotation.z = PI / 2; d.position.set(x, 0, 0); }); const co = cyl(spool, M.amber, 0.29, 0.3, 0, 0, 0, 40); co.rotation.z = PI / 2; co.position.set(0, 0, 0); box(spool, M.white, 0.02, 0.1, 0.1, 0.2, 0.18, 0, 0.01);
  const gan = grp(O, 0, 0, -0.2); box(gan, M.dark, 2.95, 0.15, 0.13, 0, 0, 0, 0.02); [-1.5, 1.5].forEach(x => box(gan, M.black, 0.32, 0.34, 0.34, x, -0.1, 0, 0.05)); const head = grp(gan); box(head, M.black, 0.5, 0.5, 0.42, 0, -0.18, 0.24, 0.06); box(head, M.amber, 0.51, 0.09, 0.43, 0, 0.06, 0.24, 0.05); const noz = cyl(head, M.gold, 0.035, 0.18, 0, -0.36, 0.24, 20, 0.12); noz.castShadow = true; const tip = glow(3); mesh(new T.SphereGeometry(0.045, 12, 8), tip, 0, -0.37, 0.24, head);
  const N1 = 8, N2 = 14, LH = 0.07, m4 = new T.Matrix4(), lay = (g, n, y) => { const im = new T.InstancedMesh(g, M.paint, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; for (let i = 0; i < n; i++) { m4.makeTranslation(0, y + i * LH, 0); im.setMatrixAt(i, m4); } O.add(im); return im; }; const g2 = new T.Shape(); g2.absarc(0, 0, 0.6, 0, 2 * PI); const l1 = lay(slab(1.9, 1.9, LH, 0.34, 0.022), N1, 0.25), l2 = lay(up(g2, LH, 0.022, 28), N2, 0.25 + N1 * LH);
  return { G, O, wn: 4.2, hn: 5.15, cx: 0, cy: 1.85, set(t) {
    const c = cyc(t, 8), f = cl(c / 0.74) * (N1 + N2), n = Math.min(N1 + N2, Math.floor(f)), k = f - n, end = c > 0.74, gone = ss(0.94, 1, c); l1.count = Math.min(N1, n + (end ? 0 : 1)); l2.count = Math.max(0, Math.min(N2, n + (end ? 0 : 1) - N1)); [l1, l2].forEach(l => { l.scale.setScalar(Math.max(0.001, 1 - gone)); l.visible = l.count > 0; }); const R = n < N1 ? 0.82 : 0.5, y = 0.25 + Math.min(N1 + N2, n + 1) * LH, park = ss(0.74, 0.8, c) - ss(0.95, 1, c);
    gan.position.y = y + 0.38 + park * 0.38; const z = Math.sin(t * 9) * R; head.position.x = mix((n % 2 ? 1 - 2 * k : 2 * k - 1) * R, 1.0, park); head.position.z = 0; l1.position.z = l2.position.z = (1 - park) * z * 0.12; tip.emissiveIntensity = 3 * (1 - park); spool.rotation.x = -f * 0.5; O.rotation.y = -0.55 + Math.sin(t * 0.45) * 0.09;
  } };
}

/* 3. engineered: every part has its place; it opens, turns and closes */
function plan(scene) {
  const G = grp(scene), O = grp(G); ground(G, 2.5, 0.12); const W = 2.0, P = [0, 0.2, 0.27, 0.45, 0.67], F = [0, 0.42, 0.86, 1.34, 1.86], g = P.map(() => grp(O)); const axis = dashed(O, 0, 3.7);
  mesh(slab(W, W, 0.2, 0.34, 0.03), M.dark, 0, 0, 0, g[0]); mesh(slab(W - 0.3, W - 0.3, 0.02, 0.22, 0.006), M.steel, 0, 0.195, 0, g[0]); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { cyl(g[0], M.gold, 0.055, 0.16, a * 0.68, 0.2, b * 0.68, 6); cyl(g[3], M.steel, 0.07, 0.04, a * 0.7, 0.22, b * 0.7, 6); });
  const tr = canvas(256, 256, x => { x.fillStyle = '#15201d'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#d99a2b'; x.lineWidth = 5; x.lineJoin = 'round'; [[40, 40, 90, 90], [216, 40, 166, 90], [40, 216, 90, 166], [216, 216, 166, 166]].forEach(([a, b, c, d]) => [-9, 0, 9].forEach(o => { x.beginPath(); x.moveTo(a + o, b); x.lineTo(a + o, (b + d) / 2); x.lineTo(c, d + o); x.lineTo(128, 128 + o); x.stroke(); })); }), pm = std('#ffffff', 0.3, 0.45, { map: tr }), pf = mesh(new T.PlaneGeometry(1.6, 1.6), pm, 0, 0.066, 0, g[1]); pf.rotation.x = -PI / 2; pf.castShadow = false; mesh(slab(1.7, 1.7, 0.06, 0.2, 0.01), std('#15201d', 0.2, 0.5), 0, 0, 0, g[1]); box(g[1], M.black, 0.42, 0.1, 0.42, 0, 0.06, 0, 0.03); [[-0.6, 0.1], [0.58, -0.15], [0.1, 0.62]].forEach(([x, z]) => box(g[1], M.black, 0.24, 0.08, 0.2, x, 0.06, z, 0.02));
  const spin = grp(g[2]); wheel(0.66, 20, 0.14, M.amber, spin, 0, 0.02, 0); cyl(spin, M.steel, 0.1, 0.24, 0, 0, 0, 24); const by = grp(g[2], 0.86, 0, 0.0); by.visible = false;
  const cs = rr(W, W, 0.34), ho = new T.Path(); ho.absarc(0, 0, 0.44, 0, 2 * PI, true); cs.holes.push(ho); mesh(up(cs, 0.22, 0.03, 20), M.alu, 0, 0, 0, g[3]); cyl(g[4], M.alu, 0.62, 0.66, 0, 0, 0, 64); const ring = glow(1.4); cyl(g[4], ring, 0.625, 0.05, 0, 0.46, 0, 64); cyl(g[4], M.dark, 0.44, 0.02, 0, 0.655, 0, 64); const fine = g.slice();
  return { G, O, wn: 3.4, hn: 4.45, cx: 0, cy: 1.6, set(t) {
    const c = cyc(t, 6.4), e = back(ss(0.03, 0.3, c)) * (1 - ss(0.66, 0.9, c)); fine.forEach((x, i) => { x.position.y = P[i] + F[i] * e; }); spin.rotation.y = t * 1.1; g[4].rotation.y = ss(0.62, 0.92, c) * PI; axis.opacity = 0.9 * cl(e * 1.5); ring.emissiveIntensity = 0.25 + 1.6 * ss(0.88, 0.96, c) + 1.6 * (1 - ss(0, 0.06, c)); O.rotation.y = -0.7 + Math.sin(t * 0.45) * 0.14;
  } };
}

/* 4. delivered: the finished pieces go into their case, the lid closes and it leaves */
function deliver(scene) {
  const shell = std('#4a4d52', 0.45, 0.5);
  const G = grp(scene), O = grp(G); ground(G, 3.2, 0.12); const W = 3.5, D = 1.8, H = 0.86, bodyg = grp(O), wall = (w, d, x, z) => box(bodyg, shell, w, H, d, x, 0.06, z, 0.02); wall(W, 0.09, 0, D / 2 - 0.045); wall(W, 0.09, 0, -D / 2 + 0.045); wall(0.09, D - 0.18, W / 2 - 0.045, 0); wall(0.09, D - 0.18, -W / 2 + 0.045, 0); box(bodyg, M.seat, W - 0.18, 0.5, D - 0.18, 0, 0.06, 0, 0.01);
  [[0.06, D / 2], [H, D / 2]].forEach(([y]) => { [-1, 1].forEach(s => { box(bodyg, M.alu, W + 0.05, 0.07, 0.05, 0, y - 0.01, s * D / 2, 0.012); box(bodyg, M.alu, 0.05, 0.07, D + 0.05, s * W / 2, y - 0.01, 0, 0.012); }); }); [-1, 1].forEach(a => [-1, 1].forEach(b => { box(bodyg, M.alu, 0.07, H, 0.07, a * W / 2, 0.06, b * D / 2, 0.02); cyl(bodyg, M.rubber, 0.09, 0.07, a * (W / 2 - 0.2), 0, b * (D / 2 - 0.2), 20); }));
  const lamp = glow(0); [-0.9, 0.9].forEach(x => { box(bodyg, M.steel, 0.3, 0.26, 0.05, x, 0.58, D / 2 + 0.03, 0.02); const l = mesh(slab(0.16, 0.03, 0.06, 0.01, 0.004), lamp, x, 0.67, D / 2 + 0.064, bodyg); l.castShadow = false; }); box(bodyg, M.dark, 0.7, 0.06, 0.1, 0, 0.42, D / 2 + 0.07, 0.02); [-0.33, 0.33].forEach(x => box(bodyg, M.dark, 0.06, 0.16, 0.1, x, 0.4, D / 2 + 0.05, 0.02));
  const lid = grp(O, 0, H + 0.08, -D / 2), lt = grp(lid, 0, 0, D / 2); box(lt, shell, W, 0.24, D, 0, 0, 0, 0.03); [-1, 1].forEach(s => { box(lt, M.alu, W + 0.05, 0.06, 0.05, 0, 0, s * D / 2, 0.012); box(lt, M.alu, 0.05, 0.06, D + 0.05, s * W / 2, 0, 0, 0.012); box(lt, M.alu, W + 0.05, 0.05, 0.05, 0, 0.2, s * D / 2, 0.012); box(lt, M.alu, 0.05, 0.05, D + 0.05, s * W / 2, 0.2, 0, 0.012); });
  const rings = [0, 1, 2].map(() => glow(0)), pcs = rings.map((r, i) => { const g = grp(O, (i - 1) * 1.06, 0, 0); mesh(slab(0.86, 0.86, 0.24, 0.15, 0.025), M.amber, 0, 0, 0, g); cyl(g, M.alu, 0.26, 0.28, 0, 0.24, 0, 40); cyl(g, r, 0.264, 0.04, 0, 0.4, 0, 40); return g; });
  return { G, O, wn: 4.9, hn: 3.9, cx: 0, cy: 1.2, set(t) {
    const c = cyc(t, 8), inn = back(ss(0, 0.1, c)), out = ss(0.9, 1, c); O.scale.setScalar(Math.max(0.001, inn * (1 - out))); O.position.x = (1 - ss(0, 0.1, c)) * -1.4 + out * 1.6;
    pcs.forEach((g, i) => { const k = ss(0.1 + i * 0.09, 0.28 + i * 0.09, c); g.visible = k > 0; g.position.y = 0.5 + (1 - k) * 2.1; g.scale.setScalar(Math.max(0.001, ss(0, 0.2, k))); g.rotation.y = (1 - k) * -2.2; rings[i].emissiveIntensity = 1.6 * ss(0.8, 1, k); }); const sh = ss(0.5, 0.68, c); lid.rotation.x = -(1 - sh) * 1.72; lamp.emissiveIntensity = ss(0.68, 0.72, c) * (1.4 + 0.6 * Math.sin(t * 7)); O.rotation.y = -0.5 + Math.sin(t * 0.45) * 0.08;
  } };
}

/* ---------- the four cards ---------- */
const FOV = 16, EL = 0.44; let R, sh, scene, cam, objs, making;
async function build() {
  const e = await common(); R = e.R; sh = e; scene = new T.Scene(); scene.environment = e.env; scene.environmentIntensity = 1.25; cam = new T.PerspectiveCamera(FOV, 1, 4, 80);
  const key = new T.DirectionalLight('#fff4e2', 2.5); key.position.set(-6, 13, 9); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0008; key.shadow.normalBias = 0.03; key.shadow.radius = 3; Object.assign(key.shadow.camera, { left: -4, right: 4, top: 5, bottom: -3, near: 2, far: 32 }); scene.add(key, key.target); const front = new T.DirectionalLight('#ffffff', 1.1); front.position.set(4, 4, 13); scene.add(front); const rim = new T.DirectionalLight('#ffb84d', 1.2); rim.position.set(9, 6, -9); scene.add(rim);
  objs = []; for (const f of [assess, proto, plan, deliver]) { await breath(); const o = f(scene); join(o.O); o.set(1); objs.push(o); } await warmUp(R, scene, cam);
}
export async function mount(sec) {
  await (making = making || build()); if (!sec.isConnected) return; const li = [...sec.querySelectorAll('.hw-list li')], cv = li.map(l => { const c = document.createElement('canvas'); l.querySelector('.hw-art').append(c); return c; }), x = cv.map(c => c.getContext('2d')), at = li.map(() => 0); let W = 0, H = 0, D = 1, raf = 0, seen = false, last = 0, q = 1, slow = 0;
  const fit = () => { R.setPixelRatio(D); R.setSize(W, H, false); sh.by = 'how'; };
  const size = () => { const b = cv.find(c => c.clientWidth && c.clientHeight); if (!b) { W = 0; return; } W = b.clientWidth; H = b.clientHeight; D = Math.min(devicePixelRatio || 1, 2) * q; fit(); cv.forEach(c => { c.width = Math.floor(W * D); c.height = Math.floor(H * D); }); cam.aspect = W / H; cam.updateProjectionMatrix(); };
  const draw = i => { if (sh.by !== 'how') fit(); objs.forEach((o, j) => o.G.visible = i === j); const o = objs[i], d = Math.max(o.hn, o.wn / cam.aspect) / (2 * Math.tan(FOV * PI / 360)); cam.position.set(o.cx, o.cy + Math.sin(EL) * d, Math.cos(EL) * d); cam.lookAt(o.cx, o.cy, 0); o.set(at[i]); R.render(scene, cam); x[i].clearRect(0, 0, cv[i].width, cv[i].height); x[i].drawImage(R.domElement, 0, 0); };
  const loop = t => { if (!sec.isConnected) return; raf = seen ? requestAnimationFrame(loop) : 0; const dt = Math.min(100, t - (last || t)); last = t; if (!W) return; li.forEach((l, i) => { if (!l.classList.contains('on') || l.classList.contains('past') && innerWidth < 961) return; at[i] += dt / 1000; draw(i); }); if (dt < 100) { slow = dt > 30 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 24 && q > 0.55) { slow = 0; q -= 0.2; size(); } } };
  size(); for (let i = 0; i < 4 && W; i++) { await breath(); draw(i); } sec.classList.add('d3'); sec.h3 = { at, go(i, t) { seen = false; at[i] = t; draw(i); } };
  new ResizeObserver(() => { size(); if (W) li.forEach((l, i) => draw(i)); }).observe(cv[0]); new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen && !raf) { size(); last = 0; raf = requestAnimationFrame(loop); } }).observe(sec);
}
