/* ==========================================================================
   story — timeline terkunci (pinned): teks berganti, foto berbingkai berputar,
   membesar, lalu pindah ke lapisan paling belakang mengikuti scroll
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, $$, esc, set, mark, title, roman } = A.u;
  const C = DATA.cerita;

  function render() {
    set('ceritaHand', C.tangan);
    $('#ceritaJudul').innerHTML = title(C.judul);
    $('#ceritaLead').innerHTML = mark(C.lead);

    $('#chapters').innerHTML = C.bab.map((b, i) => `
      <article class="chapter">
        <span class="ch-num" aria-hidden="true">${roman(i + 1)}</span>
        <p class="mono ch-date">${esc(b.tanggal)}</p>
        <h3 class="display ch-title">${title(b.judul)}</h3>
        <p class="ch-text">${mark(b.teks)}</p>
        ${b.tangan ? `<p class="hand ch-aside">${esc(b.tangan)}</p>` : ''}
      </article>`).join('');

    $('#sstack').innerHTML = C.bab.map((b) => `
      <figure class="pol spol" data-zoom="${esc(b.foto)}">
        <span class="ph"><img src="${esc(b.foto)}" alt="${esc(b.judul)}" decoding="async" /></span>
        <figcaption>${esc(b.caption || '')}</figcaption>
        <span class="shade"></span>
      </figure>`).join('');
    set('storyTotal', roman(C.bab.length));
  }

  function build() {
    const cards = $$('.spol'), chaps = $$('.chapter'), n = cards.length;
    if (!n) return;
    const ROT = [-3, 2.5, -4.5, 3.5, -2, 4, -3.5, 2, -2.5, 3];
    const state = (i, d) => {
      const dd = Math.min(d, 4);
      return {
        rotation: d === 0 ? ROT[i % ROT.length] * 0.35 : ROT[i % ROT.length],
        scale: 1 - dd * 0.05,
        x: dd * 10 * (i % 2 ? 1 : -1),
        y: -dd * 12,
        xPercent: 0, yPercent: 0,
        autoAlpha: d > 3 ? 0 : 1,
      };
    };
    const shade = (d) => Math.min(d * 0.14, 0.5);
    let order = cards.map((_, i) => i);
    cards.forEach((c, i) => { gsap.set(c, { ...state(i, i), zIndex: 50 - i }); gsap.set($('.shade', c), { opacity: shade(i) }); });
    chaps.forEach((c, i) => gsap.set(c, { autoAlpha: i ? 0 : 1 }));

    const STEP = 1.6, HOLD = 0.5;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '#story', start: 'top top',
        end: () => '+=' + Math.max(1, n - 1) * innerHeight * 0.9,
        pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      },
    });

    for (let k = 0; k < n - 1; k++) {
      const pos = HOLD + k * STEP, dir = k % 2 === 0 ? 1 : -1;
      const front = order[0], fc = cards[front];
      const nextOrder = order.slice(1).concat(front);
      // kartu depan terlempar ke samping, berputar & membesar…
      tl.to(fc, { xPercent: 112 * dir, yPercent: -6, rotation: 12 * dir, scale: 1.05, duration: 0.55, ease: 'power1.in' }, pos);
      // …lalu pindah ke lapisan paling belakang
      nextOrder.forEach((ci, d) => tl.set(cards[ci], { zIndex: 50 - d }, pos + 0.55));
      tl.to(fc, { ...state(front, n - 1), duration: 0.6, ease: 'power2.out' }, pos + 0.55);
      tl.to($('.shade', fc), { opacity: shade(n - 1), duration: 0.6 }, pos + 0.55);
      // kartu lain maju satu lapis
      nextOrder.slice(0, -1).forEach((ci, d) => {
        tl.to(cards[ci], { ...state(ci, d), duration: 1, ease: 'power1.inOut' }, pos + 0.1);
        tl.to($('.shade', cards[ci]), { opacity: shade(d), duration: 1 }, pos + 0.1);
      });
      // teks berganti
      tl.to(chaps[k], { autoAlpha: 0, y: -24, duration: 0.45 }, pos);
      tl.fromTo(chaps[k + 1], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.55 }, pos + 0.5);
      order = nextOrder;
    }
    tl.to({}, { duration: HOLD });
    tl.fromTo('#storyBar', { scaleX: 1 / n }, { scaleX: 1, duration: tl.duration() }, 0);

    let shown = -1;
    tl.eventCallback('onUpdate', () => {
      const i = Math.min(n - 1, Math.max(0, Math.floor((tl.time() - HOLD - 0.5) / STEP) + 1));
      if (i !== shown) { shown = i; set('storyIdx', roman(i + 1)); }
    });
  }

  A.story = { render, build };
})(window.Album);
