/* Zolid website: router, views and interactions. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const THEME = document.documentElement.dataset.theme || 'b';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');
const P = k => PROJECTS.find(p => p.k === k);
const SELECTED = PROJECTS.filter(p => p.sel);
const ALL = CATEGORIES.map(([t, ks]) => [t, ks.map(P)]);
const ORDER = ALL.flatMap(c => c[1]);
const src = n => IMG + n + '.jpg?v=14';
const UP = '<i class="ar" aria-hidden="true">↗</i>', DOWN = '<i class="ar" aria-hidden="true">↓</i>';
const pic = (n, alt, eager = false) => `<img src="${src(n)}" alt="${alt}" ${eager === 'ahead' ? 'fetchpriority="low"' : eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`; // 'ahead': pictures behind a wipe, which a lazy image would only start to load once uncovered
const btn = (href, t, cls = '', icon = UP) => `<a class="btn ${cls}" href="${href}">${t} ${icon}</a>`;
const more = (href, t) => `<a class="more" href="${href}">${t} ${UP}</a>`;
const num = i => String(i + 1).padStart(2, '0');
const slot = (kind = 'Photograph') => `<span class="slot-in">${kind} to follow</span>`;

/* ---------------- the cabin: a transparent film, from technical drawing to finished cabin ---------------- */
const clamp01 = x => Math.max(0, Math.min(1, x));
function cabin(link) {
  const box = `<span class="stagebox" data-stagebox data-now="${CABIN.length - 1}" role="img" aria-label="The cabin as a technical drawing, a 3D model and the finished cabin">
      ${CABIN.map((s, i) => `<img class="st" src="${IMG}${s.f}.webp?v=12" alt="" width="1280" height="1024" decoding="async"${i ? '' : ' fetchpriority="high"'}>`).join('')}</span>`;
  return `<figure class="cabin">
    ${link ? `<a class="cabin-a" href="${link}" aria-label="Automotive Tech Simulator: view the project">${box}</a>` : box}
  </figure>`;
}
/* plays once and rests on the finished cabin */
let stopCabin = null;
function playCabin() {
  if (stopCabin) { stopCabin(); stopCabin = null; }
  const box = $('[data-stagebox]'); if (!box) return;
  const last = CABIN.length - 1;
  let raf = 0, live = true, film = null, timers = [], paint = null;
  const show = n => {
    box.dataset.now = n; $$('.st', box).forEach((im, i) => im.classList.toggle('on', i === n)); };
  /* Safari, and so every browser on an iPhone, has no transparent film: it gets the same film with its transparency stored underneath, put together on a canvas */
  const stacked = () => {
    const c = document.createElement('canvas'), gl = c.getContext('webgl', { premultipliedAlpha: true, antialias: false }), v = document.createElement('video'); if (!gl) { stills(); return; }
    c.width = 960; c.height = 768; gl.viewport(0, 0, 960, 768); c.setAttribute('aria-hidden', 'true');
    const sh = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){float y=u.y*.5;vec3 c=texture2D(t,vec2(u.x,min(y,.499))).rgb;float a=smoothstep(.02,.98,texture2D(t,vec2(u.x,max(y+.5,.501))).r);gl_FragColor=vec4(min(c,vec3(a)),a);}'));
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, x]) => gl.texParameteri(gl.TEXTURE_2D, k, x));
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto'; v.src = IMG + 'cabin-stack.mp4?v=13'; v.tabIndex = -1; v.className = 'src'; v.setAttribute('aria-hidden', 'true');
    paint = () => { if (v.readyState > 1) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
    v.addEventListener('loadeddata', () => { if (!live) return; film = v; paint(); box.classList.add('filming'); run(); }, { once: true });
    v.addEventListener('error', () => { if (live) { paint = null; c.remove(); stills(); } }, { once: true });
    v.addEventListener('ended', () => paint && paint()); box.append(v, c); v.load();
  };
  const stills = () => { film = null; box.classList.remove('filming'); show(0); for (let i = 1; i <= last; i++) timers.push(setTimeout(() => live && show(i), i * 1500)); };
  const watch = () => {
    if (!live || !film) return;
    const t = film.currentTime; let n = 0; CABIN.forEach((s, i) => { if (t >= s.from + (i ? 0.55 : 0)) n = i; });
    if (n !== +box.dataset.now) show(n); if (paint) paint();
    if (!film.paused && !film.ended) raf = requestAnimationFrame(watch);
  };
  const run = () => { cancelAnimationFrame(raf); const p = film.play(); if (p) p.then(() => { raf = requestAnimationFrame(watch); }).catch(() => { if (live) { box.classList.remove('filming'); film = null; paint = null; stills(); } }); };
  /* some browsers play the film but drop its transparency: there the stills take over */
  const seeThrough = v => { try { const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(v, 0, 0, 16, 16, 0, 0, 8, 8); return x.getImageData(0, 0, 1, 1).data[3] < 40; } catch (e) { return false; } };
  if (reduce.matches) show(last);
  else {
    show(0);
    const v = document.createElement('video');
    if (/Apple/.test(navigator.vendor) || new URLSearchParams(location.search).has('stack')) stacked();
    else if (v.canPlayType('video/webm; codecs="vp9"')) {
      v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.src = IMG + 'cabin.webm?v=12';
      v.addEventListener('loadeddata', () => { if (!live) return; if (!seeThrough(v)) { v.remove(); stacked(); return; } film = v; box.classList.add('filming'); run(); }, { once: true });
      v.addEventListener('error', () => live && stills(), { once: true });
      box.append(v);
    } else stacked();
  }
  stopCabin = () => { live = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); const v = $('video', box); if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } const c = $('canvas', box); if (c) c.remove(); film = null; paint = null; };
}

/* ---------------- home sections, in the order of the brief ---------------- */
const SIM = '#projects/automotive-tech-simulator';
const REEL = [...'01234567890123456789'].join('<br>');
/* one company figure: every digit is a reel that rolls into place when the figures come into view (rolls) */
const fact = ([n, t], i) => `<div style="--i:${i}"><dt>${t}</dt><dd><span class="sr">${n}</span><span aria-hidden="true">${[...n].map((c, k) => /\d/.test(c) ? `<span class="dg" style="--k:${k};--to:${10 + +c}"><b>${c}</b><i><em>${REEL}</em></i></span>` : c).join('')}</span></dd></div>`;
/* they roll each time they come back into view, so the movement is not lost to whoever was reading above */
const rolls = () => { const o = new IntersectionObserver(es => es.forEach(e => { if (e.intersectionRatio >= 0.6) e.target.classList.add('rolled'); else if (!e.isIntersecting) e.target.classList.remove('rolled'); }), { threshold: [0, 0.6] }); $$('.reels').forEach(x => o.observe(x)); };
const heroText = () => `<div class="ho-tx">
      <h1 id="h-hero">We develop and build custom solutions that fit your needs.</h1>
      <p class="lead">${HOME === 'a' ? 'We turn your idea or technical challenge into a working product, built to your specifications and ready to use.' : 'We create products tailored to your needs and specifications to bring your ideas and dreams to life.'}</p>
      <div class="acts">${btn('#book', 'Book a 15-minute call')}${btn('#home?at=selected', 'Explore our projects', 'ghost', DOWN)}</div>
    </div>`;
