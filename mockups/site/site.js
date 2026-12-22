/* Zolid website: router, views and interactions. Shared by version A (light) and version B (dark). */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const THEME = document.documentElement.dataset.theme || 'b';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');
const P = k => PROJECTS.find(p => p.k === k);
const SELECTED = PROJECTS.filter(p => p.sel), OTHERS = PROJECTS.filter(p => !p.sel);
const HOME_OTHERS = 6;
const src = n => IMG + n + '.jpg?v=9';
const UP = '<i class="ar" aria-hidden="true">↗</i>', DOWN = '<i class="ar" aria-hidden="true">↓</i>';
const pic = (n, alt, eager = false) => `<img src="${src(n)}" alt="${alt}" ${eager === 'ahead' ? 'fetchpriority="low"' : eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`; // 'ahead': pictures behind a wipe, which a lazy image would only start to load once uncovered
const btn = (href, t, cls = '', icon = UP) => `<a class="btn ${cls}" href="${href}">${t} ${icon}</a>`;
const more = (href, t) => `<a class="more" href="${href}">${t} ${UP}</a>`;
const num = i => String(i + 1).padStart(2, '0');
const slot = (kind = 'Photograph') => `<span class="slot-in">${kind} to follow</span>`;

/* ---------------- the cabin, rebuilt stage by stage under a scan line ---------------- */
const clamp01 = x => Math.max(0, Math.min(1, x));
function cabin(link, eager) {
  const box = `<span class="stagebox" data-stagebox role="img" aria-label="The cabin as a sketch, a wireframe, a CAD model, a prototype and the finished cabin">
      ${CABIN.map((s, i) => `<img class="st" src="${IMG}${s.f}?v=9" alt="" decoding="async"${eager && (i === 0 || i === CABIN.length - 1) ? ' fetchpriority="high"' : ''}>`).join('')}
      <span class="scan" aria-hidden="true"></span></span>`;
  const cap = 'Automotive Tech Simulator · From first sketch to working cabin';
  return `<figure class="cabin">
    ${link ? `<a class="cabin-a" href="${link}" aria-label="Automotive Tech Simulator: view the project">${box}</a>` : box}
    <div class="srail" role="group" aria-label="Development stages">${CABIN.map((s, i) => `<button type="button" data-st="${i}" aria-pressed="false" aria-label="${s.n}"><span>${s.n}</span></button>`).join('')}</div>
    <figcaption>${link ? `<a href="${link}">${cap}</a>` : cap}</figcaption>
  </figure>`;
}
function setStage(box, x, rail) {
  const imgs = box.querySelectorAll('.st'), n = imgs.length - 1;
  x = Math.max(0, Math.min(n, x));
  imgs.forEach((im, k) => { const r = k === 0 ? 1 : clamp01(x - (k - 1)); im.style.clipPath = `inset(0 ${((1 - r) * 100).toFixed(3)}% 0 0)`; });
  const f = x - Math.floor(x), active = Math.round(x);
  box.style.setProperty('--f', f.toFixed(4));
  box.classList.toggle('scanning', f > 0.002 && f < 0.998);
  rail.querySelectorAll('[data-st]').forEach(b => { const on = +b.dataset.st === active; b.classList.toggle('on', on); b.classList.toggle('past', +b.dataset.st < active); b.setAttribute('aria-pressed', on); });
}
/* plays once, quickly, and rests on the finished cabin; the stage buttons move between the pictures */
let stopCabin = null;
function playCabin() {
  if (stopCabin) { stopCabin(); stopCabin = null; }
  const box = $('[data-stagebox]'); if (!box) return;
  const rail = $('.srail', box.closest('figure')), n = CABIN.length - 1;
  let x = n, raf = 0, live = true;
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const tween = (to, ms, delay = 0) => new Promise(res => {
    cancelAnimationFrame(raf);
    const from = x, t0 = performance.now() + delay;
    const step = now => { const t = clamp01((now - t0) / ms); x = from + (to - from) * ease(t); setStage(box, x, rail); if (t < 1) raf = requestAnimationFrame(step); else res(); };
    raf = requestAnimationFrame(step);
  });
  let user = false;
  if (reduce.matches) setStage(box, n, rail);
  else {
    x = 0; setStage(box, 0, rail);
    const ready = Promise.all($$('.st', box).map(im => im.decode ? im.decode().catch(() => {}) : 0));
    Promise.race([ready, new Promise(r => setTimeout(r, 2500))]).then(async () => { for (let k = 1; k <= n && live && !user; k++) await tween(k, 560, k === 1 ? 450 : 260); });
  }
  rail.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; user = true; const to = +b.dataset.st; if (reduce.matches) { x = to; setStage(box, x, rail); } else tween(to, 280 + 220 * Math.abs(to - x)); });
  stopCabin = () => { live = false; cancelAnimationFrame(raf); };
}

