/* ==========================================================================
   bento — kartu-kartu kenangan & statistik kecil
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, $$, esc, set, mark, SVG } = A.u;
  const K = DATA.kenangan;

  const photo = (cls, f, label, tape = '') => `
    <figure class="card card-photo ${cls}" data-zoom="${esc(f.foto)}" style="--tilt:${(Math.random() * 2 - 1).toFixed(2)}deg">
      ${tape ? `<span class="tape ${tape}"></span>` : ''}
      <span class="ph"><img src="${esc(f.foto)}" alt="" loading="lazy" decoding="async"${f.pos ? ` style="object-position:${esc(f.pos)}"` : ''} /></span>
      <figcaption>${label ? `<span class="mono lbl">${esc(label)}</span>` : ''}<span class="hand cap">${esc(f.caption || f.nama || '')}</span></figcaption>
    </figure>`;

  function render() {
    set('kenanganHand', K.tangan);
    set('kenanganJudul', K.judul);

    $('#bento').innerHTML = `
      ${photo('c-2x2 rv', K.momen, K.momen.label, 'blue')}

      <div class="card rv" style="--tilt:-1deg">
        <span class="mono lbl">hari bersama</span>
        <span class="big-num accent" id="bDays">0</span>
        <span class="hand note">nambah terus</span>
      </div>

      <div class="card c-1x2 card-song rv" style="--tilt:1deg">
        <span class="mono lbl">${esc(K.lagu.label)}</span>
        <div class="record"><i></i></div>
        <div class="song-meta">
          <p class="display song-title">${esc(K.lagu.judul)}</p>
          <p class="mono muted song-artist">${esc(K.lagu.artis)}</p>
          <p class="hand note">${esc(K.lagu.catatan)}</p>
          <button class="btn btn-small" id="bSong" hidden><span class="ic">▶</span><span class="tx">putar</span></button>
        </div>
      </div>

      ${photo('rv', { foto: K.tempat.foto, nama: K.tempat.nama }, K.tempat.label, 'pink')}

      <div class="card c-2x1 card-notes rv" style="--tilt:.6deg">
        <span class="mono lbl">${esc(K.halKecil.label)}</span>
        <ul class="notes">${K.halKecil.daftar.map((t) => `<li>${mark(t)}</li>`).join('')}</ul>
      </div>

      <div class="card rv" style="--tilt:-.8deg">
        <span class="mono lbl">di album ini</span>
        <span class="big-num">${DATA.jumlahFoto}<small> foto</small></span>
        <span class="hand note">${esc(K.fotoCatatan)}</span>
      </div>

      <div class="card rv" style="--tilt:1.2deg">
        <span class="mono lbl">jam favorit</span>
        <span class="big-num"><span class="mk mk-circle">${esc(K.jam.angka)}${SVG.circle()}</span></span>
        <span class="hand note">${esc(K.jam.catatan)}</span>
      </div>

      ${photo('rv', K.fotoKecil, '')}
      ${photo('c-2x1 rv', K.fotoLebar, '', '')}

      <div class="card rv" style="--tilt:-.6deg">
        <span class="mono lbl">bulan ke-</span>
        <span class="big-num accent" id="bMonth">1</span>
        <span class="hand note" id="bMonthNote"></span>
      </div>`;

    $('#bSong').addEventListener('click', () => A.player.toggle());

    // cahaya hangat mengikuti kursor
    $$('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  // dipanggil player: tampilkan tombol putar & ubah labelnya
  function syncSong(playing, ready) {
    const b = $('#bSong');
    if (!b) return;
    if (ready) b.hidden = false;
    $('.tx', b).textContent = playing ? 'jeda' : 'putar';
    $('.ic', b).textContent = playing ? '❚❚' : '▶';
  }

  A.bento = { render, syncSong };
})(window.Album);