/* version a: a retractable screen mount in 3D (hero3d.js). It opens by itself, from sketch to metal, and the scroll finishes it, builds it into a meeting room and brings the screen down. Without 3D: its picture. */
const hero = () => HOME === 'a' ? `<section class="ho hx${can3d() ? ' live' : ''}" data-enter aria-labelledby="h-hero"><div class="run" data-run="hero"><div class="pin"><div class="container ho-in">
    ${heroText()}
    <figure class="cabin"><a class="cabin-a" href="#projects/retractable-led-screen-mount" aria-label="Retractable LED Screen Mount: view the project"><span class="stagebox hx-box" role="img" aria-label="A retractable LED screen mount, from its sketch to a meeting room: the mechanism is closed inside a wooden wall and the screen comes out of it, down to the people"><img class="hx-done" src="${IMG}hero-done.webp?v=3" alt="" width="1344" height="1200" loading="lazy"></span></a></figure>
  </div></div></div></section>` : `<section class="ho" data-enter aria-labelledby="h-hero">
  <div class="container ho-in">
    ${heroText()}
    ${cabin(SIM)}
  </div>
</section>`;
/* The sketch of the first screen: its strokes are traced one after the other on a small canvas, like a hand would do, while the 3D is prepared; then the 3D takes its place from the ground up. The other 3D sections wait for it. */
let opened = Promise.resolve();
const TRACE = 2100;
function trace(box, D) {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'hx-sk'; box.append(c); let done, t0 = 0, cut = 0, k = 0, off = false; const end = new Promise(r => done = r);
  const L = D.s.map(a => { const p = [[a[0], a[1]]]; let n = 0; for (let i = 2; i < a.length; i += 2) { const [u, v] = p[p.length - 1]; p.push([u + a[i], v + a[i + 1]]); n += Math.hypot(a[i], a[i + 1]); } return { p, n }; }), N = L.length, all = L.reduce((s, l) => s + Math.sqrt(l.n), 0); let c0 = 0; L.forEach(l => { l.a = c0 / all * 0.78; c0 += Math.sqrt(l.n); l.b = Math.min(1, l.a + 0.05 + l.n / 5200); });
  const line = (p, n, f, j) => { let left = n * f; x.beginPath(); x.moveTo(p[0][0] + j, p[0][1] - j); for (let i = 1; i < p.length && left > 0; i++) { const [a, b] = p[i - 1], [u, v] = p[i], d = Math.hypot(u - a, v - b), q = Math.min(1, left / (d || 1)); x.lineTo(a + (u - a) * q + j, b + (v - b) * q - j * 0.6); left -= d; } x.stroke(); };
  const draw = () => {
    const w = box.clientWidth, h = box.clientHeight, r = Math.min(devicePixelRatio || 1, 2); if (!w) return; if (c.width !== Math.round(w * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); } const s = c.width / D.w; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.setTransform(s, 0, 0, s, 0, 0); x.lineCap = x.lineJoin = 'round'; x.save(); x.beginPath(); x.rect(0, 0, D.w, D.h * (1 - cut)); x.clip(); const px = r / s;
    x.strokeStyle = 'rgba(245,242,234,.26)'; x.lineWidth = 0.8 * px; D.g.forEach(([a, b, u, v, dash], i) => { const f = Math.min(1, Math.max(0, (k - i * 0.03) / 0.3)); if (!f) return; x.setLineDash(dash ? [26, 8, 4, 8] : []); x.beginPath(); x.moveTo(a, b); x.lineTo(a + (u - a) * f, b + (v - b) * f); x.stroke(); }); x.setLineDash([]);
    L.forEach((l, i) => { const f = Math.min(1, (k - l.a) / (l.b - l.a)); if (f <= 0) return; x.strokeStyle = '#efebe2'; x.lineWidth = (l.n > 260 ? 1.55 : 1.15) * px; line(l.p, l.n, f, 0); if (l.n > 150) { x.strokeStyle = 'rgba(239,235,226,.3)'; x.lineWidth = 0.8 * px; line(l.p, l.n, f, 2.6 - i % 3 * 2.2); } }); x.restore();
    if (cut > 0 && cut < 1) { const y = D.h * (1 - cut), g = x.createLinearGradient(0, 0, D.w, 0); g.addColorStop(0.12, 'rgba(245,175,43,0)'); g.addColorStop(0.35, '#f5af2b'); g.addColorStop(0.65, '#f5af2b'); g.addColorStop(0.9, 'rgba(245,175,43,0)'); x.strokeStyle = g; x.lineWidth = 2 * px; x.beginPath(); x.moveTo(0, y); x.lineTo(D.w, y); x.stroke(); }
  };
  const step = t => { if (off || !c.isConnected) return done(); t0 = t0 || t; k = scrollY > innerHeight ? 1 : Math.min(1, (t - t0) / TRACE); draw(); if (k < 1) requestAnimationFrame(step); else done(); }; requestAnimationFrame(step); new ResizeObserver(() => k >= 1 && !off && draw()).observe(box);
  return { end, cut(e, last) { cut = e; if (last) { off = true; c.remove(); } else draw(); } };
}
function hero3d() {
  const s = $('.hx.live'); if (!s) { opened = Promise.resolve(); return; } const box = $('.hx-box', s), drop = () => { if (!s.isConnected) return; $$('.hx-sk', box).forEach(c => c.remove()); s.classList.remove('live'); pins(); drive(); };
  const sk = fetch(IMG + 'hero-lines.json?v=' + REV).then(r => r.json()).then(d => trace(box, d)).catch(() => ({ end: 0, cut() { } }));
  opened = import('./hero3d.js?v=' + REV).then(async m => { const t = await sk; return s.isConnected && m.mount(s, drop, t.end, t.cut); }).catch(e => { console.warn(e); drop(); });
}
/* version a: the experience in four figures, on their own right under the first screen */
const stats = () => `<section class="st-a" aria-label="Zolid in figures"><div class="container"><dl class="reels wm-fig">${FIGURES.filter(f => f[1] !== 'countries').map(fact).join('')}</dl></div></section>`;

/* The section that explains Zolid.
   a: What we do, told in 3D while the page scrolls (what3d.js). Without 3D, with reduced motion or on a very low screen: the three side by side, each with its picture.
   b: How we work, the client's five stages; each layer plays alone in the centre with its note, and the object closes again. */
