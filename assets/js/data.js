/* ==========================================================================
   ✏️  EDIT DI SINI SAJA — semua teks, foto, lagu, dan tanggal
   --------------------------------------------------------------------------
   Coretan tangan otomatis di dalam teks:
     ==teks==        → distabilo kuning
     ++teks++        → distabilo pink
     ((teks))        → dilingkari spidol
     __teks__        → digaris bawahi
     ~~teks~~        → dicoret
     ~~lama|baru~~   → dicoret, lalu dikoreksi tulisan tangan di atasnya
   Di judul hero, [kata] = kata yang digaris bawahi coretan.

   Foto ada di assets/photos/ (foto-01.jpg … foto-40.jpg).
   Lagu ada di assets/music/  (baca CARA-TAMBAH-LAGU.txt di folder itu).
   ========================================================================== */
const DATA = {
  untuk: "Nyoooosooooo",        // nama panggilan dia (muncul di pembuka, header, surat)
  dari: "aku",              // nama kamu

  // Tanggal & jam jadian. +07:00 = WIB (WITA: +08:00, WIT: +09:00)
  jadian: "2026-11-05T21:00:00+07:00",

  jumlahFoto: 40,           // jumlah foto-XX.jpg di assets/photos/

  /* ---------- MUSIK ---------- */
  // Taruh file .mp3 di assets/music/ lalu daftarkan di sini. Boleh berapa saja.
  playlist: [
    { file: "assets/music/lagu-1.mp3", judul: "Judul lagu", artis: "Nama penyanyi" },
    // { file: "assets/music/lagu-2.mp3", judul: "Judul lagu", artis: "Nama penyanyi" },
  ],

  /* ---------- HERO ---------- */
  hero: {
    label: "album kenangan · sejak 05.11.2026",
    judul: ["Hal-hal kecil", "tentang kita,", "aku [catat] di sini."],
    lede: "Isinya foto yang nggak sempat di-post, tanggal-tanggal yang aku ingat, dan beberapa hal yang lebih gampang ditulis daripada diomongin.",
    catatan: "masih ditulis, belum selesai",
    meta: "± 5 menit · pelan-pelan aja",
    tempel: "marah pertama (ga ngasih tau kalo aku kecelakaan)",
    foto: [
      { src: "assets/photos/foto-25.jpg", caption: "sore itu" },
      { src: "assets/photos/foto-07.jpg", caption: "23 nov" },
      { src: "assets/photos/foto-36.jpg", caption: "28 nov", pos: "50% 30%" },
    ],
  },

  // tulisan berjalan di bawah hero
  ticker: ["5 november 2026", "21.00", "foto blur tetap disimpan", "jam favorit", "40 foto, masih kurang", "nggak usah buru-buru"],

  /* ---------- 01 · CERITA ---------- */
  cerita: {
    tangan: "versiku, tentu saja",
    judul: "Dari malam itu sampai hari ini.",
    lead: "Bukan semuanya, cuma yang sempat kefoto. Gulir pelan-pelan, fotonya ikut ganti.",
    bab: [
      {
        tanggal: "05.11.2026 · 21.00",
        judul: "Malam itu",
        teks: "Kamis, jam sembilan malam. Nggak ada yang spesial dari jamnya, tapi sekarang aku jadi selalu ingat tiap lihat jam 21.00.",
        tangan: "jam favorit baru",
        caption: "cantik nih yg ini",
        foto: "assets/photos/foto-04.jpg",
      },
      {
        tanggal: "17.11.2026",
        judul: "Masih canggung",
        teks: "Masih sering bingung mau ngomong apa. Untungnya kamu nggak keberatan diam-diaman sebentar.",
        tangan: "ini aku yang foto",
        caption: "17 nov",
        foto: "assets/photos/foto-01.jpg",
      },
      {
        tanggal: "24.11.2026",
        judul: "Ga jadi makan di STK Ubaya",
        teks: "Marah, mau pulang ke kos, GoFood, ak ambil alih bawa motor, Momoyo.",
        tangan: "adu ego tuh",
        caption: "24 nov",
        foto: "assets/photos/foto-10.jpg",
      },
      {
        tanggal: "28.11.2026",
        judul: "Diesnat Sialan",
        teks: "“Bu Fauzia nya belum dataaang”, “aku gabisaaa kalau jam 8”, “liat find my kl tdk percaya”",
        tangan: "",
        caption: "28 nov",
        foto: "assets/photos/foto-15.jpg",
      },
      {
        tanggal: "01.12.2026",
        judul: "Desember",
        teks: "Bulan ganti, kebiasaan baru: ngecek HP lebih sering dari biasanya.",
        tangan: "ketahuan deh",
        caption: "Diantara Aku, Kamu, dan Lawson",
        foto: "assets/photos/foto-21.jpg",
      },
      {
        tanggal: "05.12.2026",
        judul: "Tepat sebulan",
        teks: "Rambut berantakan, ketawa yang nggak bisa berhenti, dan aku yang makin yakin.",
        tangan: "yang ini agak blur, tetap masuk",
        caption: "5 des",
        foto: "assets/photos/foto-32.jpg",
      },
      {
        tanggal: "06.12.2026",
        judul: "Bersambung",
        teks: "Halaman berikutnya masih kosong. Aku mau ngisi bareng kamu, pelan-pelan aja.",
        tangan: "",
        caption: "Diesnat",
        foto: "assets/photos/foto-37.jpg",
      },
    ],
  },

  /* ---------- JEDA (kalimat besar yang dicoret saat digulir) ---------- */
  // {hari} otomatis diganti jumlah hari sejak jadian
  jeda: {
    atas: "jeda sebentar",
    depan: "Rasanya kayak",
    coret: "udah lama banget.",
    koreksi: "baru {hari} hari, ternyata",
    bawah: "Mungkin karena hampir tiap hari ada ceritanya.",
  },

  /* ---------- 02 · KENANGAN (bento) ---------- */
  kenangan: {
    tangan: "sebagian. sisanya di kepala",
    judul: "Yang aku simpan.",
    momen: { foto: "assets/photos/foto-35.jpg", label: "momen favorit", caption: "ketawa yang ini." },
    lagu: { label: "lagu kita??", judul: "Belum ada lagi....", artis: "-", catatan: "diputar kalau lagi...??" },
    tempat: { foto: "assets/photos/foto-19.jpg", label: "tempat favorit", nama: "Arah Cofee Dinoyo" },
    halKecil: {
      label: "hal kecil yang aku suka",
      daftar: ["caramu ==ketawa==", "rambut yang ((berantakan))", "selfie dari __sudut aneh__", "kacamatamu", "suara ngantukmu", "“hati-hati ya”"],
    },
    fotoCatatan: "separuhnya blur. tetap disimpan.",
    jam: { angka: "21.00", catatan: "jam favorit sejak 5 november" },
    fotoKecil: { foto: "assets/photos/foto-12.jpg", caption: "candid" },
    fotoLebar: { foto: "assets/photos/foto-38.jpg", caption: "6 des · cantik, kaya biasanya", pos: "50% 35%" },
  },

  /* ---------- 03 · WAKTU ---------- */
  waktu: {
    tangan: "aku hitung sampai detiknya",
    judul: "Sudah berapa lama, ya?",
  },

  /* ---------- 04 · GALERI (geser menyamping) ---------- */
  galeri: {
    tangan: "ketuk fotonya buat lihat lebih jelas",
    judul: "Foto favorit.",
    foto: [
      { src: "assets/photos/foto-09.jpg", caption: "SEREM tuh", tanggal: "24.11" },
      { src: "assets/photos/foto-18.jpg", caption: "lagi nggak sadar difoto", tanggal: "28.11" },
      { src: "assets/photos/foto-31.jpg", caption: "mode kacamata", tanggal: "05.12" },
      { src: "assets/photos/foto-28.jpg", caption: "rambut berantakan, tetap lucu", tanggal: "05.12" },
      { src: "assets/photos/foto-26.jpg", caption: "pertama ke ergo", tanggal: "04.12" },
      { src: "assets/photos/foto-16.jpg", caption: "rame-rame", tanggal: "28.11" },
      { src: "assets/photos/foto-05.jpg", caption: "“mateng ak yankk”", tanggal: "21.11" },
      { src: "assets/photos/foto-11.jpg", caption: "jangan nagis lagi", tanggal: "26.11" },
      { src: "assets/photos/foto-23.jpg", caption: "jangan pernah marah lagi", tanggal: "01.12" },
      { src: "assets/photos/foto-40.jpg", caption: "manyun", tanggal: "06.12" },
      { src: "assets/photos/foto-27.jpg", caption: "ngantuk", tanggal: "05.12" },
    ],
    penutup: "Masih banyak, tapi segini dulu.",
  },

  /* ---------- 05 · SISANYA (semua foto) ---------- */
  sisanya: {
    tangan: "40 foto dalam sebulan. lumayan juga",
    judul: "Sisanya.",
  },

  /* ---------- 06 · SURAT ---------- */
  surat: {
    tangan: "dibaca pelan-pelan ya",
    pembuka: "Buat kamu,",
    isi: [
      "Aku bukan orang yang jago ngomong langsung, jadi aku bikin ini. Isinya mungkin nggak seberapa, tapi semuanya beneran.",
      "Makasih udah sabar sama aku: nungguin balasan chat yang kadang lama, dengerin cerita yang nggak penting, dan tetap ketawa sama lelucon yang garing.",
      "Baru sebulan lebih, dan aku masih belajar banyak soal kamu. Aku nggak buru-buru. Aku cuma mau ada di sana, hari ini, besok, dan seterusnya selama kamu mau.",
    ],
    ps: "P.S. kalau ada foto yang kamu nggak suka, bilang aja. nanti aku ganti (mungkin).",
    peluk: {
      tombol: "kirim peluk",
      pesan: [
        "terkirim.",
        "satu lagi, biar adil.",
        "oke, yang ini paling lama.",
        "tenang, stoknya nggak ada habisnya.",
        "masih mau lagi? boleh.",
      ],
    },
  },

  penutup: "dibuat pelan-pelan, buat kamu.",
};