/* ---------------- home sections, in the order of the brief ---------------- */
const SIM = '#projects/automotive-tech-simulator';
const hero = () => `<section class="ho" data-enter aria-labelledby="h-hero">
  <div class="container ho-in">
    <div class="ho-tx">
      <p class="eyebrow">Engineering &amp; Product Development</p>
      <h1 id="h-hero">When standard solutions don’t work, we develop and build what does.</h1>
      <p class="lead">Whether you have an idea you have always wanted to bring to life, a problem you haven’t been able to solve or something you would like to improve, our founder and a team of specialists work alongside you to develop a solution tailored to your needs.</p>
      <div class="acts">${btn('#book', 'Book a 15-minute call')}${btn('#home?at=selected', 'Explore our projects', 'ghost', DOWN)}</div>
    </div>
    ${cabin(SIM, true)}
  </div>
</section>`;

const world = () => `<section class="wm" aria-labelledby="h-world">
  <div class="container wm-in">
    <div class="wm-tx">
      <h2 id="h-world">Where we have worked</h2>
      <p class="lead">We started in Peru in 2014. Since then, we have worked with clients in 15 countries. Today, we operate from Europe and travel wherever our clients need us.</p>
      <p class="wm-n"><b>15</b><span>countries</span></p>
    </div>
    <div class="wm-map" role="img" aria-label="World map marking the 15 countries: ${PLACES.map(p => p[0]).join(', ')}">
      <span class="wm-dots"></span>
      ${PLACES.map(([n, x, y, s, dy = 0], i) => `<span class="pt ${s}" style="left:${x}%;top:${y}%;--i:${i};--dy:${dy}px"><i></i><b>${n}</b></span>`).join('')}
    </div>
    <p class="wm-list" aria-hidden="true">${PLACES.map(p => `<span>${p[0]}</span>`).join('')}</p>
    <div class="wm-logos" aria-label="Client logos"><p>Clients</p><ul>${'<li><span>Logo to follow</span></li>'.repeat(5)}</ul></div>
  </div>
</section>`;

const resList = (r, cls = 'res') => `<dl class="${cls}">${r.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
const viewLink = p => `<a class="go" href="#projects/${p.k}" aria-label="View project: ${p.n}">View project ${UP}</a>`;
const selCard = (p, i) => `<article class="sl-card" data-card="${p.k}" style="--i:${i}">
    <a class="sl-pic scanin" href="#projects/${p.k}" tabindex="-1" aria-hidden="true">${pic(p.img, p.alt, 'ahead')}<span class="scanin-l"></span></a>
    <p class="sl-with">${p.with}</p>
    <h3><a href="#projects/${p.k}">${p.n}</a></h3>
    <p class="sl-tx">${p.card}</p>
    ${resList(p.res)}
    ${viewLink(p)}
  </article>`;
const selected = () => `<section class="sl" id="selected" aria-labelledby="h-sel">
  <div class="container">
    <div class="hd"><h2 id="h-sel">Selected Projects</h2><p class="lead">We developed each of these projects for a particular client. For some, the starting point was a practical need. For others, it was something they’d always dreamed of building.</p></div>
    <div class="sl-grid">${SELECTED.map(selCard).join('')}</div>
  </div>