const REV = (document.currentScript.src.split('v=')[1] || '0'), LIVE = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 30.01rem)');
const can3d = () => LIVE.matches && !!document.getElementById('relief') && !document.documentElement.classList.contains('no3d');
const LEAD = 'We listen and understand what you need, then develop, engineer and build custom products, equipment and interactive spaces.';
const rise = (s, hl = []) => `<span class="sr">${s}</span><span aria-hidden="true">${s.split(' ').map(w => `<span class="mk"><span class="wup${hl.includes(w) ? ' hl' : ''}">${w}</span></span>`).join(' ')}</span>`; // each word in a window, to come up through it
const what = () => HOME === 'a' ? `<section class="wd w3${can3d() ? ' live' : ''}" id="what" aria-labelledby="h-what"><div class="run" data-run="work"><div class="pin"><div class="w3-cv" aria-hidden="true"></div><div class="container w3-in">
    <div class="wd-hd"><h2 id="h-what">${rise('What we do')}</h2><p class="wd-lead">${rise(LEAD, ['listen', 'understand'])}</p></div>
    <div class="w3-stage" aria-hidden="true"></div>
    <div class="w3-nars" aria-hidden="true">${WORK.map(w => `<div class="w3-nar"><b>${w.n}</b><p>${w.s.map(x => `<span>${x[0]}</span>`).join('')}</p></div>`).join('')}</div>
    <ul class="w3-list">${WORK.map(w => `<li><div class="w3-slot"><img src="${IMG}${w.img}.webp?v=2" alt="" width="960" height="720" loading="lazy" decoding="async"></div><h3>${w.n}</h3><p>${w.s.map(x => x[0]).join('')}</p></li>`).join('')}</ul>
  </div></div></div></section>` : `<section class="wd" id="what" aria-labelledby="h-what"><div class="run" data-run="what"><div class="pin"><div class="container wd-in">
    <div class="wd-hd"><h2 id="h-what">How we work</h2></div>
    <div class="wd-mid">${stackArt(ACTS)}
      <ul class="wd-notes">${ACTS.map(([t, x], i) => `<li data-act="${i}"><h3><span><i>0${i}</i>${t.replace('&', '&amp;')}</span></h3><p>${x}</p></li>`).join('')}</ul></div>
    <div class="wd-slot">
      <div class="wd-say"><p>Tell us what you have in mind. It could be a new product, an idea you’ve been sitting on for years or a piece of equipment that could work better.</p><p>Here’s how we get started.</p></div>
      <div class="wd-bars">${ACTS.map(([t], i) => `<button type="button" data-act-go="${i}" aria-label="Show ${t.replace('&', 'and')}"><i></i></button>`).join('')}</div>
    </div>
  </div></div></div></section>`;
/* the 3D is fetched when the section is two screens away; if it cannot run, the section goes back to its pictures */
function work3d() {
  const s = $('.w3.live'); if (!s) return; const drop = () => { if (!s.isConnected) return; s.classList.remove('live'); pins(); drive(); };
  new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); new Promise(r => { opened.then(() => setTimeout(r, 300)); new IntersectionObserver(es => es.some(e => e.isIntersecting) && r(), { rootMargin: '30% 0px' }).observe(s); }).then(() => import('./what3d.js?v=' + REV)).then(m => s.isConnected && m.mount(s, drop)).catch(e => { console.warn(e); drop(); }); }, { rootMargin: '200% 0px' }).observe(s);
}
LIVE.addEventListener('change', () => { const h = $('.hx'); if (h) { h.classList.toggle('live', can3d()); if (can3d() && !h.hx) hero3d(); } const s = $('.w3'); if (!s) { pins(); drive(); return; } if (!can3d()) s.classList.remove('live'); else if (!s.classList.contains('live')) { s.classList.add('live'); if (!s.w3) work3d(); } pins(); drive(); });

/* the four steps of How we work, also in 3D; without it their drawings stay */
function how3d() {
  const s = $('.hw'); if (!s || !can3d()) return;
  new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); opened.then(() => import('./how3d.js?v=' + REV)).then(m => s.isConnected && can3d() && m.mount(s)).catch(e => console.warn(e)); }, { rootMargin: '200% 0px' }).observe(s);
}

/* where the projects have been: the countries, and nothing else, on a map the width of the page */
const WEST = PLACES.map((p, i) => [p[1], i]).sort((a, b) => a[0] - b[0]).map(p => p[1]); // the order in which they are counted: from west to east
const world = () => `<section class="wm" aria-labelledby="h-world">
  <div class="container wm-tx">
    <h2 id="h-world">Where we work</h2>
    <p class="lead">${HOME === 'a' ? 'We are based in Europe, but we adapt to our clients’ needs and travel wherever their projects take us. To date, we have worked with clients across 15 countries.' : 'Founded in Peru and now based in Europe, we travel wherever our clients need us.'}</p>
  </div>
  <div class="wm-body">
    ${HOME === 'a' ? `<p class="wm-n" aria-label="${PLACES.length} countries"><b aria-hidden="true" data-count>${PLACES.length}</b><span aria-hidden="true">countries</span></p>` : ''}
    <div class="wm-view" data-world><div class="wm-map" role="img" aria-label="World map marking the 15 countries: ${PLACES.map(p => p[0]).join(', ')}">
      <span class="wm-dots"></span>
      ${PLACES.map(([n, x, y, s, dy = 0], i) => `<span class="pt ${s}" data-pt="${WEST.indexOf(i)}" style="left:${x}%;top:${y}%;--dy:${dy}px"><i></i><b>${n}</b></span>`).join('')}
    </div></div>
  </div>
  ${HOME === 'b' ? `<div class="container"><dl class="reels wm-fig">${FIGURES.map(fact).join('')}</dl></div>` : ''}
</section>`;

const refTag = '<span class="ref">Reference image</span>';
const viewLink = p => `<a class="go" href="#projects/${p.k}" aria-label="View project: ${p.n}">View project ${UP}</a>`;
const selCard = (p, i) => `<article class="sl-card" data-card="${p.k}" style="--i:${i}">
    <a class="sl-pic scanin" href="#projects/${p.k}" tabindex="-1" aria-hidden="true"${p.at ? ` style="--at:${p.at}"` : ''}>${pic(p.img, p.alt, 'ahead')}<span class="scanin-l"></span>${p.ref ? refTag : ''}</a>
    ${HOME === 'b' ? `<p class="sl-with">${p.with}</p>` : ''}
    <h3><a href="#projects/${p.k}">${p.n}</a></h3>
    <p class="sl-tx">${HOME === 'a' ? p.brief : p.card}</p>
    ${viewLink(p)}
  </article>`;
const selected = () => `<section class="sl" id="selected" aria-labelledby="h-sel">
  <div class="container">
    <div class="hd"><div class="sl-hd"><h2 id="h-sel">Selected Projects</h2>${more('#projects', 'See all projects')}</div><p class="lead">${HOME === 'a' ? 'Three projects we are proud of, each built around a different client’s needs.' : 'These are some of the projects we are very proud of. Each was developed for a different client with specific needs, industry requirements and timelines.'}</p></div>
    <div class="sl-grid">${SELECTED.map(selCard).join('')}</div>
  </div>
</section>`;

const card = p => `<li class="pc" data-card="${p.k}">
      <a class="pc-pic" href="#projects/${p.k}" tabindex="-1" aria-hidden="true">${pic(p.img, p.alt)}${p.ref ? refTag : ''}</a>
      <h3><a href="#projects/${p.k}">${p.n}</a>${p.tag ? ` <span class="tag">${p.tag}</span>` : ''}</h3>
      <p>${p.card}</p>
      ${viewLink(p)}
    </li>`;
/* one row per category; each row slides sideways on its own */
const all = () => `<section class="ot" id="all" aria-label="All projects by category">
  <div class="container">
    ${ALL.map(([t, ps], i) => `<div class="cat" data-cat role="group" aria-labelledby="h-cat${i}">
      <div class="cat-hd"><h2 id="h-cat${i}">${t.replace('&', '&amp;')}</h2>
        <div class="cat-nav"><button type="button" data-slide="-1" aria-label="Previous projects: ${t.replace('&', 'and')}"><i class="ar" aria-hidden="true">←</i></button><button type="button" data-slide="1" aria-label="Next projects: ${t.replace('&', 'and')}"><i class="ar" aria-hidden="true">→</i></button></div></div>
      <ul class="rail">${ps.map(card).join('')}</ul></div>`).join('')}
  </div>
</section>`;

