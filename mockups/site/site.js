/* Zolid website concept: router, views and interactions. Shared by version A (light) and B (dark). */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const THEME = document.documentElement.dataset.theme || 'a';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');
const P = k => PROJECTS.find(p => p.k === k);
const C = k => CAPS.find(c => c.k === k);
const IV = '?v=7';
const src = n => IMG + n + '.jpg' + IV;
const pic = (n, alt, pos = '', cls = '', eager = false) =>
  `<img class="${cls}" src="${src(n)}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${pos ? ` style="object-position:${pos}"` : ''}>`;
const vid = (n, label, cls = '') =>
  `<div class="vwrap ${cls}"><video src="${IMG}${n}.mp4" poster="${IMG}${n}.jpg" muted loop playsinline preload="metadata" aria-label="${label}"></video><button class="vpause" type="button" aria-label="Pause animation"><span></span></button></div>`;

/* ---------------- shared blocks ---------------- */
const btn = (href, t, cls = '') => `<a class="btn ${cls}" href="${href}">${t}</a>`;
const more = (href, t) => `<a class="more" href="${href}">${t}</a>`;

function heroHome() {
  return `<section class="hero" data-enter>
  <div class="container hero-in">
    <div class="hero-tx">
      <h1>When standard solutions don’t work, we develop and build what does.</h1>
      <p class="lead">Custom products, machines and systems developed around your specific technical challenges.</p>
      <div class="acts">${btn('#book', 'Book a call')}${btn('#projects', 'Explore our projects', 'ghost')}</div>
    </div>
    ${vid('hero-cabin', 'A technology cabin taking shape, from first sketch to finished render', 'hero-media')}
  </div>
</section>`;
}

function figures(extra = '') {
  return `<section class="figs ${extra}" aria-labelledby="h-figs">
  <div class="container figs-in">
    <h2 id="h-figs" class="h-sm">Zolid in numbers</h2>
    <dl>${FIGURES.map(([n, l]) => `<div><dt>${l}</dt><dd data-count="${n}">${n}</dd></div>`).join('')}</dl>
  </div>
</section>`;
}

const exLinks = c => c.exl.map(([k, n]) => k ? `<a href="#projects/${k}">${n}</a>` : `<span>${n}</span>`).join(', ');
function capCard(c, i) {
  return `<li class="cap" style="--i:${i}">
    <a class="cap-link" href="#services/${c.k}" aria-label="${c.n}"></a>
    <div class="cap-media">${pic(c.img, c.n)}</div>
    <div class="cap-tx">
      <h3>${c.n}</h3>
      <p>${c.line}</p>
      <p class="ex">Examples: ${exLinks(c)}</p>
    </div>
  </li>`;
}

function develop() {
  return `<section class="sec develop" aria-labelledby="h-dev">
  <div class="container">
    <div class="head split-head"><h2 id="h-dev">What can we develop for you?</h2><p class="lead">Four ways in, each shown with work we have delivered.</p></div>
    <ol class="caps">${CAPS.map(capCard).join('')}</ol>
    <div class="sec-foot">${more('#services', 'Explore our capabilities')}</div>
  </div>
</section>`;
}

function why() {
  return `<section class="sec why" aria-labelledby="h-why">
  <div class="container why-in">
    <div class="head"><h2 id="h-why">Built around your project.</h2><p class="lead">Four commitments, backed by real timelines and results.</p></div>
    <ol class="rows">${ADV.map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>
  </div>
</section>`;
}

/* the selected project card: 4:5 picture, the main figure, its meaning, name, story, one link */
function selCard(p, i = 0) {
  return `<article class="sel3-card" style="--i:${i}">
    <a class="sel3-media" href="#projects/${p.k}" tabindex="-1" aria-hidden="true">${pic(p.sel, '')}</a>
    <p class="sel3-m"><b>${p.metric[0]}</b><span>${p.metric[1]}</span></p>
    <h3><a href="#projects/${p.k}">${p.n}</a></h3>
    <p class="sel3-b">${p.body}</p>
    <a class="go" href="#projects/${p.k}" aria-label="View the ${p.n} case study">View case study <i aria-hidden="true">↗</i></a>
  </article>`;
}
function selected(h = 'Selected projects.', sub = 'Three projects with documented results.', foot = false) {
  return `<section class="sec sel3 band" aria-labelledby="h-sel">
  <div class="container">
    <div class="head stack"><h2 id="h-sel">${h}</h2><p class="lead">${sub}</p></div>
    <div class="sel3-grid">${PROJECTS.filter(p => p.sel).map(selCard).join('')}</div>
    ${foot ? `<div class="sec-foot">${more('#projects', 'Explore all projects')}</div>` : ''}
  </div>
</section>`;
}

