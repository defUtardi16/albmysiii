/* ==========================================================================
   time — penghitung waktu bersama, checklist momen, kalender
   ========================================================================== */
(function (A) {
  'use strict';
  const { $, esc, set, pad, fmt, title, SVG } = A.u;
  const T = A.t;
  const W = DATA.waktu;

  // daftar momen: tiap bulan, tiap tahun, dan hari-hari bulat
  const MILES = (() => {
    const arr = [];
    for (let m = 1; m <= 60; m++) arr.push({ date: T.addMonths(T.START_DAY, m), name: m % 12 === 0 ? `${m / 12} tahun` : `${m} bulan` });
    [50, 100, 200, 300, 500, 1000].forEach((n) => arr.push({ date: T.addDays(T.START_DAY, n), name: `${fmt(n)} hari` }));
    return arr.sort((a, b) => a.date - b.date);
  })();
  const key = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const MILE_MAP = new Map(MILES.map((m) => [key(m.date), m]));

  let calY, calM;

  function render() {
    set('waktuHand', W.tangan);
    $('#waktuJudul').innerHTML = title(W.judul);
    $('#since').innerHTML = `sejak <b>${T.longDate(T.START_DAY, true)}</b>, pukul ${pad(T.START.getHours())}.${pad(T.START.getMinutes())}`;
    const now = new Date();
    calY = now < T.START_DAY ? T.SY : now.getFullYear();
    calM = now < T.START_DAY ? T.SM - 1 : now.getMonth();

    $('#calPrev').addEventListener('click', () => shift(-1));
    $('#calNext').addEventListener('click', () => shift(1));
    $('#calToday').addEventListener('click', () => { const d = new Date(); calY = d.getFullYear(); calM = d.getMonth(); renderCal(d.getDate()); });
    $('#miles').addEventListener('click', (e) => {
      const li = e.target.closest('[data-y]'); if (!li) return;
      calY = +li.dataset.y; calM = +li.dataset.m; renderCal(+li.dataset.d);
    });
    tick();
    setInterval(tick, 1000);
  }

  const setNum = (id, v) => {
    const el = document.getElementById(id);
    if (el.textContent === v) return;
    el.textContent = v;
    el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
  };

  let lastDay = -1;
  function tick() {
    const now = new Date();
    const ms = Math.max(0, now - T.START);
    const d = Math.floor(ms / T.DAY), h = Math.floor((ms % T.DAY) / 36e5), m = Math.floor((ms % 36e5) / 6e4), s = Math.floor((ms % 6e4) / 1e3);
    setNum('cD', String(d)); setNum('cH', pad(h)); setNum('cM', pad(m)); setNum('cS', pad(s));
    const md = T.monthsSince(now);
    $('#totals').innerHTML =
      `<span>${md.months ? `${md.months} bulan ${md.days} hari` : `${md.days} hari`}</span>` +
      `<span>${fmt(Math.floor(ms / 36e5))} jam</span><span>${fmt(Math.floor(ms / 6e4))} menit</span>`;
    set('bDays', d);
    if (T.dayIndex(now) !== lastDay) { lastDay = T.dayIndex(now); daily(now, md); }
  }

  function daily(now, md) {
    // kartu "bulan ke-" di bento
    const nextM = T.addMonths(T.START_DAY, md.months + 1);
    const left = T.dayIndex(nextM) - T.dayIndex(now);
    set('bMonth', md.months + 1);
    set('bMonthNote', left === 0 ? `hari ini tepat ${md.months + 1} bulan` : `${left} hari lagi menuju ${md.months + 1} bulan`);

    // checklist: 2 terakhir yang sudah lewat + 3 berikutnya
    const today = T.midnight(now);
    const past = MILES.filter((m) => m.date <= today).slice(-2);
    const next = MILES.filter((m) => m.date > today).slice(0, 3);
    $('#miles').innerHTML = [...past.map((m) => [m, true]), ...next.map((m) => [m, false])].map(([m, done]) => {
      const left = Math.round((m.date - today) / T.DAY);
      return `<li class="${done ? 'done' : ''}" data-y="${m.date.getFullYear()}" data-m="${m.date.getMonth()}" data-d="${m.date.getDate()}">
        <span class="box">${done ? SVG.check() : ''}</span>
        <span class="mi-name">${esc(m.name)}</span>
        <span class="mono mi-date">${m.date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        <span class="hand mi-left">${done ? 'sudah' : left === 1 ? 'besok' : `${left} hari lagi`}</span>
      </li>`;
    }).join('');
    renderCal();
  }

  function shift(n) { const d = new Date(calY, calM + n, 1); calY = d.getFullYear(); calM = d.getMonth(); renderCal(); }

  function renderCal(flash) {
    const first = new Date(calY, calM, 1);
    const offset = (first.getDay() + 6) % 7; // mulai Senin
    const total = new Date(calY, calM + 1, 0).getDate();
    const tIdx = T.dayIndex(new Date());
    set('calMonth', first.toLocaleDateString('id-ID', { month: 'long' }));
    set('calYear', String(calY));

    let g = ['sen', 'sel', 'rab', 'kam', 'jum', 'sab', 'min'].map((d) => `<span class="mono wd">${d}</span>`).join('');
    for (let i = 0; i < offset; i++) g += '<span></span>';
    for (let d = 1; d <= total; d++) {
      const date = new Date(calY, calM, d);
      const idx = T.dayIndex(date), dow = (offset + d - 1) % 7;
      const cls = ['dd'];
      let title = '', ring = '';
      if (idx < 0) cls.push('before');
      if (idx >= 0 && idx <= tIdx) {
        cls.push('rng');
        if (idx === 0 || dow === 0 || d === 1) cls.push('rs');
        if (idx === tIdx || dow === 6 || d === total) cls.push('re');
        title = `hari ke-${idx + 1}`;
      }
      if (idx === 0) { cls.push('start'); ring = SVG.ring(); title = 'hari pertama'; }
      if (idx === tIdx) { cls.push('today'); ring = SVG.ring(); title = `hari ini · hari ke-${idx + 1}`; }
      const mile = MILE_MAP.get(key(date));
      if (mile) { cls.push('mile'); title = `${mile.name}${title ? ' · ' + title : ''}`; }
      if (flash === d) cls.push('flash');
      g += `<span class="${cls.join(' ')}" ${title ? `title="${esc(title)}"` : ''}><span>${d}</span>${ring}${mile ? '<em>✦</em>' : ''}</span>`;
    }
    $('#calGrid').innerHTML = g;
    $('#calPrev').disabled = calY < T.SY || (calY === T.SY && calM <= T.SM - 1);
    const now = new Date();
    $('#calNext').disabled = calY * 12 + calM >= now.getFullYear() * 12 + now.getMonth() + 60;
  }

  A.time = { render };
})(window.Album);
