/* ==========================================================================
   player — musik latar dengan playlist (tombol di header)
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, $$, esc, set } = A.u;

  const list = (DATA.playlist || []).filter((s) => s && s.file);
  const audio = new Audio();
  audio.preload = 'none';
  const ok = list.map(() => true);
  let idx = 0, wantPlay = false, available = false, resumeOnShow = false, fadeRaf = 0;
  const VOL = 0.7;

  const wrap = $('#musicWrap'), btn = $('#musicBtn'), more = $('#musicMore'), listEl = $('#musicList');

  function fadeTo(v, ms, then) {
    cancelAnimationFrame(fadeRaf);
    const from = audio.volume, t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / ms, 1);
      try { audio.volume = from + (v - from) * k; } catch {}
      if (k < 1) fadeRaf = requestAnimationFrame(step); else if (then) then();
    };
    fadeRaf = requestAnimationFrame(step);
  }

  function setTrack(i) {
    idx = (i + list.length) % list.length;
    audio.src = list[idx].file;
    set('musicTitle', [list[idx].judul, list[idx].artis].filter(Boolean).join(' — '));
    $$('.ml-item', listEl).forEach((b, k) => b.classList.toggle('on', k === idx));
  }
  function ui() {
    const on = !audio.paused;
    document.body.classList.toggle('is-playing', on);
    set('musicState', on ? 'sedang diputar' : 'dijeda');
    A.bento && A.bento.syncSong && A.bento.syncSong(on);
  }
  function play() {
    if (!available) return;
    wantPlay = true;
    try { audio.volume = 0; } catch {}
    audio.play().then(() => fadeTo(VOL, 1800)).catch(() => {});
  }
  function pause() { wantPlay = false; fadeTo(0, 500, () => audio.pause()); }
  const toggle = () => (audio.paused ? play() : pause());
  const nextOk = (from) => { for (let k = 1; k <= list.length; k++) { const j = (from + k) % list.length; if (ok[j]) return j; } return -1; };
  function next() { const j = nextOk(idx); if (j < 0) return; setTrack(j); if (wantPlay) play(); }

  // cek file lagu mana yang benar-benar ada
  const probe = (src) => new Promise((res) => {
    const a = new Audio(); let done = false;
    const fin = (v) => { if (done) return; done = true; res(v); a.removeAttribute('src'); try { a.load(); } catch {} };
    a.preload = 'metadata';
    a.addEventListener('loadedmetadata', () => fin(true), { once: true });
    a.addEventListener('error', () => fin(false), { once: true });
    setTimeout(() => fin(true), 15000);
    a.src = src;
  });

  function hideAll() { available = false; wrap.hidden = true; ui(); }

  function init() {
    if (!list.length) return;
    listEl.innerHTML = list.map((s, i) =>
      `<button class="ml-item" data-i="${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span><span><b>${esc(s.judul || 'tanpa judul')}</b><small>${esc(s.artis || '')}</small></span></button>`).join('');
    setTrack(0);
    available = true;

    audio.addEventListener('play', ui);
    audio.addEventListener('pause', ui);
    audio.addEventListener('ended', next);
    audio.addEventListener('error', () => {
      if (!audio.getAttribute('src')) return;
      ok[idx] = false;
      const j = nextOk(idx);
      if (j < 0) return hideAll();
      setTrack(j); if (wantPlay) play();
    });

    Promise.all(list.map((s) => probe(s.file))).then((res) => {
      res.forEach((v, i) => (ok[i] = v));
      if (!res.some(Boolean)) {
        console.info('[album] Belum ada lagu. Taruh file .mp3 di assets/music/ lalu daftarkan di assets/js/data.js');
        return hideAll();
      }
      if (!ok[idx]) setTrack(nextOk(idx));
      wrap.hidden = false;
      more.hidden = list.filter((_, i) => ok[i]).length < 2;
      const hint = $('#introHint'); if (hint) hint.hidden = false;
      A.bento && A.bento.syncSong && A.bento.syncSong(false, true);
    });

    btn.addEventListener('click', toggle);
    more.addEventListener('click', (e) => { e.stopPropagation(); listEl.hidden = !listEl.hidden; });
    listEl.addEventListener('click', (e) => {
      const b = e.target.closest('.ml-item'); if (!b) return;
      const i = +b.dataset.i; if (!ok[i]) return;
      setTrack(i); play(); listEl.hidden = true;
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) listEl.hidden = true; });

    // jeda otomatis saat tab ditinggal, lanjut saat kembali
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { if (!audio.paused) { resumeOnShow = true; audio.pause(); } }
      else if (resumeOnShow) { resumeOnShow = false; audio.play().catch(() => {}); }
    });
  }

  A.player = { init, play, toggle, get available() { return available; } };
})(window.Album);