function how(link = true) {
  return `<section class="sec how" aria-labelledby="h-how">
  <div class="container">
    <div class="how-top">
      <div class="head"><h2 id="h-how">From your challenge to a working solution.</h2>
      <p class="lead">Bring us an early concept, a technical brief or a problem you need to solve. We establish what the solution must do before defining how to develop it.</p></div>
    </div>
    <ol class="steps">${STEPS.map(([t, x, opt]) => `<li><h3>${t}${opt ? '<sup aria-hidden="true">*</sup>' : ''}</h3><p>${x}</p></li>`).join('')}</ol>
    <div class="how-foot">
      <p class="note"><sup>*</sup> When required by the agreed scope.</p>
      <p class="quote-line"><b>How we quote.</b> Every project is quoted around its requirements, complexity, resources and expected deliverables. When feasibility is uncertain, we agree on an assessment before committing to development.</p>
      ${link ? more('#services', 'Explore our services') : ''}
    </div>
  </div>
</section>`;
}

function otherCard(p, i = 0) {
  return `<li class="op" data-grp="${p.grp}" style="--i:${i}">
    <a href="#projects/${p.k}" class="op-a">
      <div class="op-media">${pic(p.g, p.n)}</div>
      <h3>${p.n}</h3>
      <p>${p.line}</p>
      ${p.credit ? `<p class="credit">${p.credit}</p>` : ''}
    </a>
  </li>`;
}
/* a related-project card on a service page: its own picture, and a link only when the project has a page */
function relCard(r, i) {
  const p = r.k ? P(r.k) : null;
  const inner = `<div class="op-media">${pic(r.img, r.n)}</div><h3>${r.n}</h3>${r.line ? `<p>${r.line}</p>` : ''}${r.credit ? `<p class="credit">${r.credit}</p>` : ''}`;
  return `<li class="op" style="--i:${i}">${p ? `<a href="#projects/${p.k}" class="op-a">${inner}</a>` : `<div class="op-a">${inner}</div>`}</li>`;
}
function filterBar(id, groups) {
  return `<div class="filter" role="group" aria-label="Filter projects" data-for="${id}">${groups.map(([k, l], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>`;
}
function others(withFoot = true) {
  return `<section class="sec others" aria-labelledby="h-oth">
  <div class="container">
    <div class="head stack"><h2 id="h-oth">Engineering in its many forms.</h2><p class="lead">A selection of projects across different industries, technologies and disciplines.</p></div>
    ${filterBar('ops', GROUPS)}
    <ul class="ops" id="ops">${OTHER_ORDER.map((k, i) => otherCard(P(k), i)).join('')}</ul>
    ${withFoot ? `<div class="sec-foot">${more('#projects', 'Explore all projects')}</div>` : ''}
  </div>
</section>`;
}

function testimonials() {
  return `<section class="sec quotes" aria-labelledby="h-q">
  <div class="container quotes-in">
    <div class="head"><h2 id="h-q">What it’s like to work with Zolid.</h2><p class="lead">Hear from the people behind the projects.</p></div>
    <figure class="qslot">
      <blockquote><p><span class="fill">Approved client quotation</span></p></blockquote>
      <figcaption><span class="fill">Client name, role and company</span></figcaption>
    </figure>
  </div>
</section>`;
}

function aboutHome() {
  return `<section class="sec team" aria-labelledby="h-team">
  <div class="container team-in">
    <div class="team-media">${pic('augusto-0', 'Augusto Berg, founder of Zolid', '50% 30%')}</div>
    <div class="team-tx">
      <h2 id="h-team">Your project determines your team.</h2>
      <p class="lead">Every challenge requires different expertise. Led by Augusto, we bring together the specialists your project needs, from initial development to testing and implementation.</p>
      <p class="sig"><b>Augusto Berg</b><span>Founder</span></p>
      <div class="acts">${more('#about', 'Meet the team')}${more('#projects', 'Explore our projects')}</div>
    </div>
  </div>
</section>`;
}

