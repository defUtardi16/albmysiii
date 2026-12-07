/* ==========================================================================
   intro — layar pembuka: amplop bersegel. Foto penting dimuat dulu,
   lalu segel disentuh → tutup amplop terbuka → surat naik → album mulai.
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, set, pad } = A.u;

  function preload(srcs, onProgress) {
    let done = 0;
    return Promise.all(srcs.map((src) => new Promise((res) => {
      const im = new Image();
      const fin = () => { done++; onProgress(done / srcs.length); res(); };
      im.onload = fin; im.onerror = fin;
      im.src = src;
    })));
  }

  function init(onOpen) {
    const intro = $('#intro'), line = $('#loadLine');
    const critical = [...DATA.hero.foto.map((f) => f.src), ...DATA.cerita.bab.map((b) => b.foto)];
    let shown = 0, target = 0, opened = false;

    set('introDate', `${pad(A.t.SD)} · ${pad(A.t.SM)} · ${A.t.SY}`);

    // angka persen bergerak halus menuju progres sebenarnya
    (function tick() {
      shown += (target - shown) * 0.1;
      if (target - shown < 0.5) shown = target;
      set('loadPct', Math.round(shown) + '%');
      if (line) line.style.transform = `scaleX(${shown / 100})`;
      if (shown < 100) requestAnimationFrame(tick);
    })();

    const minTime = new Promise((r) => setTimeout(r, 1500));
    const maxTime = new Promise((r) => setTimeout(r, 9000));
    const loaded = preload(critical, (p) => (target = p * 100));
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();

    Promise.race([Promise.all([loaded, minTime, fonts]), maxTime]).then(() => {
      target = 100;
      intro.classList.add('ready');
    });

    const open = () => {
      if (opened || !intro.classList.contains('ready')) return;
      opened = true;
      A.player.play(); // dipicu klik → browser mengizinkan audio
      intro.classList.add('opening');
      setTimeout(() => intro.classList.add('closing'), 1750);
      setTimeout(() => {
        window.scrollTo(0, 0);
        document.body.classList.remove('is-locked');
        document.body.classList.add('is-open');
        intro.classList.add('gone');
        A.scroll.start();
        onOpen();
      }, 2350);
      setTimeout(() => intro.remove(), 3200);
    };
    $('#openBtn').addEventListener('click', (e) => { e.stopPropagation(); open(); });
    $('#envelope').addEventListener('click', open);
    addEventListener('keydown', (e) => { if (e.key === 'Enter' && document.activeElement === document.body) open(); });
  }

  A.intro = { init };
})(window.Album);
