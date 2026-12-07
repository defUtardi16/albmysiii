/* ==========================================================================
   petals — kelopak bunga yang jatuh pelan di belakang halaman.
   Matikan dengan menambahkan  kelopak: false,  di assets/js/data.js
   ========================================================================== */
(function (A) {
  'use strict';
  const { REDUCED } = A.u;
  const cv = document.getElementById('petals');
  const COLORS = [['#F8DFD8', '#E6ADA7'], ['#F4D2CB', '#D6929A'], ['#FCE9E2', '#EDBCB2'], ['#F4E5CB', '#D8BB85']];
  let cx = null, W = 0, H = 0, parts = [], running = false, enabled = false;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function make(anywhere) {
    const s = 6 + Math.random() * 8;
    return {
      x: Math.random() * W, y: anywhere ? Math.random() * H : -30 - Math.random() * 80,
      s, vy: 0.28 + Math.random() * 0.4 + s * 0.015, vx: (Math.random() - 0.5) * 0.25,
      sway: 8 + Math.random() * 16, ph: Math.random() * 6.3, rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.01,
      flip: Math.random() * 6.3, vf: 0.012 + Math.random() * 0.022,
      c: COLORS[(Math.random() * COLORS.length) | 0], a: 0.4 + Math.random() * 0.4,
    };
  }

  function draw(p) {
    const s = p.s;
    cx.save();
    cx.globalAlpha = p.a;
    cx.translate(p.x + Math.sin(p.ph) * p.sway, p.y);
    cx.rotate(p.rot);
    cx.scale(1, Math.max(0.2, Math.abs(Math.cos(p.flip))));
    const g = cx.createLinearGradient(0, -s, 0, s);
    g.addColorStop(0, p.c[0]); g.addColorStop(1, p.c[1]);
    cx.fillStyle = g;
    cx.beginPath();
    cx.moveTo(0, s);
    cx.bezierCurveTo(s * 0.95, s * 0.5, s * 0.8, -s * 0.8, s * 0.16, -s);
    cx.quadraticCurveTo(0, -s * 0.78, -s * 0.16, -s);
    cx.bezierCurveTo(-s * 0.8, -s * 0.8, -s * 0.95, s * 0.5, 0, s);
    cx.fill();
    cx.restore();
  }

  function loop() {
    if (!running) return;
    cx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.y += p.vy; p.x += p.vx; p.ph += 0.01; p.rot += p.vr; p.flip += p.vf;
      if (p.y > H + 30 || p.x < -60 || p.x > W + 60) Object.assign(p, make(false));
      draw(p);
    }
    requestAnimationFrame(loop);
  }

  function init() {
    if (!cv) return;
    if (REDUCED || DATA.kelopak === false) { cv.remove(); return; }
    cx = cv.getContext('2d');
    resize();
    addEventListener('resize', resize);
    parts = Array.from({ length: innerWidth < 700 ? 9 : 16 }, () => make(true));
    enabled = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) running = false;
      else if (cv.classList.contains('on') && !running) { running = true; requestAnimationFrame(loop); }
    });
  }

  function start() {
    if (!enabled) return;
    cv.classList.add('on');
    if (!running) { running = true; requestAnimationFrame(loop); }
  }

  A.petals = { init, start };
})(window.Album);
