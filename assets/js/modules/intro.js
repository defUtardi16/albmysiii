/* ==========================================================================
   intro — layar pembuka: memuat foto penting, lalu tirai terbuka
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, set } = A.u;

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
    const intro = $('#intro');
    const critical = [...DATA.hero.foto.map((f) => f.src), ...DATA.cerita.bab.map((b) => b.foto)];
    let shown = 0, target = 0;

    // angka persen bergerak halus menuju progres sebenarnya
    (function tick() {
      shown += (target - shown) * 0.12;
      if (target - shown < 0.5) shown = target;
      set('loadPct', Math.round(shown) + '%');
      if (shown < 100) requestAnimationFrame(tick);
    })();

    const minTime = new Promise((r) => setTimeout(r, 1300));
    const maxTime = new Promise((r) => setTimeout(r, 9000));
    const loaded = preload(critical, (p) => (target = p * 100));
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();

    Promise.race([Promise.all([loaded, minTime, fonts]), maxTime]).then(() => {
      target = 100;
      intro.classList.add('ready');
    });

    $('#openBtn').addEventListener('click', () => {
      A.player.play(); // dipicu klik → browser mengizinkan audio
      intro.classList.add('closing');
      setTimeout(() => {
        window.scrollTo(0, 0);
        document.body.classList.remove('is-locked');
        document.body.classList.add('is-open');
        intro.classList.add('gone');
        A.scroll.start();
        onOpen();
      }, 900);
      setTimeout(() => intro.remove(), 2200);
    }, { once: true });
  }

  A.intro = { init };
})(window.Album);
