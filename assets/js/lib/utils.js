/* ==========================================================================
   utils — alat bantu bersama: DOM, teks, ornamen SVG, waktu, reveal
   ========================================================================== */
window.Album = window.Album || {};

(function (A) {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const fmt = (n) => n.toLocaleString('id-ID');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v ?? ''; };
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* ---------------- ornamen emas (SVG yang menggambar dirinya sendiri) ---------------- */
  const path = (d) => `<path pathLength="1" d="${d}"/>`;
  const svg = (cls, vb, paths, keep = false) =>
    `<svg class="draw ${cls}" viewBox="${vb}"${keep ? '' : ' preserveAspectRatio="none"'} aria-hidden="true">${paths.map(path).join('')}</svg>`;
  const SPARK = 'M20 0 C21 13 27 19 40 20 C27 21 21 27 20 40 C19 27 13 21 0 20 C13 19 19 13 20 0Z';
  const HEART = 'M30 50 C 8 34, 2 22, 8 12 C 14 2, 26 4, 30 14 C 34 4, 46 2, 52 12 C 58 22, 52 34, 30 50Z';
  const SVG = {
    // garis bawah dengan ujung melingkar seperti tinta pena
    under: (cls = '') => svg(cls, '0 0 200 24', ['M3 14 C 50 8, 110 7, 158 11 C 176 12.5, 189 15, 186 19 C 183 23, 172 19, 178 14 C 183 10, 192 9, 198 9']),
    strike: (cls = '') => svg(cls, '0 0 200 20', ['M2 11 C 60 9, 140 12, 198 9']),
    circle: (cls = '') => svg(cls, '0 0 120 60', ['M66 6 C 32 3, 6 14, 7 31 C 8 48, 40 56, 70 53 C 100 50, 116 40, 113 25 C 110 11, 90 4, 48 9']),
    ring: (cls = '') => svg(cls, '0 0 60 60', ['M34 5 C 17 3, 5 15, 6 31 C 7 46, 20 55, 34 54 C 49 53, 57 41, 55 27 C 53 13, 42 5, 24 8'], true),
    arrow: (cls = '') => svg(cls, '0 0 60 36', ['M4 18 C 18 8, 38 8, 54 18', 'M46 11 L55 18 L46 25'], true),
    check: (cls = '') => svg(cls, '0 0 36 36', ['M7 19 C 10 22, 13 25, 15 28 C 19 18, 25 11, 32 5'], true),
    star: `<svg class="orn star" viewBox="0 0 40 40" aria-hidden="true"><path d="${SPARK}"/></svg>`,
    heart: `<svg class="orn heart" viewBox="0 0 60 54" aria-hidden="true"><path d="${HEART}"/></svg>`,
    spark: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${SPARK}"/></svg>`,
  };

  // ubah tanda khusus di teks jadi ornamen
  const mark = (s) => esc(s)
    .replace(/~~(.+?)\|(.+?)~~/g, (_, a, b) => `<span class="mk mk-fix"><del>${a}${SVG.strike()}</del><span class="fix">${b}</span></span>`)
    .replace(/~~(.+?)~~/g, (_, a) => `<span class="mk mk-strike">${a}${SVG.strike()}</span>`)
    .replace(/==(.+?)==/g, '<span class="mk mk-hl">$1</span>')
    .replace(/\+\+(.+?)\+\+/g, '<span class="mk mk-hl pink">$1</span>')
    .replace(/\(\((.+?)\)\)/g, (_, a) => `<span class="mk mk-circle">${a}${SVG.circle()}</span>`)
    .replace(/__(.+?)__/g, (_, a) => `<span class="mk mk-under">${a}${SVG.under()}</span>`);

  // judul: *kata* = miring. Tanpa tanda bintang, kata terakhir otomatis dimiringkan.
  const title = (s) => {
    const t = esc(s).trim();
    if (t.includes('*')) return t.replace(/\*(.+?)\*/g, '<em>$1</em>');
    const m = t.match(/^(.*\s)?(\S+)$/);
    return m ? `${m[1] || ''}<em>${m[2]}</em>` : t;
  };

  // angka romawi untuk nomor bab
  const roman = (n) => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
    .reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');

  /* ---------------- pecah judul per huruf ---------------- */
  function split(root) {
    if (!root || root.dataset.split) return;
    let i = 0;
    const label = root.textContent.replace(/\s+/g, ' ').trim();
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'w';
            w.setAttribute('aria-hidden', 'true');
            for (const c of tok) {
              const ch = document.createElement('span');
              ch.className = 'ch';
              ch.textContent = c;
              ch.style.setProperty('--i', i++);
              w.appendChild(ch);
            }
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName.toLowerCase() !== 'svg' && !n.classList.contains('fix')) {
          walk(n);
        }
      });
    };
    walk(root);
    root.setAttribute('aria-label', label);
    root.dataset.split = i;
  }

  // tampilkan elemen (memicu transisi CSS lewat class .in)
  function show(el) {
    if (!el || el.classList.contains('in')) return;
    el.classList.add('in');
    if (el.dataset.split) setTimeout(() => el.classList.add('done'), 1300 + (+el.dataset.split) * 22);
  }

  // muncul saat digulir; elemen bersaudara diberi jeda berurutan
  function reveal(els) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      show(e.target);
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    const groups = new Map();
    els.forEach((el) => {
      if (el.classList.contains('rv')) {
        const p = el.parentNode, k = groups.get(p) || 0;
        groups.set(p, k + 1);
        el.style.setProperty('--d', Math.min(k, 6) * 90 + 'ms');
      }
      io.observe(el);
    });
  }

  /* ---------------- waktu ---------------- */
  const START = new Date(DATA.jadian);
  const [SY, SM, SD] = DATA.jadian.slice(0, 10).split('-').map(Number);
  const START_DAY = new Date(SY, SM - 1, SD);
  const DAY = 864e5;
  const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dayIndex = (d) => Math.round((midnight(d) - START_DAY) / DAY);
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const addMonths = (d, n) => {
    const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
    t.setDate(Math.min(d.getDate(), new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate()));
    return t;
  };
  const longDate = (d, wd = false) => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', ...(wd ? { weekday: 'long' } : {}) });
  const daysTogether = () => Math.max(0, Math.floor((Date.now() - START) / DAY));
  function monthsSince(now) {
    const at = (k) => { const a = addMonths(START, k); a.setHours(START.getHours(), START.getMinutes(), START.getSeconds()); return a; };
    let m = (now.getFullYear() - START.getFullYear()) * 12 + (now.getMonth() - START.getMonth());
    if (at(m) > now) m--;
    m = Math.max(0, m);
    return { months: m, days: Math.max(0, Math.floor((now - at(m)) / DAY)) };
  }

  /* ---------------- foto ---------------- */
  const ALL_PHOTOS = Array.from({ length: DATA.jumlahFoto }, (_, i) => `assets/photos/foto-${pad(i + 1)}.jpg`);
  const thumbOf = (src) => src.replace(/\/([^/]+)$/, '/thumbs/$1');

  A.u = { $, $$, pad, fmt, esc, set, mark, title, roman, split, show, reveal, SVG, REDUCED, FINE, store, ALL_PHOTOS, thumbOf };
  A.t = { START, START_DAY, SY, SM, SD, DAY, midnight, dayIndex, addDays, addMonths, longDate, monthsSince, daysTogether };
})(window.Album);
