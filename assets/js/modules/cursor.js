/* ==========================================================================
   cursor — titik emas + cincin yang mengikuti pelan (hanya laptop/desktop).
   Di atas foto, cincin membesar dan bertuliskan "lihat".
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, FINE, REDUCED } = A.u;

  function init() {
    if (!FINE || REDUCED) return;
    const cur = $('.cursor'), ring = $('.ring', cur), dot = $('.dot', cur);
    document.body.classList.add('has-cursor');
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
    addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!document.body.classList.contains('cursor-on')) { x = tx; y = ty; document.body.classList.add('cursor-on'); }
    });
    gsap.ticker.add(() => {
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      ring.style.translate = `${x}px ${y}px`;
      dot.style.translate = `${tx}px ${ty}px`;
    });
    document.addEventListener('mouseover', (e) => {
      const view = !!e.target.closest('[data-zoom]');
      cur.classList.toggle('view', view);
      cur.classList.toggle('big', !view && !!e.target.closest('a, button'));
    });
    addEventListener('mousedown', () => cur.classList.add('down'));
    addEventListener('mouseup', () => cur.classList.remove('down'));
    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on'));
  }

  A.cursor = { init };
})(window.Album);