/* Why Zolid: five commitments in large type. The section holds while they open one after the other. */
const why = () => `<section class="wy" aria-labelledby="h-why" data-why><div class="run" data-run="why"><div class="pin"><div class="container">
    <div class="wy-hd"><h2 id="h-why">Why Zolid?</h2>${more('#about', 'Meet the team')}</div>
    <ol class="wy-list">${WHY.map(([t, x, ...l], i) => `<li data-i="${i}"><h3><button type="button" data-why-go="${i}"><span class="wy-n">${i + 1}</span><span class="wy-t">${t}</span></button></h3><div class="wy-p"><div><p>${x}${l.length ? `<span class="wy-l">${l.map(k => more(k[1], k[0])).join('')}</span>` : ''}</p><span class="wy-big" aria-hidden="true">${i + 1}</span></div></div></li>`).join('')}</ol>
  </div></div></div></section>`;

/* how we work: four cards dealt from left to right while the section holds; at the end the four are on the table */
const how = () => `<section class="hw" aria-labelledby="h-how"><div class="run" data-run="how"><div class="pin"><div class="container">
    <div class="hw-hd"><h2 id="h-how">How we work</h2>${more('#book', 'Discuss your project')}</div>
    <ol class="hw-list">${STEPS.map(([a, b, x, art], i) => `<li style="--i:${i}"><div class="hw-art">${stepArt(art)}</div><span class="hw-n" aria-hidden="true">${i + 1}</span><h3>${a} <br>${b.replace('&', '&amp;')}</h3><p>${x}</p></li>`).join('')}</ol>
  </div></div></div></section>`;

const faq = () => `<section class="fq" aria-labelledby="h-faq">
  <div class="container fq-in">
    <h2 id="h-faq">Questions you might have</h2>
    <div class="acc">${FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary><h3>${q}</h3><i aria-hidden="true"></i></summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>
  </div>
</section>`;

const callCopy = `<p class="lead">Whether you have an idea, a technical challenge or something you would like to improve, let’s explore how we can make it happen.</p>
      <div class="acts">${btn('#book', 'Book a 15-minute call')}</div>
      <p class="mail">Prefer email? <a href="mailto:${EMAIL}">Get in touch ${UP}</a></p>`;
const video = () => `<div class="cl-vid">${pic('founder-portrait', 'Zolid’s founder looking at the camera')}<button class="play" type="button" data-play aria-label="Play the founder’s video"><span></span></button></div>`;
const call = () => `<section class="cl" id="call" aria-labelledby="h-call">
  <div class="container cl-in">
    <h2 id="h-call">Tell us what you’re working on.</h2>
    ${video()}
    <div class="cl-tx">${callCopy}</div>
  </div>
</section>`;
const callShort = (title = 'Tell us what you’re working on.') => `<section class="cl short" aria-labelledby="h-call"><div class="container cl-in"><h2 id="h-call">${title}</h2><div class="cl-tx">${callCopy}</div></div></section>`;

