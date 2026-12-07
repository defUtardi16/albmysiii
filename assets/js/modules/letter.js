/* ==========================================================================
   letter — surat penutup (kata menyala satu per satu) + tombol kirim peluk
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, esc, set, mark, fmt, store, REDUCED } = A.u;
  const S = DATA.surat;
  let words = [];

  function render() {
    set('suratHand', S.tangan);
    set('letterHead', S.pembuka);
    set('letterDate', new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }));
    set('letterSign', DATA.dari);
    $('#letterPs').innerHTML = mark(S.ps);
    const body = $('#letterBody');
    body.innerHTML = '';
    S.isi.forEach((par) => {
      const p = document.createElement('p');
      par.split(' ').forEach((w, i, a) => {
        const s = document.createElement('span');
        s.className = 'w';
        s.textContent = w + (i < a.length - 1 ? ' ' : '');
        p.appendChild(s);
        words.push(s);
      });
      body.appendChild(p);
    });
    set('hugLabel', S.peluk.tombol);
    $('#footSign').innerHTML = `${esc(DATA.penutup)}<span class="hand">${esc(DATA.dari)}</span>`;
    set('footYear', String(new Date().getFullYear()));
    hugs();
  }

  function build() {
    gsap.fromTo(words, { opacity: 0.14 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '#letterBody', start: 'top 75%', end: 'bottom 50%', scrub: true },
    });
  }

  /* ---------- hujan kelopak & hati ---------- */
  const Confetti = (() => {
    const cv = $('#confetti'), cx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, parts = [], running = false;
    const COLORS = ['#E9B4AE', '#F3D3CB', '#C98A93', '#D8BB85', '#F1DFB8', '#B7727A', '#FBE6DF'];
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize(); addEventListener('resize', resize);
    function heart(p) {
      const s = p.r / 9;
      cx.scale(s, s);
      cx.beginPath();
      cx.moveTo(0, -3); cx.bezierCurveTo(0, -9, -9, -9, -9, -3); cx.bezierCurveTo(-9, 2, -2, 6, 0, 9);
      cx.bezierCurveTo(2, 6, 9, 2, 9, -3); cx.bezierCurveTo(9, -9, 0, -9, 0, -3);
      cx.fill();
    }
    function loop() {
      cx.clearRect(0, 0, W, H);
      parts = parts.filter((p) => p.life > 0 && p.y < H + 40);
      for (const p of parts) {
        p.vy += 0.18; p.vx *= 0.985; p.vy *= 0.99;
        p.x += p.vx + Math.sin(p.t += 0.08) * 0.6; p.y += p.vy; p.rot += p.vr; p.life -= 0.006;
        cx.save();
        cx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
        cx.translate(p.x, p.y); cx.rotate(p.rot);
        cx.fillStyle = p.c;
        if (p.heart) heart(p);
        else { cx.scale(1, Math.cos(p.t * 2)); cx.beginPath(); cx.ellipse(0, 0, p.r * 1.25, p.r * 0.7, 0, 0, Math.PI * 2); cx.fill(); }
        cx.restore();
      }
      if (parts.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, W, H); }
    }
    function burst(x, y, n = 70) {
      if (REDUCED) n = 18;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2, sp = 5 + Math.random() * 9;
        parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 3 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.25, c: COLORS[(Math.random() * COLORS.length) | 0], heart: Math.random() < 0.4, life: 1, t: Math.random() * 6 });
      }
      if (!running) { running = true; requestAnimationFrame(loop); }
    }
    return { burst };
  })();

  function hugs() {
    let n = parseInt(store.get('album-peluk') || '0', 10) || 0;
    const count = () => set('hugCount', n ? `${fmt(n)} peluk terkirim` : '');
    count();
    $('#hugBtn').addEventListener('click', (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top + r.height / 2);
      gsap.fromTo(e.currentTarget, { scale: 0.9 }, { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
      set('hugMsg', S.peluk.pesan[n % S.peluk.pesan.length]);
      gsap.fromTo('#hugMsg', { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' });
      n++; store.set('album-peluk', String(n)); count();
      if (navigator.vibrate) navigator.vibrate(20);
    });
  }

  A.letter = { render, build, burst: (x, y, n) => Confetti.burst(x, y, n) };
})(window.Album);
