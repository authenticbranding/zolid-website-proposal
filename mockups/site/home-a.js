/* Version A home: the business document's order, built as distinct compositions.
   Hero: the stage viewer plays once on load, then the stage buttons move through it.
   Capabilities: a switcher. Selected projects: a held frame beside three scrolling cases.
   Method: four steps, each with its own picture. */

function heroA() {
  return `<section class="hero hero-a" data-enter>
  <div class="container hero-in">
    <div class="hero-tx">
      <h1>When standard solutions don’t work, we develop and build what does.</h1>
      <p class="lead">Custom products, machines and systems developed around your specific technical challenges.</p>
      <div class="acts">${btn('#book', 'Book a call')}${btn('#projects', 'Explore our projects', 'ghost')}</div>
    </div>
    <div class="hero-viewer">
      ${stageBox('framed')}
      ${stageRail(true)}
    </div>
  </div>
</section>`;
}

function capsA() {
  return `<section class="sec develop" aria-labelledby="h-dev">
  <div class="container">
    <div class="head split-head"><h2 id="h-dev">What can we develop for you?</h2><p class="lead">Four ways in, each shown with work we have delivered.</p></div>
    <div class="sw" data-sw>
      <div class="sw-list" role="tablist" aria-label="Capabilities">
        ${CAPS.map((c, i) => `<button role="tab" id="t-${c.k}" aria-controls="p-${c.k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
          <span class="sw-n">${c.n}</span><span class="sw-l">${c.line}</span></button>`).join('')}
      </div>
      <div class="sw-panels">
        ${CAPS.map((c, i) => {
          const ex = c.ex.map(P);
          return `<div class="sw-panel" role="tabpanel" id="p-${c.k}" aria-labelledby="t-${c.k}"${i ? ' hidden' : ''}>
            <div class="sw-media">
              <a href="#projects/${ex[0].k}" class="sw-big">${pic(ex[0].img[1], ex[0].n)}<span class="tag">${ex[0].n}</span></a>
              <a href="#projects/${ex[1].k}" class="sw-small">${pic(ex[1].img[0], ex[1].n)}<span class="tag">${ex[1].n}</span></a>
            </div>
            <div class="sw-tx">
              <p class="lead">${c.intro || c.h1}</p>
              <ul class="ticks">${c.support.map(t => `<li>${t}</li>`).join('')}</ul>
              ${more('#services/' + c.k, 'Explore ' + c.short)}
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>
</section>`;
}

function casesA() {
  const s = PROJECTS.filter(p => p.sel);
  return `<section class="sec cases-a" aria-labelledby="h-sel">
  <div class="container">
    <div class="head split-head"><h2 id="h-sel">Three challenges. Three working solutions.</h2><p class="lead">See how specific technical challenges became functional solutions, with results you can measure.</p></div>
    <div class="cs-wrap">
      <div class="cs-media" aria-hidden="true">
        ${s.map((p, i) => `<div class="cs-frame${i === 0 ? ' on' : ''}" data-i="${i}">${pic(p.img[0], '', p.pos ? p.pos[0] : '')}</div>`).join('')}
        <span class="brk"><i></i><i></i><i></i><i></i></span>
      </div>
      <div class="cs-list">
        ${s.map((p, i) => `<article class="case-item" data-i="${i}">
          <div class="ci-m">${pic(p.img[0], p.n, p.pos ? p.pos[0] : '')}</div>
          <p class="metric"><b>${p.metric[0]}</b><span>${p.metric[1]}</span></p>
          <h3>${p.n}</h3>
          <p class="ci-text">${p.card}</p>
          <dl class="ci-res">${p.results.map(([n, l]) => `<div><dd>${n}</dd><dt>${l}</dt></div>`).join('')}</dl>
          ${more('#projects/' + p.k, 'View case study')}
        </article>`).join('')}
      </div>
    </div>
    <div class="sec-foot">${more('#projects', 'Explore all projects')}</div>
  </div>
</section>`;
}

function howA() {
  return `<section class="sec how how-a" aria-labelledby="h-how">
  <div class="container">
    <div class="head split-head"><h2 id="h-how">From your challenge to a working solution.</h2>
      <p class="lead">Bring us an early concept, a technical brief or a problem you need to solve. We establish what the solution must do before defining how to develop it.</p></div>
    <ol class="steps steps-pic">${STEPS.map(([t, x, opt], i) => `<li>
      <figure class="step-pic">${`<img src="${IMG}${STEP_IMG[i][0]}" alt="${STEP_IMG[i][1]}" loading="lazy" decoding="async">`}</figure>
      <h3>${t}${opt ? '<sup aria-hidden="true">*</sup>' : ''}</h3><p>${x}</p></li>`).join('')}</ol>
    <div class="how-foot">
      <p class="note"><sup>*</sup> When required by the agreed scope.</p>
      <p class="quote-line"><b>How we quote.</b> Every project is quoted around its requirements, complexity, resources and expected deliverables. When feasibility is uncertain, we agree on an assessment before committing to development.</p>
      ${more('#services', 'Explore our services')}
    </div>
  </div>
</section>`;
}

window.homeView = () => heroA() + figures() + capsA() + why() + casesA() + howA() + others() + testimonials() + aboutHome() + world() + faq() + close();

let aStop = [];
window.homeMount = () => {
  const box = $('.hero-a [data-stagebox]'), rail = $('.hero-a .srail');
  if (box) aStop.push(stagePlayer(box, rail));
  // capabilities switcher: tabs with arrow keys
  const sw = $('[data-sw]');
  if (sw) {
    const tabs = $$('[role=tab]', sw);
    const pick = t => {
      tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    };
    sw.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) pick(t); });
    sw.addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement); if (i < 0) return;
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault(); const t = tabs[(i + d + tabs.length) % tabs.length]; t.focus(); pick(t);
    });
  }
  // cases: the held frame follows the case in the middle of the screen
  const frames = $$('.cs-frame'), items = $$('.case-item');
  if (frames.length) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const i = e.target.dataset.i;
      frames.forEach(f => f.classList.toggle('on', f.dataset.i === i));
      items.forEach(it => it.classList.toggle('on', it.dataset.i === i));
    }), { rootMargin: '-45% 0px -45% 0px' });
    items.forEach(it => io.observe(it));
    aStop.push(() => io.disconnect());
  }
};
window.homeTeardown = () => { aStop.forEach(f => f && f()); aStop = []; };
