/* Zolid website: the background. A fine grid of pixels over a soft light, almost switched off.
   It travels with the scroll in slow patches and warms to amber around the pointer; with reduced motion it rests on a still frame.
   Without WebGL the CSS gradient on <html> stays in its place. */
(() => {
  const cv = document.createElement('canvas'); cv.id = 'relief'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv);
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) { cv.remove(); return; }
  const VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `#version 300 es
  precision highp float; out vec4 o; uniform vec2 R; uniform float D,T,S,P; uniform vec3 M; uniform vec2 L;
  vec2 g2(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.xx+p.yx)*p.xy)*2.-1.; }
  float n(vec2 p){ vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(dot(g2(i),f),dot(g2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(g2(i+vec2(0,1)),f-vec2(0,1)),dot(g2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y); }
  float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
  void main(){
    vec2 px=gl_FragCoord.xy/D, V=R/D;
    /* depth: one soft light that shifts down the page */
    vec2 c=px/V-L; float pool=exp(-dot(c*vec2(1.,.8),c*vec2(1.,.8))*2.6);
    vec3 col=mix(vec3(.034,.034,.038),vec3(.088,.088,.096),pool);
    vec2 m=px-M.xy; float glow=exp(-dot(m,m)/70000.)*M.z;
    vec3 amber=vec3(.961,.686,.169); col+=amber*glow*.024;
    /* the pixels, on whole device pixels so they stay square */
    float A=max(4.,floor(13.*D+.5)), s=max(1.,floor(1.6*D+.5));
    vec2 g=gl_FragCoord.xy-vec2(0.,floor(S*D+.5)), id=floor(g/A), f=g-id*A, k=(id+.5)*A/D;
    float h=hs(id+61.), w=n(k/430.+vec2(T*.02,-T*.014))+.45*n(k/150.+vec2(-T*.02,5.));
    float on=smoothstep(.0,.62,w+(h-.5)*.4)*(.82+.18*sin(T*.7+h*6.283));
    vec2 mk=(id+.5)*A/D+vec2(0.,floor(S*D+.5)/D)-M.xy; float near=exp(-dot(mk,mk)/24000.)*M.z, a=near*smoothstep(.1,.95,near*.75+h*.5);
    float z=s+(a>.45?max(1.,floor(D+.5)):0.); vec2 o0=floor((vec2(A)-z)*.5);
    float sq=step(o0.x,f.x)*step(o0.y,f.y)*step(f.x,o0.x+z)*step(f.y,o0.y+z);
    col+=sq*(vec3(.95,.95,1.)*(.035+.12*on*(.35+.65*pool))+amber*a*.2);
    col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
    o=vec4(col,1.);
  }`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); cv.remove(); return; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['R', 'D', 'T', 'S', 'P', 'M', 'L'].map(k => [k, gl.getUniformLocation(pr, k)]));
  const still = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(hover: none)');
  let q = 1, D = 1, W = 0, H = 0, raf = 0, last = 0, busy = 0, slow = 0, s = scrollY, over = 0;
  const m = { x: 0, y: 0, z: 0 }, to = { x: 0, y: 0, z: 0 };
  function size() { D = Math.min(devicePixelRatio || 1, 1.5) * q; W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * D); cv.height = Math.round(H * D); gl.viewport(0, 0, cv.width, cv.height); if (!m.x) { m.x = to.x = W * 0.7; m.y = to.y = H * 0.6; } draw(performance.now()); }
  function draw(t) {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, scrollY / max);
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.D, D); gl.uniform1f(U.T, still.matches ? 0 : t / 1000); gl.uniform1f(U.S, s * 0.32); gl.uniform1f(U.P, p);
    gl.uniform3f(U.M, m.x, H - m.y, m.z); const a = s / 1500; gl.uniform2f(U.L, 0.5 + 0.42 * Math.cos(a), 0.55 + 0.3 * Math.sin(a * 1.3));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(t) {
    raf = requestAnimationFrame(loop);
    const moving = t < busy; if (!moving && t - last < 32) return; // at rest, half the frames are enough
    const dt = t - last; last = t;
    if (moving && dt < 200) { slow = dt > 30 ? slow + 1 : Math.max(0, slow - 1); if (slow > 24 && q > 0.5) { slow = 0; q -= 0.25; size(); } }
    const e = 1 - Math.exp(-dt / 130); s += (scrollY - s) * (1 - Math.exp(-dt / 90)); if (Math.abs(scrollY - s) > 4000) s = scrollY;
    /* on a phone nothing hovers: the light keeps to a slow path of its own and comes to the finger */
    if (touch.matches && t > over) { to.x = W * (0.5 + 0.36 * Math.sin(t / 5200 + s / 700)); to.y = H * (0.5 + 0.32 * Math.cos(t / 6700 + s / 900)); to.z = 0.6; }
    m.x += (to.x - m.x) * e; m.y += (to.y - m.y) * e; m.z += (to.z - m.z) * e * 0.7;
    draw(t);
  }
  const wake = () => { busy = performance.now() + 900; };
  const start = () => { cancelAnimationFrame(raf); if (still.matches || document.hidden) { draw(0); return; } last = performance.now(); raf = requestAnimationFrame(loop); };
  addEventListener('pointermove', e => { to.x = e.clientX; to.y = e.clientY; to.z = 1; if (e.pointerType === 'touch') over = performance.now() + 1600; wake(); }, { passive: true });
  addEventListener('pointerdown', e => { to.x = e.clientX; to.y = e.clientY; to.z = 1.25; if (e.pointerType === 'touch') over = performance.now() + 1600; wake(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { to.z = 0; });
  addEventListener('scroll', () => { wake(); if (still.matches) { s = scrollY; draw(0); } }, { passive: true });
  addEventListener('resize', size); document.addEventListener('visibilitychange', start); still.addEventListener('change', start);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); cv.style.visibility = 'hidden'; });
  size(); start();
})();