/* the world: the map with no background, light ink on the dark version and dark ink on the light one */
const MAP = () => THEME === 'b' ? 'map-light-ink' : 'map-dark-ink';
function world(stats = false) {
  return `<section class="world2" aria-labelledby="h-world">
  <div class="container world2-in">
    <h2 id="h-world">Engineering across borders.</h2>
    <p class="lead">Developing custom solutions for different industries and markets around the world.</p>
    ${stats ? `<dl class="stats">${STATS.map(([n, l], i) => `<div style="--i:${i}"><dd data-count="${n}">${n}</dd><dt>${l}</dt></div>`).join('')}</dl>`
      : `<p class="world2-n"><b data-count="15">15</b><span>countries</span></p>`}
    <figure class="world2-map"><img src="${IMG}${MAP()}.png" alt="World map marking the countries where Zolid has delivered projects: Canada, USA, Mexico, Costa Rica, Peru, Bolivia, Brazil, Spain, France, Belgium, Germany, Switzerland, Italy, Finland and China" loading="lazy" decoding="async" width="2000" height="918"></figure>
  </div>
</section>`;
}

function faq(items = FAQ, h = 'Questions about working with Zolid?') {
  return `<section class="sec faq" aria-labelledby="h-faq">
  <div class="container faq-in">
    <div class="head"><h2 id="h-faq">${h}</h2><p class="lead">Short answers before we talk. ${more('#book', 'Book a call')}</p></div>
    <div class="acc">${items.map(([q, a]) => `<details><summary><span>${q}</span><i aria-hidden="true"></i></summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>
  </div>
</section>`;
}

function close(h = 'Tell us what needs to work.', p = 'Speak directly with Augusto about your requirements, technical challenges and the next step for your project.', b = 'Book a 15-minute call') {
  return `<section class="close" aria-labelledby="h-close">
  <div class="container close-in">
    <div><h2 id="h-close">${h}</h2><p class="lead">${p}</p></div>
    <div class="close-act">${btn('#book', b)}<p>Prefer email? <a href="mailto:${EMAIL}">${EMAIL}</a></p></div>
  </div>
</section>`;
}

function pageHead(h1, lead, extra = '', crumbs = '') {
  return `<section class="phead" data-enter>
  <div class="container phead-in">
    ${crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>` : ''}
    <h1>${h1}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${extra}
  </div>
</section>`;
}

/* ---------------- views ---------------- */
const CUSTOM = ['Looking for a custom solution?', 'Tell us what you need. Book a 15-minute call with our founder to explore how we can bring your idea to life.', 'Book a 15-minute call'];
const wide = (n, alt, pos = '') => `<div class="scanin">${pic(n, alt, pos, 'wide', true)}<span class="scanin-l" aria-hidden="true"></span></div>`;
const num = i => String(i + 1).padStart(2, '0');

/* a process told in pictures: numbered steps, arrows between them where the order is the point */
function proc(pr, id = 'h-proc') {
  return `<section class="sec proc-sec" aria-labelledby="${id}"><div class="container">
    <div class="head stack"><h2 id="${id}">${pr.h}</h2>${pr.sub ? `<p class="lead">${pr.sub}</p>` : ''}</div>
    <ol class="proc n${pr.steps.length}${pr.arrows ? ' arrows' : ''}">${pr.steps.map(([im, t, x], i) => `<li style="--i:${i}">
      <figure class="proc-pic">${pic(im, t)}</figure>
      <p class="proc-n">${num(i)}</p><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>
  </div></section>`;
}

const VIEWS = {
  home: () => window.homeView ? homeView() : heroHome() + figures() + develop() + why() + selected() + how() + others() + testimonials() + aboutHome() + world() + faq() + close(),

  services: () => pageHead('Custom engineering & product development.',
    'Develop a new product, a specialised machine or a functional prototype with the engineering expertise your project requires. We support the agreed stages, from assessment to implementation.',
    `<div class="acts">${btn('#book', 'Book a call')}</div>`) +
    `<section class="sec svc-caps" aria-labelledby="h-svc"><div class="container">
      <div class="head stack"><h2 id="h-svc">Choose your capability.</h2><p class="lead">From developing new products to solving specific technical challenges, we adapt our expertise to the requirements of your project.</p></div>
      <ol class="caps">${CAPS.map(capCard).join('')}</ol></div></section>` +
    `<section class="sec stages" aria-labelledby="h-stg"><div class="container">
      <div class="head stack"><h2 id="h-stg">The delivery process.</h2><p class="lead">Start at the stage you need. Manufacturing and implementation join when the scope calls for them.</p></div>
      <ol class="rows stage-rows">${STAGES.map(([t, x], i) => `<li style="--i:${i}"><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></div></section>` +
    faq() + close(...CUSTOM),

  service: k => {
    const c = C(k) || CAPS[0];
    const sup = c.cols
      ? `<section class="sec support" aria-labelledby="h-sup"><div class="container">
          <div class="head stack"><h2 id="h-sup">What we can support.</h2></div>
          <ol class="cols4">${c.cols.map(([t, x], i) => `<li style="--i:${i}"><p class="proc-n">${num(i)}</p><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></div></section>`
      : `<section class="sec support" aria-labelledby="h-sup"><div class="container support-in">
          <div class="head"><h2 id="h-sup">What we can support.</h2>${c.intro ? `<p class="lead">${c.intro}</p>` : ''}</div>
          <ol class="rows">${c.support.map(s => `<li><h3>${s}</h3></li>`).join('')}</ol></div></section>`;
    const cl = c.close || ['Have a similar challenge?', 'Tell Augusto what needs to work. A 15-minute call is enough to find the next step.', c.cta];
    return pageHead(c.n, c.h1, `<div class="acts">${btn('#book', c.cta)}</div>`,
      `<a href="#services">Services</a><span aria-hidden="true">/</span><span aria-current="page">${c.n}</span>`) +
      `<section class="svc-hero"><div class="container">${wide(c.hero[0], c.hero[1], c.hero[2] || '')}</div></section>` +
      sup +
      `<section class="sec related" aria-labelledby="h-rel"><div class="container">
        <div class="head stack"><h2 id="h-rel">${c.relH}</h2></div>
        <ul class="ops rel n${c.rel.length}">${c.rel.map(relCard).join('')}</ul></div></section>` +
      proc(c.proc) + faq(FAQ.slice(0, 3)) + close(...cl);
  },

  projects: () => pageHead('From concept to implementation.',
    'A selection of projects showcasing our engineering capabilities across different industries.') +
    selected() + others(false) + close(...CUSTOM),

  project: k => {
    const p = P(k) || PROJECTS[0];
    const c = C(p.cap);
    const i = PROJECTS.indexOf(p), nx = PROJECTS[(i + 1) % PROJECTS.length];
    const facts = [c ? `<a href="#services/${c.k}">${c.n}</a>` : 'Artistic collaboration', p.credit, p.concept ? 'Concept' : ''].filter(Boolean);
    const heroImg = p.sel || p.g;
    const g = p.sel ? p.gal : p.img.slice(1);
    const top = `<nav class="crumbs" aria-label="Breadcrumb"><a href="#projects">Projects</a><span aria-hidden="true">/</span><span aria-current="page">${p.n}</span></nav>
          <h1>${p.n}</h1>
          <p class="lead">${p.line}</p>
          <p class="facts">${facts.map(f => `<span>${f}</span>`).join('')}</p>`;
    const body = p.sel
      ? `<section class="sec case" aria-labelledby="h-case"><div class="container case-in">
          <h2 id="h-case" class="sr">The project</h2>
          <div class="cs"><h3>Challenge</h3><p>${p.challenge}</p></div>
          <div class="cs"><h3>Solution</h3><p>${p.solution}</p></div>
        </div></section>
        <section class="results" aria-labelledby="h-res"><div class="container">
          <h2 id="h-res">Results</h2>
          <dl>${p.results.map(([n, l]) => `<div><dd data-count="${n}">${n}</dd><dt>${l}</dt></div>`).join('')}</dl>
        </div></section>`
      : `<section class="sec case" aria-labelledby="h-case"><div class="container case-in one">
          <h2 id="h-case" class="sr">The project</h2><p class="statement">${p.lead}</p></div></section>`;
    const media = p.sel ? `<section class="sec case-media" aria-labelledby="h-vid"><div class="container case-media-in">
        <div class="head"><h2 id="h-vid">Watch the project.</h2><p class="lead">Footage of the development and the system in operation.</p></div>
        <figure class="vslot" role="img" aria-label="Video placeholder"><span class="vslot-play" aria-hidden="true"></span><figcaption>Project video, to be supplied by Zolid</figcaption></figure>
      </div></section>
      <section class="sec pubs-sec" aria-labelledby="h-pubs"><div class="container pubs-in">
        <div class="head"><h2 id="h-pubs">In the press.</h2><p class="lead">Independent publications about the project.</p></div>
        ${p.pubs.length ? `<ul class="pubs">${p.pubs.map(([s, t, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span class="pubs-s">${s}</span><span class="pubs-t">${t}</span><i aria-hidden="true">↗</i></a></li>`).join('')}</ul>`
          : `<p class="vslot small-slot">Publications to be supplied by Zolid</p>`}
      </div></section>` : '';
    const hero = p.sel
      ? `<section class="case-hero" data-enter><div class="container case-top"><div class="case-tx">${top}</div>
          <div class="case-pic scanin">${pic(heroImg, p.n, '', '', true)}<span class="scanin-l" aria-hidden="true"></span></div></div></section>`
      : `<section class="case-hero" data-enter><div class="container">${top}</div>
          <div class="container">${wide(heroImg, p.n)}</div></section>`;
    const gal = g.length ? `<section class="sec gallery" aria-labelledby="h-gal"><div class="container">
        <h2 id="h-gal" class="sr">Gallery</h2>
        <div class="gal g${g.length > 2 ? 2 : 1}">${g.map((n, j) => `<figure style="--i:${j}">${pic(n, `${p.n}, image ${j + 2}`)}</figure>`).join('')}</div>
      </div></section>` : '';
    return hero + body + gal + media +
      `<section class="sec next" aria-label="More projects"><div class="container next-in">
        ${c ? `<a class="next-card" href="#services/${c.k}"><span>Related service</span><b>${c.n}</b></a>` : `<a class="next-card" href="#projects"><span>All work</span><b>Projects</b></a>`}
        <a class="next-card" href="#projects/${nx.k}"><span>Next project</span><b>${nx.n}</b></a>
      </div></section>` +
      close(...CUSTOM);
  },

  about: () => {
    const f = TEAM.founder;
    const face = m => m.img ? pic(m.img, m.n, '50% 30%') : `<span class="crew-ph" aria-hidden="true">${m.n.split(' ').map(w => w[0]).join('')}</span>`;
    return `<section class="ab-hero" data-enter><div class="container ab-hero-in">
        <div class="ab-tx">
          <p class="eyebrow">About Zolid</p>
          <h1>Your project is our only project.</h1>
          <p class="lead">We are an international design and engineering company specializing in the development of custom products, machines and systems.</p>
          <p class="lead">We work on one project at a time, bringing together the right specialists for each challenge, with our founder directly involved throughout the entire development process.</p>
        </div>
        <div class="ab-media scanin">${pic('about-hero', 'A Zolid technician in a hard hat and orange vest assembling a black steel frame', '', '', true)}<span class="scanin-l" aria-hidden="true"></span></div>
      </div></section>` +
      `<section class="sec team2 band" aria-labelledby="h-team"><div class="container">
        <div class="team2-top">
          <div class="head"><h2 id="h-team">Multidisciplinary expertise with direct founder leadership.</h2>
            <p class="lead">We bring together the right specialists for each project, with clearly defined responsibilities and direct communication throughout the development process.</p></div>
          <article class="founder">
            <div class="founder-pic">${face(f)}</div>
            <div class="founder-tx"><h3>${f.n}</h3><p class="role">${f.r}</p><p>${f.d}</p><p class="yrs">${f.y}</p></div>
          </article>
        </div>
        <ul class="crew">${TEAM.crew.map((m, i) => `<li style="--i:${i}"><div class="crew-pic">${face(m)}</div><h3>${m.n}</h3><p>${m.r}</p>${m.y ? `<p class="yrs">${m.y}</p>` : ''}</li>`).join('')}</ul>
      </div></section>` +
      world(true) +
      close('Speak directly with the people developing your solution.', 'A 15-minute introductory call with Augusto. Bring the problem; the specification can come later.', 'Book a call');
  },

  book: () => `<section class="book" data-enter><div class="container book-in">
      <div class="book-head">
        <h1>Let’s talk about what you need to develop.</h1>
        <p class="lead">Share a few details with Augusto and choose a time for a 15-minute introductory call.</p>
        <ol class="bsteps" aria-label="Booking steps">${['Meet Augusto', 'Your project', 'Choose a time', 'Confirmation'].map((t, i) => `<li data-s="${i}">${t}</li>`).join('')}</ol>
        <p class="alt">Or email us directly: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </div>
      <div class="book-panel" id="bpanel" aria-live="polite"></div>
    </div></section>`
};

const TITLES = {
  home: 'Custom Engineering & Product Development | Zolid', services: 'Custom Engineering Services | Zolid',
  projects: 'Custom Engineering Case Studies | Zolid', about: 'Founder-led Design & Engineering | Zolid', book: 'Book a Call with Zolid’s Founder'
};

/* ---------------- booking flow (prototype: nothing is sent) ---------------- */
let bstep = 0;
function bookDraw() {
  const el = $('#bpanel'); if (!el) return;
  $$('.bsteps li').forEach((li, i) => { li.classList.toggle('on', i === bstep); li.classList.toggle('done', i < bstep); li.toggleAttribute('aria-current', i === bstep); });
  const sel = (n, label, opts, req) => `<label class="fld"><span>${label}${req ? '' : ' <em>(optional)</em>'}</span><select name="${n}" ${req ? 'required' : ''}><option value="">Select</option>${opts.map(o => `<option>${o}</option>`).join('')}</select><small class="err"></small></label>`;
  const inp = (n, label, type = 'text', req = true, ac = '') => `<label class="fld"><span>${label}${req ? '' : ' <em>(optional)</em>'}</span><input name="${n}" type="${type}" ${req ? 'required' : ''} ${ac ? `autocomplete="${ac}"` : ''}><small class="err"></small></label>`;
  if (bstep === 0) el.innerHTML = `<div class="intro-v">
      <div class="iv-media">${pic('augusto-1', 'Augusto Berg introducing Zolid', '50% 35%', '', true)}<button class="iv-play" type="button" aria-label="Watch introduction"><span></span></button></div>
      <p class="iv-script" hidden>“Hi, I’m Augusto, founder of Zolid. We develop custom products, machines and systems for challenges that standard solutions cannot solve. Tell me what you need to achieve, even if your project is still an idea. In our 15-minute call, we’ll discuss your requirements and identify the next step together.”</p>
      <div class="acts"><button class="btn" type="button" data-b="next">Continue</button><button class="btn ghost" type="button" data-b="next">Skip video</button></div></div>`;
  if (bstep === 1) el.innerHTML = `<form class="bform" novalidate>
      <h2>Tell us about your project.</h2>
      <p class="muted">A few details help Augusto prepare. It is fine if you do not have everything defined yet.</p>
      <div class="grid2">${inp('name', 'Full name', 'text', true, 'name')}${inp('company', 'Company', 'text', true, 'organization')}${inp('email', 'Work email', 'email', true, 'email')}${inp('country', 'Country', 'text', false, 'country-name')}</div>
      <div class="grid2">${sel('need', 'What do you need to develop?', FORM.need, true)}${sel('industry', 'Industry', FORM.industry, false)}</div>
      <label class="fld"><span>Briefly describe what you need to achieve.</span><textarea name="overview" rows="4" required placeholder="Include known constraints if available. Please do not share confidential files at this stage."></textarea><small class="err"></small></label>
      <div class="grid2">${sel('stage', 'Project stage', FORM.stage, false)}${sel('timeline', 'When do you need it delivered?', FORM.timeline, false)}</div>
      <p class="muted small">We use your details to respond to your inquiry and manage your meeting. Read our <a href="#book">Privacy Policy</a>.</p>
      <div class="acts"><button class="btn" type="submit">Continue</button><button class="btn ghost" type="button" data-b="back">Back</button></div></form>`;
  if (bstep === 2) {
    el.innerHTML = `<div class="slots"><h2>Choose a time to speak with Augusto.</h2><p class="muted">Select an available 15-minute slot in your time zone (${Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ')}).</p><p class="loading" role="status">Checking availability…</p></div>`;
    setTimeout(() => {
      const s = $('.slots'); if (!s || bstep !== 2) return;
      const days = []; const d = new Date(); d.setHours(0, 0, 0, 0);
      while (days.length < 4) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) days.push(new Date(d)); }
      const times = ['09:00', '10:30', '15:00', '16:15'];
      $('.loading', s).remove();
      s.insertAdjacentHTML('beforeend', `<div class="days">${days.map((dd, i) => `<fieldset><legend>${dd.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</legend>${times.filter((_, j) => (i + j) % 3).map(t => `<button type="button" class="slot" aria-pressed="false">${t}</button>`).join('')}</fieldset>`).join('')}</div>
        <p class="muted small">Sample times for the prototype.</p>
        <div class="acts"><button class="btn" type="button" data-b="book" disabled>Book this time</button><button class="btn ghost" type="button" data-b="back">Back</button></div>`);
    }, 650);
  }
  if (bstep === 3) el.innerHTML = `<div class="done"><span class="tick" aria-hidden="true"></span><h2>Your call is booked.</h2><p class="lead">Check your email for the meeting details and rescheduling link.</p><p class="muted small">This is a prototype: no booking was made and nothing was sent.</p><div class="acts">${btn('#projects', 'Explore our projects', 'ghost')}</div></div>`;
  const f = $('h2, h1', el); if (f && bstep) { f.tabIndex = -1; f.focus({ preventScroll: true }); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-b]');
  if (b) { const a = b.dataset.b; if (a === 'next' || a === 'book') bstep++; if (a === 'back') bstep--; bookDraw(); return; }
  const pl = e.target.closest('.iv-play'); if (pl) { const s = $('.iv-script'); s.hidden = !s.hidden; pl.classList.toggle('on', !s.hidden); pl.setAttribute('aria-label', s.hidden ? 'Watch introduction' : 'Hide introduction'); return; }
  const sl = e.target.closest('.slot');
  if (sl) { $$('.slot').forEach(x => x.setAttribute('aria-pressed', x === sl)); const go = $('[data-b="book"]'); if (go) go.disabled = false; }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('.bform'); if (!f) return;
  e.preventDefault(); let ok = true;
  $$('input,select,textarea', f).forEach(x => {
    const err = x.closest('.fld').querySelector('.err');
    let m = '';
    if (x.required && !x.value.trim()) m = 'Please complete this field.';
    else if (x.type === 'email' && x.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.value)) m = 'Enter a valid work email address.';
    err.textContent = m; x.setAttribute('aria-invalid', !!m); if (m && ok) { x.focus(); ok = false; }
  });
  if (ok) { bstep = 2; bookDraw(); }
});

