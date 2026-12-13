/* Version B home: the scroll engineers the product.
   Acts, in order: the build (bespoke, pinned), figures (count), capabilities (pan),
   commitments (kinetic), three cases (reveal), method (parallax), projects (pointer),
   about, world, questions, close (hold + magnet). Engine: site/vendor/scrollcraft.js. */

function heroB() {
  return `<section class="bh" data-sc-act="pin" data-sc-span="4.6" aria-labelledby="h-hero">
  <div class="bh-stage" data-sc-stage>
    <div class="bh-plate" aria-hidden="true"><div class="bh-floor"></div></div>
    <div class="bh-subject">
      ${stageBox('bh-box')}
      <p class="bh-tag" aria-hidden="true"><span data-now>${CABIN[0].n}</span></p>
    </div>
    <div class="bh-haze" aria-hidden="true"></div>
    <div class="container bh-copy">
      <h1 id="h-hero" class="bh-h1">When standard solutions don’t work, we develop and build what does.</h1>
      <p class="lead">Custom products, machines and systems developed around your specific technical challenges.</p>
      <div class="acts">${btn('#book', 'Book a call')}${btn('#projects', 'Explore our projects', 'ghost')}</div>
    </div>
  </div>
</section>`;
}

function figsB() {
  return `<section class="bf" aria-labelledby="h-figs">
  <div class="container bf-in">
    <h2 id="h-figs" class="bf-h" data-sc-in>Functional solutions that bring mechanics, electronics and software together.</h2>
    <dl class="bf-dl" data-sc-in data-sc-stagger="90">${FIGURES.map(([n, l]) => {
      const m = n.match(/^([\d,]+)(.*)$/);
      return `<div><dt>${l}</dt><dd><span data-sc-count="0 ${m[1]}" data-sc-count-ms="1600">${m[1]}</span>${m[2]}</dd></div>`;
    }).join('')}</dl>
  </div>
</section>`;
}

function capsB() {
  return `<section class="bc" data-sc-act="pan" data-sc-span="5" aria-labelledby="h-dev">
  <div class="bc-stage" data-sc-stage>
    <div class="bc-rail" data-sc-pan="0.04">
      <div class="bc-lead"><h2 id="h-dev">What can we develop for you?</h2><p class="lead">Four ways in, each shown with work we have delivered.</p></div>
      ${CAPS.map(c => {
        const ex = c.ex.map(P);
        return `<article class="bc-card">
          <a class="bc-media" href="#services/${c.k}" tabindex="-1" aria-hidden="true">${pic(c.img, '')}<span class="brk"><i></i><i></i><i></i><i></i></span></a>
          <h3><a href="#services/${c.k}">${c.n}</a></h3>
          <p>${c.line}</p>
          <p class="bc-ex"><span class="mono">Delivered</span> ${ex.map(p => `<a href="#projects/${p.k}">${p.n}</a>`).join(' ')}</p>
        </article>`;
      }).join('')}
      <div class="bc-end"><p>Bring us an early concept, a technical brief or a problem you need to solve.</p>${more('#services', 'Explore our capabilities')}</div>
    </div>
  </div>
</section>`;
}

function whyB() {
  const n = ADV.length;
  return `<section class="bw" data-sc-act="pin" data-sc-span="2.2" aria-labelledby="h-why">
  <div class="bw-stage" data-sc-stage>
    <div class="container bw-in">
      <h2 id="h-why" data-sc-cue="0.02" data-sc-kinetic="words">Built around your project.</h2>
      <ol class="bw-rows">${ADV.map(([t, x], i) => {
        const a = (0.16 + i * 0.15).toFixed(2);
        return `<li data-sc-cue="${a}"><h3>${t}</h3><p>${x}</p></li>`;
      }).join('')}</ol>
    </div>
  </div>
</section>`;
}

function casesB() {
  const s = PROJECTS.filter(p => p.sel), w = 1 / s.length;
  return `<section class="bx" data-sc-act="pin" data-sc-span="4.5" aria-labelledby="h-sel">
  <h2 id="h-sel" class="visually-hidden">Three challenges. Three working solutions.</h2>
  <div class="bx-stage" data-sc-stage>
    ${s.map((p, i) => `<div class="bx-media"${i ? ` data-sc-reveal="${i === 1 ? 'left' : 'up'}" data-sc-reveal-at="${(i * w - 0.07).toFixed(2)} ${(i * w + 0.05).toFixed(2)}"` : ''}>${pic(p.img[0], p.n, p.pos ? p.pos[0] : '')}</div>`).join('')}
    <div class="bx-scrim" aria-hidden="true"></div>
    <p class="bx-kicker" data-sc-cue="0 1 0 0.06">Three challenges. Three working solutions.</p>
    ${s.map((p, i) => {
      const a = i * w, b = i === s.length - 1 ? '' : ' ' + (a + w - 0.04).toFixed(2);
      const cue = i === 0 ? `0 ${(w - 0.04).toFixed(2)} 0` : `${(a + 0.02).toFixed(2)}${b}`;
      return `<article class="bx-copy" data-sc-cue="${cue}">
        <h3>${p.n}</h3>
        <p class="bx-line">${p.card}</p>
        <dl class="bx-res">${p.results.map(([n, l]) => `<div><dd>${n}</dd><dt>${l}</dt></div>`).join('')}</dl>
        ${more('#projects/' + p.k, 'View case study')}
      </article>`;
    }).join('')}
  </div>
</section>`;
}

