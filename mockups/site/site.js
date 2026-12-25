/* Zolid website: router, views and interactions. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const THEME = document.documentElement.dataset.theme || 'b';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');
const P = k => PROJECTS.find(p => p.k === k);
const SELECTED = PROJECTS.filter(p => p.sel);
const OTHER = CATEGORIES.map(([t, ks]) => [t, ks.map(P).filter(p => !p.sel)]).filter(c => c[1].length);
const ORDER = [...SELECTED, ...OTHER.flatMap(c => c[1])];
const src = n => IMG + n + '.jpg?v=12';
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
  let raf = 0, live = true, film = null, timers = [];
  const show = n => {
    box.dataset.now = n; $$('.st', box).forEach((im, i) => im.classList.toggle('on', i === n)); };
  const stills = () => { film = null; box.classList.remove('filming'); show(0); for (let i = 1; i <= last; i++) timers.push(setTimeout(() => live && show(i), i * 1500)); };
  const watch = () => {
    if (!live || !film) return;
    const t = film.currentTime; let n = 0; CABIN.forEach((s, i) => { if (t >= s.from + (i ? 0.55 : 0)) n = i; });
    if (n !== +box.dataset.now) show(n);
    if (!film.paused && !film.ended) raf = requestAnimationFrame(watch);
  };
  const run = () => { cancelAnimationFrame(raf); const p = film.play(); if (p) p.then(() => { raf = requestAnimationFrame(watch); }).catch(() => { if (live) { box.classList.remove('filming'); film = null; show(last); } }); };
  /* some browsers play the film but drop its transparency: there the stills take over */
  const seeThrough = v => { try { const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(v, 0, 0, 16, 16, 0, 0, 8, 8); return x.getImageData(0, 0, 1, 1).data[3] < 40; } catch (e) { return false; } };
  if (reduce.matches) show(last);
  else {
    show(0);
    const v = document.createElement('video');
    if (v.canPlayType('video/webm; codecs="vp9"')) {
      v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.src = IMG + 'cabin.webm?v=12';
      v.addEventListener('loadeddata', () => { if (!live) return; if (!seeThrough(v)) { v.remove(); stills(); return; } film = v; box.classList.add('filming'); run(); }, { once: true });
      v.addEventListener('error', () => live && stills(), { once: true });
      box.append(v);
    } else stills();
  }
  stopCabin = () => { live = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); const v = $('video', box); if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } film = null; };
}

/* ---------------- home sections, in the order of the brief ---------------- */
const SIM = '#projects/automotive-tech-simulator';
const hero = () => `<section class="ho" data-enter aria-labelledby="h-hero">
  <div class="container ho-in">
    <div class="ho-tx">
      <h1 id="h-hero">When standard solutions don’t work, we develop and build what does.</h1>
      <p class="lead">We create products tailored to your needs and specifications to bring your ideas and dreams to life.</p>
      <div class="acts">${btn('#book', 'Book a 15-minute call')}${btn('#home?at=selected', 'Explore our projects', 'ghost', DOWN)}</div>
    </div>
    ${cabin(SIM)}
  </div>
</section>`;

const world = () => `<section class="wm" aria-labelledby="h-world">
  <div class="container wm-in">
    <div class="wm-tx">
      <h2 id="h-world">Where we work</h2>
      <p class="lead">We are based in Europe, but we adapt to our clients’ needs and travel wherever their projects take us. To date, we have worked with clients across 15 countries.</p>
      <p class="wm-next">Coming soon: Rimini, Italy</p>
      <p class="wm-n"><b>15</b><span>countries</span></p>
    </div>
    <div class="wm-map" role="img" aria-label="World map marking the 15 countries: ${PLACES.map(p => p[0]).join(', ')}">
      <span class="wm-dots"></span>
      ${PLACES.map(([n, x, y, s, dy = 0], i) => `<span class="pt ${s}" style="left:${x}%;top:${y}%;--i:${i};--dy:${dy}px"><i></i><b>${n}</b></span>`).join('')}
    </div>
    <p class="wm-list" aria-hidden="true">${PLACES.map(p => `<span>${p[0]}</span>`).join('')}</p>
  </div>
</section>`;

