/* ==========================================================================
   utils — alat bantu bersama: DOM, teks, coretan SVG, waktu, reveal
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

  /* ---------------- coretan tangan (SVG) ---------------- */
  const path = (d) => `<path pathLength="1" vector-effect="non-scaling-stroke" d="${d}"/>`;
  const svg = (cls, vb, paths, keep = false) =>
    `<svg class="draw ${cls}" viewBox="${vb}"${keep ? '' : ' preserveAspectRatio="none"'} aria-hidden="true">${paths.map(path).join('')}</svg>`;
  const SVG = {
    under: (cls = '') => svg(cls, '0 0 200 20', ['M4 12 C 40 6, 96 4, 146 7 C 170 8.5, 186 10, 196 8', 'M18 17 C 66 13, 124 12, 186 14']),
    strike: (cls = '') => svg(cls, '0 0 200 20', ['M2 12 C 52 8, 124 14, 198 7', 'M10 16 C 72 10, 142 15, 190 11']),
    circle: (cls = '') => svg(cls, '0 0 120 60', ['M64 7 C 30 3, 6 15, 7 32 C 8 49, 38 56, 68 53 C 98 50, 116 40, 113 25 C 110 11, 88 4, 46 10']),
    ring: (cls = '') => svg(cls, '0 0 60 60', ['M35 6 C 17 3, 5 15, 6 31 C 7 46, 20 55, 34 54 C 49 53, 57 41, 55 27 C 53 13, 42 5, 24 9'], true),
    arrow: (cls = '') => svg(cls, '0 0 64 44', ['M4 8 C 24 4, 46 12, 51 36', 'M41 28 L51 38 L58 26'], true),
    check: (cls = '') => svg(cls, '0 0 36 36', ['M5 19 C 9 22, 12 26, 14 30 C 19 18, 25 10, 33 3'], true),
    wave: (cls = '') => svg(cls, '0 0 300 20', ['M2 12 C 30 4, 50 18, 80 10 S 130 4, 160 11 S 220 17, 250 9 S 285 8, 298 11']),
    star: '<svg class="orn star" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 C21 14 26 19 38 20 C26 21 21 26 20 38 C19 26 14 21 2 20 C14 19 19 14 20 2Z"/></svg>',
    heart: '<svg class="orn heart" viewBox="0 0 60 54" aria-hidden="true"><path d="M30 50 C 8 34, 2 22, 8 12 C 14 2, 26 4, 30 14 C 34 4, 46 2, 52 12 C 58 22, 52 34, 30 50Z"/></svg>',
  };

  // ubah tanda khusus di teks jadi coretan
  const mark = (s) => esc(s)
    .replace(/~~(.+?)\|(.+?)~~/g, (_, a, b) => `<span class="mk mk-fix"><del>${a}${SVG.strike()}</del><span class="fix">${b}</span></span>`)
    .replace(/~~(.+?)~~/g, (_, a) => `<span class="mk mk-strike">${a}${SVG.strike()}</span>`)
    .replace(/==(.+?)==/g, '<span class="mk mk-hl">$1</span>')
    .replace(/\+\+(.+?)\+\+/g, '<span class="mk mk-hl pink">$1</span>')
    .replace(/\(\((.+?)\)\)/g, (_, a) => `<span class="mk mk-circle">${a}${SVG.circle()}</span>`)
    .replace(/__(.+?)__/g, (_, a) => `<span class="mk mk-under">${a}${SVG.under()}</span>`);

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

  A.u = { $, $$, pad, fmt, esc, set, mark, split, show, reveal, SVG, REDUCED, FINE, store, ALL_PHOTOS, thumbOf };
  A.t = { START, START_DAY, SY, SM, SD, DAY, midnight, dayIndex, addDays, addMonths, longDate, monthsSince, daysTogether };
})(window.Album);
