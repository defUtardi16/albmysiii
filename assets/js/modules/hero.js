/* ==========================================================================
   hero — judul per huruf, coretan bawah, tumpukan polaroid + paralaks
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, $$, esc, set, mark, split, show, SVG, FINE, REDUCED } = A.u;
  const H = DATA.hero;

  function render() {
    set('heroKicker', H.label);
    $('#heroTitle').innerHTML = H.judul
      .map((line) => `<span class="line">${esc(line).replace(/\[(.+?)\]/g, (_, w) => `<span class="u-wrap">${w}${SVG.under('u-svg')}</span>`)}</span>`)
      .join('');
    $('#heroLede').innerHTML = mark(H.lede);
    $('#heroNote').innerHTML = `<span>${esc(H.catatan)}</span>${SVG.arrow()}`;
    set('heroMeta', H.meta);
    set('heroTempel', H.tempel);
    $$('#heroStack .pol').forEach((fig, i) => {
      const f = H.foto[i];
      if (!f) return fig.remove();
      const img = $('img', fig);
      img.src = f.src; img.alt = f.caption || '';
      if (f.pos) img.style.objectPosition = f.pos;
      $('figcaption', fig).textContent = f.caption || '';
      fig.dataset.zoom = f.src;
    });
    split($('#heroTitle'));
  }

  // urutan muncul setelah tirai terbuka
  function play() {
    const seq = [
      [0, () => show($('#heroKicker'))],
      [120, () => show($('#heroTitle'))],
      [500, () => show($('#heroStack'))],
      [900, () => show($('#heroLede'))],
      [1150, () => show($('#heroNote'))],
      [1350, () => show($('.hero-cta'))],
      [1500, () => $('#heroTitle .u-svg').classList.add('in')],
      [2100, () => $('.annot svg').classList.add('in')],
      [2400, () => show($('.scroll-cue'))],
    ];
    seq.forEach(([t, f]) => setTimeout(f, t));
  }

  function scroll() {
    gsap.to('#heroStack', { yPercent: -12, rotate: -2, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-text', { y: -50, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '#hero', start: '35% top', end: 'bottom top', scrub: true } });

    // paralaks mouse: tiap lapisan bergerak beda kedalaman
    const stack = $('#heroStack');
    $$('.layer', stack).forEach((l) => l.style.setProperty('--dp', (parseFloat(l.dataset.depth) || 10) / 30));
    if (FINE && !REDUCED) {
      addEventListener('mousemove', (e) => {
        stack.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * -30).toFixed(2));
        stack.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * -30).toFixed(2));
      });
    }

    // tulisan berjalan
    const words = DATA.ticker || [];
    const html = words.map((w) => `<span>${esc(w)}</span><b>✳</b>`).join('');
    $('#ticker').innerHTML = html + html + html + html;
  }

  A.hero = { render, play, scroll };
})(window.Album);