</section>`;

const card = (p, i) => `<li class="pc" data-card="${p.k}" style="--i:${i % 3}">
    <a class="pc-pic${p.img ? '' : ' slot'}" href="#projects/${p.k}" tabindex="-1" aria-hidden="true">${p.img ? pic(p.img, p.alt) : slot()}</a>
    <h3><a href="#projects/${p.k}">${p.n}</a>${p.tag ? ` <span class="tag">${p.tag}</span>` : ''}</h3>
    <p>${p.card}</p>
    ${viewLink(p)}
  </li>`;
const others = all => `<section class="ot" id="other" aria-labelledby="h-oth">
  <div class="container">
    <div class="hd row"><h2 id="h-oth">Other Projects</h2>${all ? '' : more('#projects', 'View all projects')}</div>
    <ul class="pc-grid">${(all ? OTHERS : OTHERS.slice(0, HOME_OTHERS)).map(card).join('')}</ul>
  </div>
</section>`;

const why = () => `<section class="wy" aria-labelledby="h-why">
  <div class="container">
    <div class="hd"><h2 id="h-why">Why Zolid?</h2></div>
    <ol class="wy-grid">${WHY.map(([t, x], i) => `<li style="--i:${i}"><span class="wy-n">${num(i)}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>
    <p class="wy-foot">${more('#about', 'Meet the team')}</p>
  </div>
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
    <h2 id="h-faq">Before you get in touch</h2>
    <div class="acc">${FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary><h3>${q}</h3><i aria-hidden="true"></i></summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>
  </div>
</section>`;

const callCopy = `<p class="lead">Spend 15 minutes with our founder. We’ll talk through what you need, how we can help and what the next step would be.</p>
      <div class="acts">${btn('#book', 'Book a 15-minute call')}</div>
      <p class="mail">Prefer email? <a href="mailto:${EMAIL}">Get in touch ${UP}</a></p>`;
const call = () => `<section class="cl" id="call" aria-labelledby="h-call">
  <div class="container cl-in">
    <h2 id="h-call">Tell us what you’re working on.</h2>
    <div class="cl-vid">${pic('founder-portrait', 'Zolid’s founder looking at the camera')}<button class="play" type="button" data-play aria-label="Play the founder’s video"><span></span></button></div>
    <div class="cl-tx">${callCopy}</div>
  </div>
</section>`;
const callShort = () => `<section class="cl short" aria-labelledby="h-call"><div class="container cl-in"><h2 id="h-call">Tell us what you’re working on.</h2><div class="cl-tx">${callCopy}</div></div></section>`;

/* ---------------- project page ---------------- */
let from = 'projects';
const backLink = p => `<a class="back" href="#${from}?at=${p.k}"><i class="ar" aria-hidden="true">←</i> Back to projects</a>`;
const fig = ([f, ar, cap, alt, kind], name) => `<figure style="--ar:${ar}">
    <div class="ph${f ? '' : ' slot'}">${f === 'lab-set' ? `<picture><source media="(max-width: 40rem)" srcset="${src('lab-set-m')}">` : ''}${f ? `<img src="${f.startsWith('stage/') ? IMG + f + '.jpg?v=9' : src(f)}" alt="${alt || `${name}: ${cap}`}" loading="lazy">${f === 'lab-set' ? '</picture>' : ''}` : slot(kind === 'video' ? 'Short video' : 'Photograph')}</div>
    ${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
function block(b, p, i) {
  const paras = a => a.map(x => `<p>${x}</p>`).join('');
  if (b.p) return `<section class="pt-tx"><div class="container"><div class="half${b.p.length > 1 || b.h ? '' : ' one'}">${b.h ? `<h2>${b.h}</h2><div>${paras(b.p)}</div>` : `<p class="big">${b.p[0]}</p>${b.p.length > 1 ? `<div>${paras(b.p.slice(1))}</div>` : ''}`}</div></div></section>`;
  if (b.list) return `<section class="pt-tx"><div class="container"><div class="half"><h2>${b.h}</h2><dl class="parts">${b.list.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl></div></div></section>`;
  if (b.pair) return `<section class="pt-pair"><div class="container"><div class="pair">${b.pair.map(([t, x, f, alt]) => `<article><div class="ph">${pic(f, alt)}</div><h2>${t}</h2>${paras(x)}</article>`).join('')}</div></div></section>`;
  if (b.results) return `<section class="pt-res" aria-label="Results"><div class="container"><dl>${b.results.map(r => r.length === 3
    ? `<div><dt>${r[2]}</dt><dd class="ba"><span><small>Before</small>${r[0]}</span><i class="ar" aria-hidden="true">→</i><span class="af"><small>After</small>${r[1]}</span></dd></div>`
    : `<div><dt>${r[1]}</dt><dd>${r[0]}</dd></div>`).join('')}</dl>${b.by ? `<p class="by">${b.by}</p>` : ''}</div></section>`;
  if (b.grid) return `<section class="pt-pics" aria-label="Gallery"><div class="container"><div class="gg">${b.grid.map(r => fig(r, p.n)).join('')}</div></div></section>`;
  return `<section class="pt-pics"><div class="container"><div class="jr${b.row.length === 1 && b.row[0][1] > 3 ? ' pano' : ''}">${b.row.map(r => fig(r, p.n)).join('')}</div></div></section>`;
}
function projectView(p) {
  const nx = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length], [hf, har] = p.hero || ['', 1.5];
  const media = p.viewer ? cabin('', true)
    : `<div class="ph ${hf ? 'scanin' : 'slot'}" style="--ar:${har}">${hf ? pic(hf, p.alt, true) + '<span class="scanin-l"></span>' : slot()}</div>`;
  const links = !p.links ? '' : `<section class="pt-links" aria-labelledby="h-links"><div class="container half"><h2 id="h-links">${typeof p.links === 'string' ? p.links : 'In the press'}</h2>
      ${typeof p.links === 'string' ? '<p class="slot line"><span class="slot-in">Link to follow</span></p>'
      : `<ul>${p.links.map(([s, t, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span>${s}</span><b>${t}</b>${UP}</a></li>`).join('')}</ul>`}</div></section>`;
  return `<article class="pj">
    <header class="pj-hd ${!p.viewer && har < 1 ? 'tall' : ''}" data-enter><div class="container">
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

/* ---------------- views ---------------- */
const soon = (h, x) => `<section class="pg" data-enter><div class="container"><h1>${h}</h1><p class="lead">${x}</p><p>Questions? Write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></div></section>`;
const person = (m, i) => `<li style="--i:${i % 2}"><div class="tm-pic">${pic(m.img, m.alt)}</div><div><h2>${m.n}</h2><p class="role">${m.r}</p><p>${m.d}</p></div></li>`;
const VIEWS = {
  home: () => hero() + world() + selected() + others(false) + why() + how() + testimonials() + faq() + call(),
  projects: () => `<section class="pg slim" data-enter><div class="container"><h1>Projects</h1></div></section>` + selected() + others(true) + callShort(),
  about: () => `<section class="pg slim" data-enter><div class="container"><h1>The people behind Zolid</h1></div></section>
    <section class="tm" aria-label="Team"><div class="container"><ul class="tm-lead">${TEAM.slice(0, 2).map(person).join('')}</ul><ul class="tm-rest">${TEAM.slice(2).map(person).join('')}</ul></div></section>` + callShort(),
  book: () => `<section class="bk" data-enter><div class="container bk-in">
      <div class="bk-hd"><h1>Book a call</h1>
        <p class="lead">Spend 15 minutes with our founder. We’ll talk through what you need, how we can help and what the next step would be.</p>
        <ol class="bsteps">${['Your project', 'Choose a time', 'Confirmation'].map(t => `<li>${t}</li>`).join('')}</ol>
        <p class="mail">Prefer email? <a href="mailto:${EMAIL}">Get in touch ${UP}</a></p></div>
      <div class="bk-panel" id="bpanel" aria-live="polite"></div></div></section>`,
  privacy: () => soon('Privacy policy', 'The approved policy will be published here before launch.'),
  legal: () => soon('Legal notice', 'The approved legal notice will be published here before launch.')
};
const TITLES = {
  home: 'Engineering & Product Development | Zolid', projects: 'Projects | Zolid', about: 'The people behind Zolid',
  book: 'Book a call | Zolid', privacy: 'Privacy policy | Zolid', legal: 'Legal notice | Zolid'
};

/* ---------------- booking flow (prototype: nothing is sent) ---------------- */
let bstep = 0, booking = {};
const fld = (n, label, { type = 'text', req = false, ac = '', hint = '', area = false } = {}) => `<label class="fld"><span>${label}</span>
  ${area ? `<textarea name="${n}" rows="4" ${req ? 'required' : ''}></textarea>` : `<input name="${n}" type="${type}" ${req ? 'required' : ''} ${ac ? `autocomplete="${ac}"` : ''}>`}
  ${hint ? `<small>${hint}</small>` : ''}<small class="err" role="alert"></small></label>`;
function bookDraw() {
  const el = $('#bpanel'); if (!el) return;
  $$('.bsteps li').forEach((li, i) => { li.classList.toggle('on', i === bstep); li.classList.toggle('done', i < bstep); i === bstep ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'); });
  if (bstep === 0) {
    el.innerHTML = `<form class="bform" novalidate>
      <div><h2>What would you like to build, test or improve?</h2><p>Tell us a little about your project so we can come prepared. A couple of sentences are enough.</p></div>
      <div class="grid2">${fld('name', 'Full name', { req: true, ac: 'name' })}${fld('email', 'Email address', { type: 'email', req: true, ac: 'email' })}${fld('company', 'Company (optional)', { ac: 'organization' })}${fld('location', 'Location (optional)', { ac: 'address-level2' })}</div>
      ${fld('project', 'Project description', { req: true, area: true, hint: 'Please leave out confidential details for now.' })}
      ${fld('date', 'Is there a date we should plan around? (Optional)', { hint: 'For example, a trade fair, installation date or product launch.' })}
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
document.addEventListener('submit', e => {
  const f = e.target.closest('.bform'); if (!f) return;
  e.preventDefault(); let ok = true;
  $$('input,textarea', f).forEach(x => {
    booking[x.name] = x.value;
    const m = x.required && !x.value.trim() ? 'Please complete this field.' : x.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.value) ? 'Enter a valid email address.' : '';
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
  setupReveal(); playCabin(); progress();
  if (!(r.at && land(r.at))) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) view.focus({ preventScroll: true }); }
}
addEventListener('hashchange', render);
/* leaving a grid for a project: remember the card, so Back (link or browser) returns to its place */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-card] a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const k = a.closest('[data-card]').dataset.card; from = here === 'home' ? 'home' : 'projects';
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
const toTop = document.createElement('button');
toTop.className = 'totop'; toTop.type = 'button'; toTop.setAttribute('aria-label', 'Back to top'); toTop.innerHTML = '<i aria-hidden="true"></i>';
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' }));
document.body.append(toTop);
let tick = 0;
addEventListener('scroll', () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0;
  document.body.classList.toggle('scrolled', scrollY > 8); document.body.classList.toggle('far', scrollY > innerHeight * 0.9); reveal(); progress(); }); }, { passive: true });
addEventListener('resize', () => { reveal(); progress(); });
render();
