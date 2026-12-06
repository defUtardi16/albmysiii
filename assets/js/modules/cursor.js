/* ==========================================================================
   cursor — lingkaran kursor (hanya laptop/desktop)
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, FINE, REDUCED } = A.u;

  function init() {
    if (!FINE || REDUCED) return;
    const cur = $('.cursor');
    document.body.classList.add('has-cursor');
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
    addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    gsap.ticker.add(() => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      cur.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    document.addEventListener('mouseover', (e) => cur.classList.toggle('big', !!e.target.closest('a, button, [data-zoom]')));
    addEventListener('mousedown', () => cur.classList.add('down'));
    addEventListener('mouseup', () => cur.classList.remove('down'));
  }

  A.cursor = { init };
})(window.Album);
