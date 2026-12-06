/* ==========================================================================
   gallery — galeri geser menyamping (paralaks) + strip semua foto
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, $$, esc, set, SVG, ALL_PHOTOS, thumbOf } = A.u;
  const G = DATA.galeri;
  const TAPES = ['', 'pink', 'blue'];

  function render() {
    set('galeriHand', G.tangan);
    set('galeriJudul', G.judul);
    $('#galTrack').innerHTML = G.foto.map((f, i) => `
      <figure class="pol gcard" data-zoom="${esc(f.src)}">
        ${i % 2 ? '<span class="pin"></span>' : `<span class="tape ${TAPES[i % 3]}"></span>`}
        <span class="ph"><img src="${esc(f.src)}" alt="${esc(f.caption || '')}" loading="lazy" decoding="async" /></span>
        <figcaption>${esc(f.caption || '')}</figcaption>
        <span class="mono tag">${esc(f.tanggal || '')}</span>
      </figure>`).join('') +
      `<div class="gal-end">${SVG.heart}<p class="display">${esc(G.penutup)}</p><span class="hand">— ${esc(DATA.dari)}</span></div>`;

    // foto mendatar dapat bingkai lebih lebar
    $$('.gcard img').forEach((img) => {
      const chk = () => { if (img.naturalWidth > img.naturalHeight) { img.closest('.gcard').classList.add('land'); ScrollTrigger.refresh(); } };
      img.complete && img.naturalWidth ? chk() : img.addEventListener('load', chk, { once: true });
    });

    // strip semua foto (2 baris)
    set('sisanyaHand', DATA.sisanya.tangan);
    set('sisanyaJudul', DATA.sisanya.judul);
    const half = Math.ceil(ALL_PHOTOS.length / 2);
    const thumb = (src, i) => `<figure class="print" data-zoom="${src}" style="--r:${[-2, 1.5, -1, 2.5, -1.5, 1][i % 6]}deg"><img src="${thumbOf(src)}" data-full="${src}" alt="" loading="lazy" decoding="async" /></figure>`;
    $('#row1').innerHTML = ALL_PHOTOS.slice(0, half).map(thumb).join('');
    $('#row2').innerHTML = ALL_PHOTOS.slice(half).map((s, i) => thumb(s, i + 3)).join('');
    $$('.print img').forEach((img) => img.addEventListener('error', () => { if (img.src.includes('/thumbs/')) img.src = img.dataset.full; }, { once: true }));
  }

  function build() {
    const track = $('#galTrack');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const h = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#galeri', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
    });
    $$('.gcard').forEach((c) => {
      gsap.fromTo($('img', c), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: h, start: 'left right', end: 'right left', scrub: true } });
    });

    gsap.fromTo('#row1', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '#sisanya', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.fromTo('#row2', { xPercent: -30 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '#sisanya', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  }

  A.gallery = { render, build };
})(window.Album);
