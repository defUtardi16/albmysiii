/* ==========================================================================
   jeda — langit malam: kalimat besar dicoret lalu dikoreksi, digerakkan scroll
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, set, REDUCED } = A.u;
  const J = DATA.jeda;

  function render() {
    set('jedaTop', J.atas);
    set('jedaA', J.depan);
    set('jedaB', J.coret);
    set('jedaFix', J.koreksi.replace(/\{hari\}/g, A.t.daysTogether()));
    set('jedaSub', J.bawah);

    // langit malam: bintang-bintang kecil yang berkelip
    const n = innerWidth < 700 ? 46 : 90;
    let html = '';
    for (let i = 0; i < n; i++) {
      const s = (Math.random() * 1.8 + 0.8).toFixed(1);
      html += `<i style="left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 100).toFixed(2)}%;--s:${s}px;--t:${(Math.random() * 3 + 2.5).toFixed(1)}s;--dl:${(-Math.random() * 5).toFixed(1)}s"></i>`;
    }
    $('#jedaStars').innerHTML = REDUCED ? '' : html;
  }

  function build() {
    const strike = $('#jeda .jeda-old svg path');
    gsap.set('#jedaA', { yPercent: 105 });
    gsap.set('.jeda-old', { y: 60, autoAlpha: 0 });
    gsap.set('#jedaFix', { clipPath: 'inset(-40% 105% -40% -10%)' });
    gsap.set(strike, { strokeDashoffset: 1.05 });

    const tl = gsap.timeline({ scrollTrigger: { trigger: '#jeda', start: 'top top', end: 'bottom bottom', scrub: 1 } });
    tl.fromTo('#jedaTop', { autoAlpha: 0, letterSpacing: '0.6em' }, { autoAlpha: 1, letterSpacing: '0.14em', duration: 0.4 }, 0)
      .to('#jedaA', { yPercent: 0, duration: 0.5, ease: 'power3.out' }, 0.1)
      .to('.jeda-old', { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, 0.25)
      .to(strike, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 0.95)
      .to('#jedaB', { color: 'rgba(248, 242, 236, 0.38)', duration: 0.4 }, 1.1)
      .to('#jedaFix', { clipPath: 'inset(-40% -10% -40% -10%)', duration: 0.8, ease: 'power1.inOut' }, 1.45)
      .fromTo('#jedaSub', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.1)
      .fromTo('.js1, .jh1', { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2)', stagger: 0.15 }, 1.9)
      .to({}, { duration: 0.8 })
      .to(['.jeda-line', '#jedaTop', '#jedaSub', '.js1', '.jh1'], { autoAlpha: 0, y: -50, duration: 0.6 });
    gsap.fromTo('.moon', { y: 60, autoAlpha: 0 }, { y: -40, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: '#jeda', start: 'top 60%', end: 'bottom bottom', scrub: true } });
  }

  A.jeda = { render, build };
})(window.Album);
