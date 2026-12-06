/* ==========================================================================
   header — status menggulir, progres atas, tautan navigasi halus
   ========================================================================== */
(function (A) {
  'use strict';
  const { $ } = A.u;

  function init() {
    const top = $('#top');
    const upd = () => top.classList.toggle('scrolled', scrollY > 12);
    addEventListener('scroll', upd, { passive: true });
    upd();
    gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-scroll]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      A.scroll.to(id === 'hero' ? 0 : el, -64);
    });
  }

  A.header = { init };
})(window.Album);
