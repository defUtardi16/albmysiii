/* ==========================================================================
   main — menyalakan semua modul dengan urutan yang benar
   ========================================================================== */
(function (A) {
  'use strict';
  const { $$ } = A.u;

  // 1. isi nama & inisial di semua tempat
  $$('[data-bind]').forEach((el) => (el.textContent = DATA[el.dataset.bind] || ''));
  const initial = String(DATA.untuk || '').trim().charAt(0).toUpperCase();
  $$('[data-initial]').forEach((el) => (el.textContent = initial));

  // 2. render tiap bagian dari DATA
  A.player.init();
  A.hero.render();
  A.story.render();
  A.jeda.render();
  A.bento.render();
  A.time.render();
  A.gallery.render();
  A.letter.render();

  // 3. judul per huruf
  $$('.split').forEach(A.u.split);

  // 4. animasi scroll — dibuat berurutan sesuai posisi di halaman
  A.header.init();
  A.hero.scroll();
  A.story.build();
  A.jeda.build();
  A.gallery.build();
  A.letter.build();

  // ornamen melayang dengan kecepatan berbeda (efek berlapis)
  $$('[data-speed]').forEach((el) => {
    gsap.to(el, { y: () => parseFloat(el.dataset.speed) * -400, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  A.lightbox.init();
  A.cursor.init();
  A.petals.init();

  // 5. amplop dibuka → mulai
  A.intro.init(() => {
    A.hero.play();
    A.petals.start();
    A.u.reveal($$('.rv, .split, .draw-on').filter((el) => !el.closest('#hero')));
    ScrollTrigger.refresh();
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})(window.Album);