const refTag = '<span class="ref">Reference image</span>';
const viewLink = p => `<a class="go" href="#projects/${p.k}" aria-label="View project: ${p.n}">View project ${UP}</a>`;
const selCard = (p, i) => `<article class="sl-card" data-card="${p.k}" style="--i:${i}">
    <a class="sl-pic scanin" href="#projects/${p.k}" tabindex="-1" aria-hidden="true">${pic(p.img, p.alt, 'ahead')}<span class="scanin-l"></span>${p.ref ? refTag : ''}</a>
    <p class="sl-with">${p.with}</p>
    <h3><a href="#projects/${p.k}">${p.n}</a></h3>
    <p class="sl-tx">${p.card}</p>
    <dl class="figs" aria-label="Results">${p.figs.map(f => f.length === 3
    ? `<div><dt>${f[2]}</dt><dd><span class="was">${f[0]}</span><i class="ar" aria-hidden="true">→</i><span class="sr"> to </span>${f[1]}</dd></div>`
    : `<div><dt>${f[1]}</dt><dd>${f[0]}</dd></div>`).join('')}</dl>
    ${viewLink(p)}
  </article>`;
const selected = () => `<section class="sl" id="selected" aria-labelledby="h-sel">
  <div class="container">
    <div class="hd"><h2 id="h-sel">Selected Projects</h2><p class="lead">These are some of the projects we are very proud of. Each was developed for a different client with specific needs, industry requirements and timelines.</p></div>
    <div class="sl-grid">${SELECTED.map(selCard).join('')}</div>
  </div>
</section>`;

const card = p => `<li class="pc" data-card="${p.k}">
      <a class="pc-pic" href="#projects/${p.k}" tabindex="-1" aria-hidden="true">${pic(p.img, p.alt)}${p.ref ? refTag : ''}</a>
      <h4><a href="#projects/${p.k}">${p.n}</a>${p.tag ? ` <span class="tag">${p.tag}</span>` : ''}</h4>
      <p>${p.card}</p>
      ${viewLink(p)}
    </li>`;
/* one row per category; each row slides sideways on its own */
const others = () => `<section class="ot" id="other" aria-labelledby="h-oth">
  <div class="container">
    <div class="hd"><h2 id="h-oth">Other projects</h2><p class="lead">Engineering takes many forms. Here are a few more projects we have brought to life based on what each client had in mind.</p></div>
    ${OTHER.map(([t, ps], i) => `<div class="cat" data-cat role="group" aria-labelledby="h-cat${i}">
      <div class="cat-hd"><h3 id="h-cat${i}">${t.replace('&', '&amp;')}</h3>
        <div class="cat-nav"><button type="button" data-slide="-1" aria-label="Previous projects: ${t.replace('&', 'and')}"><i class="ar" aria-hidden="true">←</i></button><button type="button" data-slide="1" aria-label="Next projects: ${t.replace('&', 'and')}"><i class="ar" aria-hidden="true">→</i></button></div></div>
      <ul class="rail${ps.length === 1 ? ' solo' : ''}">${ps.map(card).join('')}</ul></div>`).join('')}
  </div>
</section>`;

/* Why Zolid: each commitment brings its own photograph. Beside the list on a large screen, inside it on a small one. */
const whyPic = ([f, at, alt], when) => pic(f, alt, when).replace('<img ', `<img style="object-position:${at}" `);
const why = () => `<section class="wy" aria-labelledby="h-why" data-why>
  <div class="wy-pin"><div class="container wy-in">
    <div class="wy-tx"><h2 id="h-why">Why Zolid?</h2>
      <ol class="wy-list">${WHY.map(([t, x, ph], i) => `<li data-i="${i}"><h3><button type="button" data-why-go="${i}"><span>${num(i)}</span>${t}</button></h3><div class="wy-p"><p>${x}</p></div><div class="wy-in-ph">${whyPic(ph)}</div></li>`).join('')}</ol>
      <p class="wy-foot">${more('#about', 'Meet the team')}</p></div>
    <div class="wy-fig" aria-hidden="true">${WHY.map(([, , ph], i) => `<div class="wy-ph" data-part="${i}">${whyPic(ph, 'ahead')}</div>`).join('')}<span class="wy-scan"></span></div>
  </div></div>
</section>`;

const how = () => `<section class="hw" aria-labelledby="h-how">
  <div class="container hw-in">
    <div class="hw-hd"><h2 id="h-how">How we work</h2>${btn('#book', 'Discuss your project')}</div>
    <ol class="hw-list" data-progress>${STEPS.map(([t, x], i) => `<li><span class="hw-n">${num(i)}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>
  </div>
