/* ==========================================================================
   bento — kartu-kartu kenangan: foto, lagu (piringan hitam), jam analog,
   hal kecil, dan angka-angka
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, esc, set, mark, title } = A.u;
  const K = DATA.kenangan;

  const photo = (cls, f, label) => `
    <figure class="card card-photo ${cls}" data-zoom="${esc(f.foto)}">
      <span class="ph"><img src="${esc(f.foto)}" alt="" loading="lazy" decoding="async"${f.pos ? ` style="object-position:${esc(f.pos)}"` : ''} /></span>
      <figcaption>${label ? `<span class="mono lbl">${esc(label)}</span>` : ''}<span class="hand cap">${esc(f.caption || f.nama || '')}</span></figcaption>
    </figure>`;

  // jam analog: jarum diarahkan ke jam favorit (mis. "21.00")
  function clock(text) {
    const [h, m] = String(text).split(/[.:]/).map((v) => parseInt(v, 10) || 0);
    const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
    let ticks = '';
    for (let i = 0; i < 12; i++) ticks += `<line class="tk${i % 3 ? '' : ' major'}" x1="50" y1="9" x2="50" y2="${i % 3 ? 13 : 16}" transform="rotate(${i * 30} 50 50)"/>`;
    return `<svg class="clock" viewBox="0 0 100 100" style="--ha:${ha}deg;--ma:${ma}deg" aria-hidden="true">
      <circle class="face" cx="50" cy="50" r="45"/>${ticks}
      <line class="hh" x1="50" y1="52" x2="50" y2="29"/><line class="mh" x1="50" y1="54" x2="50" y2="18"/>
      <circle class="hub" cx="50" cy="50" r="2.6"/></svg>`;
  }

  function render() {
    set('kenanganHand', K.tangan);
    $('#kenanganJudul').innerHTML = title(K.judul);

    $('#bento').innerHTML = `
      ${photo('c-2x2 rv', K.momen, K.momen.label)}

      <div class="card rv">
        <span class="mono lbl">hari bersama</span>
        <span class="big-num accent" id="bDays">0</span>
        <span class="hand note">dan terus bertambah</span>
      </div>

      <div class="card c-1x2 card-song rv">
        <span class="mono lbl">${esc(K.lagu.label)}</span>
        <div class="record"></div>
        <div class="song-meta">
          <p class="song-title">${esc(K.lagu.judul)}</p>
          <p class="mono song-artist">${esc(K.lagu.artis)}</p>
          <p class="hand note">${esc(K.lagu.catatan)}</p>
          <button class="btn btn-small" id="bSong" hidden><span class="ic">▶</span><span class="tx">putar</span></button>
        </div>
      </div>

      ${photo('rv', { foto: K.tempat.foto, nama: K.tempat.nama }, K.tempat.label)}

      <div class="card c-2x1 card-notes rv">
        <span class="mono lbl">${esc(K.halKecil.label)}</span>
        <ul class="notes">${K.halKecil.daftar.map((t) => `<li>${mark(t)}</li>`).join('')}</ul>
      </div>

      <div class="card rv">
        <span class="mono lbl">di album ini</span>
        <span class="big-num">${DATA.jumlahFoto}<small> foto</small></span>
        <span class="hand note">${esc(K.fotoCatatan)}</span>
      </div>

      <div class="card card-clock rv">
        <span class="mono lbl">jam favorit</span>
        ${clock(K.jam.angka)}
        <span class="clock-time">${esc(K.jam.angka)}</span>
        <span class="hand note">${esc(K.jam.catatan)}</span>
      </div>

      ${photo('rv', K.fotoKecil, '')}
      ${photo('c-2x1 rv', K.fotoLebar, '')}

      <div class="card rv">
        <span class="mono lbl">bulan ke-</span>
        <span class="big-num accent" id="bMonth">1</span>
        <span class="hand note" id="bMonthNote"></span>
      </div>`;

    $('#bSong').addEventListener('click', () => A.player.toggle());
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