/* ---------------- project page ---------------- */
let from = 'projects';
const backLink = p => `<a class="back" href="#${from}?at=${p.k}"><i class="ar" aria-hidden="true">←</i> ${from === 'showcase' ? 'Back to Showcase &amp; Events' : 'Back to projects'}</a>`;
const fig = ([f, ar, cap, alt, kind], name) => `<figure style="--ar:${ar}">
    <div class="ph${!f ? ' slot' : f.startsWith('cabin-') ? ' clear' : ''}">${f === 'lab-set' ? `<picture><source media="(max-width: 40rem)" srcset="${src('lab-set-m')}">` : ''}${f ? `<img src="${f.startsWith('cabin-') ? IMG + f + '.webp?v=12' : src(f)}" alt="${alt || `${name}: ${cap}`}" loading="lazy">${f === 'lab-set' ? '</picture>' : ''}` : slot(kind === 'video' ? 'Short video' : 'Photograph')}</div>
    ${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
/* inside the cabin: each technology lights up its own part of the picture */
const GLASS = '505,163 955,165 917,408 376,350', ROOF = '486,146 573,121 757,113 1052,102 964,152 700,156';
const LAYERS = {
  hud: `<polygon class="x-glass" points="${GLASS}"/><text class="x-speed" x="655" y="300"><tspan data-speed>0</tspan><tspan class="x-unit" dx="10">km/h</tspan></text>`,
  solar: `<polygon points="${ROOF}" fill="url(#x-cells)"/><polygon class="x-line" points="${ROOF}"/>`,
  tint: `<polygon class="x-tint" points="${ROOF}"/><polygon class="x-line" points="${ROOF}"/>`,
  light: `<g class="x-amb"><polygon points="${GLASS}"/><polyline points="172,510 218,477 270,562"/><polyline points="650,620 913,585"/><polyline points="486,146 573,121 757,113 1052,102"/></g>`,
  drive: `<g clip-path="url(#x-clip)"><polygon class="x-road" points="640,232 700,232 860,420 430,420"/><path class="x-lane" d="M670 232L650 420"/><path class="x-hor" d="M380 232H960"/></g><polygon class="x-line" points="${GLASS}"/>`
};
const explore = b => `<section class="pt-tx xp" data-xp aria-labelledby="h-xp"><div class="container">
    <div class="col"><h2 id="h-xp">${b.h}</h2></div>
    <div class="xp-tabs" role="tablist" aria-labelledby="h-xp">${b.explore.map(([t], i) => `<button type="button" role="tab" id="xt${i}" aria-controls="xp-tx" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-xt="${i}">${t}</button>`).join('')}</div>
    <div class="xp-pic"><img src="${IMG}cabin-built.webp?v=12" alt="The finished cabin" width="1280" height="1024" loading="lazy">
      <svg viewBox="0 0 1280 1024" aria-hidden="true"><defs><clipPath id="x-clip"><polygon points="${GLASS}"/></clipPath>
        <pattern id="x-cells" width="34" height="14" patternUnits="userSpaceOnUse" patternTransform="skewX(-24)"><rect x="2" y="2" width="30" height="10" rx="1.5"/></pattern></defs>
        ${b.explore.map(([, , k], i) => `<g class="x-layer${i ? '' : ' on'}" data-xl="${k}">${LAYERS[k]}</g>`).join('')}</svg></div>
    <label class="xp-dim" hidden><span>Roof tint</span><input type="range" min="8" max="92" value="55" data-tint></label>
    <div class="col xp-tx" id="xp-tx" role="tabpanel" aria-labelledby="xt0" aria-live="polite">${b.explore.map(([, x], i) => `<p class="big"${i ? ' hidden' : ''}>${x}</p>`).join('')}</div>
  </div></section>`;
let speed = 0;
function countSpeed(el) {
  cancelAnimationFrame(speed); const out = $('[data-speed]', el); if (!out) return; if (reduce.matches) { out.textContent = 60; return; }
  const t0 = performance.now(), step = t => { const p = clamp01((t - t0) / 2400); out.textContent = Math.round(60 * (1 - (1 - p) ** 3)); if (p < 1 && out.isConnected) speed = requestAnimationFrame(step); }; speed = requestAnimationFrame(step);
}
function pickTab(b, focus) {
  const el = b.closest('[data-xp]'), n = +b.dataset.xt;
  $$('[data-xt]', el).forEach((x, i) => { x.setAttribute('aria-selected', i === n); x.tabIndex = i === n ? 0 : -1; });
  $$('.x-layer', el).forEach((x, i) => x.classList.toggle('on', i === n));
  $$('.xp-tx p', el).forEach((x, i) => { x.hidden = i !== n; }); $('.xp-tx', el).setAttribute('aria-labelledby', b.id);
  const k = $$('.x-layer', el)[n].dataset.xl; $('.xp-dim', el).hidden = k !== 'tint'; if (k === 'hud') countSpeed(el);
  if (focus) b.focus(); const row = b.parentElement; row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: reduce.matches ? 'instant' : 'smooth' });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-xt]'); if (b) pickTab(b); });
document.addEventListener('keydown', e => {
  const b = e.target.closest('[data-xt]'), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!b || !d) return;
  const all = $$('[data-xt]', b.parentElement); e.preventDefault(); pickTab(all[(all.indexOf(b) + d + all.length) % all.length], true);
});
document.addEventListener('input', e => { if (e.target.matches('[data-tint]')) e.target.closest('[data-xp]').style.setProperty('--tint', e.target.value / 100); });
const paras = a => a.map(x => `<p>${x}</p>`).join('');
const part = (id, h, x) => `<section class="pt-tx" aria-labelledby="${id}"><div class="container pt-two"><h2 id="${id}">${h}</h2><div class="col">${x}</div></div></section>`;
/* one block of what we built: text and lists go in the reading column, figures and the cabin take the page's width */
function block(b) {
  if (b.p) return `${b.h ? `<h3>${b.h}</h3>` : ''}${paras(b.p)}`;
  if (b.list) return `<h3>${b.h}</h3><dl class="parts">${b.list.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>`;
  if (b.explore) return explore(b);
  return `<section class="pt-res" aria-label="Results"><div class="container"><dl>${b.results.map(r => r.length === 3
    ? `<div><dt>${r[2]}</dt><dd class="ba"><span><small>Before</small>${r[0]}</span><i class="ar" aria-hidden="true">→</i><span class="af"><small>After</small>${r[1]}</span></dd></div>`
    : `<div><dt>${r[1]}</dt><dd>${r[0]}</dd></div>`).join('')}</dl>${b.by ? `<p class="by">${b.by}</p>` : ''}</div></section>`;
}
const row = (w, p) => `<div class="jr${w.length === 1 && w[0][1] > 3 ? ' pano' : w.length === 1 ? ' one' : ''}">${w.map(r => fig(r, p.n)).join('')}</div>`;
/* the client's article format: name and short description, the challenge, what we built, project gallery, featured in, book a call */
function projectView(p) {
  const nx = ORDER[(ORDER.indexOf(p) + 1) % ORDER.length], [hf, har] = p.hero || ['', 1];
  const media = p.viewer ? cabin('')
    : `<div class="ph scanin" style="--ar:${har}">${pic(hf, p.alt, true)}<span class="scanin-l"></span>${p.ref ? refTag : ''}</div>`;
  const links = !p.links ? '' : part('h-links', 'Featured in', `<ul class="pt-links">${p.links.map(([s, t, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span>${s}</span><b>${t}</b>${UP}</a></li>`).join('')}</ul>`);
  const made = p.made || [], text = made.filter(b => b.p || b.list), wide = made.filter(b => b.results || b.explore);
  return `<article class="pj">
    <header class="pj-hd ${p.viewer ? 'view' : har <= 1 ? 'tall' : ''}" data-enter><div class="container">
      <div class="pj-tx">${backLink(p)}
        <h1>${p.n}</h1>
        <p class="lead">${p.sm || p.card}</p>
        ${p.facts ? `<dl class="facts">${p.facts.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}</div>
      <div class="pj-pic">${media}</div></div></header>
    ${p.ch ? part('h-ch', 'The challenge', paras(p.ch)) : ''}${p.made ? part('h-made', 'What we built', text.map(block).join('')) + wide.map(block).join('') : ''}
    ${p.gal ? `<section class="pt-pics" aria-labelledby="h-gal"><div class="container"><h2 id="h-gal">Project gallery</h2>${p.gal.map(w => row(w, p)).join('')}</div></section>` : ''}${links}
    <section class="pj-end" aria-labelledby="h-end"><div class="container">
      <div class="pj-call"><h2 id="h-end">Working on something similar?</h2>${btn('#book', 'Book a call')}</div>
      <div class="pj-go">${backLink(p)}<a class="nx" href="#projects/${nx.k}"><span>Next project</span><b>${nx.n}</b></a></div></div></section>
  </article>`;
}

/* ---------------- Showcase & Events: a page to send as a link ---------------- */
const showItem = m => { const p = P(m.k); return `<article class="sh" data-card="${p.k}">
    <a class="ph sh-pic scanin" style="--ar:1.25; --at:${m.img[1]}" href="#projects/${p.k}" tabindex="-1" aria-hidden="true">${pic(m.img[0], m.img[2], 'ahead')}<span class="scanin-l"></span></a>
    <div class="sh-tx"><h3><a href="#projects/${p.k}">${p.n}</a></h3>
      <p class="big">${m.see}</p>
      <p class="sh-fact"><b>${m.fact[0]}</b><span>${m.fact[1]}</span></p>
      <div class="sh-tech"><h4>${m.techLabel || 'What it combines'}</h4><ul>${m.tech.map(t => `<li>${t}</li>`).join('')}</ul></div>
      ${viewLink(p)}</div>
  </article>`; };
const showcase = () => `<section class="shh" data-enter aria-labelledby="h-show"><div class="container">
      <div class="shh-tx"><h1 id="h-show">Showcase &amp; Events</h1>
        <p class="lead">We develop and build pieces for trade fairs, showrooms and product launches, so your visitors can try your technology for themselves.</p>
        <div class="acts">${btn('#book', 'Book a 15-minute call')}${btn('#showcase?at=pieces', 'See the pieces', 'ghost', DOWN)}</div></div>
      <div class="ph shh-pic scanin" style="--ar:1.7613">${pic('led-room', 'Wide meeting room with a curved timber wall and the LED screen playing a concert video', true)}<span class="scanin-l"></span></div></div></section>
  <section class="shs" id="pieces" aria-labelledby="h-pieces"><div class="container"><div class="shs-hd"><h2 id="h-pieces">Five pieces we have built for visitors</h2><p class="lead">An ambitious idea shouldn’t have to be cut back so it can be built. One team handles the concept, mechanics, electronics, programming and fabrication.</p></div>
    ${SHOWCASE.map(showItem).join('')}
    <p class="shs-end">${more('#projects', 'See all projects')}${more('#home', 'Go to the homepage')}</p></div></section>` + callShort();

/* ---------------- views ---------------- */
const soon = (h, x) => `<section class="pg" data-enter><div class="container"><h1>${h}</h1><p class="lead">${x}</p><p>Questions? Write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></div></section>`;
const person = m => `<li><div class="tm-pic">${pic(m.img, m.alt)}</div><div><h2>${m.n}</h2><p class="role">${m.r}</p><div class="tm-d">${m.d.map(x => `<p>${x}</p>`).join('')}</div></div></li>`;
const VIEWS = {
  home: () => HOME === 'a' ? hero() + stats() + what() + why() + world() + selected() + how() + faq() + call() : hero() + what() + why() + world() + selected() + faq() + call(),
  projects: () => `<section class="pg slim" data-enter><div class="container pg-two"><div><h1>Projects</h1><p class="lead">Engineering takes many forms. Here are the projects we have brought to life, based on what each client had in mind.</p></div><div class="pg-ev"><p>Planning a trade fair, showroom or product launch?</p>${more('#showcase', 'See Showcase &amp; Events')}</div></div></section>` + all() + callShort(),
  about: () => `<section class="pg slim" data-enter><div class="container"><h1>The people behind Zolid</h1></div></section>
    <section class="tm" aria-label="Team"><div class="container"><ul class="tm-lead">${person(TEAM[0])}</ul><ul class="tm-rest">${TEAM.slice(1).map(person).join('')}</ul></div></section>` + callShort('Are you ready to make your idea a reality?'),
  showcase,
  book: () => `<section class="bk" data-enter><div class="container bk-in">
      <div class="bk-hd"><h1>Book a call</h1>
        <p class="lead">Have a conversation with our founder. We will discuss what you need, how we can help and what the next steps would be.</p>
        ${video()}
        <ol class="bsteps">${['Your project', 'Choose a time', 'Confirmation'].map(t => `<li>${t}</li>`).join('')}</ol>
        <p class="mail">Prefer email? <a href="mailto:${EMAIL}">Get in touch ${UP}</a></p></div>
      <div class="bk-panel" id="bpanel" aria-live="polite"></div></div></section>`,
  privacy: () => soon('Privacy policy', 'The approved policy will be published here before launch.'),
  legal: () => soon('Legal notice', 'The approved legal notice will be published here before launch.')
};
const TITLES = {
  home: 'Engineering & Product Development | Zolid', projects: 'Projects | Zolid', about: 'The people behind Zolid', showcase: 'Showcase & Events | Zolid',
  book: 'Book a call | Zolid', privacy: 'Privacy policy | Zolid', legal: 'Legal notice | Zolid'
};

/* ---------------- booking flow (prototype: nothing is sent) ---------------- */
let bstep = 0, booking = {};
const fld = (n, label, { type = 'text', req = false, ac = '', hint = '', area = false, min = '' } = {}) => `<label class="fld"><span>${label}</span>
  ${area ? `<textarea name="${n}" rows="4" ${req ? 'required' : ''}></textarea>` : `<input name="${n}" type="${type}" ${req ? 'required' : ''} ${ac ? `autocomplete="${ac}"` : ''} ${min ? `min="${min}"` : ''}>`}
  ${hint ? `<small>${hint}</small>` : ''}<small class="err" role="alert"></small></label>`;
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
function bookDraw() {
  const el = $('#bpanel'); if (!el) return;
  $$('.bsteps li').forEach((li, i) => { li.classList.toggle('on', i === bstep); li.classList.toggle('done', i < bstep); i === bstep ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'); });
  if (bstep === 0) {
    el.innerHTML = `<form class="bform" novalidate>
      <div><h2>What would you like to build, test or improve?</h2><p>Tell us a little about your project so we can come prepared. A couple of sentences are enough.</p></div>
      <div class="grid2">${fld('name', 'Full name', { req: true, ac: 'name' })}${fld('email', 'Email address', { type: 'email', req: true, ac: 'email' })}${fld('company', 'Company', { req: true, ac: 'organization' })}${fld('location', 'Location (optional)', { ac: 'address-level2' })}</div>
      ${fld('project', 'Project description', { req: true, area: true, hint: 'Please leave out confidential details for now.' })}
      ${fld('date', 'When do you need the project to be delivered?', { type: 'date', req: true, min: today(), hint: 'For example, a trade fair, installation date or product launch.' })}
      <div class="acts"><button class="btn" type="submit">See available times ${UP}</button></div>
      <p class="pol">Read our <a href="#privacy">privacy policy</a>.</p></form>`;
    $$('input,textarea', el).forEach(x => { x.value = booking[x.name] || ''; });
  }
  if (bstep === 1) {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' '), days = [], d = new Date(); d.setHours(0, 0, 0, 0);
    while (days.length < 4) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !(d.getMonth() === 11 && d.getDate() === 25) && !(d.getMonth() === 0 && d.getDate() === 1)) days.push(new Date(d)); }
    const times = [[9, 0], [10, 30], [15, 0], [16, 15]];
    el.innerHTML = `<div class="slots"><h2>When would you like to talk?</h2><p>Choose a time that works for you. Each call lasts 15 minutes.</p>
      <p class="tz">Times shown in your time zone: ${zone}</p>
      <div class="days">${days.map((dd, i) => `<fieldset><legend>${dd.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</legend>${times.filter((_, j) => (i + j) % 3).map(([h, m]) => { const t = new Date(dd); t.setHours(h, m); return `<button type="button" class="tslot" aria-pressed="false" data-when="${t.toISOString()}">${t.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</button>`; }).join('')}</fieldset>`).join('')}</div>
      <div class="acts"><button class="btn" type="button" data-b="1" disabled>Confirm booking ${UP}</button><button class="btn ghost" type="button" data-b="-1">Back</button></div></div>`;
  }
  if (bstep === 2) el.innerHTML = `<div class="done"><span class="tick" aria-hidden="true"></span><h2>You’re all set!</h2>
      <p>We’ve sent a calendar invitation to your email with all the details.</p><p>Looking forward to hearing about your project.</p>
      <div class="acts">${btn('#home', 'Back to homepage')}</div><p class="pol">Website preview: no call was booked and no email was sent.</p></div>`;
  if (bstep) { const f = $('h2', el); f.tabIndex = -1; f.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-b]'); if (b) { bstep += +b.dataset.b; bookDraw(); return; }
  const sl = e.target.closest('.tslot');
  if (sl) { $$('.tslot').forEach(x => x.setAttribute('aria-pressed', x === sl)); $('[data-b="1"]').disabled = false; }
});
/* the calendar opens from anywhere in the date field */
document.addEventListener('click', e => { const d = e.target.closest('input[type="date"]'); if (d && d.showPicker) { try { d.showPicker(); } catch (x) { /* the browser opens its own */ } } });
document.addEventListener('submit', e => {
  const f = e.target.closest('.bform'); if (!f) return;
  e.preventDefault(); let ok = true;
  $$('input,textarea', f).forEach(x => {
    booking[x.name] = x.value;
    const m = x.type === 'date' && !x.value ? 'Choose a date from the calendar.' : x.type === 'date' && x.value < x.min ? 'Choose a date from today on.' : x.required && !x.value.trim() ? 'Please complete this field.' : x.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.value) ? 'Enter a valid email address.' : '';
    x.closest('.fld').querySelector('.err').textContent = m; x.setAttribute('aria-invalid', !!m); if (m && ok) { x.focus(); ok = false; }
  });
  if (ok) { bstep = 1; bookDraw(); }
});

/* ---------------- router: #page, #projects/<name>, and ?at=<place> to land on a card or section ---------------- */
let here = null;
const parse = () => { const [path, qs = ''] = (location.hash || '#home').slice(1).split('?'); const [name, arg] = path.split('/'); return { path, name, arg, at: new URLSearchParams(qs).get('at') }; };
function land(at, smooth) {
  const sec = document.getElementById(at), c = $(`[data-card="${CSS.escape(at)}"]`), el = sec || c; if (!el) return false;
  $$('[data-rv]').forEach(x => { if (x.contains(el) || el.contains(x)) x.classList.add('in'); });
  el.scrollIntoView({ block: sec || el.offsetHeight > innerHeight - 100 ? 'start' : 'center', behavior: smooth && !reduce.matches ? 'smooth' : 'instant' });
  const f = c ? $('h3 a', c) : $('h2', el); if (f) { if (!c) f.tabIndex = -1; f.focus({ preventScroll: true }); }
  return true;
}
function render() {
  const r = parse();
  if (here === r.path) { if (r.at) land(r.at, true); return; }
  let key = r.name, html, p = null;
  if (key === 'projects' && r.arg) p = P(r.arg);
  if ((key === 'projects' && r.arg && !p) || !VIEWS[key]) { location.replace(key === 'projects' ? '#projects' : '#home'); return; }
  const first = here === null; here = r.path;
  html = p ? projectView(p) : VIEWS[key]();
  document.title = p ? `${p.n} | Zolid` : TITLES[key];
  const view = $('#view'); view.innerHTML = html;
  document.documentElement.dataset.route = p ? 'project' : key;
  $$('[data-nav]').forEach(a => a.dataset.nav === key ? a.setAttribute('aria-current', p ? 'true' : 'page') : a.removeAttribute('aria-current'));
  menu(false);
  if (key === 'book') { bstep = 0; booking = {}; bookDraw(); }
  setupReveal(); clearTimeout(counting); counting = 0; playCabin(); rolls(); rails(); pins(); drive(); hero3d(); work3d(); how3d();
  const xp = $('[data-xp]'); if (xp) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); countSpeed(xp); } }, { threshold: 0.4 }).observe($('.xp-pic', xp));
  if (!(r.at && land(r.at))) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) view.focus({ preventScroll: true }); }
}
addEventListener('hashchange', render);
/* leaving a grid for a project: remember the card, so Back (link or browser) returns to its place */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-card] a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const k = a.closest('[data-card]').dataset.card; from = VIEWS[here] ? here : 'projects';
  history.replaceState(null, '', `#${from}?at=${k}`);
});
/* a link to the place already in the address bar still has to scroll there */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && !a.dataset.soon && a.getAttribute('href') === location.hash) { e.preventDefault(); const r = parse(); r.at ? land(r.at, true) : scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' }); menu(false); } });

/* ---------------- header, languages, video, small things ---------------- */
function menu(on) {
  document.body.classList.toggle('menu-on', on);
  const b = $('.burger'); if (b) { b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); }
  const m = $('.mmenu'); if (m) m.inert = !on;
}
function toast(t) {
  let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 3200);
}
document.addEventListener('click', e => {
  if (e.target.closest('.skip')) { e.preventDefault(); const v = $('#view'); v.scrollIntoView({ block: 'start', behavior: 'instant' }); v.focus({ preventScroll: true }); return; }
  if (e.target.closest('.burger')) menu(!document.body.classList.contains('menu-on'));
  const l = e.target.closest('[data-lang]'); if (l && l.dataset.lang !== 'en') toast(`The ${LANGS.find(x => x[0] === l.dataset.lang)[2]} version is on its way.`);
  const so = e.target.closest('[data-soon]'); if (so) { e.preventDefault(); e.stopImmediatePropagation(); toast(so.dataset.soon); return; }
  if (e.target.closest('[data-play]')) toast('The founder’s video will play here.');
});
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
$$('.lang').forEach(el => { el.innerHTML = LANGS.map(([k, s, n], i) => `<button type="button" data-lang="${k}" lang="${k}" aria-pressed="${!i}" aria-label="${n}">${s}</button>`).join(''); });

/* sections rise into place once; pictures open behind an amber scan line */
let pending = [];
function reveal() { pending = pending.filter(el => { if (el.getBoundingClientRect().top > innerHeight * 0.94) return true; const im = el.matches('.scanin') && el.querySelector('img'); if (im && !im.complete) { im.onload = im.onerror = () => el.classList.add('in'); return false; } el.classList.add('in'); return false; }); }
function setupReveal() {
  const view = $('#view');
  $$('[data-enter] .scanin', view).forEach(el => el.classList.add('in'));
  const els = $$('section:not([data-enter]) .container > *:not(.pin *), .scanin:not([data-enter] *)', view);
  pending = [];
  if (reduce.matches) { els.forEach(el => el.classList.add('in')); return; }
  els.forEach(el => el.setAttribute('data-rv', ''));
  pending = els; requestAnimationFrame(reveal);
}
/* once a picture has been revealed nothing clips it any more */
addEventListener('transitionend', e => { if (e.propertyName === 'clip-path' && e.target.parentElement.matches('.scanin')) e.target.parentElement.classList.add('done'); });
/* category rows: arrows move one screen of cards; an arrow rests when there is nothing further that way */
function railState(cat) {
  const r = $('.rail', cat), max = r.scrollWidth - r.clientWidth; cat.classList.toggle('still', max < 4);
  $('[data-slide="-1"]', cat).disabled = r.scrollLeft < 4; $('[data-slide="1"]', cat).disabled = r.scrollLeft > max - 4;
}
function rails() { $$('[data-cat]').forEach(cat => { $('.rail', cat).addEventListener('scroll', () => railState(cat), { passive: true }); railState(cat); }); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-slide]'); if (!b) return; const r = $('.rail', b.closest('[data-cat]'));
  r.scrollBy({ left: +b.dataset.slide * r.clientWidth, behavior: reduce.matches ? 'instant' : 'smooth' });
});
/* Sections that hold while something happens in them, on a phone as on a computer. If what they hold is taller than the screen, its lower end is what stays. */
const probe = document.createElement('i'); probe.style.cssText = 'position:fixed;top:0;height:100svh;width:0;visibility:hidden'; document.body.append(probe);
let runs = [];
function pins() {
  document.body.classList.remove('holding');
  runs = $$('.run').map(el => { const pin = $('.pin', el), top = Math.min(0, probe.offsetHeight - pin.offsetHeight); pin.style.top = top + 'px'; return { el, pin, top, kind: el.dataset.run, k: -1 }; });
}
const held = r => { const b = r.el.getBoundingClientRect(), way = b.height - r.pin.offsetHeight; return way < 40 ? 1 : clamp01((r.top - b.top) / way); };
/* the cards: each rests a moment, then the rest of the deck moves one place to the right and leaves it on the table */
function deal(r, p, holds) {
  const n = STEPS.length, t = p * (n - 1 + 0.9) - 0.1, k = Math.max(0, Math.min(n - 2, Math.floor(t))), c = holds ? (t < 0 ? 0 : t >= n - 1 ? n - 1 : k + soft((t - k - 0.3) / 0.7)) : n - 1;
  if (r.c === c) return; r.c = c; r.el.classList.toggle('flat', !holds); r.el.style.setProperty('--done', ((c + 1) / n).toFixed(4));
  $$('.hw-list li', r.el).forEach((li, i) => { li.style.setProperty('--x', Math.min(i, c).toFixed(4)); li.style.setProperty('--o', Math.max(0, i - c).toFixed(3)); li.style.setProperty('--in', clamp01(c - i + 1).toFixed(4)); li.classList.toggle('on', c > i - 0.35); li.classList.toggle('past', holds && c > i + 0.55); });
}
/* the countries light up one after the other, from west to east, and the number counts them. Large screens: all in a row, once number and map
   are in view. Phones: the map is wider than the screen and travels with the scroll, so each country is counted when it comes in;
   if the visitor stops half way, the count finishes by itself a moment later. In version b there is no number on the map. */
