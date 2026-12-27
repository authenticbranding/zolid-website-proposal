/* Review comments, site side. Runs only inside the review frame (mockups/index.html).
   The frame turns comment mode on; a tap on the page sends the point back; saved comments come back as numbered pins.
   A comment's route is "<version>:<hash>", for example "b:projects/masi-mechanical-ventilator", so versions A and B keep their own pins. */
(() => {
  if (window.parent === window) return;
  const key = () => HOME + ':' + ((location.hash || '#home').slice(1).split('?')[0] || 'home');
  const devNow = () => innerWidth < 820 ? 'mob' : 'desk';
  const post = m => parent.postMessage(m, '*');
  const VERSION = 'r8';   /* pins belong to the version of the page they were left on; earlier ones stay in the list */
  let comments = [], cFocus = '', cTemp = null;

  function layer() {
    let l = document.getElementById('cpins');
    if (!l) {
      l = document.createElement('div'); l.id = 'cpins'; document.body.appendChild(l);
      l.addEventListener('click', e => { const p = e.target.closest('.cpin[data-id]'); if (p) { cFocus = p.dataset.id; draw(); post({ t: 'cfocus', id: p.dataset.id }); } });
    }
    return l;
  }
  function draw() {
    const here = comments.filter(c => c.route === key() && c.device === devNow() && c.version === VERSION && c.y < document.documentElement.scrollHeight);
    layer().innerHTML = here.map(c => `<button type="button" class="cpin ${c.status === 'done' ? 'done' : ''} ${c.id === cFocus ? 'on' : ''}" data-id="${c.id}" style="left:${c.x * 100}%;top:${c.y}px" aria-label="Comentario ${c.n}">${c.n}</button>`).join('') +
      (cTemp ? `<span class="cpin new" style="left:${cTemp.x * 100}%;top:${cTemp.y}px" aria-hidden="true">+</span>` : '');
  }
  function setCmode(on) {
    document.body.classList.toggle('cmode', on);
    let sh = document.getElementById('cshield');
    if (on && !sh) {
      sh = document.createElement('div'); sh.id = 'cshield';
      sh.innerHTML = '<span>Toca el punto que quieres comentar</span>';
      document.body.appendChild(sh);
      sh.addEventListener('click', e => {
        cTemp = { x: e.clientX / innerWidth, y: e.clientY + scrollY }; draw();
        post({ t: 'cnew', route: key(), x: cTemp.x, y: cTemp.y, device: devNow() });
      });
    }
    if (!on) { if (sh) sh.remove(); cTemp = null; draw(); }
  }
  addEventListener('message', e => {
    if (e.source !== window.parent) return;
    const m = e.data || {};
    if (m.t === 'cmode') setCmode(m.on);
    if (m.t === 'comments') { comments = m.list || []; draw(); }
    if (m.t === 'cgo') {
      const go2 = () => { scrollTo({ top: Math.max(0, m.y - 200), behavior: 'smooth' }); cFocus = m.id; draw(); };
      if (key() !== m.route) { location.hash = m.route.split(':')[1]; setTimeout(go2, 700); } else go2();
    }
  });
  const announce = () => { cTemp = null; draw(); post({ t: 'route', route: key() }); };
  addEventListener('hashchange', () => setTimeout(announce, 120));
  addEventListener('resize', draw);
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => setTimeout(announce, 60)); else setTimeout(announce, 60);
})();