function howB() {
  return `<section class="bm" aria-labelledby="h-how">
  <div class="container">
    <div class="bm-head"><h2 id="h-how" data-sc-in>From your challenge to a working solution.</h2>
      <p class="lead" data-sc-in>Bring us an early concept, a technical brief or a problem you need to solve. We establish what the solution must do before defining how to develop it.</p></div>
    <ol class="bm-steps" data-sc-in data-sc-stagger="110">${STEPS.map(([t, x, opt], i) => `<li>
      <figure><img src="${IMG}${STEP_IMG[i][0]}" alt="${STEP_IMG[i][1]}" loading="lazy" decoding="async"></figure>
      <h3>${t}${opt ? '<sup aria-hidden="true">*</sup>' : ''}</h3><p>${x}</p></li>`).join('')}</ol>
    <div class="how-foot">
      <p class="note"><sup>*</sup> When required by the agreed scope.</p>
      <p class="quote-line"><b>How we quote.</b> Every project is quoted around its requirements, complexity, resources and expected deliverables. When feasibility is uncertain, we agree on an assessment before committing to development.</p>
      ${more('#services', 'Explore our services')}
    </div>
  </div>
</section>`;
}

function othersB() {
  return `<section class="bo" aria-labelledby="h-oth">
  <div class="container">
    <div class="head split-head"><h2 id="h-oth">Engineering in its many forms.</h2><p class="lead">Explore Zolid’s work across industrial engineering, technology, product development and artistic collaborations.</p></div>
    ${filterBar('ops', GROUPS)}
    <div class="bo-wrap" data-sc-spotlight>
      <ul class="bo-list" id="ops">${OTHER_ORDER.map(k => { const p = P(k); return `<li class="op" data-grp="${p.grp}">
        <a href="#projects/${p.k}" data-pv="${p.g || p.img[0]}"><span class="bo-n">${p.n}</span><span class="bo-l">${p.line}</span><span class="bo-g mono">${(GROUPS.find(g => g[0] === p.grp) || ['', ''])[1]}</span></a></li>`; }).join('')}</ul>
      <div class="bo-pv" aria-hidden="true"><img alt="" decoding="async"></div>
    </div>
    <div class="sec-foot">${more('#projects', 'Explore all projects')}</div>
  </div>
</section>`;
}

function closeB() {
  return `<section class="bz" aria-labelledby="h-close">
  <div class="container bz-in">
    <h2 id="h-close" data-sc-in>Tell us what needs to work.</h2>
    <p class="lead" data-sc-in>Speak directly with Augusto about your requirements, technical challenges and the next step for your project.</p>
    <div class="bz-act" data-sc-in><span data-sc-magnet="0.25" class="bz-mag">${btn('#book', 'Book a 15-minute call', 'big')}</span><p>Prefer email? <a href="mailto:${EMAIL}">${EMAIL}</a></p></div>
  </div>
</section>`;
}

window.homeView = () => heroB() + figsB() + capsB() + whyB() + casesB() + howB() + othersB() + testimonials() + aboutHome() + world() + faq() + closeB();

let bApi = null, bStop = [];
window.homeMount = () => {
  const root = $('#view');
  if (window.ScrollCraft) bApi = ScrollCraft.mount(root);

  // the signature: scroll progress through the hero rebuilds the cabin, stage by stage
  const hero = $('.bh'), box = $('.bh-box'), rail = null, now = $('[data-now]'), tag = $('.bh-tag');
  let raf = 0, last = -1, shown = -1;
  const n = CABIN.length - 1;
  const frame = () => {
    raf = 0;
    const r = hero.getBoundingClientRect(), run = Math.max(r.height - innerHeight, 1);
    const p = clamp01(-r.top / run);
    if (Math.abs(p - last) < 0.0005) return;
    last = p;
    let x = clamp01((p - 0.04) / 0.82) * n;
    if (reduce.matches) x = Math.round(x);
    setStage(box, x, rail);
    hero.style.setProperty('--hp', p.toFixed(4));
    hero.style.setProperty('--hx', (x / n).toFixed(4));
    const k = Math.round(x);
    if (k !== shown) { shown = k; now.textContent = CABIN[k].n; if (!reduce.matches) { now.classList.remove('swap'); void now.offsetWidth; now.classList.add('swap'); } }
    tag.classList.toggle('on', p > 0.015);
    document.body.classList.toggle('inhero', p < 0.98);
    hero.classList.toggle('lit', x > n - 0.15);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  frame();
  bStop.push(() => { removeEventListener('scroll', ask); removeEventListener('resize', ask); cancelAnimationFrame(raf); });

  // project index: the hovered project shows beside the list
  const wrap = $('.bo-wrap');
  if (wrap) {
    const pv = $('.bo-pv', wrap), img = $('img', pv);
    const show = a => { if (!a) return; img.src = src(a.dataset.pv); img.alt = ''; };
    show($('[data-pv]', wrap));
    wrap.addEventListener('pointerover', e => show(e.target.closest('[data-pv]')));
    wrap.addEventListener('focusin', e => show(e.target.closest('[data-pv]')));
  }
};
window.homeTeardown = () => {
  bStop.forEach(f => f()); bStop = []; document.body.classList.remove('inhero');
  if (bApi) { bApi.destroy(); bApi = null; }
};
