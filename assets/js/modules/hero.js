/* ==========================================================================
   hero — judul per huruf, garis tinta emas, komposisi foto (lengkung,
   cetakan, oval) dengan paralaks berlapis
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, $$, esc, set, mark, split, show, pad, SVG, FINE, REDUCED } = A.u;
  const H = DATA.hero;

  function render() {
    set('heroKicker', H.label);
    $('#heroTitle').innerHTML = H.judul
      .map((line) => `<span class="line">${esc(line).replace(/\[(.+?)\]/g, (_, w) => `<em class="u-wrap">${w}${SVG.under('u-svg')}</em>`)}</span>`)
      .join('');
    $('#heroLede').innerHTML = mark(H.lede);
    $('#heroNote').innerHTML = `${SVG.arrow()}<span>${esc(H.catatan)}</span>`;
    set('heroMeta', H.meta);
    set('heroTempel', H.tempel);
    set('heroSeal', `${pad(A.t.SD)}.${pad(A.t.SM)}`);
    if (!H.tempel) $('.annot').remove();

    // urutan foto: [0] lengkung besar, [1] oval, [2] cetakan kecil
    [$('.hp-arch'), $('.hp-oval'), $('.hp-print')].forEach((fig, i) => {
      const f = H.foto[i];
      if (!f) return fig.remove();
      const img = $('img', fig);
      img.src = f.src; img.alt = f.caption || '';
      if (f.pos) img.style.objectPosition = f.pos;
      $('figcaption', fig).textContent = f.caption || '';
      fig.dataset.zoom = f.src;
    });
    if (!H.foto[0]) $('.arch-line').remove();
    split($('#heroTitle'));
  }

  // urutan muncul setelah amplop terbuka
  function play() {
    const seq = [
      [0, () => show($('#heroKicker'))],
      [150, () => show($('#heroTitle'))],
      [350, () => show($('#heroStack'))],
      [950, () => show($('#heroLede'))],
      [1200, () => show($('#heroNote'))],
      [1400, () => show($('.hero-cta'))],
      [1500, () => $('#heroTitle .u-svg') && $('#heroTitle .u-svg').classList.add('in')],
      [1700, () => $('#heroNote svg').classList.add('in')],
      [2300, () => $('.annot svg') && $('.annot svg').classList.add('in')],
      [2600, () => show($('.scroll-cue'))],
    ];
    seq.forEach(([t, f]) => setTimeout(f, t));
  }

  function scroll() {
    gsap.to('#heroStack', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-text', { y: -60, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: '#hero', start: '35% top', end: 'bottom top', scrub: true } });

    // paralaks mouse: tiap lapisan bergerak beda kedalaman
    const stack = $('#heroStack');
    $$('.layer', stack).forEach((l) => l.style.setProperty('--dp', (parseFloat(l.dataset.depth) || 10) / 30));
    if (FINE && !REDUCED) {
      addEventListener('mousemove', (e) => {
        stack.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * -26).toFixed(2));
        stack.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * -26).toFixed(2));
      });
    }

    // tulisan berjalan
    const words = DATA.ticker || [];
    const html = words.map((w) => `<span>${esc(w)}</span><b>✦</b>`).join('');
    $('#ticker').innerHTML = html + html + html + html;
  }

  A.hero = { render, play, scroll };
})(window.Album);