</section>`;

/* one place, reserved until a testimonial is approved: quotation, name, role, company and project */
const testimonials = () => `<section class="tq" aria-labelledby="h-q">
  <div class="container tq-in">
    <h2 id="h-q">What our clients say about working with us</h2>
    <figure class="tq-slot">
      <blockquote><p>Client testimonial to follow</p></blockquote>
      <figcaption><span>Name</span><span>Role</span><span>Company</span><span>Link to the project</span></figcaption>
    </figure>
  </div>
</section>`;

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
function block(b, p, i) {
  const paras = a => a.map(x => `<p>${x}</p>`).join('');
  if (b.p) return `<section class="pt-tx"><div class="container"><div class="col">${b.h ? `<h2>${b.h}</h2>${paras(b.p)}` : `<p class="big">${b.p[0]}</p>${paras(b.p.slice(1))}`}</div></div></section>`;
  if (b.explore) return explore(b);
  if (b.list) return `<section class="pt-tx"><div class="container"><div class="col"><h2>${b.h}</h2><dl class="parts">${b.list.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl></div></div></section>`;
  if (b.results) return `<section class="pt-res" aria-label="Results"><div class="container"><dl>${b.results.map(r => r.length === 3
    ? `<div><dt>${r[2]}</dt><dd class="ba"><span><small>Before</small>${r[0]}</span><i class="ar" aria-hidden="true">→</i><span class="af"><small>After</small>${r[1]}</span></dd></div>`
    : `<div><dt>${r[1]}</dt><dd>${r[0]}</dd></div>`).join('')}</dl>${b.by ? `<p class="by">${b.by}</p>` : ''}</div></section>`;
  return `<section class="pt-pics"><div class="container"><div class="jr${b.row.length === 1 && b.row[0][1] > 3 ? ' pano' : b.row.length === 1 ? ' one' : ''}">${b.row.map(r => fig(r, p.n)).join('')}</div></div></section>`;
}
function projectView(p) {
  const nx = ORDER[(ORDER.indexOf(p) + 1) % ORDER.length], [hf, har] = p.hero || ['', 1];
  const media = p.viewer ? cabin('')
    : `<div class="ph scanin" style="--ar:${har}">${pic(hf, p.alt, true)}<span class="scanin-l"></span>${p.ref ? refTag : ''}</div>`;
  const links = !p.links ? '' : `<section class="pt-links" aria-labelledby="h-links"><div class="container"><div class="col"><h2 id="h-links">${typeof p.links === 'string' ? p.links : 'In the press'}</h2>
      ${typeof p.links === 'string' ? '<p class="slot line"><span class="slot-in">Link to follow</span></p>'
      : `<ul>${p.links.map(([s, t, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span>${s}</span><b>${t}</b>${UP}</a></li>`).join('')}</ul>`}</div></div></section>`;
  return `<article class="pj">
    <header class="pj-hd ${p.viewer ? 'view' : har <= 1 ? 'tall' : ''}" data-enter><div class="container">
      <div class="pj-tx">${backLink(p)}
        <h1>${p.n}</h1>
        ${p.with ? `<p class="lead">${p.with}</p>` : `<p class="lead">${p.card}</p>`}
        ${p.facts ? `<dl class="facts">${p.facts.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}</div>
      <div class="pj-pic">${media}</div></div></header>
    ${p.body.map((b, i) => block(b, p, i)).join('')}${links}
    <section class="pj-end" aria-label="What next"><div class="container">
      <a class="nx" href="#projects/${nx.k}"><span>Next project</span><b>${nx.n}</b></a>
      <div>${btn('#book', 'Discuss a similar project')}${backLink(p)}</div></div></section>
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
        <p class="lead">We design and build pieces for trade fairs, showrooms and product launches, so your visitors can try your technology for themselves.</p>
        <div class="acts">${btn('#book', 'Book a 15-minute call')}${btn('#showcase?at=pieces', 'See the pieces', 'ghost', DOWN)}</div></div>
      <div class="ph shh-pic scanin" style="--ar:1.7613">${pic('led-room', 'Wide meeting room with a curved timber wall and the LED screen playing a concert video', true)}<span class="scanin-l"></span></div></div></section>
  <section class="shs" id="pieces" aria-labelledby="h-pieces"><div class="container"><div class="shs-hd"><h2 id="h-pieces">Five pieces we have built for visitors</h2><p class="lead">An ambitious idea shouldn’t have to be cut back so it can be built. One team handles the design, mechanics, electronics, programming and fabrication.</p></div>
    ${SHOWCASE.map(showItem).join('')}
    <p class="shs-end">${more('#projects', 'See all projects')}${more('#home', 'Go to the homepage')}</p></div></section>` + callShort();

/* ---------------- views ---------------- */
const soon = (h, x) => `<section class="pg" data-enter><div class="container"><h1>${h}</h1><p class="lead">${x}</p><p>Questions? Write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></div></section>`;
const person = m => `<li><div class="tm-pic">${pic(m.img, m.alt)}</div><div><h2>${m.n}</h2><p class="role">${m.r}</p><div class="tm-d">${m.d.map(x => `<p>${x}</p>`).join('')}</div></div></li>`;
const VIEWS = {
  home: () => hero() + world() + why() + selected() + others() + how() + testimonials() + faq() + call(),
  projects: () => `<section class="pg slim" data-enter><div class="container pg-two"><h1>Projects</h1><div class="pg-ev"><p>Planning a trade fair, showroom or product launch?</p>${more('#showcase', 'See Showcase &amp; Events')}</div></div></section>` + selected() + others() + callShort(),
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
  const f = c ? $('h3 a, h4 a', c) : $('h2', el); if (f) { if (!c) f.tabIndex = -1; f.focus({ preventScroll: true }); }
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
  setupReveal(); playCabin(); rails(); progress(); assemble();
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
  const els = $$('section:not([data-enter]) .container > *, .scanin:not([data-enter] *)', view);
  pending = [];
  if (reduce.matches) { els.forEach(el => el.classList.add('in')); return; }
  els.forEach(el => el.setAttribute('data-rv', ''));
  pending = els; requestAnimationFrame(reveal);
}
/* once a picture has been revealed nothing clips it any more */
addEventListener('transitionend', e => { if (e.propertyName === 'clip-path' && e.target.parentElement.matches('.scanin')) e.target.parentElement.classList.add('done'); });
/* the process line fills as the steps go by */
function progress() {
  const el = $('[data-progress]'); if (!el) return;
  const r = el.getBoundingClientRect(), mark = innerHeight * 0.62;
  el.style.setProperty('--p', reduce.matches ? 1 : clamp01((mark - r.top) / r.height).toFixed(4));
  $$('li', el).forEach(li => li.classList.toggle('on', reduce.matches || li.getBoundingClientRect().top < mark));
}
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
/* Why Zolid: on a large screen the section holds while the photographs change, one per commitment */
const pinned = matchMedia('(min-width: 60.01rem) and (min-height: 39rem) and (prefers-reduced-motion: no-preference)');
function assemble() {
  const el = $('[data-why]'); if (!el) return; const r = el.getBoundingClientRect(), n = WHY.length;
  let k = n - 1;
  if (pinned.matches) k = Math.min(n - 1, Math.floor(clamp01((-r.top) / (r.height - innerHeight)) * n));
  if (el.dataset.k === String(k) && el.dataset.pin === String(pinned.matches)) return; const was = el.dataset.k; el.dataset.k = k; el.dataset.pin = pinned.matches;
  $$('[data-i]', el).forEach((li, i) => { li.classList.toggle('on', i === k); $('button', li).setAttribute('aria-expanded', !pinned.matches || i === k); });
  $$('[data-part]', el).forEach((g, i) => g.classList.toggle('set', i <= k));
  const fig = $('.wy-fig', el), scan = $('.wy-scan', el);
  if (pinned.matches && was !== undefined && +was !== k) { const w = fig.clientWidth, back = k < +was; scan.animate([{ transform: `translateX(${back ? w : 0}px)`, opacity: 1 }, { transform: `translateX(${back ? 0 : w}px)`, opacity: 1, offset: 0.96 }, { transform: `translateX(${back ? 0 : w}px)`, opacity: 0 }], { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-why-go]'); if (!b || !pinned.matches) return; const el = $('[data-why]');
  scrollTo({ top: el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * (+b.dataset.whyGo + 0.5) / WHY.length, behavior: 'smooth' });
});
const toTop = document.createElement('button');
toTop.className = 'totop'; toTop.type = 'button'; toTop.setAttribute('aria-label', 'Back to top'); toTop.innerHTML = '<i aria-hidden="true"></i>';
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' }));
document.body.append(toTop);
let tick = 0;
addEventListener('scroll', () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0;
  document.body.classList.toggle('scrolled', scrollY > 8); document.body.classList.toggle('far', scrollY > innerHeight * 0.9); reveal(); progress(); assemble(); }); }, { passive: true });
addEventListener('resize', () => { reveal(); progress(); assemble(); $$('[data-cat]').forEach(railState); });
render();