/* ---------------- the stage viewer: the cabin rebuilt by a scan line ---------------- */
const clamp01 = x => Math.max(0, Math.min(1, x));
function stageBox(cls = '') {
  return `<div class="stagebox ${cls}" data-stagebox role="img" aria-label="The same cabin from first concept sketch to finished build">
    ${CABIN.map((s, i) => `<img class="st" src="${IMG}${s.f}" alt="" decoding="async"${i === CABIN.length - 1 ? ' fetchpriority="high"' : ''}>`).join('')}
    <span class="scan" aria-hidden="true"></span>
    <span class="brk" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
  </div>`;
}
function stageRail(interactive) {
  return `<div class="srail" ${interactive ? 'role="group" aria-label="Development stages"' : 'aria-hidden="true"'}>${CABIN.map((s, i) =>
    interactive ? `<button type="button" data-st="${i}" aria-pressed="false" aria-label="${s.n}"><span>${s.s}</span></button>` : `<span data-st="${i}"><span>${s.s}</span></span>`).join('')}</div>`;
}
function setStage(box, x, rail) {
  const imgs = box.querySelectorAll('.st'), n = imgs.length - 1;
  x = Math.max(0, Math.min(n, x));
  imgs.forEach((im, k) => { const r = k === 0 ? 1 : clamp01(x - (k - 1)); im.style.clipPath = `inset(0 ${((1 - r) * 100).toFixed(3)}% 0 0)`; });
  const f = x - Math.floor(x);
  box.style.setProperty('--f', f.toFixed(4));
  box.classList.toggle('scanning', f > 0.002 && f < 0.998);
  const active = Math.round(x);
  box.dataset.active = active;
  if (rail) rail.querySelectorAll('[data-st]').forEach(b => {
    const on = +b.dataset.st === active;
    b.classList.toggle('on', on); b.classList.toggle('past', +b.dataset.st < active);
    if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', on);
  });
}
/* time-driven: plays the stages once, then the rail buttons move between them */
function stagePlayer(box, rail) {
  let x = 0, raf = 0;
  const n = CABIN.length - 1;
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function tween(to, ms, delay = 0) {
    cancelAnimationFrame(raf);
    const from = x, t0 = performance.now() + delay;
    return new Promise(res => {
      const step = now => {
        const t = clamp01((now - t0) / ms);
        x = from + (to - from) * ease(t); setStage(box, x, rail);
        if (t < 1) raf = requestAnimationFrame(step); else res();
      };
      raf = requestAnimationFrame(step);
    });
  }
  if (reduce.matches) { x = n; setStage(box, x, rail); }
  else {
    setStage(box, 0, rail);
    (async () => { for (let k = 1; k <= n; k++) { await tween(k, 900, k === 1 ? 700 : 420); } })();
  }
  rail.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; const to = +b.dataset.st; reduce.matches ? (x = to, setStage(box, x, rail)) : tween(to, 380 + 320 * Math.abs(to - x)); });
  return () => cancelAnimationFrame(raf);
}

