/* ==========================================================================
   lightbox — lihat foto lebih dekat, geser ke foto lain
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, set, ALL_PHOTOS } = A.u;

  // keterangan foto diambil dari bagian-bagian lain di DATA
  const CAPS = new Map();
  DATA.galeri.foto.forEach((f) => CAPS.set(f.src, [f.caption, f.tanggal]));
  DATA.cerita.bab.forEach((b) => !CAPS.has(b.foto) && CAPS.set(b.foto, [b.judul.toLowerCase(), b.tanggal]));
  DATA.hero.foto.forEach((f) => !CAPS.has(f.src) && CAPS.set(f.src, [f.caption, '']));

  function init() {
    const box = $('#lightbox'), img = $('#lbImg');
    let list = ALL_PHOTOS.slice(), i = 0, open = false;

    const show = () => {
      img.src = list[i];
      const [cap, tag] = CAPS.get(list[i]) || ['', ''];
      set('lbCap', cap || '');
      set('lbTag', `${tag ? tag + ' · ' : ''}${i + 1}/${list.length}`);
    };
    const go = (d) => {
      i = (i + d + list.length) % list.length;
      gsap.fromTo('.lb-card', { x: 40 * d, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' });
      show();
    };
    function openAt(src) {
      list = ALL_PHOTOS.includes(src) ? ALL_PHOTOS.slice() : [src, ...ALL_PHOTOS];
      i = Math.max(0, list.indexOf(src));
      show(); open = true;
      box.classList.add('open'); box.setAttribute('aria-hidden', 'false');
      A.scroll.stop();
    }
    function close() {
      if (!open) return;
      open = false;
      box.classList.remove('open'); box.setAttribute('aria-hidden', 'true');
      A.scroll.start();
    }

    document.addEventListener('click', (e) => {
      const z = e.target.closest('[data-zoom]');
      if (z && !box.contains(z)) openAt(z.dataset.zoom);
    });
    $('#lbClose').addEventListener('click', close);
    $('#lbPrev').addEventListener('click', (e) => { e.stopPropagation(); go(-1); });
    $('#lbNext').addEventListener('click', (e) => { e.stopPropagation(); go(1); });
    box.addEventListener('click', (e) => { if (!e.target.closest('.lb-card, .lb-nav')) close(); });
    addEventListener('keydown', (e) => {
      if (!open) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    });
    let sx = 0, sy = 0;
    box.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      else if (dy > 90) close();
    }, { passive: true });
  }

  A.lightbox = { init };
})(window.Album);