let counting = 0;
function count() {
  const v = $('[data-world]'); if (!v || v.dataset.done) return; const pts = $$('[data-pt]').sort((a, b) => a.dataset.pt - b.dataset.pt), n = $('.wm-n'), out = n && $('[data-count]', n);
  if (reduce.matches) { v.dataset.done = 1; pts.forEach(x => x.classList.add('in')); return; }
  if (!v.dataset.set) { v.dataset.set = 1; v.k = 0; if (out) out.textContent = 0; }
  const m = v.getBoundingClientRect(), wide = v.firstElementChild.offsetWidth > v.clientWidth + 4, seen = Math.min(m.bottom, innerHeight) - Math.max(m.top, 0);
  if (m.bottom < innerHeight * 0.6) { v.goal = pts.length; }
  else if (seen > m.height * (wide ? 0.4 : 0.55) && (wide || !n || n.getBoundingClientRect().bottom < innerHeight)) v.goal = Math.max(v.goal || 0, wide ? pts.filter(x => x.getBoundingClientRect().left < innerWidth * 0.9).length : pts.length);
  if (v.goal > v.k && !counting) { clearTimeout(v.rest); const step = () => { if (!v.isConnected) { counting = 0; return; } if (v.k >= v.goal) { counting = 0; v.rest = setTimeout(() => { v.goal = pts.length; count(); }, 900); return; } pts[v.k].classList.add('in'); v.k++; if (out) out.textContent = v.k; if (v.k === pts.length) v.dataset.done = 1; counting = setTimeout(step, wide ? 80 : 170); }; counting = setTimeout(step, 120); }
}
function drive() {
  count(); let hold = false; // while a scene is held, nothing floats over it
  runs.forEach(r => {
    const way = r.el.offsetHeight - r.pin.offsetHeight, holds = way > 40, p = held(r);
    if (r.kind === 'why') {
      const k = Math.min(WHY.length - 1, Math.floor(p * WHY.length)); r.el.style.setProperty('--p', holds ? (p * WHY.length - k).toFixed(3) : 1);
      if (r.k === k && r.h === holds) return; r.k = k; r.h = holds;
      $$('[data-i]', r.el).forEach((li, i) => { li.classList.toggle('on', !holds || i === k); li.classList.toggle('past', holds && i < k); $('button', li).setAttribute('aria-expanded', !holds || i === k); });
    } else if (r.kind === 'hero') { r.el.goal = p; hold = hold || holds && p > 0 && p < 1; }
    else if (r.kind === 'work') { r.el.goal = p; const b = r.el.getBoundingClientRect(); hold = hold || holds && b.top < innerHeight / 2 && b.bottom > innerHeight * 0.6; }
    else if (r.kind === 'how') deal(r, p, holds);
    else plates(r, p, holds);
  });
  document.body.classList.toggle('holding', hold);
  const w = $('[data-world]'); if (w) { const b = w.getBoundingClientRect(), map = w.firstElementChild, extra = map.offsetWidth - w.clientWidth; map.style.setProperty('--x', extra > 4 ? (-extra * clamp01((innerHeight * 0.74 - b.top) / (innerHeight * 0.44))).toFixed(1) + 'px' : '0px'); }
}
/* the plates: closed, then one at a time, then closed again. OPENS and SHUTS are the lengths before the first plate and after the last, in plates. */
const OPENS = 1.1, SHUTS = 0.9, soft = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
function plates(r, p, holds) {
  const n = ACTS.length, t = holds ? p * (OPENS + n + SHUTS) : 0, x = Math.max(0, Math.min(n - 0.0001, t - OPENS)), k = Math.floor(x), f = x - k;
  const open = holds ? soft((t - OPENS + 0.48) / 0.5) * (1 - soft((t - OPENS - n) / 0.45)) : 0, cam = k < n - 1 ? k + soft((f - 0.82) / 0.18) : k;
  $$('[data-ly]', r.el).forEach(g => {
    const i = +g.dataset.ly, d = i - cam, y = (i - (n - 1) / 2) * 14 * (1 - open) + d * 190 * open, q = holds ? clamp01((t - OPENS - i + 0.06) / 0.76) : 1;
    g.setAttribute('transform', `translate(0 ${y.toFixed(1)})`); g.style.opacity = (1 - open + open * clamp01(1 - Math.abs(d) * 2.1)).toFixed(3); g.style.setProperty('--q', q.toFixed(4)); g.style.setProperty('--v', open.toFixed(3));
    if (!i) { const c = $('#sketch', g), at = c.getPointAtLength(c.getTotalLength() * clamp01(q / 0.74)); $('.pen', g).setAttribute('transform', `translate(${ISO.at(at.x, at.y, 10)})`); }
  });
  const now = !holds ? 'all' : t < OPENS - 0.3 ? 'say' : t > OPENS + n + 0.3 ? 'sec' : t < OPENS - 0.12 || t > OPENS + n ? 'none' : f > 0.88 && k < n - 1 ? 'turn' : 'act';
  $$('[data-act-go] i', r.el).forEach((b, i) => b.style.setProperty('--p', clamp01((t - OPENS - i) / 0.9).toFixed(3)));
  if (r.now === now && r.k === k) return; r.now = now; r.k = k; r.el.dataset.now = now; $$('[data-act]', r.el).forEach((li, i) => li.classList.toggle('on', now === 'all' || (now === 'act' && i === k)));
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-why-go], [data-act-go]'); if (!b) return; const r = runs.find(x => x.el.contains(b)); if (!r) return; const way = r.el.offsetHeight - r.pin.offsetHeight; if (way < 40) return;
  const at = b.dataset.whyGo !== undefined ? (+b.dataset.whyGo + 0.5) / WHY.length : (OPENS + +b.dataset.actGo + 0.72) / (OPENS + ACTS.length + SHUTS);
  scrollTo({ top: r.el.getBoundingClientRect().top + scrollY - r.top + way * at, behavior: 'smooth' });
});
const toTop = document.createElement('button');
toTop.className = 'totop'; toTop.type = 'button'; toTop.setAttribute('aria-label', 'Back to top'); toTop.innerHTML = '<i aria-hidden="true"></i>';
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' }));
document.body.append(toTop);
let tick = 0, lastY = scrollY;
addEventListener('scroll', () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0;
  document.body.classList.toggle('scrolled', scrollY > 8); if (Math.abs(scrollY - lastY) > 6) { document.body.classList.toggle('up', scrollY < lastY); lastY = scrollY; } document.body.classList.toggle('far', scrollY > innerHeight * 0.9); reveal(); drive(); }); }, { passive: true });
addEventListener('resize', () => { pins(); reveal(); drive(); $$('[data-cat]').forEach(railState); });
render();