/* figures count up once, when half visible */
function setupCounts() {
  const els = $$('[data-count]'); if (!els.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, raw = el.dataset.count, m = raw.match(/^([\d,.]+)(.*)$/);
    if (!m || reduce.matches) return;
    const target = parseFloat(m[1].replace(/,/g, '')), comma = m[1].includes(','), t0 = performance.now();
    const fmt = v => { const r = Math.round(v); return comma ? r.toLocaleString('en-US') : String(r); };
    const tick = now => { const t = clamp01((now - t0) / 1400), v = target * (1 - Math.pow(1 - t, 3)); el.textContent = fmt(v) + m[2]; if (t < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

/* ---------------- router ---------------- */
function render() {
  const h = (location.hash || '#home').slice(1);
  const [name, arg] = h.split('/');
  let html, key = name;
  if (name === 'services' && arg) { html = VIEWS.service(arg); key = 'services'; document.title = (C(arg) || CAPS[0]).seo; }
  else if (name === 'projects' && arg) { html = VIEWS.project(arg); key = 'projects'; const p = P(arg) || PROJECTS[0]; document.title = `${p.n} | Zolid`; }
  else { key = VIEWS[name] ? name : 'home'; html = VIEWS[key](); document.title = TITLES[key]; }
  if (window.homeTeardown) homeTeardown();
  $('#view').innerHTML = html;
  document.documentElement.dataset.route = key;
  $$('[data-nav]').forEach(a => a.dataset.nav === key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  menu(false);
  if (key === 'book') { bstep = 0; bookDraw(); }
  window.scrollTo(0, 0);
  setupVideos(); setupFilters(); setupCounts(); setupReveal();
  if (key === 'home' && window.homeMount) homeMount();
  $$('.switch a').forEach(a => a.href = a.dataset.base + location.hash);
}
window.addEventListener('hashchange', render);

/* filters */
function setupFilters() {
  $$('.filter').forEach(bar => bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', bar).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('#' + bar.dataset.for + ' > li').forEach(li => { li.hidden = b.dataset.f !== 'all' && li.dataset.grp !== b.dataset.f; });
  }));
}

/* videos: play only while visible, with a pause control; still under reduced motion */
let vio;
function setupVideos() {
  if (vio) vio.disconnect();
  vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target, w = v.closest('.vwrap');
    if (e.isIntersecting && !reduce.matches && !w.classList.contains('paused')) v.play().catch(() => {}); else v.pause();
  }), { threshold: .2 });
  $$('.vwrap video').forEach(v => { v.muted = true; vio.observe(v); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('.vpause'); if (!b) return;
  const w = b.closest('.vwrap'), v = $('video', w), p = w.classList.toggle('paused');
  if (p) v.pause(); else v.play().catch(() => {});
  b.setAttribute('aria-label', p ? 'Play animation' : 'Pause animation');
});

/* nav: services menu and mobile menu */
function menu(on) {
  document.body.classList.toggle('menu-on', on);
  const b = $('.burger'); if (b) { b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); }
}
document.addEventListener('click', e => {
  if (e.target.closest('.burger')) { menu(!document.body.classList.contains('menu-on')); return; }
  const dd = e.target.closest('.dd > button');
  if (dd) { const open = dd.getAttribute('aria-expanded') === 'true'; dd.setAttribute('aria-expanded', !open); return; }
  if (!e.target.closest('.dd')) $$('.dd > button').forEach(b => b.setAttribute('aria-expanded', 'false'));
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { menu(false); $$('.dd > button').forEach(b => b.setAttribute('aria-expanded', 'false')); } });
function toast(t) {
  let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2600);
}
document.addEventListener('click', e => { if (e.target.closest('[data-es]')) toast('The Spanish version follows once the English copy is approved.'); });
/* reveal on scroll: sections rise into place once; pictures open behind an amber scan line */
let rio;
function setupReveal() {
  if (rio) rio.disconnect();
  const view = $('#view');
  const home = document.documentElement.dataset.route === 'home';
  if (home && THEME === 'b') return; // the dark home runs its own scroll acts
  const els = $$('section:not([data-enter]) .container > *, .scanin:not([data-enter] *)', view)
    .filter(el => !el.closest('.bh, .bx, .bc, .bw'));
  $$('[data-enter] .scanin', view).forEach(el => el.classList.add('in'));
  if (reduce.matches || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  els.forEach(el => el.setAttribute('data-rv', ''));
  rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(el => rio.observe(el));
}

/* back to the top of the page, from anywhere once the first screen is gone */
const toTop = document.createElement('a');
toTop.className = 'totop'; toTop.href = '#top'; toTop.setAttribute('aria-label', 'Back to top');
toTop.innerHTML = '<i aria-hidden="true"></i>';
toTop.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' }); });
addEventListener('DOMContentLoaded', () => document.body.append(toTop));
addEventListener('scroll', () => {
  document.body.classList.toggle('scrolled', scrollY > 8);
  document.body.classList.toggle('far', scrollY > innerHeight * 0.9);
}, { passive: true });

addEventListener('DOMContentLoaded', render);
