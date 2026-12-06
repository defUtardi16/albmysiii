# Tentang Kita — album kenangan

Website album kenangan statis (HTML + CSS + JavaScript biasa, GSAP + Lenis dari CDN).
Tanpa build, tanpa install apa pun: bisa langsung di-hosting gratis di GitHub Pages.

## Struktur

```
index.html                 ← kerangka halaman (jarang perlu diubah)
assets/
  css/
    base.css               ← warna, huruf, efek coretan & stabilo, animasi muncul
    components.css         ← tombol, selotip, perangko, polaroid, header, pembuka, lightbox
    sections.css           ← tampilan tiap bagian (hero, cerita, kenangan, waktu, galeri, surat)
  js/
    data.js                ← ✏️ SEMUA TEKS, FOTO, TANGGAL & LAGU ADA DI SINI
    main.js                ← menyalakan semua modul
    lib/                   ← alat bantu (scroll halus, coretan SVG, hitungan waktu)
    modules/               ← satu file per bagian (hero, story, jeda, bento, time, gallery, letter, …)
  photos/                  ← foto-01.jpg … foto-40.jpg (sudah dikecilkan, data GPS dihapus)
    thumbs/                ← versi kecil untuk strip "sisanya"
  music/                   ← taruh lagu di sini (baca CARA-TAMBAH-LAGU.txt)
```

## Mengedit isi

Cukup buka **`assets/js/data.js`**. Semua kata-kata, foto, tanggal jadian, cerita, galeri,
surat, dan daftar lagu ada di sana. File lain tidak perlu disentuh.

Tanda khusus di dalam teks (opsional):

| Tulis              | Hasilnya                                         |
| ------------------ | ------------------------------------------------ |
| `==kata==`         | distabilo kuning                                 |
| `++kata++`         | distabilo pink                                   |
| `((kata))`         | dilingkari                                       |
| `__kata__`         | digaris bawahi coretan                           |
| `~~kata~~`         | dicoret                                          |
| `~~lama\|baru~~`   | dicoret, lalu dikoreksi tulisan tangan di atasnya |
| `[kata]` (judul hero) | digaris bawahi coretan besar                 |

- **Ganti foto**: ubah path-nya, misal `"assets/photos/foto-07.jpg"`.
- **Tambah foto baru**: simpan sebagai `foto-41.jpg`, `foto-42.jpg`, … lalu ubah `jumlahFoto`.
  Thumbnail tidak wajib; kalau tidak ada, foto aslinya yang dipakai.
- **Tambah lagu**: lihat `assets/music/CARA-TAMBAH-LAGU.txt`.
- **Ganti tanggal jadian**: ubah `jadian` (format `2026-11-05T21:00:00+07:00`).
  Penghitung, kalender, dan daftar momen ikut menyesuaikan.

## Upload ke GitHub Pages

1. Buat repository baru di GitHub (boleh Public).
2. Klik **Add file → Upload files**, lalu seret **isi** folder ini
   (`index.html`, folder `assets`, `.nojekyll`, `README.md`), bukan foldernya sendiri.
3. Klik **Commit changes**.
4. Buka **Settings → Pages** → *Source*: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → **Save**.
5. Tunggu 1–2 menit. Alamatnya: `https://NAMA-AKUN.github.io/NAMA-REPO/`

> Catatan privasi: repository Public berarti foto bisa dilihat siapa saja yang tahu alamatnya.
> Halaman ini sudah diberi tag `noindex` supaya tidak muncul di Google.

## Mencoba di laptop sebelum upload

Klik dua kali `index.html` sudah bisa dibuka. Butuh internet karena font & library diambil dari CDN.
Lagu kadang tidak mau diputar dari file lokal di beberapa browser; setelah di GitHub Pages aman.
