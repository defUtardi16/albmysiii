/* ==========================================================================
   scroll — Lenis (smooth scroll) + GSAP ScrollTrigger
   ========================================================================== */
(function (A) {
  'use strict';
  const { REDUCED } = A.u;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  let lenis = null;
  if (!REDUCED && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  A.scroll = {
    lenis,
    stop() { lenis && lenis.stop(); },
    start() { lenis && lenis.start(); },
    to(target, offset = 0) {
      if (lenis) lenis.scrollTo(target, { offset, duration: 1.6 });
      else {
        const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + offset;
        window.scrollTo({ top: y, behavior: REDUCED ? 'auto' : 'smooth' });
      }
    },
  };
})(window.Album);
