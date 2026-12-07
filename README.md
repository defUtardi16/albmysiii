# Tentang Kita — album kenangan

Website album kenangan statis (HTML + CSS + JavaScript biasa, GSAP + Lenis dari CDN).
Tanpa build, tanpa install apa pun: bisa langsung di-hosting gratis di GitHub Pages.

## Konsep: surat cinta

Dibuka dengan amplop bersegel lilin. Warnanya gading, merah anggur, dan sentuhan emas.
Ornamen emas menggambar dirinya sendiri saat digulir, ada kelopak bunga yang jatuh pelan,
malam berbintang di bagian "jeda", jam analog untuk momen tertentu, dan surat di atas kertas berlapis.

- Huruf: **Cormorant Garamond** (judul & isi), **Allura** (tulisan tangan), **Jost** (label kecil).
- Warna utama: gading `#F8F2EC`, anggur `#4A1427`, mawar `#985063`, emas `#AE884C`.

## Struktur

```
index.html                 ← kerangka halaman (jarang perlu diubah)
assets/
  css/
    base.css               ← warna, huruf, ornamen emas, efek stabilo & coretan, animasi muncul
    components.css         ← tombol, segel lilin, bingkai foto, header, amplop pembuka, kelopak, lightbox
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
| `==kata==`         | diberi sapuan warna peach lembut                 |
| `++kata++`         | miring + sapuan warna mawar                      |
| `((kata))`         | dilingkari garis emas                            |
| `__kata__`         | digaris bawahi lengkung emas                     |
| `~~kata~~`         | dicoret                                          |
| `~~lama\|baru~~`   | dicoret, lalu dikoreksi tulisan tangan emas di atasnya |
| `[kata]` (judul hero) | miring + garis bawah lengkung emas besar      |
| `*kata*` (judul bagian) | dibuat miring berwarna mawar. Kalau tidak ada `*…*`, kata terakhir otomatis yang miring |

- **Ganti foto**: ubah path-nya, misal `"assets/photos/foto-07.jpg"`.
- **Foto hero** (`hero.foto`): urutan pertama = bingkai lengkung besar, kedua = bingkai oval,
  ketiga = cetakan kecil di kanan atas.
- **Tambah foto baru**: simpan sebagai `foto-41.jpg`, `foto-42.jpg`, … lalu ubah `jumlahFoto`.
  Thumbnail tidak wajib; kalau tidak ada, foto aslinya yang dipakai.
- **Tambah lagu**: lihat `assets/music/CARA-TAMBAH-LAGU.txt`.
- **Ganti tanggal jadian**: ubah `jadian` (format `2026-11-05T21:00:00+07:00`).
  Penghitung, kalender, dan daftar momen ikut menyesuaikan.
- **Matikan kelopak bunga yang jatuh**: tambahkan `kelopak: false,` di data.js.

## Upload ke GitHub Pages

1. Buat repository baru di GitHub (boleh Public).
2. Klik **Add file → Upload files**, lalu seret **isi** folder ini
   (`index.html`, folder `assets`, `.nojekyll`, `README.md`), bukan foldernya sendiri.
3. Klik **Commit changes**.
4. Buka **Settings → Pages** → *Source*: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → **Save**.
5. Tunggu 1–2 menit. Alamatnya: `https://NAMA-AKUN.github.io/NAMA-REPO/`

> Catatan privasi: repository Public berarti foto bisa dilihat siapa saja yang tahu alamatnya.
> Halaman ini sudah diberi tag `noindex` supaya tidak muncul di Google.

## Memperbarui situs yang sudah online

Kalau tampilan diganti (file CSS/JS/`index.html` berubah), upload ulang **semua** isi folder,
bukan cuma `data.js`, supaya tidak ada file lama yang tertinggal. Setelah itu buka situsnya
dan tekan **Ctrl + Shift + R** (di HP: tutup tab lalu buka lagi) agar browser tidak memakai versi lama.

## Mencoba di laptop sebelum upload

Klik dua kali `index.html` sudah bisa dibuka. Butuh internet karena font & library diambil dari CDN.
Lagu kadang tidak mau diputar dari file lokal di beberapa browser; setelah di GitHub Pages aman.
